"""Predictive Grid-State & Netzdienlichkeits-Prognose core (pure Python)."""

from __future__ import annotations

import math as _math


def compute_grid_state_profile(cfg: dict) -> dict:
    """Compute hourly Grid-Stress Index (0..100) and CO2 forecast (gCO2eq/kWh)."""
    cur_hour = int(cfg.get("cur_hour", 0))
    load_mw = cfg.get("load_mw")
    residual_mw = cfg.get("residual_mw")
    renewable_pct = cfg.get("renewable_pct")
    co2_now = cfg.get("co2_now")
    para14a_active = bool(cfg.get("para14a_active", False))
    para14a_limit_w = float(cfg.get("para14a_limit_w", 4200.0))

    price_today = list(cfg.get("price_today") or [])
    price_tomorrow = list(cfg.get("price_tomorrow") or [])
    pv_today = list(cfg.get("pv_today_kwh") or [])
    pv_tomorrow = list(cfg.get("pv_tomorrow_kwh") or [])
    pv_active_kwp = max(0.5, float(cfg.get("pv_active_kwp") or 3.8))

    if len(price_today) < 24:
        p0 = float(cfg.get("current_price") or 0.25)
        price_today = [p0] * 24

    all_prices = price_today[:24] + (price_tomorrow[:24] if len(price_tomorrow) >= 24 else [])
    p_min = min(all_prices) if all_prices else 0.15
    p_max = max(all_prices) if all_prices else 0.35
    p_span = max(0.04, p_max - p_min)

    live_res_ratio = None
    if load_mw is not None and residual_mw is not None and float(load_mw) > 1000.0:
        live_res_ratio = max(0.0, min(1.0, float(residual_mw) / float(load_mw)))
    elif renewable_pct is not None:
        live_res_ratio = max(0.0, min(1.0, 1.0 - float(renewable_pct) / 100.0))

    live_co2_val = (
        float(co2_now)
        if co2_now is not None
        else (180.0 + 420.0 * (live_res_ratio if live_res_ratio is not None else 0.45))
    )

    diurnal_load = [
        0.22, 0.18, 0.16, 0.17, 0.22, 0.34,
        0.55, 0.78, 0.84, 0.80, 0.74, 0.72,
        0.68, 0.64, 0.62, 0.66, 0.78, 0.94,
        1.00, 0.96, 0.84, 0.68, 0.50, 0.34,
    ]

    cur_p_norm = max(0.0, min(1.0, (price_today[cur_hour] - p_min) / p_span))
    base_co2_model_cur = 150.0 + 340.0 * (0.65 * cur_p_norm + 0.35 * diurnal_load[cur_hour])
    co2_offset = max(-180.0, min(220.0, live_co2_val - base_co2_model_cur))

    base_stress_cur = 100.0 * (0.60 * cur_p_norm + 0.40 * diurnal_load[cur_hour])
    if live_res_ratio is not None:
        live_stress_anchor = 100.0 * (
            0.45 * live_res_ratio
            + 0.30 * max(0.0, min(1.0, (live_co2_val - 120.0) / 480.0))
            + 0.25 * cur_p_norm
        )
        stress_offset = max(-25.0, min(25.0, live_stress_anchor - base_stress_cur))
    else:
        stress_offset = 0.0

    def _build_day(prices_24, pv_24, is_today):
        stress_arr, co2_arr, export_risk_arr = [], [], []
        for h in range(24):
            p = float(prices_24[h]) if h < len(prices_24) else float(price_today[cur_hour])
            p_norm = max(0.0, min(1.0, (p - p_min) / p_span))
            if p <= 0.05:
                p_norm = 0.0
            d_load = diurnal_load[h]
            dist = abs(h - cur_hour) if is_today else (24 - cur_hour + h)
            decay = _math.exp(-dist / 10.0)
            raw_stress = 100.0 * (0.60 * p_norm + 0.40 * d_load) + stress_offset * decay

            pv_kw = float(pv_24[h]) if h < len(pv_24) else 0.0
            pv_util = min(1.0, pv_kw / max(0.5, pv_active_kwp * 0.75))
            export_risk_arr.append(round(100.0 * pv_util * (1.0 - 0.5 * p_norm), 1))

            if para14a_active and is_today and cur_hour <= h <= min(23, cur_hour + 2):
                raw_stress = max(raw_stress, 88.0)

            stress_arr.append(round(max(0.0, min(100.0, raw_stress)), 1))
            co2_est = 150.0 + 340.0 * (0.65 * p_norm + 0.35 * d_load) + co2_offset * decay
            co2_arr.append(round(max(60.0, min(750.0, co2_est)), 0))
        return stress_arr, co2_arr, export_risk_arr

    stress_today, co2_today, exp_risk_today = _build_day(price_today, pv_today, True)
    if len(price_tomorrow) >= 24:
        stress_tmrw, co2_tmrw, exp_risk_tmrw = _build_day(price_tomorrow, pv_tomorrow, False)
    else:
        stress_tmrw, co2_tmrw, exp_risk_tmrw = [], [], []

    cur_stress = stress_today[cur_hour]
    if para14a_active:
        traffic_light = "red"
        label = f"§ 14a EnWG Dimmung aktiv (max. {int(para14a_limit_w)} W)"
    elif cur_stress <= 35.0:
        traffic_light = "green"
        label = "Netzdienlich · Hoher EE-Anteil"
    elif cur_stress <= 68.0:
        traffic_light = "yellow"
        label = "Ausgeglichen · Normalbetrieb"
    else:
        traffic_light = "red"
        label = "Netzengpass · Hohe Residuallast"

    return {
        "current_stress": cur_stress,
        "traffic_light": traffic_light,
        "label": label,
        "current_co2_g": round(live_co2_val, 1),
        "current_renewable_pct": round(float(renewable_pct), 1) if renewable_pct is not None else None,
        "current_residual_mw": round(float(residual_mw), 1) if residual_mw is not None else None,
        "current_load_mw": round(float(load_mw), 1) if load_mw is not None else None,
        "para14a_active": para14a_active,
        "para14a_limit_w": int(para14a_limit_w),
        "hourly_stress_today": stress_today,
        "hourly_stress_tomorrow": stress_tmrw,
        "hourly_co2_today": co2_today,
        "hourly_co2_tomorrow": co2_tmrw,
        "hourly_export_risk_today": exp_risk_today,
        "hourly_export_risk_tomorrow": exp_risk_tmrw,
        "green_hours_today": [h for h, v in enumerate(stress_today) if v <= 35.0],
        "red_hours_today": [h for h, v in enumerate(stress_today) if v >= 69.0],
    }
