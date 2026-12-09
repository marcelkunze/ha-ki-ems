"""Coupled Electrical-Thermal Multi-Objective Receding-Horizon MPC Optimizer (Projekt 1 AP 4 + Projekt 2 AP 4).

Simultaneously optimizes:
  1. SOLIX Power Dock (Keller, ~15.4 kWh)
  2. Marstek Venus E 3.0 (OG, ~5.1 kWh)
  3. Anker SOLIX V1 Smart EV Charger (Wallbox, up to 11 kW, flexible EV shifting)
  4. Midea Split Heat Pumps — Klima EG (WZ/SZ) & Klima OG (Atelier/Musik) via
     1R1C building thermal mass buffering & outdoor-temperature-dependent COP(T_out, T_in)

Objective function J = ElectricityCost + GridStressPenalty + CO2Penalty + PeakShaving + WearCost
solved globally via scipy.optimize.linprog (HiGHS LP solver) subject to SoC bounds,
comfort temperature bounds [T_min, T_max], EV departure deadline, physical EEG export
bound (g_exp <= PV), and hard § 14a EnWG (4.2 kW) SteuVE dimming across Wallbox + Storage + Heat Pumps.
"""

from datetime import datetime, timezone

_LAST_APPLIED_SIG = None
_LAST_APPLIED_AT = None


