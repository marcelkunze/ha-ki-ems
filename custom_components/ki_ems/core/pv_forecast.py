"""Adaptive Multi-Array Hourly PV Solar Forecast core (pure Python, native Recorder)."""

from __future__ import annotations

import concurrent.futures
import json
import urllib.parse
import urllib.request
from datetime import datetime
from zoneinfo import ZoneInfo

TZ = ZoneInfo("Europe/Berlin")


def fetch_pv_open_meteo(lat: float, lon: float, arrays: list, history_days: int = 60) -> dict:
    """Fetch Open-Meteo 48h GTI (+60d radiation history) for all PV arrays in parallel."""

    def _fetch_one(arr):
        is_primary = arr["id"] == arrays[0]["id"]
        fields = (
            "global_tilted_irradiance,shortwave_radiation,direct_radiation,diffuse_radiation,cloud_cover,temperature_2m"
            if is_primary
            else "global_tilted_irradiance,shortwave_radiation,cloud_cover,temperature_2m"
        )
        params_dict = {
            "latitude": f"{lat:.5f}",
            "longitude": f"{lon:.5f}",
            "hourly": fields,
            "tilt": f"{float(arr['tilt']):.1f}",
            "azimuth": f"{float(arr['azimuth']):.1f}",
            "timezone": "Europe/Berlin",
            "forecast_days": "2",
        }
        if is_primary or arr["enabled"]:
            params_dict["past_days"] = str(int(history_days))
        url = f"https://api.open-meteo.com/v1/forecast?{urllib.parse.urlencode(params_dict)}"
        req = urllib.request.Request(url, headers={"User-Agent": "ki-ems-pv-adaptive/1.2"})
        with urllib.request.urlopen(req, timeout=20) as resp:
            return arr["id"], json.loads(resp.read().decode("utf-8"))

    meteo_by_id = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=max(1, len(arrays))) as pool:
        for arr_id, payload in pool.map(_fetch_one, arrays):
            meteo_by_id[arr_id] = payload
    return meteo_by_id


def parse_pv_recorder_stats(raw: dict, es_ids: list[str], go_ids: list[str]) -> dict:
    """Convert raw Recorder statistics dict into hourly PV kWh maps per site."""
    pv_hist: dict = {"energiesystem": {}, "goethe": {}, "error": None}
    by_ent: dict[str, dict[str, float]] = {}
    for eid, rows in (raw or {}).items():
        emap: dict[str, float] = {}
        if isinstance(rows, list):
            for r in rows:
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
        by_ent[eid] = emap

    if es_ids:
        es_keys: set[str] = set()
        for eid in es_ids:
            es_keys.update((by_ent.get(eid) or {}).keys())
        for k in es_keys:
            pv_hist["energiesystem"][k] = sum((by_ent.get(eid) or {}).get(k, 0.0) for eid in es_ids)

    go_keys: set[str] = set()
    for gid in go_ids:
        go_keys.update((by_ent.get(gid) or {}).keys())
    for k in go_keys:
        pv_hist["goethe"][k] = sum((by_ent.get(gid) or {}).get(k, 0.0) for gid in go_ids)
    return pv_hist


