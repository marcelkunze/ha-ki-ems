"""KI-EMS Energiemanagement — Native Home Assistant Custom Integration (HACS)."""

from __future__ import annotations

import logging
from pathlib import Path
from typing import Any

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant, ServiceCall, SupportsResponse
from homeassistant.helpers import entity_registry as er

from .const import (
    DOMAIN,
    NUMBER_DEFS,
    PANEL_ICON,
    PANEL_TITLE,
    PANEL_URL_PATH,
    SELECT_DEFS,
    STATIC_URL_PATH,
    SWITCH_DEFS,
    VERSION,
)
from .coordinator import KiEmsCoordinator
from .sensor import SENSOR_SPECS

_LOGGER = logging.getLogger(__name__)
PLATFORMS: list[Platform] = [Platform.SWITCH, Platform.SELECT, Platform.NUMBER, Platform.SENSOR]


def _migrate_entity_ids(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Ensure all ki_ems entities use canonical English entity_ids (migrates v1.2.0 installs)."""
    ent_reg = er.async_get(hass)
    desired: dict[tuple[str, str], str] = {}
    for k in SWITCH_DEFS:
        desired[("switch", f"{DOMAIN}_{k}")] = f"switch.{k}"
    for k in SELECT_DEFS:
        desired[("select", f"{DOMAIN}_{k}")] = f"select.{k}"
    for k in NUMBER_DEFS:
        desired[("number", f"{DOMAIN}_{k}")] = f"number.{k}"
    for spec in SENSOR_SPECS:
        desired[("sensor", f"{DOMAIN}_{spec.key}")] = f"sensor.{spec.key}"

    migrated = 0
    for (platform_domain, unique_id), target_eid in desired.items():
        existing_eid = ent_reg.async_get_entity_id(platform_domain, DOMAIN, unique_id)
        if existing_eid and existing_eid != target_eid and not ent_reg.async_get(target_eid):
            try:
                ent_reg.async_update_entity(existing_eid, new_entity_id=target_eid)
                migrated += 1
            except Exception as exc:
                _LOGGER.warning("Could not migrate %s -> %s: %s", existing_eid, target_eid, exc)
    if migrated:
        _LOGGER.info("KI-EMS migrated %d entity IDs to canonical ems_* format", migrated)


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up KI-EMS from a config entry (HACS / UI install)."""
    hass.data.setdefault(DOMAIN, {})

    # 0. Migrate any v1.2.0 localized entity IDs to canonical ems_* IDs before forwarding platforms
    _migrate_entity_ids(hass, entry)

    coord = KiEmsCoordinator(hass, entry)
    hass.data[DOMAIN][entry.entry_id] = coord

    # 1. Register static JS bundle & sidebar panel (/ems) automatically (zero YAML needed!)
    www_dir = Path(__file__).resolve().parent / "www"
    if not hass.data[DOMAIN].get("_panel_registered"):
        try:
            await hass.http.async_register_static_paths(
                [StaticPathConfig(STATIC_URL_PATH, str(www_dir), cache_headers=False)]
            )
            await panel_custom.async_register_panel(
                hass,
                webcomponent_name="ems-panel",
                frontend_url_path=PANEL_URL_PATH,
                sidebar_title=PANEL_TITLE,
                sidebar_icon=PANEL_ICON,
                module_url=f"{STATIC_URL_PATH}/ems-panel.js?v={VERSION}",
                require_admin=False,
            )
            hass.data[DOMAIN]["_panel_registered"] = True
            _LOGGER.info("KI-EMS sidebar panel registered at /%s", PANEL_URL_PATH)
        except Exception as exc:
            _LOGGER.warning("KI-EMS panel registration skipped (already registered?): %s", exc)

    # 2. Forward native entity platforms (Switch, Select, Number, Sensor)
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)

    # 3. Register ki_ems.* services
    _register_services(hass)

    # 4. Start coordinator background loops & initial calculation
    await coord.async_start()

    entry.async_on_unload(entry.add_update_listener(_async_reload_entry))
    return True


