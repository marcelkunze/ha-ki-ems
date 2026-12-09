"""Async Coordinator for KI-EMS Custom Integration (Native HA + Local Recorder)."""

from __future__ import annotations

import asyncio
import logging
import time
from datetime import date, datetime, timedelta, timezone
from typing import Any, Callable
from zoneinfo import ZoneInfo

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.event import async_track_time_interval

from .const import (
    CONF_CONFIG_PATH,
    CONF_LATITUDE,
    CONF_LONGITUDE,
    CONF_SITE_NAME,
    DEFAULT_CONFIG_FILENAME,
    NUMBER_DEFS,
    SELECT_DEFS,
    SWITCH_DEFS,
)
from .core.config_loader import cfg_get, ensure_and_load_config
from .core.engine import compute_engine_state
from .core.grid_state import compute_grid_state_profile
from .core.heat_pump import compute_hp_thermal_forecast, fetch_hp_open_meteo, parse_hp_recorder_stats
from .core.history import (
    aggregate_statistics,
    build_query_window,
    compute_historical_load_forecast_from_raw,
    fetch_historical_pv_forecast,
    system_sensor_spec,
)
from .core.load_forecast import (
    get_load_stat_ids,
    parse_load_recorder_stats,
    select_active_series,
    train_and_forecast_ai,
)
from .core.optimizer import compute_dynamic_schedule
from .core.pv_forecast import (
    compute_adaptive_multi_array_forecast,
    fetch_pv_open_meteo,
    parse_pv_recorder_stats,
)
from .recorder_bridge import async_fetch_statistics

_LOGGER = logging.getLogger(__name__)
TZ = ZoneInfo("Europe/Berlin")


