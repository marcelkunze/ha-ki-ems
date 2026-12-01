"""Native Home Assistant Sensors for KI-EMS (with automatic Recorder exclusion for large JSON attributes)."""

from __future__ import annotations

from dataclasses import dataclass
from typing import Any, Callable

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity, SensorStateClass
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import PERCENTAGE, UnitOfEnergy, UnitOfPower
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import DOMAIN
from .coordinator import KiEmsCoordinator


@dataclass(frozen=True)
class KiEmsSensorSpec:
    key: str
    name: str
    value_fn: Callable[[KiEmsCoordinator], Any]
    attrs_fn: Callable[[KiEmsCoordinator], dict[str, Any]] | None = None
    unit: str | None = None
    device_class: SensorDeviceClass | None = None
    state_class: SensorStateClass | None = None
    icon: str | None = None
    exclude_all_attrs: bool = False


def _strategy_attrs(c: KiEmsCoordinator) -> dict[str, Any]:
    e = c.engine_data
    st = e.get("strategy") or {}
    return {
        "title": st.get("title"),
        "reason": st.get("reason"),
        "recommended_action": st.get("recommended_action"),
        "target_charge_w": st.get("target_charge_w", 0),
        "mode": st.get("mode", c.controls.get("ems_mode")),
        "dry_run": bool(c.controls.get("ems_dry_run", True)),
        "auto_control": bool(c.controls.get("ems_auto_control", False)),
        "site_name": e.get("site_name", c.site_name),
        "config_schema_version": e.get("config_schema_version", "1.0"),
        "upstream_dedup_active": e.get("upstream_dedup_active", False),
        "sites": e.get("sites") or {},
        "devices": e.get("devices") or [],
        "alerts": e.get("alerts") or [],
        "weather": e.get("weather_info"),
        "action_log": e.get("action_log") or [],
        "updated_at": e.get("updated_at"),
    }


def _optimizer_attrs(c: KiEmsCoordinator) -> dict[str, Any]:
    o = c.optimizer_data
    cur = o.get("current_slot") or {}
    return {
        "mode": o.get("mode", c.controls.get("ems_mode")),
        "solver": (o.get("summary") or {}).get("solver", "HiGHS LP"),
        "dry_run": o.get("dry_run", True),
        "auto_control": o.get("auto_control", False),
        "dispatched_count": o.get("dispatched_count", 0),
        "current_slot": cur,
        "summary": o.get("summary") or {},
        "pending_commands": o.get("pending_commands") or [],
        "schedule": o.get("schedule") or [],
        "updated_at": o.get("updated_at"),
    }


def _price_attrs(c: KiEmsCoordinator) -> dict[str, Any]:
    p = (c.engine_data.get("price_info") or {})
    return {
        "hourly_today": p.get("hourly_today") or [],
        "hourly_tomorrow": p.get("hourly_tomorrow") or [],
        "min": p.get("min"),
        "max": p.get("max"),
        "avg": p.get("avg"),
        "threshold": c.engine_data.get("price_threshold", 0.22),
        "feed_in_tariff": c.engine_data.get("feed_in_tariff", 0.08),
        "low_price": p.get("low_price", False),
        "cheapest_hours": p.get("cheapest_hours") or [],
        "peak_hours": p.get("peak_hours") or [],
        "current_hour": p.get("current_hour"),
    }


def _ev_status_attrs(c: KiEmsCoordinator) -> dict[str, Any]:
    ev = c.engine_data.get("ev_charger") or {}
    return {
        "cable_connected": bool(c.engine_data.get("ev_plugged", False)),
        "session_kwh": ev.get("session_kwh", 0.0),
        "total_kwh": ev.get("total_kwh", 0.0),
        "max_current_a": ev.get("max_current_a", 16),
        "charging_mode": ev.get("charging_mode", "stop_charge"),
        "solar_mode": ev.get("solar_mode", "solar_grid"),
        "ocpp_status": ev.get("ocpp_status", "unknown"),
        "phase_mode": ev.get("phase_mode", "automatic"),
        "online": ev.get("online", False),
    }


def _hp_status_attrs(c: KiEmsCoordinator) -> dict[str, Any]:
    e = c.engine_data
    return {
        "total_power_w": e.get("hp_total_w", 0.0),
        "eg_power_w": e.get("hp_eg_w", 0.0),
        "og_power_w": e.get("hp_og_w", 0.0),
        "eg_temp_in": e.get("hp_eg_temp"),
        "og_temp_in": e.get("hp_og_temp"),
        "outdoor_temp": e.get("hp_avg_out"),
        "cop_est": e.get("hp_avg_cop"),
        "zones": e.get("hp_zones") or [],
    }