async def _async_reload_entry(hass: HomeAssistant, entry: ConfigEntry) -> None:
    await hass.config_entries.async_reload(entry.entry_id)


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload a KI-EMS config entry cleanly."""
    coord: KiEmsCoordinator | None = hass.data.get(DOMAIN, {}).get(entry.entry_id)
    if coord:
        await coord.async_stop()

    unload_ok = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unload_ok:
        hass.data[DOMAIN].pop(entry.entry_id, None)
        remaining = [k for k in hass.data[DOMAIN] if not str(k).startswith("_")]
        if not remaining and hass.data[DOMAIN].get("_panel_registered"):
            try:
                frontend.async_remove_panel(hass, PANEL_URL_PATH)
                hass.data[DOMAIN]["_panel_registered"] = False
            except Exception:
                pass
    return unload_ok


def _get_active_coord(hass: HomeAssistant) -> KiEmsCoordinator | None:
    for k, v in (hass.data.get(DOMAIN) or {}).items():
        if not str(k).startswith("_") and isinstance(v, KiEmsCoordinator):
            return v
    return None


def _register_services(hass: HomeAssistant) -> None:
    if hass.data[DOMAIN].get("_services_registered"):
        return

    async def _srv_recalc(call: ServiceCall) -> None:
        if c := _get_active_coord(hass):
            await c.async_refresh_fast(force_apply=False)

    async def _srv_apply_now(call: ServiceCall) -> None:
        if c := _get_active_coord(hass):
            await c.async_refresh_fast(force_apply=True)

    async def _srv_pv(call: ServiceCall) -> None:
        if c := _get_active_coord(hass):
            await c.async_refresh_pv()
            await c.async_refresh_fast()

    async def _srv_load(call: ServiceCall) -> None:
        if c := _get_active_coord(hass):
            await c.async_train_load()
            await c.async_refresh_fast()

    async def _srv_hp(call: ServiceCall) -> None:
        if c := _get_active_coord(hass):
            await c.async_refresh_hp()
            await c.async_refresh_fast()

    async def _srv_history(call: ServiceCall) -> dict[str, Any]:
        c = _get_active_coord(hass)
        if not c:
            return {"error": "KI-EMS coordinator not ready", "points": [], "summary": {}}
        return await c.async_fetch_history(
            period=str(call.data.get("period", "day")),
            date_str=str(call.data.get("date", "")),
            system_id=str(call.data.get("system_id", "total")),
            include_forecasts=bool(call.data.get("include_forecasts", False)),
        )

    async def _srv_exec(call: ServiceCall) -> None:
        if c := _get_active_coord(hass):
            await c.async_execute_control(
                domain=str(call.data.get("domain", "")),
                service_name=str(call.data.get("service_name", "")),
                entity_id=call.data.get("entity_id"),
                payload=call.data.get("payload") or {},
                reason=str(call.data.get("reason", "manual")),
            )

    hass.services.async_register(DOMAIN, "recalculate", _srv_recalc)
    hass.services.async_register(DOMAIN, "recalculate_plan", _srv_recalc)
    hass.services.async_register(DOMAIN, "apply_plan_now", _srv_apply_now)
    hass.services.async_register(DOMAIN, "refresh_grid_state", _srv_recalc)
    hass.services.async_register(DOMAIN, "refresh_pv_forecast", _srv_pv)
    hass.services.async_register(DOMAIN, "train_load_forecast", _srv_load)
    hass.services.async_register(DOMAIN, "refresh_hp_model", _srv_hp)
    hass.services.async_register(DOMAIN, "execute_control", _srv_exec)
    hass.services.async_register(
        DOMAIN,
        "fetch_history",
        _srv_history,
        supports_response=SupportsResponse.OPTIONAL,
    )
    hass.data[DOMAIN]["_services_registered"] = True