def compute_adaptive_multi_array_forecast(
    bundle: dict,
    arrays: list,
    today_str: str,
    tomorrow_str: str,
    current_hour: int,
    model_mode: str,
) -> dict:
    """Compute both Physical GTI and 21-day Adaptive Direct/Diffuse Yield forecasts + 14d backtest."""
    import numpy as np

    meteo_by_id = bundle.get("meteo") or {}
    pv_hist = bundle.get("pv_hist") or {}
    pr = 0.82
    pv_unavail_irr = 80.0
    pv_min_irr = 20.0
    pv_min_sum = 300.0
    lookback_days = 21
    test_days = 14
    cal_days = 21

    # Helper to parse Open-Meteo hourly arrays indexed by "YYYY-MM-DDTHH:00"
    def _parse_hourly_map(payload):
        hourly = (payload or {}).get("hourly") or {}
        times = hourly.get("time") or []
        out = {}
        for i, t in enumerate(times):
            key = str(t)[:16]
            gti = hourly.get("global_tilted_irradiance")
            sw = hourly.get("shortwave_radiation")
            dr = hourly.get("direct_radiation")
            df = hourly.get("diffuse_radiation")
            tc = hourly.get("temperature_2m")
            cc = hourly.get("cloud_cover")
            out[key] = {
                "gti": float(gti[i]) if gti and i < len(gti) and gti[i] is not None else None,
                "sw": float(sw[i]) if sw and i < len(sw) and sw[i] is not None else None,
                "dr": float(dr[i]) if dr and i < len(dr) and dr[i] is not None else None,
                "df": float(df[i]) if df and i < len(df) and df[i] is not None else None,
                "temp": float(tc[i]) if tc and i < len(tc) and tc[i] is not None else 15.0,
                "cloud": int(cc[i]) if cc and i < len(cc) and cc[i] is not None else 0,
            }
        return out

    primary_map = _parse_hourly_map(meteo_by_id.get(arrays[0]["id"]))
    array_maps = {a["id"]: _parse_hourly_map(meteo_by_id.get(a["id"])) for a in arrays}

    # Build physical GTI hourly series (kWh) for each array across all timestamps
    def _gti_kwh(rec, kwp):
        if not rec:
            return 0.0
        gti = rec["gti"] if rec["gti"] is not None else (rec["sw"] or 0.0)
        amb = rec["temp"] if rec["temp"] is not None else 15.0
        cell = amb + (gti / 800.0) * 25.0
        tf = max(0.72, min(1.06, 1.0 - 0.004 * (cell - 25.0)))
        return min(kwp, max(0.0, (gti * kwp * pr * tf) / 1000.0))

    # Build chronological list of dates present in primary_map
    all_dates = sorted({k[:10] for k in primary_map.keys()})
    past_dates = [d for d in all_dates if d < today_str]

    # Adaptive 21d Direct/Diffuse Radiation Yield model for a measured site (ported from load_analysis.py)
    def _run_adaptive_site(site_name: str, obs_map: dict, gti_site_map: dict, max_kwp: float):
        if not obs_map or len(past_dates) < 12:
            return None

        # Outage filtering: exact-zero hours when shortwave >= 80 W/m² become None
        clean_obs = {}
        daylight_days = []
        for d in past_dates:
            has_daylight = False
            for h in range(24):
                k = f"{d}T{h:02d}:00"
                val = obs_map.get(k)
                mrec = primary_map.get(k)
                sw = mrec["sw"] if mrec and mrec["sw"] is not None else None
                if val is None:
                    continue
                if val <= 0.002 and sw is not None and sw >= pv_unavail_irr:
                    continue  # inverter/sensor outage
                clean_obs[k] = val
                if val > 0.01 and sw is not None and sw >= pv_min_irr:
                    has_daylight = True
            if has_daylight:
                daylight_days.append(d)

        if len(daylight_days) < 10:
            return None

        # Fit OLS [direct/1000, diffuse/1000] -> pv_kwh for (hour, cutoff_day)
        def _fit_hour(hour: int, cutoff_day: str):
            prior_days = [d for d in past_dates if d < cutoff_day]
            recent_days = prior_days[-lookback_days:]

            def _gather(days_subset):
                sws, drs, dfs, ys = [], [], [], []
                for d in days_subset:
                    k = f"{d}T{hour:02d}:00"
                    y = clean_obs.get(k)
                    mrec = primary_map.get(k)
                    if y is None or not mrec:
                        continue
                    sw, dr, df = mrec["sw"], mrec["dr"], mrec["df"]
                    if sw is None or sw < pv_min_irr:
                        continue
                    sws.append(sw)
                    drs.append(dr if dr is not None else 0.0)
                    dfs.append(df if df is not None else sw)
                    ys.append(y)
                return sws, drs, dfs, ys

            sws, drs, dfs, ys = _gather(recent_days)
            if sum(sws) < pv_min_sum:
                sws, drs, dfs, ys = _gather(prior_days)
            if not sws or sum(sws) <= 0.0:
                return ("none",)

            ghi = np.array(sws, dtype=float) / 1000.0
            y_arr = np.array(ys, dtype=float)
            gain = float(np.sum(y_arr) / np.sum(ghi))
            if len(sws) < 5:
                return ("ghi", gain)

            direct = np.array(drs, dtype=float) / 1000.0
            diffuse = np.array(dfs, dtype=float) / 1000.0
            X = np.column_stack([direct, diffuse])
            if np.linalg.matrix_rank(X, tol=1e-4) < 2:
                return ("ghi", gain)
            coef, *_ = np.linalg.lstsq(X, y_arr, rcond=None)
            if not np.isfinite(coef).all() or coef[0] < -0.5 or coef[1] < -0.5:
                return ("ghi", gain)
            return ("split", float(coef[0]), float(coef[1]), gain)

        # Historical cap prior to cutoff_day
        def _hist_cap(cutoff_day: str):
            vals = [v for k, v in clean_obs.items() if k[:10] < cutoff_day]
            if not vals:
                return max_kwp
            return min(max_kwp * 1.15, max(vals) * 1.5)

        def _predict_day(target_day: str):
            cap = _hist_cap(target_day)
            preds = []
            for h in range(24):
                k = f"{target_day}T{h:02d}:00"
                mrec = primary_map.get(k)
                if not mrec:
                    preds.append(0.0)
                    continue
                sw, dr, df = mrec["sw"], mrec["dr"], mrec["df"]
                if sw is not None and sw <= 1.0:
                    preds.append(0.0)
                    continue
                fit = _fit_hour(h, target_day)
                if fit[0] == "none":
                    # Fallback to physical GTI if no daylight history for this clock hour
                    preds.append(round(gti_site_map.get(k, 0.0), 3))
                    continue
                if fit[0] == "split" and dr is not None and df is not None:
                    p = fit[1] * dr / 1000.0 + fit[2] * df / 1000.0
                elif sw is not None:
                    g = fit[1] if fit[0] == "ghi" else fit[3]
                    p = g * sw / 1000.0
                else:
                    p = gti_site_map.get(k, 0.0)
                p = max(0.0, min(cap, float(p)))
                preds.append(round(p, 3))
            return preds

        # Chronological backtest (up to 14 test days + up to 21 calibration days)
        eff_test = min(test_days, max(4, len(daylight_days) // 3))
        bt_test_days = daylight_days[-eff_test:]
        prior_dl = [d for d in daylight_days if d < bt_test_days[0]]
        bt_cal_days = prior_dl[-cal_days:]

        # Calibration residuals for P10/P90 per clock hour
        res_by_h = {h: [] for h in range(24)}
        all_cal_res = []
        for d in bt_cal_days:
            preds = _predict_day(d)
            for h in range(24):
                k = f"{d}T{h:02d}:00"
                act = clean_obs.get(k)
                if act is not None:
                    r = act - preds[h]
                    res_by_h[h].append(r)
                    all_cal_res.append(r)

        g_q10 = float(np.quantile(all_cal_res, 0.10)) if all_cal_res else -0.05
        g_q90 = float(np.quantile(all_cal_res, 0.90)) if all_cal_res else 0.05
        q10_h = [float(np.quantile(res_by_h[h], 0.10)) if len(res_by_h[h]) >= 5 else g_q10 for h in range(24)]
        q90_h = [float(np.quantile(res_by_h[h], 0.90)) if len(res_by_h[h]) >= 5 else g_q90 for h in range(24)]

        # Evaluate Adaptive vs. Physical GTI on held-out test days
        abs_errs_ad, sq_errs_ad, dl_errs_ad = [], [], []
        abs_errs_gti, dl_errs_gti = [], []
        daily_errs_ad, daily_errs_gti = [], []
        covered_cnt, total_cnt = 0, 0

        for d in bt_test_days:
            preds = _predict_day(d)
            day_act, day_ad, day_gti = 0.0, 0.0, 0.0
            day_valid = 0
            for h in range(24):
                k = f"{d}T{h:02d}:00"
                act = clean_obs.get(k)
                if act is None:
                    continue
                p_ad = preds[h]
                p_gti = gti_site_map.get(k, 0.0)
                mrec = primary_map.get(k)
                sw = mrec["sw"] if mrec and mrec["sw"] is not None else 0.0
                is_dl = sw >= pv_min_irr

                e_ad = p_ad - act
                e_gti = p_gti - act
                abs_errs_ad.append(abs(e_ad))
                sq_errs_ad.append(e_ad * e_ad)
                abs_errs_gti.append(abs(e_gti))
                if is_dl:
                    dl_errs_ad.append(abs(e_ad))
                    dl_errs_gti.append(abs(e_gti))

                p10 = min(p_ad, max(0.0, p_ad + q10_h[h])) if sw > 1.0 else 0.0
                p90 = max(p_ad, max(0.0, p_ad + q90_h[h])) if sw > 1.0 else 0.0
                if p10 - 1e-6 <= act <= p90 + 1e-6:
                    covered_cnt += 1
                total_cnt += 1

                day_act += act
                day_ad += p_ad
                day_gti += p_gti
                day_valid += 1

            if day_valid >= 18:
                daily_errs_ad.append(abs(day_ad - day_act))
                daily_errs_gti.append(abs(day_gti - day_act))

        # Recompute P10/P90 including test days for live today/tomorrow forecast
        for d in bt_test_days:
            preds = _predict_day(d)
            for h in range(24):
                k = f"{d}T{h:02d}:00"
                act = clean_obs.get(k)
                if act is not None:
                    r = act - preds[h]
                    res_by_h[h].append(r)
                    all_cal_res.append(r)
        g_q10_live = float(np.quantile(all_cal_res, 0.10)) if all_cal_res else -0.05
        g_q90_live = float(np.quantile(all_cal_res, 0.90)) if all_cal_res else 0.05
        q10_live = [float(np.quantile(res_by_h[h], 0.10)) if len(res_by_h[h]) >= 5 else g_q10_live for h in range(24)]
        q90_live = [float(np.quantile(res_by_h[h], 0.90)) if len(res_by_h[h]) >= 5 else g_q90_live for h in range(24)]

        today_ad = _predict_day(today_str)
        tmrw_ad = _predict_day(tomorrow_str)

        def _bands(preds, day_str):
            p10s, p90s = [], []
            for h in range(24):
                mrec = primary_map.get(f"{day_str}T{h:02d}:00")
                sw = mrec["sw"] if mrec and mrec["sw"] is not None else 0.0
                if sw <= 1.0 and preds[h] <= 0.001:
                    p10s.append(0.0)
                    p90s.append(0.0)
                else:
                    p10s.append(round(min(preds[h], max(0.0, preds[h] + q10_live[h])), 3))
                    p90s.append(round(max(preds[h], max(0.0, preds[h] + q90_live[h])), 3))
            return p10s, p90s

        p10_t, p90_t = _bands(today_ad, today_str)
        p10_m, p90_m = _bands(tmrw_ad, tomorrow_str)

        return {
            "site": site_name,
            "today_kwh": today_ad,
            "tomorrow_kwh": tmrw_ad,
            "p10_today_kwh": p10_t,
            "p90_today_kwh": p90_t,
            "p10_tomorrow_kwh": p10_m,
            "p90_tomorrow_kwh": p90_m,
            "metrics": {
                "adaptive_mae_kwh": round(float(np.mean(abs_errs_ad)), 4) if abs_errs_ad else None,
                "adaptive_rmse_kwh": round(float(np.sqrt(np.mean(sq_errs_ad))), 4) if sq_errs_ad else None,
                "adaptive_daylight_mae_kwh": round(float(np.mean(dl_errs_ad)), 4) if dl_errs_ad else None,
                "adaptive_daily_mae_kwh": round(float(np.mean(daily_errs_ad)), 3) if daily_errs_ad else None,
                "gti_mae_kwh": round(float(np.mean(abs_errs_gti)), 4) if abs_errs_gti else None,
                "gti_daylight_mae_kwh": round(float(np.mean(dl_errs_gti)), 4) if dl_errs_gti else None,
                "gti_daily_mae_kwh": round(float(np.mean(daily_errs_gti)), 3) if daily_errs_gti else None,
                "coverage_pct": round(100.0 * covered_cnt / total_cnt, 1) if total_cnt else None,
                "test_days": len(bt_test_days),
                "calibration_days": len(bt_cal_days),
                "daylight_obs_days": len(daylight_days),
            },
        }

    # Build per-array GTI maps & today/tomorrow physical forecasts
    gti_per_array = {}
    gti_es_map = {}
    gti_go_map = {}
    for arr in arrays:
        aid = arr["id"]
        kwp = float(arr["kwp"])
        amap = array_maps[aid]
        gti_per_array[aid] = {
            "today_kwh": [round(_gti_kwh(amap.get(f"{today_str}T{h:02d}:00"), kwp), 3) for h in range(24)],
            "tomorrow_kwh": [round(_gti_kwh(amap.get(f"{tomorrow_str}T{h:02d}:00"), kwp), 3) for h in range(24)],
        }
        # Populate historical GTI map for active measured sites (south -> energiesystem, east -> goethe)
        if aid == "south":
            for k, rec in amap.items():
                gti_es_map[k] = _gti_kwh(rec, kwp)
        elif aid == "east":
            for k, rec in amap.items():
                gti_go_map[k] = _gti_kwh(rec, kwp)

    # Run adaptive yield models on measured sites
    east_kwp = next((float(a["kwp"]) for a in arrays if a["id"] == "east"), 1.8)
    south_kwp = next((float(a["kwp"]) for a in arrays if a["id"] == "south"), 2.0)
    ad_goethe = _run_adaptive_site("goethe", pv_hist.get("goethe") or {}, gti_go_map, east_kwp)
    ad_es = _run_adaptive_site("energiesystem", pv_hist.get("energiesystem") or {}, gti_es_map, south_kwp)

    # Decide per-array model selection
    use_adaptive_pref = model_mode != "Physikalisches GTI-Modell"
    force_adaptive = model_mode == "Adaptives Ertragsmodell (21d)"

    per_array = {}
    tot_today = [0.0] * 24
    tot_tmrw = [0.0] * 24
    tot_p10_t = [0.0] * 24
    tot_p90_t = [0.0] * 24
    tot_p10_m = [0.0] * 24
    tot_p90_m = [0.0] * 24
    es_today = [0.0] * 24
    es_tmrw = [0.0] * 24
    go_today = [0.0] * 24
    go_tmrw = [0.0] * 24

    for arr in arrays:
        aid = arr["id"]
        kwp = float(arr["kwp"])
        enabled = bool(arr["enabled"])
        sys_id = arr["system_id"]

        gti_t = gti_per_array[aid]["today_kwh"]
        gti_m = gti_per_array[aid]["tomorrow_kwh"]

        ad_obj = ad_goethe if aid == "east" else (ad_es if aid == "south" else None)
        use_ad = False
        if use_adaptive_pref and ad_obj is not None:
            m = ad_obj["metrics"]
            if force_adaptive:
                use_ad = True
            elif m["adaptive_mae_kwh"] is not None and m["gti_mae_kwh"] is not None:
                # Auto mode picks adaptive when it beats or is within 10% of GTI
                use_ad = m["adaptive_mae_kwh"] <= m["gti_mae_kwh"] * 1.10
            else:
                use_ad = True

        if use_ad and ad_obj is not None:
            tk = ad_obj["today_kwh"]
            mk = ad_obj["tomorrow_kwh"]
            p10_t = ad_obj["p10_today_kwh"]
            p90_t = ad_obj["p90_today_kwh"]
            p10_m = ad_obj["p10_tomorrow_kwh"]
            p90_m = ad_obj["p90_tomorrow_kwh"]
            arr_model = "Adaptiv (21d)"
        else:
            tk = gti_t
            mk = gti_m
            p10_t = [round(x * 0.78, 3) for x in tk]
            p90_t = [round(min(kwp, x * 1.22), 3) for x in tk]
            p10_m = [round(x * 0.78, 3) for x in mk]
            p90_m = [round(min(kwp, x * 1.22), 3) for x in mk]
            arr_model = "Physik GTI"

        per_array[aid] = {
            "id": aid,
            "name": arr["name"],
            "system_id": sys_id,
            "target": arr["target"],
            "kwp": kwp,
            "tilt": arr["tilt"],
            "azimuth": arr["azimuth"],
            "enabled": enabled,
            "model_used": arr_model,
            "today_kwh": round(sum(tk), 2),
            "gti_today_kwh": round(sum(gti_t), 2),
            "remaining_today_kwh": round(sum(tk[current_hour:]), 2) if current_hour < 24 else 0.0,
            "tomorrow_kwh": round(sum(mk), 2),
            "current_w": round(tk[current_hour] * 1000.0, 0) if current_hour < 24 else 0.0,
            "hourly_today_kwh": tk,
            "hourly_tomorrow_kwh": mk,
            "backtest": ad_obj["metrics"] if ad_obj else None,
        }

        if enabled:
            for h in range(24):
                tot_today[h] += tk[h]
                tot_tmrw[h] += mk[h]
                tot_p10_t[h] += p10_t[h]
                tot_p90_t[h] += p90_t[h]
                tot_p10_m[h] += p10_m[h]
                tot_p90_m[h] += p90_m[h]
                if sys_id == "energiesystem":
                    es_today[h] += tk[h]
                    es_tmrw[h] += mk[h]
                elif sys_id == "goethe":
                    go_today[h] += tk[h]
                    go_tmrw[h] += mk[h]

    cloud_today = [
        (primary_map.get(f"{today_str}T{h:02d}:00") or {}).get("cloud", 0)
        for h in range(24)
    ]
    cloud_tomorrow = [
        (primary_map.get(f"{tomorrow_str}T{h:02d}:00") or {}).get("cloud", 0)
        for h in range(24)
    ]

    # Combined backtest summary across calibrated sites
    bt_sites = [x for x in (ad_es, ad_goethe) if x is not None]
    if bt_sites:
        ad_mae_sum = round(sum(x["metrics"]["adaptive_mae_kwh"] or 0.0 for x in bt_sites), 4)
        gti_mae_sum = round(sum(x["metrics"]["gti_mae_kwh"] or 0.0 for x in bt_sites), 4)
        ad_dl_sum = round(sum(x["metrics"]["adaptive_daylight_mae_kwh"] or 0.0 for x in bt_sites), 4)
        gti_dl_sum = round(sum(x["metrics"]["gti_daylight_mae_kwh"] or 0.0 for x in bt_sites), 4)
        cov_avg = round(float(np.mean([x["metrics"]["coverage_pct"] for x in bt_sites if x["metrics"]["coverage_pct"] is not None])), 1)
        improv_pct = round(((gti_mae_sum - ad_mae_sum) / gti_mae_sum) * 100.0, 1) if gti_mae_sum > 0.001 else 0.0
        combined_bt = {
            "available": True,
            "calibrated_sites": [x["site"] for x in bt_sites],
            "adaptive_mae_kwh": ad_mae_sum,
            "gti_mae_kwh": gti_mae_sum,
            "adaptive_daylight_mae_kwh": ad_dl_sum,
            "gti_daylight_mae_kwh": gti_dl_sum,
            "improvement_vs_gti_pct": improv_pct,
            "coverage_pct": cov_avg,
            "test_days": min(x["metrics"]["test_days"] for x in bt_sites),
            "lookback_days": lookback_days,
            "per_site": {x["site"]: x["metrics"] for x in bt_sites},
        }
    else:
        combined_bt = {
            "available": False,
            "error": pv_hist.get("error") or "Zu wenig historische PV-Tage",
        }

    def _pack(tk, mk):
        tk_r = [round(x, 3) for x in tk]
        mk_r = [round(x, 3) for x in mk]
        tw_r = [round(x * 1000.0, 0) for x in tk_r]
        mw_r = [round(x * 1000.0, 0) for x in mk_r]
        return {
            "today_w": tw_r,
            "tomorrow_w": mw_r,
            "today_kwh": tk_r,
            "tomorrow_kwh": mk_r,
            "today_total": round(sum(tk_r), 2),
            "tomorrow_total": round(sum(mk_r), 2),
            "remaining_today": round(sum(tk_r[current_hour:]), 2) if current_hour < 24 else 0.0,
            "current_w": tw_r[current_hour] if current_hour < 24 else 0.0,
        }

    active_models = sorted({v["model_used"] for v in per_array.values() if v["enabled"]})
    return {
        "total": _pack(tot_today, tot_tmrw),
        "energiesystem": _pack(es_today, es_tmrw),
        "goethe": _pack(go_today, go_tmrw),
        "p10_today_kwh": [round(x, 3) for x in tot_p10_t],
        "p90_today_kwh": [round(x, 3) for x in tot_p90_t],
        "p10_tomorrow_kwh": [round(x, 3) for x in tot_p10_m],
        "p90_tomorrow_kwh": [round(x, 3) for x in tot_p90_m],
        "arrays": per_array,
        "backtest": combined_bt,
        "model_mode": model_mode,
        "active_model_label": " + ".join(active_models) if active_models else "Physik GTI",
        "cloud_today": cloud_today,
        "cloud_tomorrow": cloud_tomorrow,
        "active_kwp": round(sum(float(a["kwp"]) for a in arrays if a["enabled"]), 2),
        "installed_kwp": round(sum(float(a["kwp"]) for a in arrays), 2),
    }