SENSOR_SPECS: tuple[KiEmsSensorSpec, ...] = (
    # ---- Core Real-Time Power & Energy Totals ----
    KiEmsSensorSpec("ems_total_pv_power", "EMS PV-Leistung Gesamt", lambda c: c.engine_data.get("total_pv_w", 0.0), unit=UnitOfPower.WATT, device_class=SensorDeviceClass.POWER, state_class=SensorStateClass.MEASUREMENT, icon="mdi:solar-power"),
    KiEmsSensorSpec("ems_total_home_power", "EMS Gesamtverbrauch (inkl. WP & EV)", lambda c: c.engine_data.get("total_home_w", 0.0), unit=UnitOfPower.WATT, device_class=SensorDeviceClass.POWER, state_class=SensorStateClass.MEASUREMENT, icon="mdi:home-lightning-bolt"),
    KiEmsSensorSpec("ems_base_home_power", "EMS Hauslast (ohne WP & EV)", lambda c: c.engine_data.get("total_base_home_w", 0.0), unit=UnitOfPower.WATT, device_class=SensorDeviceClass.POWER, state_class=SensorStateClass.MEASUREMENT, icon="mdi:home-outline"),
    KiEmsSensorSpec("ems_total_grid_power", "EMS Netzleistung Gesamt", lambda c: c.engine_data.get("total_grid_w", 0.0), unit=UnitOfPower.WATT, device_class=SensorDeviceClass.POWER, state_class=SensorStateClass.MEASUREMENT, icon="mdi:transmission-tower"),
    KiEmsSensorSpec("ems_total_battery_power", "EMS Batterieleistung Gesamt", lambda c: c.engine_data.get("total_bat_w", 0.0), unit=UnitOfPower.WATT, device_class=SensorDeviceClass.POWER, state_class=SensorStateClass.MEASUREMENT, icon="mdi:battery-charging"),
    KiEmsSensorSpec("ems_total_battery_soc", "EMS Ladestand Gesamt", lambda c: c.engine_data.get("total_soc", 0.0), unit=PERCENTAGE, device_class=SensorDeviceClass.BATTERY, state_class=SensorStateClass.MEASUREMENT, icon="mdi:battery-high"),
    KiEmsSensorSpec("ems_total_capacity_kwh", "EMS Speicherkapazität Gesamt", lambda c: c.engine_data.get("total_cap", 0.0), unit=UnitOfEnergy.KILO_WATT_HOUR, device_class=SensorDeviceClass.ENERGY_STORAGE, state_class=SensorStateClass.MEASUREMENT, icon="mdi:battery-sync"),
    KiEmsSensorSpec("ems_autarky_pct", "EMS Autarkiegrad", lambda c: c.engine_data.get("autarky_pct", 0.0), unit=PERCENTAGE, state_class=SensorStateClass.MEASUREMENT, icon="mdi:shield-sun"),
    KiEmsSensorSpec("ems_self_consumption_pct", "EMS Eigenverbrauchsquote", lambda c: c.engine_data.get("self_cons_pct", 0.0), unit=PERCENTAGE, state_class=SensorStateClass.MEASUREMENT, icon="mdi:solar-power-variant"),
    # ---- Site Breakdowns ----
    KiEmsSensorSpec("ems_energiesystem_pv_power", "EMS Energiesystem PV", lambda c: c.engine_data.get("es_pv_w", 0.0), unit=UnitOfPower.WATT, device_class=SensorDeviceClass.POWER, state_class=SensorStateClass.MEASUREMENT),
    KiEmsSensorSpec("ems_energiesystem_home_power", "EMS Energiesystem Haus", lambda c: c.engine_data.get("es_home_w", 0.0), unit=UnitOfPower.WATT, device_class=SensorDeviceClass.POWER, state_class=SensorStateClass.MEASUREMENT),
    KiEmsSensorSpec("ems_energiesystem_grid_power", "EMS Energiesystem Netz", lambda c: c.engine_data.get("es_grid_w", 0.0), unit=UnitOfPower.WATT, device_class=SensorDeviceClass.POWER, state_class=SensorStateClass.MEASUREMENT),
    KiEmsSensorSpec("ems_energiesystem_battery_power", "EMS Energiesystem Akku", lambda c: c.engine_data.get("es_bat_w", 0.0), unit=UnitOfPower.WATT, device_class=SensorDeviceClass.POWER, state_class=SensorStateClass.MEASUREMENT),
    KiEmsSensorSpec("ems_energiesystem_battery_soc", "EMS Energiesystem SoC", lambda c: c.engine_data.get("es_soc", 0.0), unit=PERCENTAGE, device_class=SensorDeviceClass.BATTERY, state_class=SensorStateClass.MEASUREMENT),
    KiEmsSensorSpec("ems_goethe_pv_power", "EMS Goethe PV", lambda c: c.engine_data.get("goethe_pv_w", 0.0), unit=UnitOfPower.WATT, device_class=SensorDeviceClass.POWER, state_class=SensorStateClass.MEASUREMENT),
    KiEmsSensorSpec("ems_goethe_home_power", "EMS Goethe Haus", lambda c: c.engine_data.get("goethe_home_w", 0.0), unit=UnitOfPower.WATT, device_class=SensorDeviceClass.POWER, state_class=SensorStateClass.MEASUREMENT),
    KiEmsSensorSpec("ems_goethe_grid_power", "EMS Goethe Netz", lambda c: c.engine_data.get("goethe_grid_w", 0.0), unit=UnitOfPower.WATT, device_class=SensorDeviceClass.POWER, state_class=SensorStateClass.MEASUREMENT),
    KiEmsSensorSpec("ems_goethe_battery_power", "EMS Goethe Akku", lambda c: c.engine_data.get("goethe_bat_w", 0.0), unit=UnitOfPower.WATT, device_class=SensorDeviceClass.POWER, state_class=SensorStateClass.MEASUREMENT),
    KiEmsSensorSpec("ems_goethe_battery_soc", "EMS Goethe SoC", lambda c: c.engine_data.get("goethe_soc", 0.0), unit=PERCENTAGE, device_class=SensorDeviceClass.BATTERY, state_class=SensorStateClass.MEASUREMENT),
    # ---- Wallbox & Heat Pumps ----
    KiEmsSensorSpec("ems_ev_power", "EMS Wallbox Ladeleistung", lambda c: c.engine_data.get("ev_power_w", 0.0), unit=UnitOfPower.WATT, device_class=SensorDeviceClass.POWER, state_class=SensorStateClass.MEASUREMENT, icon="mdi:ev-station"),
    KiEmsSensorSpec("ems_ev_status", "EMS Wallbox Status", lambda c: c.engine_data.get("ev_status_str", "offline"), attrs_fn=_ev_status_attrs, icon="mdi:car-electric"),
    KiEmsSensorSpec("ems_hp_power", "EMS Wärmepumpen Leistung Gesamt", lambda c: c.engine_data.get("hp_total_w", 0.0), unit=UnitOfPower.WATT, device_class=SensorDeviceClass.POWER, state_class=SensorStateClass.MEASUREMENT, icon="mdi:heat-pump"),
    KiEmsSensorSpec("ems_hp_eg_power", "EMS Klima EG Leistung", lambda c: c.engine_data.get("hp_eg_w", 0.0), unit=UnitOfPower.WATT, device_class=SensorDeviceClass.POWER, state_class=SensorStateClass.MEASUREMENT, icon="mdi:heat-pump"),
    KiEmsSensorSpec("ems_hp_og_power", "EMS Klima OG Leistung", lambda c: c.engine_data.get("hp_og_w", 0.0), unit=UnitOfPower.WATT, device_class=SensorDeviceClass.POWER, state_class=SensorStateClass.MEASUREMENT, icon="mdi:heat-pump-outline"),
    KiEmsSensorSpec("ems_hp_status", "EMS Wärmepumpen Status (Klima EG & OG)", lambda c: "active" if (c.engine_data.get("hp_total_w", 0.0) or 0.0) > 80 else "standby", attrs_fn=_hp_status_attrs, icon="mdi:hvac", exclude_all_attrs=True),
    # ---- Market & Grid ----
    KiEmsSensorSpec("ems_electricity_price", "EMS Strompreis aktuell", lambda c: (c.engine_data.get("price_info") or {}).get("current"), attrs_fn=_price_attrs, unit="EUR/kWh", icon="mdi:currency-eur", exclude_all_attrs=True),
    KiEmsSensorSpec("ems_co2_intensity", "EMS Netz CO₂-Intensität", lambda c: c.engine_data.get("co2_val"), unit="gCO2eq/kWh", state_class=SensorStateClass.MEASUREMENT, icon="mdi:molecule-co2"),
    KiEmsSensorSpec("ems_renewable_share", "EMS Erneuerbare im Netz", lambda c: c.engine_data.get("renew_val"), unit=PERCENTAGE, state_class=SensorStateClass.MEASUREMENT, icon="mdi:wind-turbine"),
    KiEmsSensorSpec("ems_grid_state_index", "EMS Netzzustands-Index (Netzstress)", lambda c: c.grid_data.get("current_stress"), attrs_fn=lambda c: dict(c.grid_data), unit="pts", state_class=SensorStateClass.MEASUREMENT, icon="mdi:traffic-light", exclude_all_attrs=True),
    # ---- Forecasts & MPC ----
    KiEmsSensorSpec("ems_pv_forecast_today_kwh", "EMS PV-Prognose Heute (Gesamt)", lambda c: c.pv_data.get("today_total", 0.0), attrs_fn=lambda c: dict(c.pv_data), unit=UnitOfEnergy.KILO_WATT_HOUR, icon="mdi:solar-power", exclude_all_attrs=True),
    KiEmsSensorSpec("ems_pv_forecast_tomorrow_kwh", "EMS PV-Prognose Morgen (Gesamt)", lambda c: c.pv_data.get("tomorrow_total", 0.0), attrs_fn=lambda c: dict(c.pv_data), unit=UnitOfEnergy.KILO_WATT_HOUR, icon="mdi:weather-sunny", exclude_all_attrs=True),
    KiEmsSensorSpec("ems_pv_forecast_remaining_kwh", "EMS PV-Prognose Rest heute", lambda c: c.pv_data.get("remaining_today", 0.0), unit=UnitOfEnergy.KILO_WATT_HOUR, icon="mdi:solar-power-variant"),
    KiEmsSensorSpec("ems_load_forecast_today_kwh", "EMS KI-Lastprognose Heute", lambda c: c.load_data.get("today_total", 0.0), attrs_fn=lambda c: dict(c.load_data), unit=UnitOfEnergy.KILO_WATT_HOUR, icon="mdi:brain", exclude_all_attrs=True),
    KiEmsSensorSpec("ems_load_forecast_tomorrow_kwh", "EMS KI-Lastprognose Morgen", lambda c: c.load_data.get("tomorrow_total", 0.0), attrs_fn=lambda c: dict(c.load_data), unit=UnitOfEnergy.KILO_WATT_HOUR, icon="mdi:calendar-clock", exclude_all_attrs=True),
    KiEmsSensorSpec("ems_load_forecast_remaining_kwh", "EMS KI-Lastprognose Rest heute", lambda c: c.load_data.get("remaining_today", 0.0), unit=UnitOfEnergy.KILO_WATT_HOUR, icon="mdi:home-clock"),
    KiEmsSensorSpec("ems_hp_forecast", "EMS Wärmepumpen-Prognose (Klima EG & OG)", lambda c: c.hp_data.get("today_elec_kwh", 0.0), attrs_fn=lambda c: dict(c.hp_data), unit=UnitOfEnergy.KILO_WATT_HOUR, icon="mdi:heat-pump", exclude_all_attrs=True),
    KiEmsSensorSpec("ems_strategy_status", "EMS Strategie-Status", lambda c: (c.engine_data.get("strategy") or {}).get("code", "init"), attrs_fn=_strategy_attrs, icon="mdi:brain", exclude_all_attrs=True),
    KiEmsSensorSpec("ems_optimizer_plan", "EMS Dynamischer Optimierungsplan", lambda c: (c.optimizer_data.get("current_slot") or {}).get("action", "init"), attrs_fn=_optimizer_attrs, icon="mdi:chart-timeline-variant", exclude_all_attrs=True),
)


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback) -> None:
    coord: KiEmsCoordinator = hass.data[DOMAIN][entry.entry_id]
    async_add_entities([KiEmsSensor(coord, spec) for spec in SENSOR_SPECS])


