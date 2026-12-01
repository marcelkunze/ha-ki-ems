"""EMS Core Engine in Pyscript — ported & extended from EMS3 EntityMapper.

Computes real-time energy flows, site breakdowns (Total, Energiesystem, Goethe),
weighted battery SoC, smart-meter upstream deduplication, Nordpool hourly price
optimization, alerts, and safe Dry-Run control dispatch.
"""

import math
import re
from datetime import datetime, timezone
from .config_loader import cfg_get

# ---- Canonical entity IDs (from EMS3 EntityMapper) ----
DOCK_SOLAR_ID = "sensor.solar_energiesystem_solix_power_dock_solarleistung_gesamt"
DOCK_HOME_ID = "sensor.solar_energiesystem_solix_power_dock_hausbedarf"
DOCK_GRID_ID = "sensor.solar_energiesystem_solix_power_dock_netzleistung"
DOCK_BAT_ID = "sensor.solar_energiesystem_solix_power_dock_akkuleistung_gesamt"
DOCK_SOC_ID = "sensor.solar_energiesystem_solix_power_dock_gesamtladestand"
DOCK_SOC_ALT_ID = "sensor.solar_energiesystem_solix_power_dock_ladestand_gesamt"

SMART_METER_GEN2_GRID_ID = "sensor.verteiler_smart_meter_gen_2_netzleistung"
SMART_METER_GEN2_IMPORT_ID = "sensor.smart_meter_gen_2_netznutzung"
SMART_METER_GEN2_EXPORT_ID = "sensor.smart_meter_gen_2_netzeinspeisung"

GOETHE_SHELLY_GRID_ID = "sensor.shellypro3em_ecc9ffe70b24_leistung"
GOETHE_SHELLY_GRID_ALT_ID = "sensor.shellypro3em_ecc9ffe70b24_power"
GOETHE_OG_IMPORT_ID = "sensor.goethe_og_netznutzung_2"
GOETHE_OG_EXPORT_ID = "sensor.goethe_og_netzeinspeisung_2"
BASEMENT_SHELLY_POWER_ID = "sensor.shellypro3em_34987a4663b8_power"
GOETHE_PV_SHELLY_ID = "sensor.technik_goethe_pv_leistung"

SYSTEM_ES_SOLAR_ID = "sensor.system_energiesystem_sb_solarleistung"
SYSTEM_ES_BAT_ID = "sensor.system_energiesystem_sb_akkuleistung_2"
SYSTEM_ES_BAT_ALT_ID = "sensor.system_energiesystem_sb_akkuleistung"
SYSTEM_ES_HOME_ID = "sensor.system_energiesystem_hausbedarf"
SYSTEM_ES_SOC_ID = "sensor.system_energiesystem_sb_ladestand"

SYSTEM_GOETHE_SOLAR_ID = "sensor.system_goethe_sb_solarleistung"
SYSTEM_GOETHE_THIRD_PV_ID = "sensor.system_goethe_solar_drittanbieter"
SYSTEM_GOETHE_HOME_ID = "sensor.solar_goethe_system_goethe_hausbedarf"
SYSTEM_GOETHE_HOME_ALT_ID = "sensor.system_goethe_hausbedarf"

NORDPOOL_ID = "sensor.nordpool_kwh_ger_eur_3_10_019"
CO2_ID = "sensor.electricity_maps_co2_intensitat"
RENEWABLE_SHARE_ID = "sensor.services_energy_charts_germany_renewable_share"

EV_POWER_ID = "sensor.v1_smart_ev_charger_aufladeleistung"
EV_STATE_ID = "sensor.v1_smart_ev_charger_ev_ladestation_zustand"
EV_PLUG_ID = "binary_sensor.v1_smart_ev_charger_ladekabelstatus"
EV_WIFI_ID = "binary_sensor.v1_smart_ev_charger_wifi_verbindung"
EV_SESSION_KWH_ID = "sensor.v1_smart_ev_charger_aufladeenergie"
EV_TOTAL_KWH_ID = "sensor.v1_smart_ev_charger_gesamtladung"
EV_MAX_CURRENT_ID = "select.v1_smart_ev_charger_max_ev_ladestrom"
EV_MODE_ID = "select.v1_smart_ev_charger_ladestation_modus"
EV_SOLAR_MODE_ID = "select.v1_smart_ev_charger_solar_lademodus"
EV_OCPP_ID = "sensor.v1_smart_ev_charger_ocpp_verbindung"
EV_PHASE_MODE_ID = "sensor.v1_smart_ev_charger_phasenbetriebsmodus"

PRIMARY_SUFFIX_RE = re.compile(
    r"^(sensor\.(.+?))_(ladestand|akkuleistung|solarleistung|ac_hausabgabe|dc_ausgangsleistung)(?:_(\d+))?$"
)
DOUBLED_PREFIX_RE = re.compile(r"^(solarbank_\d+)_\1_")

_ACTION_LOG = []


def _try_float(val):
    if val is None:
        return None
    s = str(val).strip().lower()
    if s in ("", "unknown", "unavailable", "none"):
        return None
    try:
        v = float(s)
        return v if math.isfinite(v) else None
    except (ValueError, TypeError):
        return None


def _try_number(states: dict, entity_id: str):
    if not entity_id or entity_id not in states:
        return None
    return _try_float(states[entity_id].get("state"))


def _try_power(states: dict, entity_id: str):
    if not entity_id or entity_id not in states:
        return None
    v = _try_float(states[entity_id].get("state"))
    if v is None:
        return None
    unit = str(states[entity_id].get("attributes", {}).get("unit_of_measurement", "")).strip().lower()
    return v * 1000.0 if unit == "kw" else v


def _is_online(states: dict, entity_id: str) -> bool:
    if not entity_id or entity_id not in states:
        return False
    raw = str(states[entity_id].get("state", "")).strip().lower()
    return raw not in ("", "unknown", "unavailable", "none")


def _sum_non_null(values):
    total = 0.0
    found = False
    for v in values:
        if v is not None:
            total += v
            found = True
    return total if found else None


def _prefer_agg_or_sub(aggregate, subsystems_sum, allow_negative=False):
    if aggregate is not None:
        agg_sig = abs(aggregate) > 1 if allow_negative else aggregate > 1
        if agg_sig or subsystems_sum is None:
            return aggregate
        sub_sig = abs(subsystems_sum) > 1 if allow_negative else subsystems_sum > 1
        if sub_sig:
            return subsystems_sum
        return aggregate
    return subsystems_sum if subsystems_sum is not None else 0.0


