"""Thermodynamic COP & 1R1C Heat Pump Forecast core (pure Python, uses native Recorder bridge)."""

from __future__ import annotations

import json
import math
import urllib.parse
import urllib.request
from datetime import datetime
from zoneinfo import ZoneInfo

import numpy as np

TZ = ZoneInfo("Europe/Berlin")


def fetch_hp_open_meteo(lat: float, lon: float, history_days: int = 60) -> dict:
    """Fetch 48h Open-Meteo temperature, humidity & solar radiation (+ history)."""
    params = urllib.parse.urlencode(
        {
            "latitude": f"{lat:.5f}",
            "longitude": f"{lon:.5f}",
            "hourly": "temperature_2m,relative_humidity_2m,shortwave_radiation",
            "timezone": "Europe/Berlin",
            "past_days": str(min(60, int(history_days))),
            "forecast_days": "2",
        }
    )
    url = f"https://api.open-meteo.com/v1/forecast?{params}"
    req = urllib.request.Request(url, headers={"User-Agent": "ki-ems-hp-model/1.2"})
    with urllib.request.urlopen(req, timeout=20) as resp:
        return json.loads(resp.read().decode("utf-8"))


def parse_hp_recorder_stats(raw: dict, power_entities: dict) -> dict:
    """Convert raw Recorder statistics dict into hourly kWh maps per WP zone."""
    hist: dict = {"eg_kwh": {}, "og_kwh": {}, "error": None}
    for zone_key, eid in power_entities.items():
        emap: dict[str, float] = {}
        for r in raw.get(eid) or []:
            rt = r.get("start")
            rv = r.get("mean") if r.get("mean") is not None else r.get("state")
            if rt is None or rv is None:
                continue
            try:
                val = max(0.0, float(rv)) / 1000.0
            except (ValueError, TypeError):
                continue
            if isinstance(rt, (int, float)):
                ts = rt / 1000.0 if rt > 1e11 else float(rt)
                dt_loc = datetime.fromtimestamp(ts, tz=TZ)
            else:
                dt_loc = datetime.fromisoformat(str(rt).replace("Z", "+00:00")).astimezone(TZ)
            emap[dt_loc.strftime("%Y-%m-%dT%H:00")] = val
        hist[f"{zone_key}_kwh"] = emap
    return hist