class KiEmsSensor(SensorEntity):
    """Virtual KI-EMS telemetry, forecast, or MPC plan sensor."""

    _attr_should_poll = False

    def __init__(self, coord: KiEmsCoordinator, spec: KiEmsSensorSpec) -> None:
        self._coord = coord
        self._spec = spec
        self._attr_unique_id = f"{DOMAIN}_{spec.key}"
        self._attr_suggested_object_id = spec.key
        self._attr_name = spec.name
        self._attr_native_unit_of_measurement = spec.unit
        self._attr_device_class = spec.device_class
        self._attr_state_class = spec.state_class
        self._attr_icon = spec.icon
        if spec.exclude_all_attrs:
            # Exclude large JSON attribute payloads from HA Recorder (avoids 16 KB DB limit natively!)
            self._unrecorded_attributes = frozenset({"match_all"})
            try:
                from homeassistant.const import MATCH_ALL

                self._unrecorded_attributes = frozenset({MATCH_ALL})
            except Exception:
                pass
        self._unsub = None

    async def async_added_to_hass(self) -> None:
        self._unsub = self._coord.async_add_listener(self._handle_update)

    async def async_will_remove_from_hass(self) -> None:
        if self._unsub:
            self._unsub()
            self._unsub = None

    @callback
    def _handle_update(self) -> None:
        self.async_write_ha_state()

    @property
    def native_value(self) -> Any:
        return self._spec.value_fn(self._coord)

    @property
    def extra_state_attributes(self) -> dict[str, Any] | None:
        if self._spec.attrs_fn is None:
            return None
        return self._spec.attrs_fn(self._coord)