def _read_fresher_power(states: dict, primary_id: str, secondary_id: str):
    p1 = _try_power(states, primary_id)
    p2 = _try_power(states, secondary_id)
    if p1 is None:
        return p2
    if p2 is None:
        return p1
    t1 = states.get(primary_id, {}).get("attributes", {}).get("prod_last_updated") or states.get(primary_id, {}).get("last_updated", "")
    t2 = states.get(secondary_id, {}).get("attributes", {}).get("prod_last_updated") or states.get(secondary_id, {}).get("last_updated", "")
    if t2 and t1 and t2 > t1:
        return p2
    return p1


def _discover_prefixes(states: dict, match_pat: str, exclude_pat: str) -> list:
    m_re = re.compile(match_pat)
    e_re = re.compile(exclude_pat)
    prefixes = set()
    for key, st in states.items():
        low = key.lower()
        if not low.startswith("sensor."):
            continue
        if not m_re.search(low) or e_re.search(low):
            continue
        m = PRIMARY_SUFFIX_RE.match(low)
        if not m:
            continue
        base = m.group(2)
        if DOUBLED_PREFIX_RE.match(base):
            continue
        if str(st.get("state", "")).lower() in ("unavailable", "unknown"):
            continue
        trailing = m.group(4)
        prefixes.add(f"{base}::{trailing}" if trailing else base)
    return sorted(prefixes)


def _read_capacity_kwh(states: dict, pattern: str, suffix: str):
    for eid, st in states.items():
        low = eid.lower()
        if not (low.startswith("sensor.") or low.startswith("number.")):
            continue
        if pattern not in low:
            continue
        if suffix and not low.endswith(suffix):
            continue
        if "kapazitat" in low or "capacity" in low or "rated_capacity" in low:
            v = _try_float(st.get("state"))
            if v is not None and v > 0:
                unit = str(st.get("attributes", {}).get("unit_of_measurement", "")).lower()
                if unit == "wh" or v > 50:
                    return round(v / 1000.0, 2)
                return round(v, 2)
    return None


def _find_temp(states: dict, pattern: str):
    for eid, st in states.items():
        low = eid.lower()
        if low.startswith("sensor.") and pattern in low and "temp" in low:
            v = _try_float(st.get("state"))
            if v is not None:
                return round(v, 1)
    return None


def _weighted_soc(devices: list):
    energy = 0.0
    cap = 0.0
    for d in devices:
        soc = d.get("soc")
        c = d.get("capacity_kwh") or 0.0
        if soc is None or c <= 0:
            continue
        energy += max(0.0, min(100.0, soc)) / 100.0 * c
        cap += c
    return (round(energy / cap * 100.0, 1) if cap > 0 else 0.0), round(cap, 2)


def _build_anker_device(states, prefix, dev_id, name, model, system_id, default_cap):
    parts = prefix.split("::")
    base = parts[0]
    suffix = f"_{parts[1]}" if len(parts) > 1 else ""

    def ent(metric):
        return f"sensor.{base}_{metric}{suffix}"

    soc_id = ent("ladestand")
    bat_id = ent("akkuleistung")
    pv_id = ent("solarleistung")
    out_id = ent("ac_hausabgabe")

    soc = _try_number(states, soc_id)
    bat = _try_power(states, bat_id)
    pv = _try_power(states, pv_id)
    out = _try_power(states, out_id)
    cap = _read_capacity_kwh(states, base, suffix) or default_cap
    temp = _find_temp(states, base)
    online = _is_online(states, soc_id) or _is_online(states, bat_id) or _is_online(states, pv_id)

    return {
        "id": dev_id,
        "name": name,
        "category": "battery_storage",
        "model": model,
        "system_id": system_id,
        "online": online,
        "soc": round(soc, 1) if soc is not None else None,
        "battery_w": round(bat, 1) if bat is not None else None,
        "pv_w": round(pv, 1) if pv is not None else None,
        "output_w": round(out, 1) if out is not None else None,
        "capacity_kwh": cap,
        "temp_c": temp,
    }


def _build_fixed_solix(states, dev_id, name, system_id, prefix, default_cap=1.6):
    soc_id = f"sensor.{prefix}_ladestand"
    bat_id = f"sensor.{prefix}_akkuleistung"
    pv_id = f"sensor.{prefix}_solarleistung"
    out_id = f"sensor.{prefix}_dc_ausgangsleistung"
    if soc_id not in states and bat_id not in states and pv_id not in states:
        return None
    soc = _try_number(states, soc_id)
    bat = _try_power(states, bat_id)
    pv = _try_power(states, pv_id)
    out = _try_power(states, out_id)
    cap = _read_capacity_kwh(states, prefix, "") or default_cap
    return {
        "id": dev_id,
        "name": name,
        "category": "battery_storage",
        "model": "A17C0",
        "system_id": system_id,
        "online": _is_online(states, soc_id) or _is_online(states, pv_id),
        "soc": round(soc, 1) if soc is not None else None,
        "battery_w": round(bat, 1) if bat is not None else None,
        "pv_w": round(pv, 1) if pv is not None else None,
        "output_w": round(out, 1) if out is not None else None,
        "capacity_kwh": cap,
        "temp_c": _find_temp(states, prefix),
    }


def _build_marstek(states):
    soc_id = "sensor.marstek_venuse_3_0_state_of_charge"
    in_id = "sensor.marstek_venuse_3_0_power_in"
    out_id = "sensor.marstek_venuse_3_0_power_out"
    grid_id = "sensor.marstek_venuse_3_0_grid_power"
    mode_id = "select.marstek_venuse_3_0_operating_mode"

    if soc_id not in states and grid_id not in states and in_id not in states:
        return None

    soc = _try_number(states, soc_id)
    raw_in = _try_power(states, in_id)
    raw_out = _try_power(states, out_id)
    raw_grid = _try_power(states, grid_id)

    has_dual = (raw_in is not None and abs(raw_in) > 0.5) or (raw_out is not None and abs(raw_out) > 0.5)
    if has_dual:
        net_bat = abs(raw_in or 0.0) - abs(raw_out or 0.0)
    elif raw_grid is not None:
        # Marstek Local API: (-) charging battery, (+) discharging into house -> convert to Anker (+) charge / (-) discharge
        net_bat = -raw_grid
    else:
        net_bat = 0.0

    mode = states.get(mode_id, {}).get("state")
    return {
        "id": "marstek_venus_e",
        "name": "Marstek Venus E 3.0",
        "category": "battery_storage",
        "model": "VENUS-E",
        "system_id": "goethe",
        "online": _is_online(states, soc_id) or _is_online(states, grid_id),
        "soc": round(soc, 1) if soc is not None else None,
        "battery_w": round(net_bat, 1),
        "pv_w": 0.0,
        "output_w": round(max(0.0, -net_bat), 1),
        "capacity_kwh": _try_number(states, "sensor.marstek_venuse_3_0_rated_capacity") or 5.12,
        "temp_c": _try_number(states, "sensor.marstek_venuse_3_0_battery_temperature"),
        "operating_mode": mode,
        "mode_entity": mode_id if mode_id in states else None,
    }