def compute_dynamic_schedule(cfg: dict) -> dict:
    """Solve 24h-48h coupled electrical-thermal multi-objective MPC via HiGHS LP & simulate baseline."""
    import numpy as np
    from scipy.optimize import linprog

    ctrl_map = cfg.get("device_controls") or {}
    pd_ctrl = ctrl_map.get("power_dock") or {}
    ms_ctrl = ctrl_map.get("marstek") or {}
    wb_ctrl = ctrl_map.get("wallbox") or {}
    hp_units_cfg = ctrl_map.get("heat_pumps") or {}
    hydronic_hps = list(ctrl_map.get("heat_pumps_hydronic") or [])

    pd_mode_entity = pd_ctrl.get("mode_entity", "select.solar_energiesystem_solix_power_dock_benutzermodus")
    pd_emergency_charge_entity = pd_ctrl.get("emergency_charge_entity", "switch.solar_energiesystem_solix_power_dock_notladeoption")
    pd_load_preset_entity = pd_ctrl.get("load_preset_entity", "number.solar_energiesystem_solix_power_dock_system_lastvorgabe")
    pd_output_limit_entity = pd_ctrl.get("output_limit_entity", "number.solar_energiesystem_solix_power_dock_abgabelimit")
    pd_soc_max_entity = pd_ctrl.get("soc_max_entity", "number.solar_energiesystem_solix_power_dock_soc_maximum")
    pd_tariff_price_entity = pd_ctrl.get("tariff_price_entity", "number.solar_energiesystem_solix_power_dock_tarifpreis_kwh")
    pd_tariff_period_entity = pd_ctrl.get("tariff_period_entity", "select.solar_energiesystem_solix_power_dock_tarif_nutzungszeit")
    marstek_mode_entity = ms_ctrl.get("mode_entity", "select.marstek_venuse_3_0_operating_mode")

    wb_mode_entity = wb_ctrl.get("mode_entity", "select.v1_smart_ev_charger_ladestation_modus")
    wb_current_entity = wb_ctrl.get("max_current_entity", "select.v1_smart_ev_charger_max_ev_ladestrom")
    wb_solar_mode_entity = wb_ctrl.get("solar_mode_entity", "select.v1_smart_ev_charger_solar_lademodus")
    wb_enable_entity = wb_ctrl.get("enable_switch_entity", "switch.v1_smart_ev_charger_aktiviere_ladevorgang")

    eg_climate_units = list(hp_units_cfg.get("klima_eg") or [
        {"entity_id": "climate.152832117686489_climate", "name": "Wohnzimmer"},
        {"entity_id": "climate.152832117686487_climate", "name": "Schlafzimmer"},
    ])
    og_climate_units = list(hp_units_cfg.get("klima_og") or [
        {"entity_id": "climate.153931629173018_climate", "name": "Atelier"},
        {"entity_id": "climate.152832117545882_climate", "name": "Musikzimmer"},
    ])

    cur_hour = int(cfg["cur_hour"])
    mode = str(cfg["mode"])
    grid_charge_ok = bool(cfg["grid_charge_ok"])
    ctrl_pd = bool(cfg["ctrl_pd"])
    ctrl_ms = bool(cfg["ctrl_ms"])
    ctrl_wb = bool(cfg.get("ctrl_wb", True))
    ctrl_hp_eg = bool(cfg.get("ctrl_hp_eg", True))
    ctrl_hp_og = bool(cfg.get("ctrl_hp_og", True))
    para14a_active = bool(cfg.get("para14a_active", False))
    para14a_limit_kw = max(1.4, float(cfg.get("para14a_limit_w", 4200.0)) / 1000.0)
    grid_weight_cfg = max(0.0, min(1.0, float(cfg.get("grid_friendly_weight", 0.45))))

    ev_target_kwh = max(0.0, float(cfg.get("ev_target_kwh", 0.0)))
    ev_dep_hour = int(cfg.get("ev_departure_hour", 7)) % 24
    ev_max_kw = max(1.38, min(11.0, float(cfg.get("ev_max_power_w", 7400.0)) / 1000.0))
    ev_plugged = bool(cfg.get("ev_plugged", False))

    # Heat pump thermal parameters
    hp_hvac_mode = str(cfg.get("hp_hvac_mode") or "off")  # "heat", "cool", "off"
    hp_active = (hp_hvac_mode in ("heat", "cool")) and (ctrl_hp_eg or ctrl_hp_og)
    t_min_c = float(cfg.get("hp_comfort_min_c", 20.5))
    t_max_c = max(t_min_c + 0.5, float(cfg.get("hp_comfort_max_c", 23.0)))
    t_mid_c = 0.5 * (t_min_c + t_max_c)
    hp_max_tot_kw = max(0.6, float(cfg.get("hp_max_power_w", 2600.0)) / 1000.0)
    hp_eg_max_kw = min(1.8, hp_max_tot_kw) if (hp_active and ctrl_hp_eg) else 0.0
    hp_og_max_kw = min(1.8, hp_max_tot_kw) if (hp_active and ctrl_hp_og) else 0.0

    tp = cfg.get("hp_thermal_params") or {}
    c_eg = max(1.0, float(tp.get("eg_c_kwh_k", 2.8)))
    ua_eg = max(0.04, float(tp.get("eg_ua_kw_k", 0.065)))
    g_eg = float(tp.get("eg_gsol", 0.24))
    qint_eg_share = float(tp.get("eg_qint_share", 0.42))
    qocc_eg_kw = float(tp.get("eg_qocc_kw", 0.12))
    c_og = max(1.0, float(tp.get("og_c_kwh_k", 2.4)))
    ua_og = max(0.04, float(tp.get("og_ua_kw_k", 0.060)))
    g_og = float(tp.get("og_gsol", 0.28))
    qint_og_share = float(tp.get("og_qint_share", 0.30))
    qocc_og_kw = float(tp.get("og_qocc_kw", 0.08))
    a_eg = min(0.35, ua_eg / c_eg)
    a_og = min(0.35, ua_og / c_og)

    t_eg0 = float(cfg.get("eg_temp_in") if cfg.get("eg_temp_in") is not None else t_mid_c)
    t_og0 = float(cfg.get("og_temp_in") if cfg.get("og_temp_in") is not None else t_mid_c)

    # Horizon input arrays
    price_today = list(cfg["price_today"] or [])
    price_tomorrow = list(cfg["price_tomorrow"] or [])
    pv_today = list(cfg["pv_today_kwh"] or [])
    pv_tomorrow = list(cfg["pv_tomorrow_kwh"] or [])
    pv_es_today = list(cfg.get("pv_es_today_kwh") or [])
    pv_es_tomorrow = list(cfg.get("pv_es_tomorrow_kwh") or [])
    pv_go_today = list(cfg.get("pv_go_today_kwh") or [])
    pv_go_tomorrow = list(cfg.get("pv_go_tomorrow_kwh") or [])
    stress_today = list(cfg.get("grid_stress_today") or [])
    stress_tomorrow = list(cfg.get("grid_stress_tomorrow") or [])
    co2_today = list(cfg.get("grid_co2_today") or [])
    co2_tomorrow = list(cfg.get("grid_co2_tomorrow") or [])
    tout_today = list(cfg.get("hp_temp_out_today") or [])
    tout_tomorrow = list(cfg.get("hp_temp_out_tomorrow") or [])
    sol_today = list(cfg.get("hp_solar_kwm2_today") or [])
    sol_tomorrow = list(cfg.get("hp_solar_kwm2_tomorrow") or [])
    cop_today = list(cfg.get("hp_cop_today") or [])
    cop_tomorrow = list(cfg.get("hp_cop_tomorrow") or [])

    if not price_today:
        p_cur = float(cfg.get("current_price") or 0.25)
        price_today = [p_cur] * 24
    if not pv_today:
        pv_today = [0.0] * 24
    if len(pv_es_today) < 24:
        pv_es_today = [x * 0.55 for x in pv_today[:24]]
    if len(pv_go_today) < 24:
        pv_go_today = [x * 0.45 for x in pv_today[:24]]
    if len(stress_today) < 24:
        stress_today = [50.0] * 24
    if len(co2_today) < 24:
        co2_today = [320.0] * 24
    if len(tout_today) < 24:
        tout_today = [6.0] * 24
    if len(sol_today) < 24:
        sol_today = [round(x * 0.35, 3) for x in pv_today[:24]]
    if len(cop_today) < 24:
        cop_today = [3.6] * 24

    horizon_prices = price_today[cur_hour:24]
    horizon_pv = pv_today[cur_hour:24] if len(pv_today) >= 24 else [0.0] * (24 - cur_hour)
    horizon_pv_es = pv_es_today[cur_hour:24]
    horizon_pv_go = pv_go_today[cur_hour:24]
    horizon_stress = stress_today[cur_hour:24]
    horizon_co2 = co2_today[cur_hour:24]
    horizon_tout = tout_today[cur_hour:24]
    horizon_sol = sol_today[cur_hour:24]
    horizon_cop = cop_today[cur_hour:24]
    horizon_meta = [("today", h) for h in range(cur_hour, 24)]

    if len(price_tomorrow) >= 24:
        horizon_prices = horizon_prices + price_tomorrow[:24]
        p_tmrw = pv_tomorrow[:24] if len(pv_tomorrow) >= 24 else [0.0] * 24
        horizon_pv = horizon_pv + p_tmrw
        horizon_pv_es = horizon_pv_es + (pv_es_tomorrow[:24] if len(pv_es_tomorrow) >= 24 else [x * 0.55 for x in p_tmrw])
        horizon_pv_go = horizon_pv_go + (pv_go_tomorrow[:24] if len(pv_go_tomorrow) >= 24 else [x * 0.45 for x in p_tmrw])
        horizon_stress = horizon_stress + (stress_tomorrow[:24] if len(stress_tomorrow) >= 24 else [50.0] * 24)
        horizon_co2 = horizon_co2 + (co2_tomorrow[:24] if len(co2_tomorrow) >= 24 else [320.0] * 24)
        horizon_tout = horizon_tout + (tout_tomorrow[:24] if len(tout_tomorrow) >= 24 else tout_today[:24])
        horizon_sol = horizon_sol + (sol_tomorrow[:24] if len(sol_tomorrow) >= 24 else [round(x * 0.35, 3) for x in p_tmrw])
        horizon_cop = horizon_cop + (cop_tomorrow[:24] if len(cop_tomorrow) >= 24 else cop_today[:24])
        horizon_meta = horizon_meta + [("tomorrow", h) for h in range(24)]

    n = min(len(horizon_prices), len(horizon_pv), len(horizon_meta))
    if n == 0:
        return {"error": "empty_horizon", "schedule": [], "current_slot": None, "summary": {}, "pending_commands": []}

    horizon_prices = [float(x) for x in horizon_prices[:n]]
    horizon_pv = [float(x) for x in horizon_pv[:n]]
    horizon_pv_es = [float(x) for x in horizon_pv_es[:n]]
    horizon_pv_go = [float(x) for x in horizon_pv_go[:n]]
    horizon_stress = [float(x) for x in horizon_stress[:n]]
    horizon_co2 = [float(x) for x in horizon_co2[:n]]
    horizon_tout = [float(x) for x in horizon_tout[:n]]
    horizon_sol = [max(0.0, float(x)) for x in horizon_sol[:n]]
    horizon_cop = [max(1.8, float(x)) for x in horizon_cop[:n]]
    horizon_meta = horizon_meta[:n]

    # Hourly base load forecast
    load_today_ai = list(cfg.get("load_today_kwh") or [])
    load_tmrw_ai = list(cfg.get("load_tomorrow_kwh") or [])
    load_source = str(cfg.get("load_forecast_source") or "Statisches Profil")
    use_ai_load = (load_source != "Statisches Profil") and (len(load_today_ai) >= 24)

    load_weights = [
        0.48, 0.44, 0.42, 0.42, 0.44, 0.56,
        0.88, 1.18, 1.14, 0.96, 0.92, 1.06,
        1.16, 1.08, 0.96, 0.98, 1.18, 1.56,
        1.78, 1.72, 1.48, 1.24, 0.92, 0.64,
    ]
    w_sum = sum(load_weights)
    daily_load_kwh = float(cfg["daily_load_kwh"])
    live_home_kw = max(0.05, float(cfg["live_home_w"]) / 1000.0)

    horizon_load = []
    for idx, (day_tag, h) in enumerate(horizon_meta):
        if use_ai_load:
            est = max(0.05, float(load_tmrw_ai[h])) if (day_tag == "tomorrow" and len(load_tmrw_ai) >= 24) else max(0.05, float(load_today_ai[h]))
        else:
            est = daily_load_kwh * (load_weights[h] / w_sum)
        if idx == 0:
            est = 0.55 * live_home_kw + 0.45 * est
        horizon_load.append(round(est, 3))
    if not use_ai_load:
        load_source = "Statisches Profil"

    # Battery fleet specs
    pd_cap = max(1.0, float(cfg["pd_cap_kwh"]))
    ms_cap = max(1.0, float(cfg["ms_cap_kwh"]))
    tot_cap = pd_cap + ms_cap

    pd_soc0 = max(0.0, min(100.0, float(cfg["pd_soc"])))
    ms_soc0 = max(0.0, min(100.0, float(cfg["ms_soc"])))
    pd_e0 = pd_cap * (pd_soc0 / 100.0)
    ms_e0 = ms_cap * (ms_soc0 / 100.0)

    min_soc = max(5.0, min(80.0, float(cfg["min_soc"])))
    max_grid_soc = max(min_soc + 5.0, min(100.0, float(cfg["max_grid_soc"])))
    eta_rt = max(0.60, min(0.98, float(cfg["eta_rt"])))
    eta_c = eta_rt ** 0.5
    eta_d = eta_rt ** 0.5
    wear_cost = max(0.0, float(cfg["wear_cost"]))
    price_threshold = float(cfg["price_threshold"])
    feed_in_tariff = float(cfg["feed_in_tariff"])

    pd_max_chg_kw = (float(cfg["pd_charge_w"]) / 1000.0) if ctrl_pd else 0.0
    ms_max_chg_kw = (float(cfg["ms_charge_w"]) / 1000.0) if ctrl_ms else 0.0
    pd_max_dis_kw = 4.8 if ctrl_pd else 0.0
    ms_max_dis_kw = 2.5 if ctrl_ms else 0.0

    # EV deadline
    dep_idx = n
    if ev_target_kwh > 0.05:
        for i in range(1, n):
            if horizon_meta[i][1] == ev_dep_hour:
                dep_idx = i
                break
    ev_slot_cap = min(ev_max_kw, para14a_limit_kw) if para14a_active else ev_max_kw
    ev_req_kwh = min(ev_target_kwh, max(0.0, dep_idx * ev_slot_cap * 0.98)) if (ctrl_wb and ev_target_kwh > 0.05) else 0.0

    # ---- 1. Baseline Simulation (Self-Consumption + Immediate EV + Constant-Setpoint Thermostat WP) ----
    def _simulate_baseline():
        pd_e = pd_e0
        ms_e = ms_e0
        pd_min_e = min(pd_e0, pd_cap * (min_soc / 100.0))
        ms_min_e = min(ms_e0, ms_cap * (min_soc / 100.0))
        ev_rem = ev_req_kwh
        te = t_eg0
        to_in = t_og0

        tot_cost = 0.0
        tot_co2_kg = 0.0
        peak_imp = 0.0
        peak_exp = 0.0
        w_str_num = 0.0
        w_str_den = 0.0
        tot_hp_kwh = 0.0
        rows = []

        for i in range(n):
            day_tag, hr = horizon_meta[i]
            price = horizon_prices[i]
            pv = horizon_pv[i]
            load = horizon_load[i]
            stress = horizon_stress[i]
            co2_g = horizon_co2[i]
            t_out = horizon_tout[i]
            cop = horizon_cop[i]

            # Rule-based constant-setpoint thermostat for WP (1R1C incl. solar + internal heat gains)
            hp_eg_kw = 0.0
            hp_og_kw = 0.0
            sol_m = 1.0 if hp_hvac_mode == "heat" else 1.4
            gain_eg = (g_eg * horizon_sol[i] * sol_m + qint_eg_share * load + qocc_eg_kw) / c_eg
            gain_og = (g_og * horizon_sol[i] * sol_m + qint_og_share * load + qocc_og_kw) / c_og
            if hp_active and hp_hvac_mode == "heat":
                if ctrl_hp_eg:
                    t_free = (1.0 - a_eg) * te + a_eg * t_out + gain_eg
                    if t_free < t_mid_c:
                        hp_eg_kw = min(hp_eg_max_kw, max(0.0, (t_mid_c - t_free) * c_eg / cop))
                    te = t_free + (cop / c_eg) * hp_eg_kw
                if ctrl_hp_og:
                    t_free = (1.0 - a_og) * to_in + a_og * t_out + gain_og
                    if t_free < t_mid_c:
                        hp_og_kw = min(hp_og_max_kw, max(0.0, (t_mid_c - t_free) * c_og / cop))
                    to_in = t_free + (cop / c_og) * hp_og_kw
            elif hp_active and hp_hvac_mode == "cool":
                if ctrl_hp_eg:
                    t_free = (1.0 - a_eg) * te + a_eg * t_out + gain_eg
                    if t_free > t_mid_c:
                        hp_eg_kw = min(hp_eg_max_kw, max(0.0, (t_free - t_mid_c) * c_eg / cop))
                    te = t_free - (cop / c_eg) * hp_eg_kw
                if ctrl_hp_og:
                    t_free = (1.0 - a_og) * to_in + a_og * t_out + gain_og
                    if t_free > t_mid_c:
                        hp_og_kw = min(hp_og_max_kw, max(0.0, (t_free - t_mid_c) * c_og / cop))
                    to_in = t_free - (cop / c_og) * hp_og_kw
            if hp_eg_kw + hp_og_kw > hp_max_tot_kw:
                sc = hp_max_tot_kw / (hp_eg_kw + hp_og_kw)
                hp_eg_kw *= sc
                hp_og_kw *= sc
            tot_hp_kwh += hp_eg_kw + hp_og_kw

            ev_kw = 0.0
            if ev_rem > 0.01 and i < dep_idx:
                ev_kw = min(ev_rem, ev_slot_cap)
                ev_rem -= ev_kw

            net = load + ev_kw + hp_eg_kw + hp_og_kw - pv
            pd_w = 0.0
            ms_w = 0.0
            if net < 0:
                surplus = -net
                pd_free = max(0.0, pd_cap - pd_e) / eta_c
                ms_free = max(0.0, ms_cap - ms_e) / eta_c
                tot_pv_h = horizon_pv_es[i] + horizon_pv_go[i]
                es_share = (horizon_pv_es[i] / tot_pv_h) if tot_pv_h > 0.01 else 0.55
                pd_in = min(pd_free, surplus * es_share, 4.8)
                ms_in = min(ms_free, surplus * (1.0 - es_share), 2.5)
                rem_s = max(0.0, surplus - pd_in - ms_in)
                if rem_s > 0.01 and pd_free > pd_in:
                    ex = min(rem_s, pd_free - pd_in, 4.8 - pd_in)
                    pd_in += ex
                    rem_s -= ex
                if rem_s > 0.01 and ms_free > ms_in:
                    ex = min(rem_s, ms_free - ms_in, 2.5 - ms_in)
                    ms_in += ex
                    rem_s -= ex
                pd_e += pd_in * eta_c
                ms_e += ms_in * eta_c
                pd_w = round(pd_in * 1000.0)
                ms_w = round(ms_in * 1000.0)
                grid_ac = -rem_s
            else:
                pd_av = max(0.0, pd_e - pd_min_e) * eta_d
                ms_av = max(0.0, ms_e - ms_min_e) * eta_d
                tot_av = pd_av + ms_av
                if tot_av > 0.01:
                    pd_out = min(pd_av, net * (pd_av / tot_av), 4.8)
                    ms_out = min(ms_av, max(0.0, net - pd_out), 2.5)
                    rem = max(0.0, net - pd_out - ms_out)
                    if rem > 0.01 and pd_av > pd_out:
                        ex = min(rem, pd_av - pd_out, 4.8 - pd_out)
                        pd_out += ex
                        rem -= ex
                    if rem > 0.01 and ms_av > ms_out:
                        ex = min(rem, ms_av - ms_out, 2.5 - ms_out)
                        ms_out += ex
                    pd_e -= pd_out / eta_d
                    ms_e -= ms_out / eta_d
                    pd_w = -round(pd_out * 1000.0)
                    ms_w = -round(ms_out * 1000.0)
                    grid_ac = max(0.0, net - pd_out - ms_out)
                else:
                    grid_ac = net

            if grid_ac >= 0:
                tot_cost += grid_ac * price
                tot_co2_kg += grid_ac * co2_g / 1000.0
                peak_imp = max(peak_imp, grid_ac)
                w_str_num += grid_ac * stress
                w_str_den += grid_ac
            else:
                tot_cost += grid_ac * feed_in_tariff
                peak_exp = max(peak_exp, -grid_ac)

            rows.append(
                {
                    "idx": i,
                    "day": day_tag,
                    "hour": hr,
                    "label": f"{'Mo ' if day_tag == 'tomorrow' else ''}{hr:02d}:00",
                    "price": round(price, 4),
                    "pv_kw": round(pv, 2),
                    "load_kw": round(load, 2),
                    "ev_w": int(round(ev_kw * 1000.0)),
                    "ev_action": "charge_ev" if ev_kw > 0.2 else "idle",
                    "hp_eg_w": int(round(hp_eg_kw * 1000.0)),
                    "hp_og_w": int(round(hp_og_kw * 1000.0)),
                    "hp_w": int(round((hp_eg_kw + hp_og_kw) * 1000.0)),
                    "eg_temp_c": round(te, 1),
                    "og_temp_c": round(to_in, 1),
                    "cop": round(cop, 2),
                    "hp_flow_temp_c": round(max(28.0, min(48.0, 38.0 - 0.50 * (horizon_tout[i] - 2.0))), 1),
                    "hp_sg_ready": 2,
                    "grid_stress": round(stress, 1),
                    "co2_g": round(co2_g, 0),
                    "action": "pv_surplus" if (load - pv) < -0.05 else ("manual" if mode == "Manuell" else "self_consumption"),
                    "power_dock_action": "smartmeter",
                    "power_dock_w": int(pd_w),
                    "marstek_action": "Auto",
                    "marstek_w": int(ms_w),
                    "pd_soc": round(max(0.0, min(100.0, (pd_e / pd_cap) * 100.0)), 1),
                    "ms_soc": round(max(0.0, min(100.0, (ms_e / ms_cap) * 100.0)), 1),
                    "projected_soc": round(((pd_e + ms_e) / tot_cap) * 100.0, 1),
                    "projected_grid_kw": round(grid_ac, 2),
                }
            )
        avg_s = (w_str_num / w_str_den) if w_str_den > 0.01 else 50.0
        return {
            "cost": round(tot_cost, 3),
            "co2_kg": round(tot_co2_kg, 2),
            "peak_imp": round(peak_imp, 2),
            "peak_exp": round(peak_exp, 2),
            "hp_kwh": round(tot_hp_kwh, 2),
            "grid_score": round(max(0.0, min(100.0, 100.0 - avg_s)), 1),
            "rows": rows,
        }

    baseline = _simulate_baseline()

    # ---- 2. Coupled Electrical-Thermal Multi-Objective HiGHS LP ----
    avg_price = sum(horizon_prices) / n
    max_price = max(horizon_prices)
    min_price = min(horizon_prices)
    avg_cop = sum(horizon_cop) / n
    economic_max_charge_price = round((max_price - wear_cost) * eta_rt, 4)
    effective_charge_cutoff = min(price_threshold, max(min_price, economic_max_charge_price))

    use_lp = mode in ("Netzdienlich (MPC)", "Preisoptimiert", "Spitzenlastkappung", "Notstrom-Reserve")
    solver_used = "Regelbasiert"
    schedule = []
    opt_cost = baseline["cost"]
    opt_co2_kg = baseline["co2_kg"]
    opt_peak_imp = baseline["peak_imp"]
    opt_peak_exp = baseline["peak_exp"]
    opt_grid_score = baseline["grid_score"]
    planned_grid_chg_kwh = 0.0
    planned_ev_kwh = round(ev_req_kwh, 2)
    planned_hp_kwh = baseline["hp_kwh"]

    if not use_lp:
        schedule = baseline["rows"]
    else:
        if mode == "Netzdienlich (MPC)":
            w_grid = grid_weight_cfg
            w_peak_imp = 0.05 + 0.28 * w_grid
            w_peak_exp = 0.02 + 0.10 * w_grid
            w_soft_hi = 0.03 + 0.14 * w_grid
            eff_min_soc = min_soc
            allow_grid_chg = grid_charge_ok
        elif mode == "Spitzenlastkappung":
            w_grid = 0.35
            w_peak_imp = 1.60
            w_peak_exp = 0.10
            w_soft_hi = 0.35
            eff_min_soc = min_soc
            allow_grid_chg = grid_charge_ok
        elif mode == "Notstrom-Reserve":
            w_grid = 0.15
            w_peak_imp = 0.05
            w_peak_exp = 0.02
            w_soft_hi = 0.02
            eff_min_soc = max(min_soc, 50.0)
            allow_grid_chg = grid_charge_ok
        else:
            w_grid = 0.0
            w_peak_imp = 0.015
            w_peak_exp = 0.005
            w_soft_hi = 0.005
            eff_min_soc = min_soc
            allow_grid_chg = grid_charge_ok

        # Variable layout: 14*n + 2
        # 0:pd_chg, 1:pd_dis, 2:ms_chg, 3:ms_dis, 4:ev, 5:g_imp, 6:g_exp, 7:e_pd, 8:e_ms, 9:g_imp_hi
        # 10:hp_eg, 11:hp_og, 12:T_eg, 13:T_og | 14*n: peak_imp, 14*n+1: peak_exp
        n_vars = 14 * n + 2
        c = np.zeros(n_vars, dtype=float)
        bounds = []

        pd_grid_max_e = pd_cap * (max_grid_soc / 100.0)
        ms_grid_max_e = ms_cap * (max_grid_soc / 100.0)
        pd_min_e_target = pd_cap * (eff_min_soc / 100.0)
        ms_min_e_target = ms_cap * (eff_min_soc / 100.0)

        cum_pv_es = 0.0
        cum_pv_go = 0.0
        pd_ub_list = []
        ms_ub_list = []
        for t in range(n):
            surplus_t = max(0.0, horizon_pv[t] - horizon_load[t])
            tot_pv_h = horizon_pv_es[t] + horizon_pv_go[t]
            es_share = (horizon_pv_es[t] / tot_pv_h) if tot_pv_h > 0.01 else 0.55
            cum_pv_es += surplus_t * es_share
            cum_pv_go += surplus_t * (1.0 - es_share)
            if allow_grid_chg:
                pd_ub_list.append(min(pd_cap, max(pd_e0, pd_grid_max_e) + cum_pv_es * eta_c))
                ms_ub_list.append(min(ms_cap, max(ms_e0, ms_grid_max_e) + cum_pv_go * eta_c))
            else:
                pd_ub_list.append(pd_cap)
                ms_ub_list.append(ms_cap)

        # Compute guaranteed-feasible thermal reachable envelopes (1R1C + solar + internal gains)
        sol_mult = 1.0 if hp_hvac_mode == "heat" else 1.4

        def _thermal_envelope(t0, a_z, c_z, g_z, qint_s, qocc_z, p_max_z, enabled_z):
            if not (hp_active and enabled_z):
                return [(0.0, 45.0)] * n
            t_pass = t0
            t_full = t0
            env = []
            for t in range(n):
                gain_z = (g_z * horizon_sol[t] * sol_mult + qint_s * horizon_load[t] + qocc_z) / c_z
                t_pass = (1.0 - a_z) * t_pass + a_z * horizon_tout[t] + gain_z
                if hp_hvac_mode == "heat":
                    t_full = (1.0 - a_z) * t_full + a_z * horizon_tout[t] + gain_z + (horizon_cop[t] / c_z) * p_max_z
                    lb = min(t_min_c, t_full - 0.15)
                    ub = max(t_max_c, t_pass + 0.15)
                else:
                    t_full = (1.0 - a_z) * t_full + a_z * horizon_tout[t] + gain_z - (horizon_cop[t] / c_z) * p_max_z
                    lb = min(t_min_c, t_pass - 0.15)
                    ub = max(t_max_c, t_full + 0.15)
                if lb > ub:
                    lb, ub = ub - 0.1, lb + 0.1
                env.append((lb, ub))
            return env

        eg_t_bounds = _thermal_envelope(t_eg0, a_eg, c_eg, g_eg, qint_eg_share, qocc_eg_kw, hp_eg_max_kw, ctrl_hp_eg)
        og_t_bounds = _thermal_envelope(t_og0, a_og, c_og, g_og, qint_og_share, qocc_og_kw, hp_og_max_kw, ctrl_hp_og)

        # Bounds & objective vector
        for t in range(n):
            pv_surplus_t = max(0.0, horizon_pv[t] - horizon_load[t])
            ub = max(pd_max_chg_kw, min(4.8, pv_surplus_t)) if ctrl_pd else min(4.8, pv_surplus_t)
            bounds.append((0.0, ub))
            c[0 * n + t] = 0.5 * wear_cost + 0.001
        for t in range(n):
            bounds.append((0.0, pd_max_dis_kw if ctrl_pd else 4.8))
            c[1 * n + t] = 0.5 * wear_cost + 0.001
        for t in range(n):
            pv_surplus_t = max(0.0, horizon_pv[t] - horizon_load[t])
            ub = max(ms_max_chg_kw, min(2.5, pv_surplus_t)) if ctrl_ms else min(2.5, pv_surplus_t)
            bounds.append((0.0, ub))
            c[2 * n + t] = 0.5 * wear_cost + 0.0015
        for t in range(n):
            bounds.append((0.0, ms_max_dis_kw if ctrl_ms else 2.5))
            c[3 * n + t] = 0.5 * wear_cost + 0.0015
        for t in range(n):
            ub_ev = ev_slot_cap if (ctrl_wb and ev_req_kwh > 0.05 and t < dep_idx) else 0.0
            bounds.append((0.0, ub_ev))
            c[4 * n + t] = 0.0002 * t
        for t in range(n):
            bounds.append((0.0, None))
            stress_pen = w_grid * 0.18 * (horizon_stress[t] / 100.0)
            co2_pen = w_grid * 0.15 * (horizon_co2[t] / 1000.0)
            c[5 * n + t] = horizon_prices[t] + stress_pen + co2_pen
        # Block 6: g_exp (physically bounded by PV generation per EEG)
        for t in range(n):
            bounds.append((0.0, max(0.0, float(horizon_pv[t]))))
            c[6 * n + t] = -feed_in_tariff
        # Block 7: e_pd
        for t in range(n):
            max_reach = pd_e0 + (t + 1) * max(0.1, pd_max_chg_kw) * eta_c
            lb_t = min(pd_e0, pd_min_e_target) if mode != "Notstrom-Reserve" else min(pd_min_e_target, max_reach * 0.95)
            ub_t = max(lb_t, pd_ub_list[t])
            bounds.append((lb_t, ub_t))
        # Block 8: e_ms
        for t in range(n):
            max_reach = ms_e0 + (t + 1) * max(0.1, ms_max_chg_kw) * eta_c
            lb_t = min(ms_e0, ms_min_e_target) if mode != "Notstrom-Reserve" else min(ms_min_e_target, max_reach * 0.95)
            ub_t = max(lb_t, ms_ub_list[t])
            bounds.append((lb_t, ub_t))
        # Block 9: g_imp_hi
        for t in range(n):
            bounds.append((0.0, None))
            c[9 * n + t] = w_soft_hi
        # Block 10: hp_eg
        for t in range(n):
            bounds.append((0.0, hp_eg_max_kw))
            c[10 * n + t] = 0.002  # tiny compressor-cycling smoothing cost
        # Block 11: hp_og
        for t in range(n):
            bounds.append((0.0, hp_og_max_kw))
            c[11 * n + t] = 0.002
        # Block 12: T_eg
        for t in range(n):
            bounds.append(eg_t_bounds[t])
        # Block 13: T_og
        for t in range(n):
            bounds.append(og_t_bounds[t])
        # Peak scalars
        bounds.append((0.0, None))
        c[14 * n + 0] = w_peak_imp
        bounds.append((0.0, None))
        c[14 * n + 1] = w_peak_exp

        # Terminal SoC & Thermal Buffer Valuation
        term_val = max(feed_in_tariff, avg_price * eta_d - 0.5 * wear_cost)
        c[7 * n + (n - 1)] = -term_val
        c[8 * n + (n - 1)] = -term_val
        if hp_active:
            term_th_val = (avg_price / max(2.0, avg_cop)) * 0.85
            if hp_hvac_mode == "heat":
                if ctrl_hp_eg:
                    c[12 * n + (n - 1)] = -term_th_val * c_eg
                if ctrl_hp_og:
                    c[13 * n + (n - 1)] = -term_th_val * c_og
            else:
                if ctrl_hp_eg:
                    c[12 * n + (n - 1)] = term_th_val * c_eg
                if ctrl_hp_og:
                    c[13 * n + (n - 1)] = term_th_val * c_og

        # Equality constraints: 5*n rows
        A_eq = np.zeros((5 * n, n_vars), dtype=float)
        b_eq = np.zeros(5 * n, dtype=float)
        sign_hp = -1.0 if hp_hvac_mode == "heat" else 1.0
        for t in range(n):
            # 1) Electrical power balance (now coupled with HP EG + HP OG!)
            r0 = t
            A_eq[r0, 5 * n + t] = 1.0
            A_eq[r0, 6 * n + t] = -1.0
            A_eq[r0, 0 * n + t] = -1.0
            A_eq[r0, 1 * n + t] = 1.0
            A_eq[r0, 2 * n + t] = -1.0
            A_eq[r0, 3 * n + t] = 1.0
            A_eq[r0, 4 * n + t] = -1.0
            A_eq[r0, 10 * n + t] = -1.0
            A_eq[r0, 11 * n + t] = -1.0
            b_eq[r0] = horizon_load[t] - horizon_pv[t]

            # 2) Power Dock SoC continuity
            r1 = n + t
            A_eq[r1, 7 * n + t] = 1.0
            if t > 0:
                A_eq[r1, 7 * n + (t - 1)] = -1.0
            else:
                b_eq[r1] = pd_e0
            A_eq[r1, 0 * n + t] = -eta_c
            A_eq[r1, 1 * n + t] = 1.0 / eta_d

            # 3) Marstek SoC continuity
            r2 = 2 * n + t
            A_eq[r2, 8 * n + t] = 1.0
            if t > 0:
                A_eq[r2, 8 * n + (t - 1)] = -1.0
            else:
                b_eq[r2] = ms_e0
            A_eq[r2, 2 * n + t] = -eta_c
            A_eq[r2, 3 * n + t] = 1.0 / eta_d

            # 4) Klima EG 1R1C thermal zone dynamics (incl. solar + internal heat gains)
            r3 = 3 * n + t
            A_eq[r3, 12 * n + t] = 1.0
            gain_eg = (g_eg * horizon_sol[t] * sol_mult + qint_eg_share * horizon_load[t] + qocc_eg_kw) / c_eg
            if t > 0:
                A_eq[r3, 12 * n + (t - 1)] = -(1.0 - a_eg)
                b_eq[r3] = a_eg * horizon_tout[t] + gain_eg
            else:
                b_eq[r3] = (1.0 - a_eg) * t_eg0 + a_eg * horizon_tout[t] + gain_eg
            if hp_active and ctrl_hp_eg:
                A_eq[r3, 10 * n + t] = sign_hp * (horizon_cop[t] / c_eg)

            # 5) Klima OG 1R1C thermal zone dynamics (incl. solar + internal heat gains)
            r4 = 4 * n + t
            A_eq[r4, 13 * n + t] = 1.0
            gain_og = (g_og * horizon_sol[t] * sol_mult + qint_og_share * horizon_load[t] + qocc_og_kw) / c_og
            if t > 0:
                A_eq[r4, 13 * n + (t - 1)] = -(1.0 - a_og)
                b_eq[r4] = a_og * horizon_tout[t] + gain_og
            else:
                b_eq[r4] = (1.0 - a_og) * t_og0 + a_og * horizon_tout[t] + gain_og
            if hp_active and ctrl_hp_og:
                A_eq[r4, 11 * n + t] = sign_hp * (horizon_cop[t] / c_og)

        # Inequality constraints
        ub_rows = []
        ub_rhs = []
        soft_imp_kw = 2.5

        for t in range(n):
            row = np.zeros(n_vars, dtype=float)
            row[5 * n + t] = 1.0
            row[14 * n + 0] = -1.0
            ub_rows.append(row)
            ub_rhs.append(0.0)

            row = np.zeros(n_vars, dtype=float)
            row[6 * n + t] = 1.0
            row[14 * n + 1] = -1.0
            ub_rows.append(row)
            ub_rhs.append(0.0)

            row = np.zeros(n_vars, dtype=float)
            row[5 * n + t] = 1.0
            row[9 * n + t] = -1.0
            ub_rows.append(row)
            ub_rhs.append(soft_imp_kw)

            # Combined Heat Pump electric cap
            if hp_active:
                row = np.zeros(n_vars, dtype=float)
                row[10 * n + t] = 1.0
                row[11 * n + t] = 1.0
                ub_rows.append(row)
                ub_rhs.append(hp_max_tot_kw)

            if not allow_grid_chg:
                row = np.zeros(n_vars, dtype=float)
                row[5 * n + t] = 1.0
                row[4 * n + t] = -1.0
                row[10 * n + t] = -1.0
                row[11 * n + t] = -1.0
                ub_rows.append(row)
                ub_rhs.append(max(0.0, horizon_load[t] - horizon_pv[t]))
            else:
                surplus_t = max(0.0, horizon_pv[t] - horizon_load[t])
                if pd_max_chg_kw < 4.8:
                    row = np.zeros(n_vars, dtype=float)
                    row[0 * n + t] = 1.0
                    ub_rows.append(row)
                    ub_rhs.append(pd_max_chg_kw + surplus_t)
                if ms_max_chg_kw < 2.5:
                    row = np.zeros(n_vars, dtype=float)
                    row[2 * n + t] = 1.0
                    ub_rows.append(row)
                    ub_rhs.append(ms_max_chg_kw + surplus_t)

            # § 14a EnWG hard dimming across ALL SteuVE (Wallbox + Grid-Charging Storage + Heat Pumps)
            if para14a_active:
                row = np.zeros(n_vars, dtype=float)
                row[4 * n + t] = 1.0
                row[0 * n + t] = 1.0
                row[2 * n + t] = 1.0
                row[10 * n + t] = 1.0
                row[11 * n + t] = 1.0
                ub_rows.append(row)
                ub_rhs.append(para14a_limit_kw + horizon_pv[t])

        if ev_req_kwh > 0.05:
            row_min = np.zeros(n_vars, dtype=float)
            row_max = np.zeros(n_vars, dtype=float)
            for t in range(dep_idx):
                row_min[4 * n + t] = -1.0
                row_max[4 * n + t] = 1.0
            ub_rows.append(row_min)
            ub_rhs.append(-ev_req_kwh)
            ub_rows.append(row_max)
            ub_rhs.append(ev_req_kwh + 0.02)

        lp_res = linprog(
            c,
            A_ub=np.vstack(ub_rows),
            b_ub=np.array(ub_rhs, dtype=float),
            A_eq=A_eq,
            b_eq=b_eq,
            bounds=bounds,
            method="highs",
        )

        if lp_res.success and lp_res.x is not None:
            solver_used = "MPC HiGHS LP (El.+Therm.)" if hp_active else "MPC HiGHS LP"
            x = lp_res.x
            tot_cost = 0.0
            tot_co2 = 0.0
            p_imp_max = 0.0
            p_exp_max = 0.0
            w_str_num = 0.0
            w_str_den = 0.0
            tot_grid_chg = 0.0
            tot_ev = 0.0
            tot_hp = 0.0

            for t in range(n):
                day_tag, hr = horizon_meta[t]
                pd_chg = max(0.0, float(x[0 * n + t]))
                pd_dis = max(0.0, float(x[1 * n + t]))
                ms_chg = max(0.0, float(x[2 * n + t]))
                ms_dis = max(0.0, float(x[3 * n + t]))
                ev_kw = max(0.0, float(x[4 * n + t]))
                g_imp = max(0.0, float(x[5 * n + t]))
                g_exp = max(0.0, float(x[6 * n + t]))
                e_pd = float(x[7 * n + t])
                e_ms = float(x[8 * n + t])
                hp_eg_kw = max(0.0, float(x[10 * n + t]))
                hp_og_kw = max(0.0, float(x[11 * n + t]))
                t_eg_end = float(x[12 * n + t])
                t_og_end = float(x[13 * n + t])

                pd_net_kw = pd_chg - pd_dis
                ms_net_kw = ms_chg - ms_dis
                hp_tot_kw = hp_eg_kw + hp_og_kw
                grid_ac = g_imp - g_exp
                price = horizon_prices[t]
                pv = horizon_pv[t]
                load = horizon_load[t]
                stress = horizon_stress[t]
                co2_g = horizon_co2[t]
                cop = horizon_cop[t]
                net_home = load + hp_tot_kw - pv

                pv_surplus = max(0.0, pv - load)
                grid_chg_t = max(0.0, (pd_chg + ms_chg) - pv_surplus)
                tot_grid_chg += grid_chg_t
                tot_ev += ev_kw
                tot_hp += hp_tot_kw

                tot_cost += g_imp * price - g_exp * feed_in_tariff + 0.5 * wear_cost * (pd_chg + pd_dis + ms_chg + ms_dis)
                tot_co2 += g_imp * co2_g / 1000.0
                p_imp_max = max(p_imp_max, g_imp)
                p_exp_max = max(p_exp_max, g_exp)
                if g_imp > 0.01:
                    w_str_num += g_imp * stress
                    w_str_den += g_imp

                if grid_chg_t > 0.15:
                    action = "charge_grid"
                elif pv_surplus > 0.08:
                    action = "pv_surplus"
                elif (pd_dis + ms_dis) > 0.15 and (price >= avg_price * 1.04 or stress >= 68.0):
                    action = "discharge_peak"
                elif net_home > 0.15 and (pd_dis + ms_dis) < 0.08 and (e_pd > pd_cap * (min_soc / 100.0) + 0.25 or e_ms > ms_cap * (min_soc / 100.0) + 0.25):
                    action = "hold_soc"
                else:
                    action = "self_consumption"

                if pd_chg - max(0.0, pv_surplus * 0.6) > 0.15:
                    pd_act = "charge_grid"
                elif net_home > 0.15 and pd_dis < 0.08 and e_pd > pd_cap * (min_soc / 100.0) + 0.25:
                    pd_act = "hold"
                elif pd_dis > 0.15 and action == "discharge_peak":
                    pd_act = "discharge_peak"
                else:
                    pd_act = "smartmeter"

                if ms_chg - max(0.0, pv_surplus * 0.4) > 0.15:
                    ms_act = "charge_grid"
                elif net_home > 0.15 and ms_dis < 0.08 and e_ms > ms_cap * (min_soc / 100.0) + 0.25:
                    ms_act = "hold"
                elif ms_dis > 0.15 and action == "discharge_peak":
                    ms_act = "discharge_peak"
                else:
                    ms_act = "Auto"

                if ev_kw > 0.25:
                    ev_act = "charge_pv" if pv_surplus >= ev_kw * 0.7 else ("charge_dimmed" if para14a_active else "charge_grid")
                else:
                    ev_act = "idle"

                # Adaptive Air-to-Water Flow-Temperature (VDI 4640 + MPC thermal buffer modulation) & SG-Ready state (1..4)
                tf_vdi = max(28.0, min(48.0, 38.0 - 0.50 * (horizon_tout[t] - 2.0)))
                if para14a_active and hp_tot_kw < 0.15:
                    hp_sg_mode = 1
                    hp_flow_t = max(26.0, tf_vdi - 2.0)
                elif hp_tot_kw >= 1.5 and (pv_surplus >= 0.45 or price <= effective_charge_cutoff):
                    hp_sg_mode = 4
                    hp_flow_t = min(48.0, tf_vdi + 2.5)
                elif hp_tot_kw >= 0.55 and (pv_surplus >= 0.15 or price <= avg_price * 0.94):
                    hp_sg_mode = 3
                    hp_flow_t = min(46.0, tf_vdi + 1.0)
                else:
                    hp_sg_mode = 2
                    hp_flow_t = max(28.0, tf_vdi - 1.5)

                schedule.append(
                    {
                        "idx": t,
                        "day": day_tag,
                        "hour": hr,
                        "label": f"{'Mo ' if day_tag == 'tomorrow' else ''}{hr:02d}:00",
                        "price": round(price, 4),
                        "pv_kw": round(pv, 2),
                        "load_kw": round(load, 2),
                        "ev_w": int(round(ev_kw * 1000.0)),
                        "ev_action": ev_act,
                        "hp_eg_w": int(round(hp_eg_kw * 1000.0)),
                        "hp_og_w": int(round(hp_og_kw * 1000.0)),
                        "hp_w": int(round(hp_tot_kw * 1000.0)),
                        "eg_temp_c": round(t_eg_end, 1),
                        "og_temp_c": round(t_og_end, 1),
                        "cop": round(cop, 2),
                        "hp_flow_temp_c": round(hp_flow_t, 1),
                        "hp_sg_ready": hp_sg_mode,
                        "grid_stress": round(stress, 1),
                        "co2_g": round(co2_g, 0),
                        "action": action,
                        "power_dock_action": pd_act,
                        "power_dock_w": int(round(pd_net_kw * 1000.0)),
                        "marstek_action": ms_act,
                        "marstek_w": int(round(ms_net_kw * 1000.0)),
                        "pd_soc": round(max(0.0, min(100.0, (e_pd / pd_cap) * 100.0)), 1),
                        "ms_soc": round(max(0.0, min(100.0, (e_ms / ms_cap) * 100.0)), 1),
                        "projected_soc": round(((e_pd + e_ms) / tot_cap) * 100.0, 1),
                        "projected_grid_kw": round(grid_ac, 2),
                    }
                )

            opt_cost = round(tot_cost, 3)
            opt_co2_kg = round(tot_co2, 2)
            opt_peak_imp = round(p_imp_max, 2)
            opt_peak_exp = round(p_exp_max, 2)
            avg_str_opt = (w_str_num / w_str_den) if w_str_den > 0.01 else 50.0
            opt_grid_score = round(max(0.0, min(100.0, 100.0 - avg_str_opt)), 1)
            planned_grid_chg_kwh = round(tot_grid_chg, 2)
            planned_ev_kwh = round(tot_ev, 2)
            planned_hp_kwh = round(tot_hp, 2)
        else:
            solver_used = f"Fallback ({lp_res.message})"
            schedule = baseline["rows"]

    savings = round(max(0.0, baseline["cost"] - opt_cost), 2)
    co2_savings = round(max(0.0, baseline["co2_kg"] - opt_co2_kg), 2)
    peak_red_pct = (
        round(max(0.0, (baseline["peak_imp"] - opt_peak_imp) / baseline["peak_imp"] * 100.0), 1)
        if baseline["peak_imp"] > 0.1
        else 0.0
    )

    cur_slot = schedule[0]
    cur_action = cur_slot["action"]
    pv_rem_today = round(sum(pv_today[cur_hour:]), 2) if cur_hour < len(pv_today) else 0.0

    extra_14a = f" [§ 14a EnWG Dimmung ≤ {int(para14a_limit_kw * 1000)} W]" if para14a_active else ""
    extra_ev = f" · Wallbox: {cur_slot['ev_w']} W" if cur_slot.get("ev_w", 0) > 100 else ""
    extra_hp = (
        f" · WP (EG+OG): {cur_slot.get('hp_w', 0)} W (COP {cur_slot.get('cop', 3.5)})"
        if hp_active
        else ""
    )

    if cur_action == "charge_grid":
        reason = (
            f"MPC ({solver_used}): Niedriger Preis ({cur_slot['price']:.3f} €/kWh) & Netzstress "
            f"({cur_slot['grid_stress']:.0f}/100) — Netzladung & thermisches Vorheizen optimal.{extra_hp}{extra_ev}{extra_14a}"
        )
    elif cur_action == "hold_soc":
        reason = (
            f"MPC: Moderater Preis ({cur_slot['price']:.3f} €/kWh) — Speicher-SoC wird für Peak-Stunden "
            f"bis {max_price:.3f} €/kWh geschont.{extra_hp}{extra_ev}{extra_14a}"
        )
    elif cur_action == "discharge_peak":
        reason = (
            f"MPC: Hochpreis-/Netzengpass-Stunde ({cur_slot['price']:.3f} €/kWh · Stress {cur_slot['grid_stress']:.0f}/100) "
            f"— Speicher entladen priorisiert, WP nutzt Gebäudepuffer.{extra_hp}{extra_ev}{extra_14a}"
        )
    elif cur_action == "pv_surplus":
        reason = f"PV-Überschuss ({cur_slot['pv_kw']:.2f} kW PV vs. {cur_slot['load_kw']:.2f} kW Last) — Solarladen & thermisches Puffern.{extra_hp}{extra_ev}{extra_14a}"
    elif cur_action == "manual":
        reason = f"Manueller Modus — Optimierer berechnet Fahrplan ohne automatische Befehle.{extra_14a}"
    else:
        reason = f"Eigenverbrauch & Netzdienlichkeit ({cur_slot['price']:.3f} €/kWh · CO₂ {int(cur_slot['co2_g'])} g/kWh).{extra_hp}{extra_ev}{extra_14a}"
    cur_slot["reason"] = reason

    # ---- 3. Build Exact HA Control Commands (Power Dock + Marstek + Wallbox + Midea Klima EG & OG) ----
    pending_commands = []
    cur_pd_act = cur_slot["power_dock_action"]
    cur_ms_act = cur_slot["marstek_action"]
    cur_ev_w = int(cur_slot.get("ev_w", 0))
    cur_ev_act = cur_slot.get("ev_action", "idle")
    cur_hp_eg_w = int(cur_slot.get("hp_eg_w", 0))
    cur_hp_og_w = int(cur_slot.get("hp_og_w", 0))
    cur_price = cur_slot["price"]

    if cur_price <= price_threshold:
        pd_tariff_period = "valley"
    elif cur_price >= avg_price * 1.10:
        pd_tariff_period = "peak"
    elif cur_price <= avg_price * 0.95:
        pd_tariff_period = "off_peak"
    else:
        pd_tariff_period = "mid_peak"

    if ctrl_pd and mode != "Manuell":
        pending_commands.append(
            {
                "device": "SOLIX Power Dock",
                "domain": "number",
                "service": "set_value",
                "entity_id": pd_tariff_price_entity,
                "payload": {"value": round(cur_price, 4)},
                "reason": f"Nordpool-Preis ({cur_price:.3f} €/kWh) an Power Dock übergeben",
            }
        )
        pending_commands.append(
            {
                "device": "SOLIX Power Dock",
                "domain": "select",
                "service": "select_option",
                "entity_id": pd_tariff_period_entity,
                "payload": {"option": pd_tariff_period},
                "reason": f"Tarifstufe '{pd_tariff_period}' setzen",
            }
        )
        if cur_pd_act == "charge_grid":
            pending_commands.append({"device": "SOLIX Power Dock", "domain": "number", "service": "set_value", "entity_id": pd_soc_max_entity, "payload": {"value": int(max_grid_soc)}, "reason": f"Ziel-SoC für Netzladung auf {int(max_grid_soc)}% setzen"})
            pending_commands.append({"device": "SOLIX Power Dock", "domain": "select", "service": "select_option", "entity_id": pd_mode_entity, "payload": {"option": "backup"}, "reason": f"Power Dock in Backup/Netzladungs-Modus ({cur_slot['power_dock_w']} W)"})
            pending_commands.append({"device": "SOLIX Power Dock", "domain": "switch", "service": "turn_on", "entity_id": pd_emergency_charge_entity, "payload": {}, "reason": "AC-Netzladung am Power Dock aktivieren"})
        elif cur_pd_act == "hold":
            pending_commands.append({"device": "SOLIX Power Dock", "domain": "switch", "service": "turn_off", "entity_id": pd_emergency_charge_entity, "payload": {}, "reason": "AC-Netzladung aus (Reserve halten)"})
            pending_commands.append({"device": "SOLIX Power Dock", "domain": "select", "service": "select_option", "entity_id": pd_mode_entity, "payload": {"option": "manual"}, "reason": "Power Dock auf Manuell (0 W) zum Schonen des Akkus"})
            pending_commands.append({"device": "SOLIX Power Dock", "domain": "number", "service": "set_value", "entity_id": pd_load_preset_entity, "payload": {"value": 0}, "reason": "Entladevorgabe auf 0 W setzen (Hold-SoC)"})
        else:
            pending_commands.append({"device": "SOLIX Power Dock", "domain": "switch", "service": "turn_off", "entity_id": pd_emergency_charge_entity, "payload": {}, "reason": "AC-Netzladung deaktivieren"})
            pending_commands.append({"device": "SOLIX Power Dock", "domain": "select", "service": "select_option", "entity_id": pd_mode_entity, "payload": {"option": "smartmeter"}, "reason": "Power Dock Smart-Meter-Regelung aktiv"})
            pending_commands.append({"device": "SOLIX Power Dock", "domain": "number", "service": "set_value", "entity_id": pd_output_limit_entity, "payload": {"value": 4800}, "reason": "Volles Abgabelimit (4800 W) freigeben"})

    if ctrl_ms and mode != "Manuell":
        if cur_ms_act == "charge_grid":
            ms_target_mode, ms_reason = "Passive", f"Marstek Venus E in Passive-Modus für Netzladung ({cur_slot['marstek_w']} W)"
        elif cur_ms_act == "hold":
            ms_target_mode, ms_reason = "Manual", "Marstek Venus E in Manual-Modus (Reserve für Peak schonen)"
        else:
            ms_target_mode, ms_reason = "Auto", "Marstek Venus E in Auto-Modus (Smart-Meter-Kompensation OG)"
        pending_commands.append({"device": "Marstek Venus E 3.0", "domain": "select", "service": "select_option", "entity_id": marstek_mode_entity, "payload": {"option": ms_target_mode}, "reason": ms_reason})

    wb_amps = 6
    if ctrl_wb and mode != "Manuell":
        if para14a_active:
            wb_amps = max(6, min(16, int(para14a_limit_kw * 1000.0 / 690.0)))
        elif cur_ev_w >= 4000:
            wb_amps = max(6, min(16, int(round(cur_ev_w / 690.0))))
        elif cur_ev_w >= 1300:
            wb_amps = max(6, min(16, int(round(cur_ev_w / 230.0))))
        else:
            wb_amps = max(6, min(16, int(round(ev_max_kw * 1000.0 / 690.0))))
        pending_commands.append({"device": "V1 Smart EV Charger", "domain": "select", "service": "select_option", "entity_id": wb_current_entity, "payload": {"option": str(wb_amps)}, "reason": f"Max. EV-Ladestrom auf {wb_amps} A ({cur_ev_w} W geplant)"})
        if cur_ev_w >= 1200:
            solar_opt = "solar_only" if cur_ev_act == "charge_pv" else "solar_grid"
            pending_commands.append({"device": "V1 Smart EV Charger", "domain": "select", "service": "select_option", "entity_id": wb_solar_mode_entity, "payload": {"option": solar_opt}, "reason": f"Wallbox Solar-Modus '{solar_opt}'"})
            pending_commands.append({"device": "V1 Smart EV Charger", "domain": "select", "service": "select_option", "entity_id": wb_mode_entity, "payload": {"option": "start_charge"}, "reason": f"EV-Ladung freigeben ({cur_ev_w} W)"})
            pending_commands.append({"device": "V1 Smart EV Charger", "domain": "switch", "service": "turn_on", "entity_id": wb_enable_entity, "payload": {}, "reason": "Ladevorgang am V1 EV Charger aktivieren"})
        elif ev_target_kwh > 0.05 or para14a_active:
            pending_commands.append({"device": "V1 Smart EV Charger", "domain": "select", "service": "select_option", "entity_id": wb_mode_entity, "payload": {"option": "stop_charge"}, "reason": "EV-Ladung pausieren (Hochpreis/Netzstress oder § 14a)"})
            pending_commands.append({"device": "V1 Smart EV Charger", "domain": "switch", "service": "turn_off", "entity_id": wb_enable_entity, "payload": {}, "reason": "Ladevorgang am V1 EV Charger pausieren"})

    # Heat Pump Midea AC LAN Commands (Klima EG & Klima OG)
    def _emit_hp_zone_cmds(zone_label: str, units: list, power_w: int, target_t: float):
        # Round setpoint to 0.5°C step within Midea limits [16..30]
        set_t = round(max(16.0, min(30.0, round(target_t * 2.0) / 2.0)), 1)
        is_boost = (hp_hvac_mode == "heat" and set_t >= t_mid_c + 0.5) or (hp_hvac_mode == "cool" and set_t <= t_mid_c - 0.5)
        for u in units:
            ueid = u["entity_id"]
            uname = u["name"]
            if power_w >= 140:
                pending_commands.append(
                    {
                        "device": f"{zone_label} · {uname}",
                        "domain": "climate",
                        "service": "set_hvac_mode",
                        "entity_id": ueid,
                        "payload": {"hvac_mode": hp_hvac_mode},
                        "reason": (
                            f"WP {hp_hvac_mode} aktiv ({power_w} W · COP {cur_slot['cop']}): "
                            f"{'Thermisches Vorheizen/Puffern' if is_boost else 'Komfort-Temperatur halten'}"
                        ),
                    }
                )
                pending_commands.append(
                    {
                        "device": f"{zone_label} · {uname}",
                        "domain": "climate",
                        "service": "set_temperature",
                        "entity_id": ueid,
                        "payload": {"temperature": set_t},
                        "reason": f"Zieltemperatur auf {set_t:.1f} °C setzen (Komfortband {t_min_c:.1f}–{t_max_c:.1f} °C)",
                    }
                )
            else:
                pending_commands.append(
                    {
                        "device": f"{zone_label} · {uname}",
                        "domain": "climate",
                        "service": "set_hvac_mode",
                        "entity_id": ueid,
                        "payload": {"hvac_mode": "off"},
                        "reason": (
                            "§ 14a EnWG Dimmung — WP pausiert, Gebäudemasse puffert"
                            if para14a_active
                            else f"WP pausiert ({cur_slot['price']:.3f} €/kWh · Stress {cur_slot['grid_stress']:.0f}/100) — Gebäudethermik puffert ({target_t:.1f} °C)"
                        ),
                    }
                )

    hydronic_protocol_status = []
    if hp_active and mode != "Manuell":
        if ctrl_hp_eg:
            _emit_hp_zone_cmds("Klima EG", eg_climate_units, cur_hp_eg_w, float(cur_slot.get("eg_temp_c", t_mid_c)))
        if ctrl_hp_og:
            _emit_hp_zone_cmds("Klima OG", og_climate_units, cur_hp_og_w, float(cur_slot.get("og_temp_c", t_mid_c)))

        # Air-to-Water Heat Pump Commands (Modbus / EEBus / SG-Ready + Flow-Temperature + Buffer Tank Boost)
        cur_sg = int(cur_slot.get("hp_sg_ready", 2))
        cur_flow_t = float(cur_slot.get("hp_flow_temp_c", 35.0))
        sg_labels = {
            1: "1: EVU/§14a Sperre",
            2: "2: Normalbetrieb",
            3: "3: Einschaltempfehlung (PV/Tarif)",
            4: "4: Anlaufbefehl (Puffer-Boost)",
        }
        for hhp in hydronic_hps:
            hname = hhp.get("name", "Luft-Wasser-WP")
            avail = set(hhp.get("available_entities") or [])
            if hhp.get("read_only") or not avail:
                hydronic_protocol_status.append(f"{hname}: Read-Only Fallback (kein Modbus/EEBus-Schreibzugriff)")
                continue
            hydronic_protocol_status.append(f"{hname}: Aktiv (SG-Ready {cur_sg} · Vorlauf {cur_flow_t:.1f} °C)")
            sge = hhp.get("sg_ready_entity")
            fte = hhp.get("flow_temp_entity")
            bbe = hhp.get("buffer_boost_entity")
            if sge and sge in avail:
                dom_sg = sge.split(".")[0]
                if dom_sg == "number":
                    pending_commands.append({"device": hname, "domain": "number", "service": "set_value", "entity_id": sge, "payload": {"value": cur_sg}, "reason": f"SG-Ready Modus {sg_labels.get(cur_sg, str(cur_sg))}"})
                else:
                    pending_commands.append({"device": hname, "domain": "select", "service": "select_option", "entity_id": sge, "payload": {"option": str(cur_sg)}, "reason": f"SG-Ready Modus {sg_labels.get(cur_sg, str(cur_sg))}"})
            if fte and fte in avail:
                pending_commands.append({"device": hname, "domain": "number", "service": "set_value", "entity_id": fte, "payload": {"value": round(cur_flow_t, 1)}, "reason": f"Adaptive Vorlauftemperatur auf {cur_flow_t:.1f} °C regeln (COP- & Pufferoptimiert)"})
            if bbe and bbe in avail:
                srv_bb = "turn_on" if cur_sg in (3, 4) else "turn_off"
                pending_commands.append({"device": hname, "domain": "switch", "service": srv_bb, "entity_id": bbe, "payload": {}, "reason": f"Hydraulischer Pufferspeicher-Boost {'aktivieren' if srv_bb == 'turn_on' else 'beenden'}"})

    cheap_hours = [r["label"] for r in schedule if r["action"] == "charge_grid"]
    hold_hours = [r["label"] for r in schedule if r["action"] == "hold_soc"]
    peak_hours = [r["label"] for r in schedule if r["action"] == "discharge_peak"]
    ev_hours = [r["label"] for r in schedule if r.get("ev_w", 0) >= 500]
    hp_hours = [r["label"] for r in schedule if r.get("hp_w", 0) >= 200]

    return {
        "current_slot": cur_slot,
        "schedule": schedule,
        "pending_commands": pending_commands,
        "signature": f"{mode}|{cur_action}|{cur_pd_act}|{cur_ms_act}|{cur_ev_act}|{wb_amps}|{hp_hvac_mode}|{cur_hp_eg_w//150}|{cur_hp_og_w//150}|{para14a_active}|{pd_tariff_period}",
        "summary": {
            "solver": solver_used,
            "horizon_hours": n,
            "baseline_cost_eur": round(baseline["cost"], 2),
            "optimized_cost_eur": round(opt_cost, 2),
            "estimated_savings_eur": savings,
            "baseline_co2_kg": baseline["co2_kg"],
            "optimized_co2_kg": opt_co2_kg,
            "co2_savings_kg": co2_savings,
            "baseline_peak_import_kw": baseline["peak_imp"],
            "optimized_peak_import_kw": opt_peak_imp,
            "peak_reduction_pct": peak_red_pct,
            "optimized_peak_export_kw": opt_peak_exp,
            "baseline_grid_score": baseline["grid_score"],
            "grid_friendliness_score": opt_grid_score,
            "grid_friendly_weight": round(grid_weight_cfg, 2),
            "para14a_active": para14a_active,
            "para14a_limit_w": int(para14a_limit_kw * 1000.0),
            "planned_grid_charge_kwh": planned_grid_chg_kwh,
            "planned_ev_kwh": planned_ev_kwh,
            "planned_hp_kwh": planned_hp_kwh,
            "baseline_hp_kwh": baseline["hp_kwh"],
            "hp_hvac_mode": hp_hvac_mode,
            "hp_avg_cop": round(avg_cop, 2),
            "hp_flow_temp_c": float(cur_slot.get("hp_flow_temp_c", 35.0)),
            "hp_sg_ready": int(cur_slot.get("hp_sg_ready", 2)),
            "hp_hydronic_status": hydronic_protocol_status,
            "hp_active_hours": hp_hours,
            "ev_target_kwh": round(ev_target_kwh, 1),
            "ev_departure_hour": ev_dep_hour,
            "ev_charge_hours": ev_hours,
            "pv_forecast_horizon_kwh": round(sum(horizon_pv), 2),
            "pv_forecast_remaining_today_kwh": pv_rem_today,
            "load_forecast_horizon_kwh": round(sum(horizon_load), 2),
            "load_forecast_source": load_source,
            "break_even_charge_price": economic_max_charge_price,
            "effective_charge_cutoff": round(effective_charge_cutoff, 4),
            "cheap_charge_hours": cheap_hours,
            "hold_hours": hold_hours,
            "peak_discharge_hours": peak_hours,
            "power_dock_soc": round(pd_soc0, 1),
            "power_dock_cap_kwh": round(pd_cap, 2),
            "marstek_soc": round(ms_soc0, 1),
            "marstek_cap_kwh": round(ms_cap, 2),
        },
    }