class KiEmsCoordinator:
    """Central coordinator managing live EMS calculation, AI forecasts, MPC LP, and safe control."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        self.hass = hass
        self.entry = entry
        opts = {**entry.data, **entry.options}
        self.site_name: str = opts.get(CONF_SITE_NAME) or "KI-EMS Standort"
        self.config_rel_path: str = opts.get(CONF_CONFIG_PATH) or DEFAULT_CONFIG_FILENAME
        self.latitude: float = float(opts.get(CONF_LATITUDE) or getattr(hass.config, "latitude", 49.40) or 49.40)
        self.longitude: float = float(opts.get(CONF_LONGITUDE) or getattr(hass.config, "longitude", 8.78) or 8.78)

        # Control states (restored by Switch/Select/Number RestoreEntity on startup)
        self.controls: dict[str, Any] = {}
        for k, d in SWITCH_DEFS.items():
            self.controls[k] = bool(d["default"])
        for k, d in SELECT_DEFS.items():
            self.controls[k] = str(d["default"])
        for k, d in NUMBER_DEFS.items():
            self.controls[k] = float(d["default"])

        # Computed data caches
        self.engine_data: dict[str, Any] = {}
        self.grid_data: dict[str, Any] = {}
        self.pv_data: dict[str, Any] = {}
        self.load_raw_res: dict[str, Any] | None = None
        self.load_data: dict[str, Any] = {}
        self.hp_data: dict[str, Any] = {}
        self.optimizer_data: dict[str, Any] = {}
        self.action_log: list[dict[str, Any]] = []

        self._last_applied_sig: str | None = None
        self._last_applied_at: float = 0.0
        self._listeners: list[Callable[[], None]] = []
        self._unsubs: list[Callable[[], None]] = []
        self._fast_lock = asyncio.Lock()
        self._pv_lock = asyncio.Lock()
        self._load_lock = asyncio.Lock()
        self._hp_lock = asyncio.Lock()

    def async_add_listener(self, cb: Callable[[], None]) -> Callable[[], None]:
        self._listeners.append(cb)

        def _remove() -> None:
            if cb in self._listeners:
                self._listeners.remove(cb)

        return _remove

    @callback
    def _notify_listeners(self) -> None:
        for cb in list(self._listeners):
            try:
                cb()
            except Exception:
                _LOGGER.exception("KI-EMS listener error")

    def _snapshot_states(self) -> dict[str, dict[str, Any]]:
        snap: dict[str, dict[str, Any]] = {}
        for st in self.hass.states.async_all():
            snap[st.entity_id] = {
                "state": st.state,
                "attributes": dict(st.attributes),
                "last_updated": st.last_updated.isoformat() if st.last_updated else "",
            }
        return snap

    async def _load_yaml_config(self) -> dict[str, Any]:
        return await self.hass.async_add_executor_job(
            ensure_and_load_config, self.hass.config.config_dir, self.config_rel_path
        )

    async def async_set_control(self, key: str, value: Any, trigger_refresh: bool = True) -> None:
        """Update a control value and refresh affected subsystems."""
        self.controls[key] = value
        if not trigger_refresh:
            return
        if key in (
            "ems_pv_east_enabled",
            "ems_pv_south_enabled",
            "ems_pv_west_enabled",
            "ems_pv_east_kwp",
            "ems_pv_south_kwp",
            "ems_pv_west_kwp",
            "ems_pv_forecast_model",
        ):
            self.hass.async_create_task(self.async_refresh_pv())
        elif key == "ems_load_forecast_model":
            self._republish_load_selection()
            self.hass.async_create_task(self.async_refresh_fast())
        elif key in ("ems_hp_season_mode", "ems_hp_forecast_model", "ems_hp_comfort_min_c", "ems_hp_comfort_max_c"):
            self.hass.async_create_task(self.async_refresh_hp())
        else:
            self.hass.async_create_task(self.async_refresh_fast())

    async def async_start(self) -> None:
        """Start periodic background refresh timers and run initial warm-up."""
        await self.async_refresh_fast()
        # Kick off slower network/ML jobs in background so HA startup is instant!
        self.hass.async_create_task(self._async_initial_forecasts())

        async def _tick_fast(_now) -> None:
            await self.async_refresh_fast()

        async def _tick_pv(_now) -> None:
            await self.async_refresh_pv()

        async def _tick_hp(_now) -> None:
            await self.async_refresh_hp()

        async def _tick_load(_now) -> None:
            await self.async_train_load()

        self._unsubs.append(async_track_time_interval(self.hass, _tick_fast, timedelta(seconds=15)))
        self._unsubs.append(async_track_time_interval(self.hass, _tick_pv, timedelta(minutes=30)))
        self._unsubs.append(async_track_time_interval(self.hass, _tick_hp, timedelta(minutes=30)))
        self._unsubs.append(async_track_time_interval(self.hass, _tick_load, timedelta(hours=6)))

    async def _async_initial_forecasts(self) -> None:
        await asyncio.sleep(2.0)
        await asyncio.gather(
            self.async_refresh_pv(),
            self.async_refresh_hp(),
            self.async_train_load(),
            return_exceptions=True,
        )
        await self.async_refresh_fast()

    async def async_stop(self) -> None:
        for unsub in self._unsubs:
            unsub()
        self._unsubs.clear()

    # ------------------------------------------------------------------
    # 1. Fast Loop (15s): Engine + Grid-State + Coupled HiGHS-LP MPC
    # ------------------------------------------------------------------
    async def async_refresh_fast(self, force_apply: bool = False) -> None:
        if self._fast_lock.locked() and not force_apply:
            return
        async with self._fast_lock:
            try:
                ems_cfg = await self._load_yaml_config()
                states = self._snapshot_states()

                # 1a) Real-time energy balance & 14 devices
                eng = await self.hass.async_add_executor_job(
                    compute_engine_state, states, ems_cfg, dict(self.controls), list(self.action_log)
                )
                self.engine_data = eng

                # 1b) Grid-State 48h forecast
                mg = cfg_get(ems_cfg, "market_and_grid", default={}) or {}

                def _fstate_snap(eid: str) -> float | None:
                    raw = (states.get(eid) or {}).get("state")
                    if raw is None or str(raw).strip().lower() in ("", "unknown", "unavailable", "none"):
                        return None
                    try:
                        return float(raw)
                    except (ValueError, TypeError):
                        return None

                price_info = eng.get("price_info") or {}
                grid_cfg = {
                    "cur_hour": datetime.now().hour,
                    "load_mw": _fstate_snap(mg.get("grid_load_mw_entity", "sensor.services_energy_charts_germany_load")),
                    "residual_mw": _fstate_snap(mg.get("grid_residual_mw_entity", "sensor.services_energy_charts_germany_residual_load")),
                    "renewable_pct": _fstate_snap(mg.get("renewable_share_entity", "sensor.services_energy_charts_germany_renewable_share")),
                    "co2_now": _fstate_snap(mg.get("co2_intensity_entity", "sensor.electricity_maps_co2_intensitat")),
                    "para14a_active": bool(self.controls.get("ems_para14a_active", False)),
                    "para14a_limit_w": float(self.controls.get("ems_para14a_limit_w", 4200.0)),
                    "price_today": price_info.get("hourly_today") or [],
                    "price_tomorrow": price_info.get("hourly_tomorrow") or [],
                    "current_price": price_info.get("current") or 0.25,
                    "pv_today_kwh": self.pv_data.get("hourly_today_kwh") or [],
                    "pv_tomorrow_kwh": self.pv_data.get("hourly_tomorrow_kwh") or [],
                    "pv_active_kwp": self.pv_data.get("active_kwp") or 3.8,
                }
                self.grid_data = compute_grid_state_profile(grid_cfg)
                self.grid_data["updated_at"] = datetime.now(timezone.utc).isoformat()

                # 1c) Coupled Electrical-Thermal Multi-Objective HiGHS LP MPC
                await self._run_optimizer_inner(ems_cfg, states, force_apply=force_apply)
                self._notify_listeners()
            except Exception:
                _LOGGER.exception("KI-EMS fast refresh failed")

    async def _run_optimizer_inner(self, ems_cfg: dict, states: dict, force_apply: bool = False) -> None:
        eng = self.engine_data
        sites = eng.get("sites") or {}
        es_site = sites.get("energiesystem") or {}
        go_site = sites.get("goethe") or {}
        price_info = eng.get("price_info") or {}

        def _fnum(eid: str, default: float) -> float:
            raw = (states.get(eid) or {}).get("state")
            if raw is None or str(raw).strip().lower() in ("", "unknown", "unavailable", "none"):
                return default
            try:
                return float(raw)
            except (ValueError, TypeError):
                return default

        pd_cap = float(es_site.get("capacity_kwh") or 15.42)
        pd_soc = float(es_site.get("soc") if es_site.get("soc") is not None else _fnum("sensor.solar_energiesystem_solix_power_dock_gesamtladestand", 50.0))
        ms_soc = _fnum("sensor.marstek_venuse_3_0_state_of_charge", float(go_site.get("soc") or 50.0))
        ms_cap = _fnum("sensor.marstek_venuse_3_0_rated_capacity", 5.12)

        load_sel = str(self.controls.get("ems_load_forecast_model", "Auto (Bester Backtest)"))
        load_source = "Statisches Profil" if load_sel == "Statisches Profil" else str(self.load_data.get("active_model_label") or "Statisches Profil")

        hp_all_cfg = cfg_get(ems_cfg, "heat_pumps", default={}) or {}
        hydronic_hps = []
        for hp_k, hp_v in hp_all_cfg.items():
            if not isinstance(hp_v, dict):
                continue
            ctrls = hp_v.get("controls") or {}
            if ctrls or str(hp_v.get("adapter", "")).lower() in ("modbus_sg_ready_or_eebus", "eebus", "modbus", "sg_ready", "luft_wasser"):
                hydronic_hps.append(
                    {
                        "id": hp_v.get("id", hp_k),
                        "name": hp_v.get("name", hp_k),
                        "adapter": hp_v.get("adapter", "modbus_sg_ready_or_eebus"),
                        "read_only": bool(ctrls.get("read_only", False)),
                        "sg_ready_entity": ctrls.get("sg_ready_entity"),
                        "flow_temp_entity": ctrls.get("flow_temp_entity"),
                        "buffer_boost_entity": ctrls.get("buffer_boost_entity"),
                        "available_entities": [
                            e for e in (ctrls.get("sg_ready_entity"), ctrls.get("flow_temp_entity"), ctrls.get("buffer_boost_entity"))
                            if e and e in states and str((states.get(e) or {}).get("state", "")).lower() not in ("unavailable", "unknown")
                        ],
                    }
                )

        device_controls = {
            "power_dock": cfg_get(ems_cfg, "batteries", "power_dock", "controls", default={}) or {},
            "marstek": cfg_get(ems_cfg, "batteries", "marstek_venus_e", "controls", default={}) or {},
            "wallbox": cfg_get(ems_cfg, "ev_chargers", "primary_wallbox", "controls", default={}) or {},
            "heat_pumps": {
                "klima_eg": cfg_get(ems_cfg, "heat_pumps", "klima_eg", "indoor_units", default=[]) or [],
                "klima_og": cfg_get(ems_cfg, "heat_pumps", "klima_og", "indoor_units", default=[]) or [],
            },
            "heat_pumps_hydronic": hydronic_hps,
        }

        cfg = {
            "cur_hour": datetime.now().hour,
            "mode": str(self.controls.get("ems_mode", "Netzdienlich (MPC)")),
            "grid_charge_ok": bool(self.controls.get("ems_grid_charge_enabled", True)),
            "ctrl_pd": bool(self.controls.get("ems_control_power_dock", True)),
            "ctrl_ms": bool(self.controls.get("ems_control_marstek", True)),
            "ctrl_wb": bool(self.controls.get("ems_control_wallbox", True)),
            "ctrl_hp_eg": bool(self.controls.get("ems_control_hp_eg", True)),
            "ctrl_hp_og": bool(self.controls.get("ems_control_hp_og", True)),
            "para14a_active": bool(self.controls.get("ems_para14a_active", False)),
            "para14a_limit_w": float(self.controls.get("ems_para14a_limit_w", 4200.0)),
            "grid_friendly_weight": float(self.controls.get("ems_grid_friendly_weight", 0.45)),
            "ev_target_kwh": float(self.controls.get("ems_ev_target_kwh", 0.0)),
            "ev_departure_hour": float(self.controls.get("ems_ev_departure_hour", 7.0)),
            "ev_max_power_w": float(self.controls.get("ems_ev_max_power_w", 7400.0)),
            "ev_plugged": bool(eng.get("ev_plugged", False)),
            "hp_hvac_mode": self.hp_data.get("active_hvac_mode") or "off",
            "hp_comfort_min_c": float(self.controls.get("ems_hp_comfort_min_c", 20.5)),
            "hp_comfort_max_c": float(self.controls.get("ems_hp_comfort_max_c", 23.0)),
            "hp_max_power_w": float(self.controls.get("ems_hp_max_power_w", 2600.0)),
            "hp_thermal_params": self.hp_data.get("thermal_params") or {},
            "eg_temp_in": eng.get("hp_eg_temp"),
            "og_temp_in": eng.get("hp_og_temp"),
            "hp_temp_out_today": self.hp_data.get("hourly_temp_out_today") or [],
            "hp_temp_out_tomorrow": self.hp_data.get("hourly_temp_out_tomorrow") or [],
            "hp_solar_kwm2_today": self.hp_data.get("hourly_solar_kwm2_today") or [],
            "hp_solar_kwm2_tomorrow": self.hp_data.get("hourly_solar_kwm2_tomorrow") or [],
            "hp_cop_today": self.hp_data.get("hourly_cop_today") or [],
            "hp_cop_tomorrow": self.hp_data.get("hourly_cop_tomorrow") or [],
            "price_today": price_info.get("hourly_today") or [],
            "price_tomorrow": price_info.get("hourly_tomorrow") or [],
            "current_price": price_info.get("current") or 0.25,
            "pv_today_kwh": self.pv_data.get("hourly_today_kwh") or [],
            "pv_tomorrow_kwh": self.pv_data.get("hourly_tomorrow_kwh") or [],
            "pv_es_today_kwh": self.pv_data.get("energiesystem_today_kwh") or [],
            "pv_es_tomorrow_kwh": self.pv_data.get("energiesystem_tomorrow_kwh") or [],
            "pv_go_today_kwh": self.pv_data.get("goethe_today_kwh") or [],
            "pv_go_tomorrow_kwh": self.pv_data.get("goethe_tomorrow_kwh") or [],
            "grid_stress_today": self.grid_data.get("hourly_stress_today") or [],
            "grid_stress_tomorrow": self.grid_data.get("hourly_stress_tomorrow") or [],
            "grid_co2_today": self.grid_data.get("hourly_co2_today") or [],
            "grid_co2_tomorrow": self.grid_data.get("hourly_co2_tomorrow") or [],
            "load_today_kwh": self.load_data.get("hourly_today_kwh") or [],
            "load_tomorrow_kwh": self.load_data.get("hourly_tomorrow_kwh") or [],
            "load_forecast_source": load_source,
            "live_home_w": float(eng.get("total_base_home_w") or eng.get("total_home_w") or 600.0),
            "daily_load_kwh": float(self.controls.get("ems_daily_load_kwh", 14.0)),
            "pd_cap_kwh": pd_cap,
            "ms_cap_kwh": ms_cap,
            "pd_soc": pd_soc,
            "ms_soc": ms_soc,
            "min_soc": float(self.controls.get("ems_min_soc", 15.0)),
            "max_grid_soc": float(self.controls.get("ems_max_grid_charge_soc", 85.0)),
            "eta_rt": float(self.controls.get("ems_roundtrip_efficiency", 0.85)),
            "wear_cost": float(self.controls.get("ems_battery_wear_cost", 0.03)),
            "price_threshold": float(self.controls.get("ems_price_threshold", 0.22)),
            "feed_in_tariff": float(self.controls.get("ems_feed_in_tariff", 0.08)),
            "pd_charge_w": float(self.controls.get("ems_power_dock_charge_w", 2400.0)),
            "ms_charge_w": float(self.controls.get("ems_marstek_charge_w", 1500.0)),
            "device_controls": device_controls,
        }

        res = await self.hass.async_add_executor_job(compute_dynamic_schedule, cfg)
        cur_slot = res.get("current_slot")
        if not cur_slot:
            return

        sig = res.get("signature", "")
        auto_ctrl = bool(self.controls.get("ems_auto_control", False))
        dry_run = bool(self.controls.get("ems_dry_run", True))
        dispatched = 0
        now_ts = time.time()
        should_apply = force_apply or (auto_ctrl and (sig != self._last_applied_sig or (now_ts - self._last_applied_at) > 900))
        if should_apply:
            dispatched = await self._dispatch_commands(
                res.get("pending_commands") or [],
                states,
                reason_prefix="Plan (Manuell)" if force_apply else "Auto-MPC",
            )
            self._last_applied_sig = sig
            self._last_applied_at = now_ts

        res["dry_run"] = dry_run
        res["auto_control"] = auto_ctrl
        res["dispatched_count"] = dispatched
        res["updated_at"] = datetime.now(timezone.utc).isoformat()
        self.optimizer_data = res

    async def _dispatch_commands(self, commands: list[dict], states: dict, reason_prefix: str = "Optimizer") -> int:
        dispatched = 0
        for cmd in commands:
            eid = cmd["entity_id"]
            dom = cmd["domain"]
            srv = cmd["service"]
            payload = cmd.get("payload") or {}
            st = states.get(eid) or {}
            cur_val = str(st.get("state", ""))
            cur_attrs = st.get("attributes") or {}

            if dom == "select" and cur_val == payload.get("option"):
                continue
            if dom == "switch" and ((srv == "turn_on" and cur_val == "on") or (srv == "turn_off" and cur_val == "off")):
                continue
            if dom == "climate" and srv == "set_hvac_mode" and cur_val == payload.get("hvac_mode"):
                continue
            if dom == "climate" and srv == "set_temperature":
                try:
                    cur_t = cur_attrs.get("temperature")
                    if cur_t is not None and abs(float(cur_t) - float(payload.get("temperature", 0))) < 0.1:
                        continue
                except (ValueError, TypeError):
                    pass
            if dom == "number" and cur_val not in ("", "unknown", "unavailable"):
                try:
                    if abs(float(cur_val) - float(payload.get("value", 0))) < 0.002:
                        continue
                except (ValueError, TypeError):
                    pass

            await self.async_execute_control(dom, srv, eid, payload, f"{reason_prefix}: {cmd.get('reason', '')}")
            dispatched += 1
        return dispatched

    async def async_execute_control(
        self, domain: str, service_name: str, entity_id: str | None, payload: dict | None = None, reason: str = "manual"
    ) -> None:
        """Safe control dispatcher strictly honoring switch.ems_dry_run."""
        dry_run = bool(self.controls.get("ems_dry_run", True))
        ts = datetime.now().strftime("%H:%M:%S")
        entry = {
            "time": ts,
            "domain": domain,
            "service": service_name,
            "entity_id": entity_id,
            "payload": payload or {},
            "reason": reason,
            "executed": False,
            "dry_run": dry_run,
        }
        if dry_run:
            _LOGGER.info("[KI-EMS DRY-RUN] Would call %s.%s on %s with %s (%s)", domain, service_name, entity_id, payload, reason)
            entry["status"] = "simulated (Dry-Run aktiv)"
        else:
            try:
                call_data = dict(payload or {})
                if entity_id:
                    call_data["entity_id"] = entity_id
                await self.hass.services.async_call(domain, service_name, call_data, blocking=False)
                entry["executed"] = True
                entry["status"] = "executed"
                _LOGGER.info("[KI-EMS LIVE] Executed %s.%s on %s", domain, service_name, entity_id)
            except Exception as exc:
                entry["status"] = f"error: {exc}"
                _LOGGER.error("[KI-EMS LIVE] Failed %s.%s on %s: %s", domain, service_name, entity_id, exc)

        self.action_log.append(entry)
        if len(self.action_log) > 30:
            del self.action_log[:-30]
        if self.engine_data:
            self.engine_data["action_log"] = self.action_log[-12:]
        self._notify_listeners()

    # ------------------------------------------------------------------
    # 2. Adaptive Multi-Array PV Forecast (30m)
    # ------------------------------------------------------------------
    async def async_refresh_pv(self) -> None:
        if self._pv_lock.locked():
            return
        async with self._pv_lock:
            try:
                ems_cfg = await self._load_yaml_config()
                cfg_arrays = cfg_get(ems_cfg, "pv_arrays", default=None)
                arrays = []
                if isinstance(cfg_arrays, list) and cfg_arrays:
                    for a in cfg_arrays:
                        kwp_k = a.get("kwp_key") or str(a.get("kwp_helper", "")).split(".")[-1]
                        en_k = a.get("enabled_key") or str(a.get("enabled_helper", "")).split(".")[-1]
                        arrays.append(
                            {
                                "id": a.get("id", "pv"),
                                "name": a.get("name", "PV"),
                                "system_id": a.get("system_id", "energiesystem"),
                                "target": a.get("target", ""),
                                "kwp": float(self.controls.get(kwp_k, a.get("default_kwp", 1.8))),
                                "tilt": float(a.get("tilt", 30.0)),
                                "azimuth": float(a.get("azimuth", 0.0)),
                                "enabled": bool(self.controls.get(en_k, a.get("default_enabled", True))),
                                "recorder_entities": list(a.get("recorder_entities") or []),
                            }
                        )
                else:
                    arrays = [
                        {"id": "east", "name": "PV Ost (30°)", "system_id": "goethe", "target": "Solarbank 2 / Marstek", "kwp": float(self.controls["ems_pv_east_kwp"]), "tilt": 30.0, "azimuth": -90.0, "enabled": bool(self.controls["ems_pv_east_enabled"]), "recorder_entities": ["sensor.solix_1_solarleistung", "sensor.solix_2_solarleistung"]},
                        {"id": "south", "name": "PV Süd-Fassade (90°)", "system_id": "energiesystem", "target": "Solarbank 4 #1 / Power Dock", "kwp": float(self.controls["ems_pv_south_kwp"]), "tilt": 90.0, "azimuth": 0.0, "enabled": bool(self.controls["ems_pv_south_enabled"]), "recorder_entities": ["sensor.solar_energiesystem_solix_power_dock_solarleistung_gesamt"]},
                        {"id": "west", "name": "PV West (30°)", "system_id": "energiesystem", "target": "Solarbank 4 #2 / Power Dock", "kwp": float(self.controls["ems_pv_west_kwp"]), "tilt": 30.0, "azimuth": 90.0, "enabled": bool(self.controls["ems_pv_west_enabled"]), "recorder_entities": []},
                    ]

                es_ids = [e for a in arrays if a["system_id"] == "energiesystem" for e in a["recorder_entities"]] or ["sensor.solar_energiesystem_solix_power_dock_solarleistung_gesamt"]
                go_ids = [e for a in arrays if a["system_id"] == "goethe" for e in a["recorder_entities"]] or ["sensor.solix_1_solarleistung", "sensor.solix_2_solarleistung"]

                now_local = datetime.now(TZ)
                end_dt = now_local.replace(minute=0, second=0, microsecond=0) + timedelta(hours=1)
                start_dt = (end_dt - timedelta(days=60)).replace(hour=0, minute=0, second=0, microsecond=0)

                meteo_task = self.hass.async_add_executor_job(fetch_pv_open_meteo, self.latitude, self.longitude, arrays, 60)
                rec_task = async_fetch_statistics(self.hass, start_dt, end_dt, es_ids + go_ids, period="hour")
                meteo_by_id, raw_stats = await asyncio.gather(meteo_task, rec_task)

                pv_hist = parse_pv_recorder_stats(raw_stats, es_ids, go_ids)
                model_mode = str(self.controls.get("ems_pv_forecast_model", "Auto (Adaptiv + GTI)"))
                fc = await self.hass.async_add_executor_job(
                    compute_adaptive_multi_array_forecast,
                    {"meteo": meteo_by_id, "pv_hist": pv_hist},
                    arrays,
                    now_local.strftime("%Y-%m-%d"),
                    (now_local + timedelta(days=1)).strftime("%Y-%m-%d"),
                    now_local.hour,
                    model_mode,
                )

                tot = fc["total"]
                es = fc["energiesystem"]
                go = fc["goethe"]
                arr_summary = {
                    k: {
                        "name": v["name"],
                        "system_id": v["system_id"],
                        "target": v["target"],
                        "kwp": v["kwp"],
                        "tilt": v["tilt"],
                        "azimuth": v["azimuth"],
                        "enabled": v["enabled"],
                        "model_used": v["model_used"],
                        "today_kwh": v["today_kwh"],
                        "gti_today_kwh": v["gti_today_kwh"],
                        "remaining_today_kwh": v["remaining_today_kwh"],
                        "tomorrow_kwh": v["tomorrow_kwh"],
                        "current_w": v["current_w"],
                        "backtest": v["backtest"],
                    }
                    for k, v in fc["arrays"].items()
                }
                self.pv_data = {
                    "today_total": tot["today_total"],
                    "tomorrow_total": tot["tomorrow_total"],
                    "remaining_today": tot["remaining_today"],
                    "hourly_today_w": tot["today_w"],
                    "hourly_today_kwh": tot["today_kwh"],
                    "hourly_tomorrow_w": tot["tomorrow_w"],
                    "hourly_tomorrow_kwh": tot["tomorrow_kwh"],
                    "p10_today_kwh": fc["p10_today_kwh"],
                    "p90_today_kwh": fc["p90_today_kwh"],
                    "p10_tomorrow_kwh": fc["p10_tomorrow_kwh"],
                    "p90_tomorrow_kwh": fc["p90_tomorrow_kwh"],
                    "energiesystem_today_kwh": es["today_kwh"],
                    "energiesystem_tomorrow_kwh": es["tomorrow_kwh"],
                    "goethe_today_kwh": go["today_kwh"],
                    "goethe_tomorrow_kwh": go["tomorrow_kwh"],
                    "cloud_today": fc["cloud_today"],
                    "cloud_tomorrow": fc["cloud_tomorrow"],
                    "active_kwp": fc["active_kwp"],
                    "installed_kwp": fc["installed_kwp"],
                    "arrays": arr_summary,
                    "model_mode": model_mode,
                    "active_model_label": fc["active_model_label"],
                    "backtest": fc["backtest"],
                    "source": f"{fc['active_model_label']} ({len(arrays)} Anlagen)",
                    "updated_at": datetime.now(timezone.utc).isoformat(),
                }
                _LOGGER.info("KI-EMS PV forecast updated: [%s] today=%.2f kWh", fc["active_model_label"], tot["today_total"])
                self._notify_listeners()
            except Exception:
                _LOGGER.exception("KI-EMS PV forecast refresh failed")

    # ------------------------------------------------------------------
    # 3. AI Household Load Forecast (6h)
    # ------------------------------------------------------------------
    async def async_train_load(self) -> None:
        if self._load_lock.locked():
            return
        async with self._load_lock:
            try:
                ems_cfg = await self._load_yaml_config()
                mapping = cfg_get(ems_cfg, "recorder_load_mapping", default={}) or {}
                stat_ids, cfg_map = get_load_stat_ids(mapping)

                now_local = datetime.now(TZ)
                end_dt = now_local.replace(minute=0, second=0, microsecond=0) + timedelta(hours=1)
                start_dt = (end_dt - timedelta(days=120)).replace(hour=0, minute=0, second=0, microsecond=0)

                raw_stats = await async_fetch_statistics(self.hass, start_dt, end_dt, stat_ids, period="hour")
                hist = await self.hass.async_add_executor_job(parse_load_recorder_stats, raw_stats, start_dt, end_dt, cfg_map)
                res = await self.hass.async_add_executor_job(train_and_forecast_ai, hist)
                if res.get("error"):
                    _LOGGER.warning("KI-EMS load forecast warning: %s", res["error"])
                    return
                self.load_raw_res = res
                self._republish_load_selection()
                _LOGGER.info(
                    "KI-EMS load forecast trained: days=%s winner=%s today=%.2f kWh",
                    res.get("complete_days"),
                    res.get("winner"),
                    self.load_data.get("today_total", 0.0),
                )
            except Exception:
                _LOGGER.exception("KI-EMS load forecast training failed")

    def _republish_load_selection(self) -> None:
        res = self.load_raw_res
        if not res:
            return
        selection = str(self.controls.get("ems_load_forecast_model", "Auto (Bester Backtest)"))
        active_key, t_fc, t_p10, t_p90, m_fc, m_p10, m_p90 = select_active_series(res, selection)
        cur_hour = datetime.now().hour
        model_label = {
            "neural": f"KI-Modell (MLP {res['context_days']}d)",
            "seasonal": "Saisonale Baseline (56d)",
            "static": "Statisches Profil",
        }.get(active_key, active_key)

        self.load_data = {
            "today_total": round(sum(t_fc), 2) if t_fc else 0.0,
            "tomorrow_total": round(sum(m_fc), 2) if m_fc else 0.0,
            "remaining_today": round(sum(t_fc[cur_hour:]), 2) if cur_hour < len(t_fc) else 0.0,
            "active_model": active_key,
            "active_model_label": model_label,
            "winner_model": res["winner"],
            "selection": selection,
            "context_days": res["context_days"],
            "complete_days": res["complete_days"],
            "sample_days": res["sample_days"],
            "observed_hours": res["observed_hours"],
            "neural_available": res["neural_available"],
            "hourly_today_kwh": t_fc,
            "p10_today_kwh": t_p10,
            "p90_today_kwh": t_p90,
            "hourly_tomorrow_kwh": m_fc,
            "p10_tomorrow_kwh": m_p10,
            "p90_tomorrow_kwh": m_p90,
            "neural_today_kwh": res["neural_today_kwh"],
            "seasonal_today_kwh": res["seasonal_today_kwh"],
            "neural_tomorrow_kwh": res["neural_tomorrow_kwh"],
            "seasonal_tomorrow_kwh": res["seasonal_tomorrow_kwh"],
            "neural_metrics": res["neural_metrics"],
            "seasonal_metrics": res["seasonal_metrics"],
            "backtest_days": res["backtest_days"],
            "updated_at": datetime.now(timezone.utc).isoformat(),
        }
        self._notify_listeners()

    # ------------------------------------------------------------------
    # 4. Heat Pump COP & 1R1C Thermal Forecast (30m)
    # ------------------------------------------------------------------
    async def async_refresh_hp(self) -> None:
        if self._hp_lock.locked():
            return
        async with self._hp_lock:
            try:
                ems_cfg = await self._load_yaml_config()
                hp_cfg = cfg_get(ems_cfg, "heat_pumps", default={}) or {}
                eg_cfg = hp_cfg.get("klima_eg") or {}
                og_cfg = hp_cfg.get("klima_og") or {}
                power_entities = {
                    "eg": cfg_get(eg_cfg, "telemetry", "power_w", default="sensor.shellyproem50_441d6474f708_energy_meter_0_leistung"),
                    "og": cfg_get(og_cfg, "telemetry", "power_w", default="sensor.shellyproem50_ece334f783e4_energy_meter_0_leistung"),
                }
                now_local = datetime.now(TZ)
                end_dt = now_local.replace(minute=0, second=0, microsecond=0) + timedelta(hours=1)
                start_dt = (end_dt - timedelta(days=60)).replace(hour=0, minute=0, second=0, microsecond=0)

                meteo_task = self.hass.async_add_executor_job(fetch_hp_open_meteo, self.latitude, self.longitude, 60)
                rec_task = async_fetch_statistics(self.hass, start_dt, end_dt, list(power_entities.values()), period="hour")
                meteo_raw, raw_stats = await asyncio.gather(meteo_task, rec_task)

                hist = parse_hp_recorder_stats(raw_stats, power_entities)
                cfg = {
                    "today_str": now_local.strftime("%Y-%m-%d"),
                    "tomorrow_str": (now_local + timedelta(days=1)).strftime("%Y-%m-%d"),
                    "cur_hour": now_local.hour,
                    "season_mode": str(self.controls.get("ems_hp_season_mode", "Heizen (Winter)")),
                    "forecast_model": str(self.controls.get("ems_hp_forecast_model", "Auto (Bester Backtest)")),
                    "comfort_min_c": float(self.controls.get("ems_hp_comfort_min_c", 20.5)),
                    "comfort_max_c": float(self.controls.get("ems_hp_comfort_max_c", 23.0)),
                    "eg_temp_in": self.engine_data.get("hp_eg_temp"),
                    "og_temp_in": self.engine_data.get("hp_og_temp"),
                    "live_temp_out": self.engine_data.get("hp_avg_out"),
                    "eg_c_kwh_k": float(eg_cfg.get("thermal_capacity_kwh_k", 2.8)),
                    "eg_ua_kw_k": float(eg_cfg.get("thermal_loss_kw_k", 0.065)),
                    "eg_gsol": float(eg_cfg.get("solar_gain_factor", 0.24)),
                    "eg_qint_share": float(eg_cfg.get("internal_gain_share", 0.42)),
                    "eg_qocc_kw": float(eg_cfg.get("occupancy_gain_kw", 0.12)),
                    "og_c_kwh_k": float(og_cfg.get("thermal_capacity_kwh_k", 2.4)),
                    "og_ua_kw_k": float(og_cfg.get("thermal_loss_kw_k", 0.060)),
                    "og_gsol": float(og_cfg.get("solar_gain_factor", 0.28)),
                    "og_qint_share": float(og_cfg.get("internal_gain_share", 0.30)),
                    "og_qocc_kw": float(og_cfg.get("occupancy_gain_kw", 0.08)),
                    "load_today_kwh": self.load_data.get("hourly_today_kwh") or [],
                    "load_tomorrow_kwh": self.load_data.get("hourly_tomorrow_kwh") or [],
                }
                res = await self.hass.async_add_executor_job(compute_hp_thermal_forecast, meteo_raw, hist, cfg)
                res["updated_at"] = datetime.now(timezone.utc).isoformat()
                self.hp_data = res
                _LOGGER.info(
                    "KI-EMS HP forecast updated: mode=%s COP=%.2f el_today=%.2f kWh",
                    res["active_hvac_mode"],
                    res["current_cop"],
                    res["today_elec_kwh"],
                )
                self._notify_listeners()
            except Exception:
                _LOGGER.exception("KI-EMS HP forecast refresh failed")

    # ------------------------------------------------------------------
    # 5. History Service (Native Local Recorder + Optional Historical Forecasts)
    # ------------------------------------------------------------------
    async def async_fetch_history(
        self, period: str = "day", date_str: str = "", system_id: str = "total", include_forecasts: bool = False
    ) -> dict[str, Any]:
        ems_cfg = await self._load_yaml_config()
        win = build_query_window(str(period or "day"), str(date_str or ""))
        spec = system_sensor_spec(str(system_id or "total"), ems_cfg)
        start_dt = datetime.fromisoformat(win["start_iso"])
        end_dt = datetime.fromisoformat(win["end_iso"])

        raw_stats = await async_fetch_statistics(self.hass, start_dt, end_dt, spec["all_ids"], period=win["rec_period"])
        price_info = self.engine_data.get("price_info") or {}
        import_price = float(price_info.get("current") or 0.30)
        export_price = float(self.controls.get("ems_feed_in_tariff", 0.08))

        pv_fc_map: dict = {}
        load_fc_map: dict = {}
        if bool(include_forecasts):
            cfg_arrays = cfg_get(ems_cfg, "pv_arrays", default=None)
            if isinstance(cfg_arrays, list) and cfg_arrays:
                all_arrays = []
                for a in cfg_arrays:
                    kwp_k = a.get("kwp_key") or str(a.get("kwp_helper", "")).split(".")[-1]
                    en_k = a.get("enabled_key") or str(a.get("enabled_helper", "")).split(".")[-1]
                    all_arrays.append(
                        {
                            "id": a.get("id", "pv"),
                            "system_id": a.get("system_id", "energiesystem"),
                            "kwp": float(self.controls.get(kwp_k, a.get("default_kwp", 1.8))),
                            "tilt": float(a.get("tilt", 30.0)),
                            "azimuth": float(a.get("azimuth", 0.0)),
                            "enabled": bool(self.controls.get(en_k, a.get("default_enabled", True))),
                        }
                    )
            else:
                all_arrays = [
                    {"id": "east", "system_id": "goethe", "kwp": float(self.controls["ems_pv_east_kwp"]), "tilt": 30.0, "azimuth": -90.0, "enabled": bool(self.controls["ems_pv_east_enabled"])},
                    {"id": "south", "system_id": "energiesystem", "kwp": float(self.controls["ems_pv_south_kwp"]), "tilt": 90.0, "azimuth": 0.0, "enabled": bool(self.controls["ems_pv_south_enabled"])},
                    {"id": "west", "system_id": "energiesystem", "kwp": float(self.controls["ems_pv_west_kwp"]), "tilt": 30.0, "azimuth": 90.0, "enabled": bool(self.controls["ems_pv_west_enabled"])},
                ]
            sys_str = str(system_id)
            if sys_str == "energiesystem":
                target_arrays = [a for a in all_arrays if a["system_id"] == "energiesystem"]
                live_pv_today = self.pv_data.get("energiesystem_today_kwh") or []
            elif sys_str == "goethe":
                target_arrays = [a for a in all_arrays if a["system_id"] == "goethe"]
                live_pv_today = self.pv_data.get("goethe_today_kwh") or []
            else:
                target_arrays = all_arrays
                live_pv_today = self.pv_data.get("hourly_today_kwh") or []

            try:
                pv_fc_map = await self.hass.async_add_executor_job(
                    fetch_historical_pv_forecast, win, self.latitude, self.longitude, target_arrays, live_pv_today
                )
            except Exception as exc:
                _LOGGER.warning("KI-EMS historical PV forecast failed: %s", exc)

            try:
                live_load_today = (self.load_data.get("hourly_today_kwh") or []) if sys_str == "total" else []
                start_d = date.fromisoformat(win["start_date_iso"])
                last_d = date.fromisoformat(win["last_date_iso"])
                today_d = date.fromisoformat(win["today_iso"])
                if win["period"] == "day" and start_d == today_d and len(live_load_today) >= 24:
                    load_fc_map = {(start_d.year, start_d.month, start_d.day, h): float(live_load_today[h]) for h in range(24)}
                else:
                    h_start = datetime(start_d.year, start_d.month, start_d.day, 0, 0, 0, tzinfo=TZ) - timedelta(days=56)
                    h_end_d = min(last_d, today_d) + timedelta(days=1)
                    h_end = datetime(h_end_d.year, h_end_d.month, h_end_d.day, 0, 0, 0, tzinfo=TZ)
                    rec_p = "hour" if win["period"] == "day" else "day"
                    raw_lb = await async_fetch_statistics(self.hass, h_start, h_end, spec["all_ids"], period=rec_p)
                    load_fc_map = await self.hass.async_add_executor_job(
                        compute_historical_load_forecast_from_raw, raw_lb, spec, win, live_load_today
                    )
            except Exception as exc:
                _LOGGER.warning("KI-EMS historical load forecast failed: %s", exc)

        agg = aggregate_statistics(raw_stats, spec, win, import_price, export_price, pv_fc_map, load_fc_map)
        return {
            "source": "native_recorder",
            "error": None,
            "period": win["period"],
            "anchor_date": win["anchor_iso"],
            "range_label": win["range_label"],
            "system_id": str(system_id),
            "include_forecasts": bool(include_forecasts),
            "has_data": agg["has_data"],
            "points": agg["points"],
            "summary": agg["summary"],
        }