def _build_ev_charger(states):
    if EV_POWER_ID not in states and EV_STATE_ID not in states and EV_PLUG_ID not in states:
        return None

    ev_power = _try_power(states, EV_POWER_ID) or 0.0
    ev_state = str(states.get(EV_STATE_ID, {}).get("state", "unknown"))
    cable_connected = str(states.get(EV_PLUG_ID, {}).get("state", "off")).lower() == "on"
    wifi_ok = str(states.get(EV_WIFI_ID, {}).get("state", "off")).lower() == "on"
    session_kwh = _try_number(states, EV_SESSION_KWH_ID) or 0.0
    total_kwh = _try_number(states, EV_TOTAL_KWH_ID) or 0.0
    max_current_a = _try_number(states, EV_MAX_CURRENT_ID) or 16.0
    ev_mode = str(states.get(EV_MODE_ID, {}).get("state", "stop_charge"))
    solar_mode = str(states.get(EV_SOLAR_MODE_ID, {}).get("state", "solar_grid"))
    ocpp_status = str(states.get(EV_OCPP_ID, {}).get("state", "unknown"))
    phase_mode = str(states.get(EV_PHASE_MODE_ID, {}).get("state", "automatic"))

    online = wifi_ok or _is_online(states, EV_POWER_ID) or _is_online(states, EV_STATE_ID)
    return {
        "id": "v1_smart_ev_charger",
        "name": "Anker SOLIX V1 EV Charger (Wallbox)",
        "category": "ev_charger",
        "model": "V1-EVSE-11kW",
        "system_id": "energiesystem",
        "online": online,
        "load_w": round(ev_power, 1),
        "ev_state": ev_state,
        "cable_connected": cable_connected,
        "session_kwh": round(session_kwh, 3),
        "total_kwh": round(total_kwh, 2),
        "max_current_a": int(max_current_a),
        "operating_mode": f"{ev_mode} · {solar_mode} ({int(max_current_a)}A)",
        "charging_mode": ev_mode,
        "solar_mode": solar_mode,
        "ocpp_status": ocpp_status,
        "phase_mode": phase_mode,
        "mode_entity": EV_MODE_ID if EV_MODE_ID in states else None,
    }


def _build_heat_pumps(states, ems_cfg):
    """Build live Heat Pump zone devices (Klima EG & Klima OG) from Shelly Pro EM 50 + Midea AC LAN."""
    hp_cfg = cfg_get(ems_cfg, "heat_pumps", default=None) or {
        "klima_eg": {
            "id": "klima_eg",
            "name": "Klima EG (Split-WP · WZ/SZ)",
            "system_id": "energiesystem",
            "telemetry": {
                "power_w": "sensor.shellyproem50_441d6474f708_energy_meter_0_leistung",
                "energy_kwh": "sensor.verteiler_shellyproem50_441d6474f708_energy_meter_0_klima_eg_energie",
            },
            "indoor_units": [
                {"entity_id": "climate.152832117686489_climate", "name": "Wohnzimmer"},
                {"entity_id": "climate.152832117686487_climate", "name": "Schlafzimmer"},
            ],
        },
        "klima_og": {
            "id": "klima_og",
            "name": "Klima OG (Split-WP · Atelier/Musik)",
            "system_id": "goethe",
            "telemetry": {
                "power_w": "sensor.shellyproem50_ece334f783e4_energy_meter_0_leistung",
                "energy_kwh": "sensor.verteiler_shellyproem50_ece334f783e4_energy_meter_0_klima_og_energie",
            },
            "indoor_units": [
                {"entity_id": "climate.153931629173018_climate", "name": "Atelier"},
                {"entity_id": "climate.152832117545882_climate", "name": "Musikzimmer"},
            ],
        },
    }

    zones = []
    for zkey, zc in hp_cfg.items():
        tel = zc.get("telemetry") or {}
        p_eid = tel.get("power_w", "")
        e_eid = tel.get("energy_kwh", "")
        p_w = _try_power(states, p_eid)
        e_kwh = _try_number(states, e_eid)

        unit_details = []
        in_temps = []
        out_temps = []
        active_modes = []
        any_defrost = False
        max_comp_hz = 0.0
        any_online = _is_online(states, p_eid)

        for u in zc.get("indoor_units") or []:
            ueid = u.get("entity_id", "")
            ust = states.get(ueid)
            if not ust:
                continue
            any_online = True
            uattrs = ust.get("attributes") or {}
            hvac_mode = str(ust.get("state", "off"))
            t_in = _try_float(uattrs.get("current_temperature") or uattrs.get("indoor_temperature"))
            t_set = _try_float(uattrs.get("temperature") or uattrs.get("target_temperature"))
            t_out = _try_float(uattrs.get("outdoor_temperature") or uattrs.get("outdoor_ambient_temperature"))
            t_coil_in = _try_float(uattrs.get("indoor_coil_temperature"))
            t_coil_out = _try_float(uattrs.get("outdoor_coil_temperature"))
            comp_hz = _try_float(uattrs.get("compressor_frequency")) or 0.0
            defrost = bool(uattrs.get("defrosting"))

            if t_in is not None:
                in_temps.append(t_in)
            if t_out is not None:
                out_temps.append(t_out)
            if hvac_mode not in ("off", "unknown", "unavailable"):
                active_modes.append(hvac_mode)
            if defrost:
                any_defrost = True
            if comp_hz > max_comp_hz:
                max_comp_hz = comp_hz

            unit_details.append(
                {
                    "entity_id": ueid,
                    "name": u.get("name", uattrs.get("friendly_name", ueid)),
                    "hvac_mode": hvac_mode,
                    "hvac_action": uattrs.get("hvac_action", "off"),
                    "current_temp": t_in,
                    "target_temp": t_set,
                    "outdoor_temp": t_out,
                    "indoor_coil_temp": t_coil_in,
                    "outdoor_coil_temp": t_coil_out,
                    "compressor_hz": comp_hz,
                    "defrosting": defrost,
                    "fan_mode": uattrs.get("fan_mode"),
                    "preset_mode": uattrs.get("preset_mode"),
                }
            )

        if not any_online and not unit_details:
            continue

        avg_in = round(sum(in_temps) / len(in_temps), 1) if in_temps else None
        avg_out = round(sum(out_temps) / len(out_temps), 1) if out_temps else None

        # Real-time Carnot-calibrated COP estimate
        est_cop = None
        if avg_in is not None and avg_out is not None:
            dt_lift = max(14.0, (avg_in + 12.0) - (avg_out - 6.5))
            cop_raw = 0.44 * ((avg_in + 12.0 + 273.15) / dt_lift)
            if any_defrost:
                cop_raw *= 0.80
            est_cop = round(max(1.8, min(5.6, cop_raw)), 2)

        mode_summary = ", ".join(sorted(set(active_modes))) if active_modes else "standby/off"
        zones.append(
            {
                "id": zc.get("id", zkey),
                "name": zc.get("name", zkey),
                "category": "heat_pump",
                "model": "Midea Multi-Split (R32)",
                "system_id": zc.get("system_id", "energiesystem"),
                "online": any_online,
                "load_w": round(p_w, 1) if p_w is not None else 0.0,
                "energy_kwh": round(e_kwh, 3) if e_kwh is not None else 0.0,
                "temp_c": avg_in,
                "outdoor_temp_c": avg_out,
                "cop_est": est_cop,
                "compressor_hz": round(max_comp_hz, 0),
                "defrosting": any_defrost,
                "operating_mode": f"{mode_summary} · {avg_in:.1f}°C (COP ~{est_cop})" if (avg_in is not None and est_cop) else mode_summary,
                "units": unit_details,
            }
        )
    return zones