def compute_hp_thermal_forecast(meteo_raw: dict, hist: dict, cfg: dict) -> dict:
    """Compute 48h COP curve, adaptive thermal conductance, and 1R1C heating/cooling demand."""
    meteo = (meteo_raw or {}).get("hourly") or {}
    times = meteo.get("time") or []
    temps = meteo.get("temperature_2m") or []
    hums = meteo.get("relative_humidity_2m") or []
    sws = meteo.get("shortwave_radiation") or []

    today_str = str(cfg["today_str"])
    tmrw_str = str(cfg["tomorrow_str"])
    cur_hour = int(cfg["cur_hour"])
    season_mode = str(cfg.get("season_mode") or "Heizen (Winter)")
    t_min = float(cfg.get("comfort_min_c", 20.5))
    t_max = float(cfg.get("comfort_max_c", 23.0))
    t_target = 0.5 * (t_min + t_max)

    eg_t_in = float(cfg.get("eg_temp_in") or t_target)
    og_t_in = float(cfg.get("og_temp_in") or t_target)
    live_t_out = cfg.get("live_temp_out")

    eg_c = float(cfg.get("eg_c_kwh_k", 2.8))
    eg_ua = float(cfg.get("eg_ua_kw_k", 0.065))
    eg_gsol = float(cfg.get("eg_gsol", 0.24))
    eg_qint_share = float(cfg.get("eg_qint_share", 0.42))
    eg_qocc_kw = float(cfg.get("eg_qocc_kw", 0.12))
    og_c = float(cfg.get("og_c_kwh_k", 2.4))
    og_ua = float(cfg.get("og_ua_kw_k", 0.060))
    og_gsol = float(cfg.get("og_gsol", 0.28))
    og_qint_share = float(cfg.get("og_qint_share", 0.30))
    og_qocc_kw = float(cfg.get("og_qocc_kw", 0.08))
    load_today = list(cfg.get("load_today_kwh") or [])
    load_tmrw = list(cfg.get("load_tomorrow_kwh") or [])

    t_map, h_map, sw_map = {}, {}, {}
    for i, ts in enumerate(times):
        key = str(ts)[:16]
        if i < len(temps) and temps[i] is not None:
            t_map[key] = float(temps[i])
        if i < len(hums) and hums[i] is not None:
            h_map[key] = float(hums[i])
        if i < len(sws) and sws[i] is not None:
            sw_map[key] = float(sws[i])

    def _cop_heating(t_out: float, t_in: float, rh: float = 80.0) -> float:
        t_cond = t_in + 12.0 + 273.15
        t_evap = t_out - 6.5 + 273.15
        dt_lift = max(14.0, t_cond - t_evap)
        cop_raw = 0.44 * (t_cond / dt_lift)
        defrost_factor = 1.0
        if -4.0 <= t_out <= 5.0 and rh >= 70.0:
            bell = math.exp(-0.5 * ((t_out - 0.5) / 2.2) ** 2)
            hum_scale = min(1.0, max(0.0, (rh - 65.0) / 30.0))
            defrost_factor = 1.0 - 0.14 * bell * hum_scale
        return round(max(1.8, min(5.6, cop_raw * defrost_factor)), 2)

    def _eer_cooling(t_out: float, t_in: float) -> float:
        dt_lift = max(8.0, (t_out + 8.0) - (t_in - 10.0))
        return round(max(2.4, min(6.0, 0.42 * ((t_in - 10.0 + 273.15) / dt_lift))), 2)

    def _analyze_zone_history(z_map: dict, default_ua: float) -> dict:
        active_hrs = 0
        tot_kwh = 0.0
        xs, ys = [], []
        for k, kwh in z_map.items():
            tot_kwh += kwh
            if kwh > 0.06:
                active_hrs += 1
                to = t_map.get(k)
                if to is not None and to < 18.0:
                    cop_h = _cop_heating(to, 21.5, h_map.get(k, 80.0))
                    xs.append(max(1.0, 21.5 - to))
                    ys.append(kwh * cop_h)
        emp_ua = default_ua
        calibrated = False
        if len(xs) >= 12:
            x_arr = np.array(xs, dtype=float)
            y_arr = np.array(ys, dtype=float)
            slope = float(np.sum(x_arr * y_arr) / max(1e-6, np.sum(x_arr * x_arr)))
            if 0.04 <= slope <= 0.45:
                emp_ua = round(0.55 * default_ua + 0.45 * slope, 3)
                calibrated = True
        return {
            "active_hours_60d": active_hrs,
            "total_kwh_60d": round(tot_kwh, 2),
            "calibrated_ua_kw_k": emp_ua,
            "calibrated_from_history": calibrated,
            "samples_used": len(xs),
        }

    eg_stats = _analyze_zone_history(hist.get("eg_kwh") or {}, eg_ua)
    og_stats = _analyze_zone_history(hist.get("og_kwh") or {}, og_ua)
    eff_eg_ua = eg_stats["calibrated_ua_kw_k"]
    eff_og_ua = og_stats["calibrated_ua_kw_k"]

    today_temps = [t_map.get(f"{today_str}T{h:02d}:00", float(live_t_out or 6.0)) for h in range(24)]
    tmrw_temps = [t_map.get(f"{tmrw_str}T{h:02d}:00", today_temps[h]) for h in range(24)]
    if live_t_out is not None and 0 <= cur_hour < 24:
        offset = float(live_t_out) - today_temps[cur_hour]
        for h in range(24):
            today_temps[h] = round(today_temps[h] + offset * math.exp(-abs(h - cur_hour) / 6.0), 1)
    else:
        today_temps = [round(x, 1) for x in today_temps]
    tmrw_temps = [round(x, 1) for x in tmrw_temps]

    mean_t_out = sum(today_temps) / 24.0
    if season_mode == "Aus":
        active_hvac = "off"
    elif season_mode == "Heizen (Winter)":
        active_hvac = "heat"
    elif season_mode == "Kühlen (Sommer)":
        active_hvac = "cool"
    else:
        active_hvac = "heat" if mean_t_out <= 16.0 else ("cool" if mean_t_out >= 23.5 else "off")

    def _build_day(day_str: str, t_out_24: list, load_24: list) -> dict:
        cops, eg_th, og_th, tot_th, tot_el, sol_kwm2, qint_tot, defrost_risk = [], [], [], [], [], [], [], []
        for h in range(24):
            k = f"{day_str}T{h:02d}:00"
            to = float(t_out_24[h])
            rh = float(h_map.get(k, 80.0))
            sw = float(sw_map.get(k, 0.0)) / 1000.0
            l_kw = float(load_24[h]) if h < len(load_24) else 0.55
            q_int_eg = eg_qint_share * l_kw + eg_qocc_kw
            q_int_og = og_qint_share * l_kw + og_qocc_kw

            if active_hvac == "heat":
                cop = _cop_heating(to, t_target, rh)
                q_eg = max(0.0, eff_eg_ua * max(0.0, t_target - to) - eg_gsol * sw - q_int_eg)
                q_og = max(0.0, eff_og_ua * max(0.0, t_target - to) - og_gsol * sw - q_int_og)
                dr = -3.5 <= to <= 4.5 and rh >= 75.0
            elif active_hvac == "cool":
                cop = _eer_cooling(to, t_target)
                q_eg = max(0.0, eff_eg_ua * max(0.0, to - t_target) + eg_gsol * sw * 1.4 + q_int_eg)
                q_og = max(0.0, eff_og_ua * max(0.0, to - t_target) + og_gsol * sw * 1.6 + q_int_og)
                dr = False
            else:
                cop = _cop_heating(to, t_target, rh)
                q_eg, q_og, dr = 0.0, 0.0, False

            q_tot = q_eg + q_og
            cops.append(cop)
            eg_th.append(round(q_eg, 3))
            og_th.append(round(q_og, 3))
            tot_th.append(round(q_tot, 3))
            tot_el.append(round(q_tot / max(1.5, cop), 3))
            sol_kwm2.append(round(sw, 3))
            qint_tot.append(round(q_int_eg + q_int_og, 3))
            defrost_risk.append(dr)
        return {
            "cop": cops,
            "tot_th_kwh": tot_th,
            "tot_el_kwh": tot_el,
            "solar_kwm2": sol_kwm2,
            "qint_kw": qint_tot,
            "defrost_risk": defrost_risk,
        }

    d_today = _build_day(today_str, today_temps, load_today)
    d_tmrw = _build_day(tmrw_str, tmrw_temps, load_tmrw if load_tmrw else load_today)

    return {
        "active_hvac_mode": active_hvac,
        "season_mode": season_mode,
        "today_elec_kwh": round(sum(d_today["tot_el_kwh"]), 2),
        "tomorrow_elec_kwh": round(sum(d_tmrw["tot_el_kwh"]), 2),
        "today_thermal_kwh": round(sum(d_today["tot_th_kwh"]), 2),
        "tomorrow_thermal_kwh": round(sum(d_tmrw["tot_th_kwh"]), 2),
        "today_internal_gain_kwh": round(sum(d_today["qint_kw"]), 2),
        "avg_cop_today": round(sum(d_today["cop"]) / 24.0, 2),
        "current_cop": d_today["cop"][cur_hour] if 0 <= cur_hour < 24 else 3.5,
        "current_temp_out": today_temps[cur_hour] if 0 <= cur_hour < 24 else 5.0,
        "eg_temp_in": round(eg_t_in, 1),
        "og_temp_in": round(og_t_in, 1),
        "hourly_temp_out_today": today_temps,
        "hourly_temp_out_tomorrow": tmrw_temps,
        "hourly_solar_kwm2_today": d_today["solar_kwm2"],
        "hourly_solar_kwm2_tomorrow": d_tmrw["solar_kwm2"],
        "hourly_cop_today": d_today["cop"],
        "hourly_cop_tomorrow": d_tmrw["cop"],
        "hourly_heat_th_today": d_today["tot_th_kwh"],
        "hourly_heat_th_tomorrow": d_tmrw["tot_th_kwh"],
        "hourly_elec_baseline_today": d_today["tot_el_kwh"],
        "hourly_elec_baseline_tomorrow": d_tmrw["tot_el_kwh"],
        "defrost_risk_hours_today": [h for h, f in enumerate(d_today["defrost_risk"]) if f],
        "thermal_params": {
            "eg_c_kwh_k": eg_c,
            "eg_ua_kw_k": eff_eg_ua,
            "eg_gsol": eg_gsol,
            "eg_qint_share": eg_qint_share,
            "eg_qocc_kw": eg_qocc_kw,
            "og_c_kwh_k": og_c,
            "og_ua_kw_k": eff_og_ua,
            "og_gsol": og_gsol,
            "og_qint_share": og_qint_share,
            "og_qocc_kw": og_qocc_kw,
        },
        "history_stats": {
            "eg": eg_stats,
            "og": og_stats,
            "error": hist.get("error"),
        },
    }