def _aggregate_hourly(slots: list) -> list:
    """Convert 96 quarter-hour or 24 hourly price slots into 24 hourly averages."""
    if not slots:
        return []
    nums = [_try_float(x) for x in slots]
    nums = [x for x in nums if x is not None]
    if len(nums) >= 92:
        hourly = []
        for h in range(24):
            chunk = nums[h * 4 : (h + 1) * 4]
            if chunk:
                hourly.append(round(sum(chunk) / len(chunk), 4))
        return hourly
    if len(nums) >= 24:
        return [round(x, 4) for x in nums[:24]]
    return [round(x, 4) for x in nums]


def _analyze_nordpool(states: dict, threshold: float):
    st = states.get(NORDPOOL_ID)
    if not st:
        return {
            "current": None,
            "hourly_today": [],
            "hourly_tomorrow": [],
            "min": None,
            "max": None,
            "avg": None,
            "low_price": False,
            "cheapest_hours": [],
            "peak_hours": [],
            "current_hour": datetime.now().hour,
        }
    attrs = st.get("attributes", {})
    current = _try_float(st.get("state"))
    hourly_today = _aggregate_hourly(attrs.get("today") or [])
    hourly_tomorrow = _aggregate_hourly(attrs.get("tomorrow") or []) if attrs.get("tomorrow_valid") else []
    cur_hour = datetime.now().hour

    p_min = _try_float(attrs.get("min")) or (min(hourly_today) if hourly_today else None)
    p_max = _try_float(attrs.get("max")) or (max(hourly_today) if hourly_today else None)
    p_avg = _try_float(attrs.get("average")) or (round(sum(hourly_today) / len(hourly_today), 4) if hourly_today else None)

    if hourly_today:
        pairs = sorted([(hourly_today[h], h) for h in range(len(hourly_today))])
        cheapest = [h for _, h in pairs[:4]]
        peaks = [h for _, h in pairs[-4:]]
    else:
        cheapest = []
        peaks = []
    cheap_below_threshold = [h for h, p in enumerate(hourly_today) if p <= threshold]

    return {
        "current": round(current, 4) if current is not None else None,
        "hourly_today": hourly_today,
        "hourly_tomorrow": hourly_tomorrow,
        "min": round(p_min, 4) if p_min is not None else None,
        "max": round(p_max, 4) if p_max is not None else None,
        "avg": round(p_avg, 4) if p_avg is not None else None,
        "low_price": bool(attrs.get("low_price")) or (current is not None and current <= threshold),
        "cheapest_hours": sorted(cheapest),
        "cheap_below_threshold": cheap_below_threshold,
        "peak_hours": sorted(peaks),
        "current_hour": cur_hour,
    }


def _compute_strategy(mode, dry_run, auto_ctrl, grid_charge_ok, price_info, total_pv, total_home, total_grid, total_bat, total_soc, total_cap, min_soc, max_grid_soc, threshold):
    cur_price = price_info.get("current")
    cur_hour = price_info.get("current_hour", 0)
    peak_hours = price_info.get("peak_hours", [])
    target_charge_w = 0

    if mode == "Manuell":
        code = "manual"
        title = "Manueller Betrieb"
        reason = "EMS beobachtet nur; keine automatischen Sollwert-Vorgaben aktiv."
        action = "Keine Aktion (Manuell)"
    elif mode == "Notstrom-Reserve":
        reserve_target = max(min_soc, 50.0)
        if total_soc < reserve_target:
            code = "charge_reserve"
            title = "Notstrom-Reserve aufbauen"
            reason = f"Aktueller SoC ({total_soc:.0f}%) liegt unter der Notstrom-Reserve ({reserve_target:.0f}%)."
            target_charge_w = 1200
            action = f"Speicher auf {reserve_target:.0f}% halten / laden ({target_charge_w} W)"
        else:
            code = "hold_reserve"
            title = "Notstrom-Reserve gesichert"
            reason = f"Speicher-SoC ({total_soc:.0f}%) deckt Reserve ({reserve_target:.0f}%) ab; Entladung begrenzt."
            action = "Entladung oberhalb Reserve zulassen"
    elif mode == "Spitzenlastkappung":
        if total_grid > 1500 and total_soc > min_soc:
            code = "peak_shaving"
            title = "Spitzenlastkappung aktiv"
            reason = f"Netzbezug ({total_grid:.0f} W) über 1500 W — Speicher entlastet Hausanschluss."
            action = f"Entladeleistung anheben ({min(2400, int(total_grid))} W)"
        elif total_pv > total_home + 100 and total_soc < 98:
            code = "pv_surplus_charge"
            title = "PV-Überschussladung"
            reason = f"PV-Überschuss ({total_pv - total_home:.0f} W) füllt Speicher für spätere Lastspitzen."
            action = "PV-Überschuss speichern"
        else:
            code = "standby_peak_guard"
            title = "Spitzenlast-Überwachung"
            reason = f"Netzbezug ({total_grid:.0f} W) im grünen Bereich."
            action = "Bereitschaft"
    elif mode == "Preisoptimiert":
        if (
            grid_charge_ok
            and cur_price is not None
            and cur_price <= threshold
            and total_soc < max_grid_soc
        ):
            missing_kwh = max(0.0, (max_grid_soc - total_soc) / 100.0 * total_cap)
            target_charge_w = int(min(2400, max(600, round(missing_kwh * 1000 / 2.0, -2))))
            code = "cheap_grid_charge"
            title = "Niedrigpreis-Netzladung"
            reason = (
                f"Strompreis ({cur_price:.3f} €/kWh) ≤ Schwelle ({threshold:.2f} €/kWh) "
                f"und SoC ({total_soc:.0f}%) < Ziel ({max_grid_soc:.0f}%)."
            )
            action = f"Netzladung empfohlen: {target_charge_w} W bis {max_grid_soc:.0f}% SoC"
        elif cur_hour in peak_hours and total_soc > min_soc and total_home > total_pv:
            code = "peak_discharge"
            title = "Hochpreis-Entladung priorisiert"
            reason = (
                f"Aktuelle Stunde ({cur_hour:02d}:00) zählt zu den teuersten Stunden "
                f"({cur_price:.3f} €/kWh) — Speicher deckt Hauslast."
                if cur_price is not None
                else "Hochpreis-Phase — Speicher deckt Hauslast."
            )
            action = f"Vollkompensation aus Speicher (bis {min_soc:.0f}% SoC)"
        elif total_pv > total_home + 80 and total_soc < 99:
            code = "pv_surplus_charge"
            title = "PV-Überschussladung"
            reason = f"Solarüberschuss von {total_pv - total_home:.0f} W lädt die Speicher."
            action = "PV-Überschuss maximal speichern"
        elif total_soc <= min_soc:
            code = "soc_floor_reached"
            title = "Mindest-SoC erreicht"
            reason = f"Gesamt-SoC ({total_soc:.0f}%) am konfigurierten Minimum ({min_soc:.0f}%)."
            action = "Entladung pausieren / Reserve schützen"
        else:
            code = "self_consumption"
            title = "Eigenverbrauchs-Optimierung"
            reason = (
                f"Strompreis ({cur_price:.3f} €/kWh) im Normalbereich — Nulleinspeisung & Eigenverbrauch."
                if cur_price is not None
                else "Normalbetrieb — Nulleinspeisung & Eigenverbrauch."
            )
            action = "Nulleinspeisung am Smart Meter regeln"
    else:
        # Eigenverbrauch
        if total_pv > total_home + 80 and total_soc < 99:
            code = "pv_surplus_charge"
            title = "PV-Überschussladung"
            reason = f"PV-Erzeugung ({total_pv:.0f} W) übersteigt Hauslast ({total_home:.0f} W)."
            action = "Überschuss in Speicher laden"
        elif total_soc <= min_soc:
            code = "soc_floor_reached"
            title = "Mindest-SoC erreicht"
            reason = f"Speicher-SoC ({total_soc:.0f}%) am Minimum ({min_soc:.0f}%)."
            action = "Entladung stoppen"
        else:
            code = "self_consumption"
            title = "Eigenverbrauch aktiv"
            reason = "Speicher kompensieren Netzbezug nach Zählerbilanz."
            action = "Hauslast aus PV + Speicher decken"

    return {
        "code": code,
        "title": title,
        "reason": reason,
        "recommended_action": action,
        "target_charge_w": target_charge_w,
        "mode": mode,
        "dry_run": dry_run,
        "auto_control": auto_ctrl,
    }



def compute_engine_state(states: dict, ems_cfg: dict, controls: dict, action_log: list | None = None) -> dict:
    """Pure-Python real-time EMS calculation with Kirchhoff EG/OG deduplication."""
    site_name = cfg_get(ems_cfg, "site", "name", default="Pilotstandort")
    cfg_schema = cfg_get(ems_cfg, "schema_version", default="1.0")

    dry_run = bool(controls.get("ems_dry_run", True))
    auto_ctrl = bool(controls.get("ems_auto_control", False))
    grid_charge_ok = bool(controls.get("ems_grid_charge_enabled", True))
    ems_mode = str(controls.get("ems_mode", "Netzdienlich (MPC)"))
    price_threshold = float(controls.get("ems_price_threshold", 0.22))
    min_soc = float(controls.get("ems_min_soc", 15.0))
    max_grid_soc = float(controls.get("ems_max_grid_charge_soc", 85.0))
    feed_in_tariff = float(controls.get("ems_feed_in_tariff", 0.08))

    devices = []

    # ---- 1. ENERGIESYSTEM (Basement) ----
    es_storage = []
    sb4_prefixes = _discover_prefixes(states, r"(solarbank_4|e5000_pro)", r"(power_dock|system_energiesystem|hauptakku|erw_\d+)")
    for i, pfx in enumerate(sb4_prefixes):
        name = "Solarbank 4 E5000 Pro" if len(sb4_prefixes) == 1 else f"Solarbank 4 E5000 Pro #{i + 1}"
        dev = _build_anker_device(states, pfx, f"solarbank_4_{i + 1}", name, "A17C6", "energiesystem", 5.02)
        es_storage.append(dev)
        devices.append(dev)

    sb3_prefixes = _discover_prefixes(states, r"(solarbank_3|e2700_pro)", r"(power_dock|system_energiesystem|hauptakku|erw_\d+)")
    for i, pfx in enumerate(sb3_prefixes):
        name = "Solarbank 3 E2700 Pro" if len(sb3_prefixes) == 1 else f"Solarbank 3 E2700 Pro #{i + 1}"
        dev = _build_anker_device(states, pfx, f"solarbank_3_{i + 1}", name, "A17C5", "energiesystem", 5.38)
        es_storage.append(dev)
        devices.append(dev)

    dock_solar = _try_power(states, DOCK_SOLAR_ID)
    dock_bat = _try_power(states, DOCK_BAT_ID)
    dock_home = _try_power(states, DOCK_HOME_ID)
    dock_grid = _try_power(states, DOCK_GRID_ID)

    es_soc, es_cap = _weighted_soc(es_storage)
    if es_cap <= 0:
        es_soc = _try_number(states, DOCK_SOC_ID) or _try_number(states, DOCK_SOC_ALT_ID) or _try_number(states, SYSTEM_ES_SOC_ID) or 0.0

    es_sub_pv = _sum_non_null([d["pv_w"] for d in es_storage])
    es_sub_bat = _sum_non_null([d["battery_w"] for d in es_storage])
    es_sub_out = _sum_non_null([d["output_w"] for d in es_storage])

    es_pv_w = _prefer_agg_or_sub(dock_solar if dock_solar is not None else _try_power(states, SYSTEM_ES_SOLAR_ID), es_sub_pv)
    es_bat_w = _prefer_agg_or_sub(
        dock_bat if dock_bat is not None else (_try_power(states, SYSTEM_ES_BAT_ID) or _try_power(states, SYSTEM_ES_BAT_ALT_ID)),
        es_sub_bat,
        allow_negative=True,
    )

    goethe_shelly = _try_power(states, GOETHE_SHELLY_GRID_ID)
    if goethe_shelly is None:
        goethe_shelly = _try_power(states, GOETHE_SHELLY_GRID_ALT_ID)
    goethe_imp = _try_power(states, GOETHE_OG_IMPORT_ID)
    goethe_exp = _try_power(states, GOETHE_OG_EXPORT_ID)
    goethe_og_net = ((goethe_imp or 0.0) - (goethe_exp or 0.0)) if (goethe_imp is not None or goethe_exp is not None) else None

    sm_signed = _try_power(states, SMART_METER_GEN2_GRID_ID)
    sm_imp = _try_power(states, SMART_METER_GEN2_IMPORT_ID)
    sm_exp = _try_power(states, SMART_METER_GEN2_EXPORT_ID)
    sm_net = ((sm_imp or 0.0) - (sm_exp or 0.0)) if (sm_imp is not None or sm_exp is not None) else None

    has_main_sm = sm_signed is not None or sm_net is not None
    has_upper_shelly = goethe_shelly is not None or goethe_og_net is not None
    main_sm_w = _read_fresher_power(states, SMART_METER_GEN2_GRID_ID, DOCK_GRID_ID)
    if main_sm_w is None:
        main_sm_w = sm_net if sm_net is not None else dock_grid

    if dock_solar is not None or dock_bat is not None or dock_home is not None or dock_grid is not None:
        devices.append(
            {
                "id": "power_dock",
                "name": "SOLIX Power Dock",
                "category": "power_dock",
                "model": "A17X8",
                "system_id": "energiesystem",
                "online": _is_online(states, DOCK_SOLAR_ID) or _is_online(states, DOCK_BAT_ID),
                "soc": es_soc,
                "pv_w": round(dock_solar if dock_solar is not None else es_pv_w, 1),
                "battery_w": round(dock_bat if dock_bat is not None else es_bat_w, 1),
                "load_w": round(dock_home, 1) if dock_home is not None else None,
                "grid_w": round(main_sm_w, 1) if main_sm_w is not None else None,
            }
        )

    # ---- 2. GOETHE (Upper Floor) ----
    goethe_storage = []
    sb2_prefixes = _discover_prefixes(states, r"(solarbank_2|e1600_ac)", r"(system_goethe|hauptakku|erw_\d+)")
    for i, pfx in enumerate(sb2_prefixes):
        name = "Solarbank 2 E1600 AC" if len(sb2_prefixes) == 1 else f"Solarbank 2 E1600 AC #{i + 1}"
        dev = _build_anker_device(states, pfx, f"solarbank_2_{i + 1}", name, "A17C1", "goethe", 3.2)
        goethe_storage.append(dev)
        devices.append(dev)

    solix1 = _build_fixed_solix(states, "solix_1", "Solix 1", "goethe", "solix_1")
    if solix1:
        goethe_storage.append(solix1)
        devices.append(solix1)
    solix2 = _build_fixed_solix(states, "solix_2", "Solix 2", "goethe", "solix_2")
    if solix2:
        goethe_storage.append(solix2)
        devices.append(solix2)

    marstek = _build_marstek(states)
    if marstek:
        goethe_storage.append(marstek)
        devices.append(marstek)

    goethe_soc, goethe_cap = _weighted_soc(goethe_storage)
    solix_pv = _sum_non_null([solix1["pv_w"] if solix1 else None, solix2["pv_w"] if solix2 else None])
    goethe_sub_pv = solix_pv if solix_pv is not None else _sum_non_null([d["pv_w"] for d in goethe_storage])
    goethe_sub_bat = _sum_non_null([d["battery_w"] for d in goethe_storage])
    goethe_pv_w = goethe_sub_pv if goethe_sub_pv is not None else ((_try_power(states, SYSTEM_GOETHE_SOLAR_ID) or 0.0) + (_try_power(states, SYSTEM_GOETHE_THIRD_PV_ID) or 0.0))
    goethe_bat_w = goethe_sub_bat if goethe_sub_bat is not None else 0.0

    goethe_grid_w = goethe_shelly if goethe_shelly is not None else (goethe_og_net if goethe_og_net is not None else 0.0)

    # Upstream Smart Meter Gen 2 deduplication:
    # Smart Meter Gen 2 (Power Dock) sits upstream of BOTH Energiesystem (EG) and Goethe (OG).
    # When OG batteries cannot compensate OG load (e.g. Klima OG), EG batteries compensate it
    # via the upstream meter -> dock_home ALREADY contains goethe_grid_w!
    upstream_main = has_main_sm and has_upper_shelly and main_sm_w is not None
    if upstream_main:
        # Prefer Power Dock's own synchronized grid meter if close to main_sm_w to avoid polling skew
        eff_main_for_es = dock_grid if (dock_grid is not None and abs(dock_grid - main_sm_w) < 350.0) else main_sm_w
        es_grid_w = eff_main_for_es - goethe_grid_w
    else:
        es_grid_w = main_sm_w if main_sm_w is not None else (_try_power(states, BASEMENT_SHELLY_POWER_ID) or 0.0)

    # Battery-compensated total zone loads by Kirchhoff energy conservation (ZERO double-counting!)
    es_balance_home = max(0.0, es_grid_w + es_pv_w - es_bat_w)
    if upstream_main:
        # dock_home = dock_grid + dock_solar - dock_bat includes goethe_grid_w -> subtract goethe_grid_w!
        if dock_home is not None and dock_home > 1:
            es_home_w = max(0.0, dock_home - goethe_grid_w)
        else:
            es_home_w = es_balance_home
    elif dock_home is not None and dock_home > 1:
        es_home_w = dock_home
    elif es_balance_home > 1:
        es_home_w = es_balance_home
    else:
        es_home_w = _try_power(states, SYSTEM_ES_HOME_ID) or es_sub_out or 0.0

    goethe_exp_home = _try_power(states, SYSTEM_GOETHE_HOME_ID) or _try_power(states, SYSTEM_GOETHE_HOME_ALT_ID)
    goethe_balance_home = max(0.0, goethe_grid_w + goethe_pv_w - goethe_bat_w)
    if has_upper_shelly:
        # Always prefer Kirchhoff balance with Shelly Pro 3EM + Marstek + SB2/Solix
        goethe_home_w = goethe_balance_home
    elif goethe_exp_home is not None and goethe_exp_home > 1:
        goethe_home_w = goethe_exp_home
    else:
        goethe_home_w = goethe_balance_home

    # Register primary smart meters as devices
    for meter_id, meter_name, sys_id in (
        (SMART_METER_GEN2_GRID_ID, "Smart Meter Gen 2 (Verteiler)", "energiesystem"),
        (GOETHE_SHELLY_GRID_ID, "Shelly Pro 3EM (Goethe OG)", "goethe"),
        (BASEMENT_SHELLY_POWER_ID, "Shelly Pro 3EM (Keller)", "energiesystem"),
    ):
        mw = _try_power(states, meter_id)
        if mw is not None:
            devices.append(
                {
                    "id": meter_id,
                    "name": meter_name,
                    "category": "energy_meter",
                    "system_id": sys_id,
                    "online": _is_online(states, meter_id),
                    "grid_w": round(mw, 1),
                    "load_w": round(mw, 1),
                }
            )

    # Register Wallbox / Smart EV Charger
    ev_charger = _build_ev_charger(states)
    ev_power_w = 0.0
    ev_status_str = "offline"
    ev_plugged = False
    if ev_charger:
        devices.append(ev_charger)
        ev_power_w = float(ev_charger.get("load_w") or 0.0)
        ev_status_str = str(ev_charger.get("ev_state") or "standby")
        ev_plugged = bool(ev_charger.get("cable_connected"))

    # Register Split Heat Pumps (Klima EG & Klima OG via Midea AC LAN + Shelly Pro EM 50)
    hp_zones = _build_heat_pumps(states, ems_cfg)
    hp_eg_w = 0.0
    hp_og_w = 0.0
    hp_eg_temp = None
    hp_og_temp = None
    hp_out_temps = []
    hp_cops = []
    for hz in hp_zones:
        devices.append(hz)
        if hz["id"] == "klima_eg":
            hp_eg_w = float(hz.get("load_w") or 0.0)
            hp_eg_temp = hz.get("temp_c")
        elif hz["id"] == "klima_og":
            hp_og_w = float(hz.get("load_w") or 0.0)
            hp_og_temp = hz.get("temp_c")
        if hz.get("outdoor_temp_c") is not None:
            hp_out_temps.append(float(hz["outdoor_temp_c"]))
        if hz.get("cop_est") is not None:
            hp_cops.append(float(hz["cop_est"]))
    hp_total_w = round(hp_eg_w + hp_og_w, 1)
    hp_avg_out = round(sum(hp_out_temps) / len(hp_out_temps), 1) if hp_out_temps else None
    hp_avg_cop = round(sum(hp_cops) / len(hp_cops), 2) if hp_cops else None

    # ---- 3. TOTAL SYSTEM ----
    all_storage = es_storage + goethe_storage
    total_soc, total_cap = _weighted_soc(all_storage)
    if total_cap <= 0:
        total_soc = es_soc

    total_pv_w = round(es_pv_w + goethe_pv_w, 1)
    total_bat_w = round(es_bat_w + goethe_bat_w, 1)
    total_home_w = round(es_home_w + goethe_home_w, 1)
    total_grid_w = round(main_sm_w if upstream_main else (es_grid_w + goethe_grid_w), 1)

    # Residual base household load (total consumption minus separately sub-metered Heat Pumps & Wallbox)
    es_base_home_w = round(max(0.0, es_home_w - hp_eg_w - ev_power_w), 1)
    goethe_base_home_w = round(max(0.0, goethe_home_w - hp_og_w), 1)
    total_base_home_w = round(max(0.0, total_home_w - hp_total_w - ev_power_w), 1)

    if total_home_w > 5:
        grid_import = max(0.0, total_grid_w)
        autarky_pct = round(max(0.0, min(100.0, (1.0 - grid_import / total_home_w) * 100.0)), 1)
    else:
        autarky_pct = 100.0 if total_grid_w <= 0 else 0.0

    if total_pv_w > 5:
        grid_export = max(0.0, -total_grid_w)
        self_cons_pct = round(max(0.0, min(100.0, (1.0 - grid_export / total_pv_w) * 100.0)), 1)
    else:
        self_cons_pct = 0.0

    # ---- 4. Tariffs, Grid Carbon, Weather & Alerts ----
    price_info = _analyze_nordpool(states, price_threshold)
    co2_val = _try_number(states, CO2_ID)
    renew_val = _try_number(states, RENEWABLE_SHARE_ID)

    weather_st = states.get("weather.home") or states.get("weather.forecast_home")
    weather_info = None
    if weather_st:
        wa = weather_st.get("attributes", {})
        weather_info = {
            "condition": weather_st.get("state"),
            "temperature": wa.get("temperature"),
            "humidity": wa.get("humidity"),
        }

    alerts = []
    for d in devices:
        if d.get("category") == "battery_storage" and not d.get("online"):
            alerts.append({"id": f"offline_{d['id']}", "severity": "warning", "title": f"{d['name']} offline", "message": "Keine aktuellen Telemetriedaten."})
        t = d.get("temp_c")
        if t is not None and t >= 45:
            alerts.append({"id": f"high_temp_{d['id']}", "severity": "critical", "title": f"Hohe Temperatur: {d['name']}", "message": f"Batterietemperatur bei {t:.1f} °C."})
        elif t is not None and t <= 2:
            alerts.append({"id": f"low_temp_{d['id']}", "severity": "warning", "title": f"Niedrige Temperatur: {d['name']}", "message": f"Batterietemperatur bei {t:.1f} °C."})
    if total_cap > 0 and total_soc <= min_soc:
        alerts.append({"id": "low_soc", "severity": "info", "title": "Speicher am Mindest-SoC", "message": f"Gesamt-SoC ({total_soc:.0f}%) hat Reserve-Schwelle ({min_soc:.0f}%) erreicht."})
    if "sensor.ems_mirror_status" in states:
        mirror_st = states["sensor.ems_mirror_status"].get("state", "unknown")
        if mirror_st not in ("online", "paused"):
            alerts.append({"id": "mirror_issue", "severity": "warning", "title": f"Prod-Mirror Status: {mirror_st}", "message": "Live-Spiegelung prüfen."})

    # ---- 5. Strategy Computation ----
    strategy = _compute_strategy(
        ems_mode,
        dry_run,
        auto_ctrl,
        grid_charge_ok,
        price_info,
        total_pv_w,
        total_home_w,
        total_grid_w,
        total_bat_w,
        total_soc,
        total_cap,
        min_soc,
        max_grid_soc,
        price_threshold,
    )

    sites_payload = {
        "total": {
            "id": "total",
            "label": "Gesamtsystem",
            "subtitle": "Energiesystem + Goethe",
            "pv_w": total_pv_w,
            "home_w": total_home_w,
            "base_home_w": total_base_home_w,
            "grid_w": total_grid_w,
            "battery_w": total_bat_w,
            "soc": total_soc,
            "capacity_kwh": total_cap,
            "ev_w": round(ev_power_w, 1),
            "ev_status": ev_status_str,
            "ev_plugged": ev_plugged,
            "hp_w": hp_total_w,
            "hp_cop": hp_avg_cop,
            "hp_temp_c": round((hp_eg_temp + hp_og_temp) / 2.0, 1) if (hp_eg_temp is not None and hp_og_temp is not None) else (hp_eg_temp or hp_og_temp),
        },
        "energiesystem": {
            "id": "energiesystem",
            "label": "Energiesystem",
            "subtitle": "Keller · Power Dock + Wallbox + Klima EG",
            "pv_w": round(es_pv_w, 1),
            "home_w": round(es_home_w, 1),
            "base_home_w": es_base_home_w,
            "grid_w": round(es_grid_w, 1),
            "battery_w": round(es_bat_w, 1),
            "soc": es_soc,
            "capacity_kwh": es_cap,
            "ev_w": round(ev_power_w, 1),
            "ev_status": ev_status_str,
            "ev_plugged": ev_plugged,
            "hp_w": round(hp_eg_w, 1),
            "hp_cop": hp_avg_cop,
            "hp_temp_c": hp_eg_temp,
        },
        "goethe": {
            "id": "goethe",
            "label": "Goethe",
            "subtitle": "OG · SB2 + Solix + Venus E + Klima OG",
            "pv_w": round(goethe_pv_w, 1),
            "home_w": round(goethe_home_w, 1),
            "base_home_w": goethe_base_home_w,
            "grid_w": round(goethe_grid_w, 1),
            "battery_w": round(goethe_bat_w, 1),
            "soc": goethe_soc,
            "capacity_kwh": goethe_cap,
            "ev_w": 0.0,
            "ev_status": "none",
            "ev_plugged": False,
            "hp_w": round(hp_og_w, 1),
            "hp_cop": hp_avg_cop,
            "hp_temp_c": hp_og_temp,
        },
    }


    now_iso = datetime.now(timezone.utc).isoformat()
    return {
        "updated_at": now_iso,
        "site_name": site_name,
        "config_schema_version": cfg_schema,
        "upstream_dedup_active": upstream_main,
        "total_pv_w": total_pv_w,
        "total_home_w": total_home_w,
        "total_base_home_w": total_base_home_w,
        "total_grid_w": total_grid_w,
        "total_bat_w": total_bat_w,
        "total_soc": total_soc,
        "total_cap": total_cap,
        "es_pv_w": round(es_pv_w, 1),
        "es_home_w": round(es_home_w, 1),
        "es_base_home_w": es_base_home_w,
        "es_grid_w": round(es_grid_w, 1),
        "es_bat_w": round(es_bat_w, 1),
        "es_soc": es_soc,
        "goethe_pv_w": round(goethe_pv_w, 1),
        "goethe_home_w": round(goethe_home_w, 1),
        "goethe_base_home_w": goethe_base_home_w,
        "goethe_grid_w": round(goethe_grid_w, 1),
        "goethe_bat_w": round(goethe_bat_w, 1),
        "goethe_soc": goethe_soc,
        "autarky_pct": autarky_pct,
        "self_cons_pct": self_cons_pct,
        "ev_power_w": round(ev_power_w, 1),
        "ev_status_str": ev_status_str,
        "ev_plugged": ev_plugged,
        "ev_charger": ev_charger,
        "hp_total_w": hp_total_w,
        "hp_eg_w": round(hp_eg_w, 1),
        "hp_og_w": round(hp_og_w, 1),
        "hp_eg_temp": hp_eg_temp,
        "hp_og_temp": hp_og_temp,
        "hp_avg_out": hp_avg_out,
        "hp_avg_cop": hp_avg_cop,
        "hp_zones": hp_zones,
        "price_info": price_info,
        "price_threshold": price_threshold,
        "feed_in_tariff": feed_in_tariff,
        "co2_val": round(co2_val, 1) if co2_val is not None else None,
        "renew_val": round(renew_val, 1) if renew_val is not None else None,
        "weather_info": weather_info,
        "strategy": strategy,
        "sites": sites_payload,
        "devices": devices,
        "alerts": alerts,
        "action_log": list(action_log or [])[-12:],
    }

