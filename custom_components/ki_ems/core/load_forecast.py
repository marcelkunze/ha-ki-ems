"""AI-Based Hourly Household Load Forecast core (pure Python/NumPy, native Recorder)."""

from __future__ import annotations

from datetime import datetime, timedelta
from zoneinfo import ZoneInfo

TZ = ZoneInfo("Europe/Berlin")


def get_load_stat_ids(mapping: dict | None = None) -> tuple[list[str], dict[str, list[str]]]:
    mp = mapping or {}
    cfg = {
        "es_solar": list(mp.get("es_solar") or ["sensor.solar_energiesystem_solix_power_dock_solarleistung_gesamt"]),
        "goethe_solar": list(mp.get("goethe_solar") or ["sensor.solix_1_solarleistung", "sensor.solix_2_solarleistung"]),
        "es_bat": list(mp.get("es_battery") or ["sensor.solar_energiesystem_solix_power_dock_akkuleistung_gesamt"]),
        "goethe_bat": list(
            mp.get("goethe_battery")
            or ["sensor.solarbank_2_e1600_ac_akkuleistung", "sensor.solix_1_akkuleistung", "sensor.solix_2_akkuleistung"]
        ),
        "marstek_in": list(mp.get("marstek_in") or ["sensor.marstek_venuse_3_0_power_in"]),
        "marstek_out": list(mp.get("marstek_out") or ["sensor.marstek_venuse_3_0_power_out"]),
        "marstek_inv": list(mp.get("marstek_inverted") or ["sensor.marstek_venuse_3_0_grid_power"]),
        "main_grid": list(mp.get("main_grid") or ["sensor.solar_energiesystem_solix_power_dock_netzleistung"]),
        "main_grid_fb": list(mp.get("main_grid_fallback") or ["sensor.verteiler_smart_meter_gen_2_netzleistung"]),
        "shelly_grid": list(
            mp.get("shelly_grid")
            or ["sensor.shellypro3em_34987a4663b8_power", "sensor.shellypro3em_ecc9ffe70b24_leistung"]
        ),
    }
    stat_ids = sorted({eid for grp in cfg.values() for eid in grp})
    return stat_ids, cfg


def parse_load_recorder_stats(raw: dict, start_dt: datetime, end_dt: datetime, cfg: dict[str, list[str]]) -> dict:
    """Reconstruct battery-corrected hourly household load records from raw Recorder stats."""
    now_local = datetime.now(TZ)
    by_ent: dict[str, dict[tuple[int, int, int, int], float]] = {}
    for eid, rows in (raw or {}).items():
        if not isinstance(rows, list):
            continue
        emap = {}
        for r in rows:
            if not isinstance(r, dict):
                continue
            rt = r.get("start")
            rv = r.get("mean") if r.get("mean") is not None else r.get("state")
            if rt is None or rv is None:
                continue
            try:
                val = float(rv)
            except (ValueError, TypeError):
                continue
            if isinstance(rt, (int, float)):
                ts = rt / 1000.0 if rt > 1e11 else float(rt)
                dt_loc = datetime.fromtimestamp(ts, tz=TZ)
            else:
                dt_loc = datetime.fromisoformat(str(rt).replace("Z", "+00:00")).astimezone(TZ)
            emap[(dt_loc.year, dt_loc.month, dt_loc.day, dt_loc.hour)] = val
        by_ent[eid] = emap

    hourly_records = []
    cur = start_dt
    while cur < end_dt:
        key = (cur.year, cur.month, cur.day, cur.hour)

        def _sum(eids):
            t = 0.0
            found = False
            for e in eids:
                v = by_ent.get(e, {}).get(key)
                if v is not None:
                    t += v
                    found = True
            return t, found

        sol_w, f_sol = _sum(cfg["es_solar"] + cfg["goethe_solar"])
        bat_w, f_bat = _sum(cfg["es_bat"] + cfg["goethe_bat"])
        m_in, _ = _sum(cfg["marstek_in"])
        m_out, _ = _sum(cfg["marstek_out"])
        m_inv, f_minv = _sum(cfg["marstek_inv"])

        g_w, f_g = _sum(cfg["main_grid"])
        if not f_g:
            g_w, f_g = _sum(cfg["main_grid_fb"])
        if not f_g:
            g_w, f_g = _sum(cfg["shelly_grid"])

        if f_g or f_sol or f_bat or f_minv:
            sol_w = max(0.0, sol_w)
            marstek_w = (abs(m_in) - abs(m_out)) if (abs(m_in) > 0.5 or abs(m_out) > 0.5) else -m_inv
            home_w = max(0.0, g_w + sol_w - (bat_w + marstek_w))
            load_kwh = round(home_w / 1000.0, 4)
        else:
            load_kwh = None

        hourly_records.append(
            {
                "date": cur.strftime("%Y-%m-%d"),
                "weekday": cur.weekday(),
                "month": cur.month,
                "hour": cur.hour,
                "load_kwh": load_kwh,
            }
        )
        cur = cur + timedelta(hours=1)

    return {
        "records": hourly_records,
        "today_iso": now_local.strftime("%Y-%m-%d"),
        "tomorrow_iso": (now_local + timedelta(days=1)).strftime("%Y-%m-%d"),
        "today_weekday": now_local.weekday(),
        "today_month": now_local.month,
        "tomorrow_weekday": (now_local + timedelta(days=1)).weekday(),
        "tomorrow_month": (now_local + timedelta(days=1)).month,
        "current_hour": now_local.hour,
    }


def train_and_forecast_ai(hist: dict) -> dict:
    """Train & backtest Seasonal Baseline (56d) + Neural MLP (30d context) in pure NumPy."""
    import numpy as _np

    records = hist["records"]
    today_iso = hist["today_iso"]
    tomorrow_iso = hist["tomorrow_iso"]
    cur_hour = int(hist["current_hour"])

    # Group into calendar days: {date_iso: {"weekday": int, "month": int, "hours": [24 floats/None]}}
    days_map = {}
    for r in records:
        d = r["date"]
        if d not in days_map:
            days_map[d] = {"weekday": r["weekday"], "month": r["month"], "hours": [None] * 24}
        h = r["hour"]
        if 0 <= h < 24:
            days_map[d]["hours"][h] = r["load_kwh"]

    sorted_dates = sorted(days_map.keys())
    complete_dates = [
        d for d in sorted_dates
        if d < today_iso and all(v is not None for v in days_map[d]["hours"])
    ]
    observed_hours = sum(1 for r in records if r["load_kwh"] is not None)

    if len(complete_dates) < 7:
        return {
            "status": "insufficient_data",
            "complete_days": len(complete_dates),
            "observed_hours": observed_hours,
        }

    # ---- Helper: Seasonal Weekday-Hour Median Baseline (56-day lookback, min 3 matching weeks) ----
    def predict_seasonal(prior_dates: list, target_wd: int):
        recent = prior_dates[-56:]
        matching = [d for d in recent if days_map[d]["weekday"] == target_wd]
        fc, p10, p90 = [], [], []
        for h in range(24):
            vals = [days_map[d]["hours"][h] for d in matching if days_map[d]["hours"][h] is not None]
            if len(vals) < 3:
                vals = [days_map[d]["hours"][h] for d in recent if days_map[d]["hours"][h] is not None]
            arr = _np.asarray(vals, dtype=float)
            fc.append(float(_np.median(arr)))
            p10.append(float(_np.quantile(arr, 0.10)))
            p90.append(float(_np.quantile(arr, 0.90)))
        return _np.asarray(fc), _np.asarray(p10), _np.asarray(p90)

    def calc_metrics(actual_mat, pred_mat, low_mat, high_mat):
        err = pred_mat - actual_mat
        mae = float(_np.mean(_np.abs(err)))
        rmse = float(_np.sqrt(_np.mean(err ** 2)))
        denom = _np.abs(actual_mat) + _np.abs(pred_mat)
        mask = denom > 1e-6
        smape = float(_np.mean(200.0 * _np.abs(err[mask]) / denom[mask])) if _np.any(mask) else 0.0
        cov = float(_np.mean((actual_mat >= low_mat) & (actual_mat <= high_mat)) * 100.0)
        return {
            "mae_kwh": round(mae, 4),
            "rmse_kwh": round(rmse, 4),
            "smape_pct": round(smape, 1),
            "band_coverage_pct": round(cov, 1),
            "hours": int(actual_mat.size),
        }

    # ---- 1. Build 30-day context samples (adapt context_days to 14 or 7 if history < 60 days) ----
    date_to_idx = {d: i for i, d in enumerate(sorted_dates)}
    # Flatten hourly vector across sorted_dates (24 per date)
    flat_hours = []
    for d in sorted_dates:
        flat_hours.extend(days_map[d]["hours"])

    chosen_context_days = 30
    for candidate_ctx in (30, 14, 7):
        if len(complete_dates) >= candidate_ctx + 22:
            chosen_context_days = candidate_ctx
            break
    else:
        chosen_context_days = min(7, max(3, len(complete_dates) // 3))

    ctx_hours = chosen_context_days * 24

    def extract_context(end_flat_idx: int):
        """Extract `ctx_hours` ending at end_flat_idx - 1; allow filling up to 2 missing hours via forward fill."""
        if end_flat_idx < ctx_hours:
            return None
        seg = list(flat_hours[end_flat_idx - ctx_hours : end_flat_idx])
        missing = sum(1 for v in seg if v is None)
        if missing > max(2, int(ctx_hours * 0.01)):
            return None
        if missing > 0:
            last_valid = None
            for idx_s, v in enumerate(seg):
                if v is not None:
                    last_valid = v
                elif last_valid is not None:
                    seg[idx_s] = last_valid
            if any(v is None for v in seg):
                # Backfill leading single gap if needed
                first_valid = next((v for v in seg if v is not None), None)
                if first_valid is None:
                    return None
                seg = [first_valid if v is None else v for v in seg]
        return _np.asarray(seg, dtype=float)

    X_list, Y_list, sample_dates = [], [], []
    for d in complete_dates:
        d_idx = date_to_idx[d]
        ctx_vec = extract_context(d_idx * 24)
        if ctx_vec is None:
            continue
        wd = float(days_map[d]["weekday"])
        mo = float(days_map[d]["month"])
        X_list.append(_np.concatenate([ctx_vec, _np.array([wd, mo], dtype=float)]))
        Y_list.append(_np.asarray(days_map[d]["hours"], dtype=float))
        sample_dates.append(d)

    # ---- 2. Train Neural MLP (exact load_analysis.py architecture in pure NumPy) ----
    neural_available = len(sample_dates) >= 20
    test_days = min(14, max(5, len(sample_dates) // 5)) if neural_available else min(14, max(3, len(complete_dates) // 4))

    neural_metrics = None
    seasonal_metrics = None
    neural_today = None
    neural_today_p10 = None
    neural_today_p90 = None
    neural_tmrw = None
    neural_tmrw_p10 = None
    neural_tmrw_p90 = None
    backtest_days_summary = []

    if neural_available:
        X_all = _np.asarray(X_list, dtype=float)
        Y_all = _np.asarray(Y_list, dtype=float)

        test_start = len(sample_dates) - test_days
        cal_count = max(5, int(test_start * 0.2))
        cal_start = test_start - cal_count
        if cal_start < 8:
            cal_count = max(3, test_start - 8)
            cal_start = max(5, test_start - cal_count)

        # ContextScaler (joint scaling across all context hours + weekday/6 + (month-1)/11)
        ctx_train = X_all[:cal_start, :-2]
        ctx_mean = float(_np.mean(ctx_train))
        ctx_std = float(_np.std(ctx_train))
        if ctx_std < 1e-8:
            ctx_std = 1.0

        def scale_X(X_in):
            Xs = X_in.astype(float).copy()
            Xs[:, :-2] = (Xs[:, :-2] - ctx_mean) / ctx_std
            Xs[:, -2] = Xs[:, -2] / 6.0
            Xs[:, -1] = (Xs[:, -1] - 1.0) / 11.0
            return Xs

        # Target StandardScaler
        y_train = Y_all[:cal_start]
        y_mean = _np.mean(y_train, axis=0)
        y_std = _np.std(y_train, axis=0)
        y_std = _np.where(y_std < 1e-6, 1.0, y_std)

        X_tr = scale_X(X_all[:cal_start])
        Y_tr = (y_train - y_mean) / y_std

        # Pure-NumPy 1-hidden-layer MLPRegressor (load_analysis.py: 128 ReLU hidden nodes,
        # ContextScaler + StandardScaler + Glorot init + L2 + Adam + calibration early stopping)
        rng = _np.random.default_rng(7)
        in_dim = X_tr.shape[1]
        hidden = min(128, max(32, cal_start * 2))
        out_dim = 24
        lim1 = _np.sqrt(6.0 / (in_dim + hidden))
        lim2 = _np.sqrt(6.0 / (hidden + out_dim))
        W1 = rng.uniform(-lim1, lim1, size=(in_dim, hidden))
        b1 = _np.zeros(hidden, dtype=float)
        W2 = rng.uniform(-lim2, lim2, size=(hidden, out_dim))
        b2 = _np.zeros(out_dim, dtype=float)

        X_cal_s = scale_X(X_all[cal_start:test_start])
        Y_cal_s = (Y_all[cal_start:test_start] - y_mean) / y_std

        # Adam state
        mW1 = _np.zeros_like(W1); vW1 = _np.zeros_like(W1)
        mb1 = _np.zeros_like(b1); vb1 = _np.zeros_like(b1)
        mW2 = _np.zeros_like(W2); vW2 = _np.zeros_like(W2)
        mb2 = _np.zeros_like(b2); vb2 = _np.zeros_like(b2)

        lr = 0.001
        alpha = 3.0  # L2 weight decay suited for 722 features on ~60-90 daily samples
        beta1, beta2, eps = 0.9, 0.999, 1e-8
        n_tr = float(X_tr.shape[0])
        best_val = 1e9
        best_weights = (W1.copy(), b1.copy(), W2.copy(), b2.copy())
        stale = 0

        for step in range(1, 301):
            z1 = X_tr @ W1 + b1
            a1 = _np.maximum(0.0, z1)
            pred = a1 @ W2 + b2
            diff = pred - Y_tr

            dpred = diff / (n_tr * out_dim)
            gW2 = a1.T @ dpred + (alpha / n_tr) * W2
            gb2 = _np.sum(dpred, axis=0)
            da1 = dpred @ W2.T
            dz1 = da1 * (z1 > 0.0)
            gW1 = X_tr.T @ dz1 + (alpha / n_tr) * W1
            gb1 = _np.sum(dz1, axis=0)

            b1_corr = 1.0 - beta1 ** step
            b2_corr = 1.0 - beta2 ** step

            mW1 = beta1 * mW1 + (1.0 - beta1) * gW1; vW1 = beta2 * vW1 + (1.0 - beta2) * (gW1 ** 2)
            W1 -= lr * (mW1 / b1_corr) / (_np.sqrt(vW1 / b2_corr) + eps)

            mb1 = beta1 * mb1 + (1.0 - beta1) * gb1; vb1 = beta2 * vb1 + (1.0 - beta2) * (gb1 ** 2)
            b1 -= lr * (mb1 / b1_corr) / (_np.sqrt(vb1 / b2_corr) + eps)

            mW2 = beta1 * mW2 + (1.0 - beta1) * gW2; vW2 = beta2 * vW2 + (1.0 - beta2) * (gW2 ** 2)
            W2 -= lr * (mW2 / b1_corr) / (_np.sqrt(vW2 / b2_corr) + eps)

            mb2 = beta1 * mb2 + (1.0 - beta1) * gb2; vb2 = beta2 * vb2 + (1.0 - beta2) * (gb2 ** 2)
            b2 -= lr * (mb2 / b1_corr) / (_np.sqrt(vb2 / b2_corr) + eps)

            if step % 5 == 0:
                val_pred = _np.maximum(0.0, X_cal_s @ W1 + b1) @ W2 + b2
                val_loss = float(_np.mean((val_pred - Y_cal_s) ** 2))
                if val_loss < best_val - 1e-4:
                    best_val = val_loss
                    best_weights = (W1.copy(), b1.copy(), W2.copy(), b2.copy())
                    stale = 0
                else:
                    stale += 1
                    if stale >= 8:
                        break

        W1, b1, W2, b2 = best_weights

        def mlp_predict(X_raw):
            Xs = scale_X(X_raw)
            a1_p = _np.maximum(0.0, Xs @ W1 + b1)
            out_s = a1_p @ W2 + b2
            return _np.clip(out_s * y_std + y_mean, 0.02, None)

        # Calibration holdout -> empirical P10 / P90 residual quantiles
        cal_pred = mlp_predict(X_all[cal_start:test_start])
        residuals = Y_all[cal_start:test_start] - cal_pred
        res_low = _np.quantile(residuals, 0.10, axis=0)
        res_high = _np.quantile(residuals, 0.90, axis=0)

        # Held-out backtest (matched exact dates for both Neural MLP & Seasonal Baseline!)
        test_actual = Y_all[test_start:]
        test_pred = mlp_predict(X_all[test_start:])
        test_low = _np.clip(test_pred + res_low, 0.0, None)
        test_high = _np.maximum(test_pred, test_pred + res_high)
        neural_metrics = calc_metrics(test_actual, test_pred, test_low, test_high)

        # Matched seasonal baseline backtest on the exact same held-out dates
        seas_preds, seas_lows, seas_highs = [], [], []
        for idx_t, d_test in enumerate(sample_dates[test_start:]):
            prior = [d for d in complete_dates if d < d_test]
            sf, sl, sh = predict_seasonal(prior, days_map[d_test]["weekday"])
            seas_preds.append(sf)
            seas_lows.append(sl)
            seas_highs.append(sh)
            backtest_days_summary.append(
                {
                    "date": d_test,
                    "actual_kwh": round(float(_np.sum(test_actual[idx_t])), 2),
                    "neural_kwh": round(float(_np.sum(test_pred[idx_t])), 2),
                    "seasonal_kwh": round(float(_np.sum(sf)), 2),
                }
            )
        seasonal_metrics = calc_metrics(
            test_actual,
            _np.asarray(seas_preds),
            _np.asarray(seas_lows),
            _np.asarray(seas_highs),
        )

        # Forecast TODAY (from context ending yesterday 23:00)
        today_idx = date_to_idx.get(today_iso, len(sorted_dates))
        ctx_today = extract_context(today_idx * 24)
        if ctx_today is not None:
            x_today = _np.array([_np.concatenate([ctx_today, _np.array([float(hist["today_weekday"]), float(hist["today_month"])])])])
            nt = mlp_predict(x_today)[0]
            neural_today = nt
            neural_today_p10 = _np.clip(_np.minimum(nt, nt + res_low), 0.0, None)
            neural_today_p90 = _np.maximum(nt, nt + res_high)

            # Forecast TOMORROW (autoregressive: append today's observed hours + forecasted remaining hours)
            today_obs = days_map.get(today_iso, {}).get("hours", [None] * 24)
            today_filled = _np.asarray(
                [today_obs[h] if (h < cur_hour and today_obs[h] is not None) else float(nt[h]) for h in range(24)],
                dtype=float,
            )
            ctx_tmrw = _np.concatenate([ctx_today[24:], today_filled])
            x_tmrw = _np.array([_np.concatenate([ctx_tmrw, _np.array([float(hist["tomorrow_weekday"]), float(hist["tomorrow_month"])])])])
            nm = mlp_predict(x_tmrw)[0]
            neural_tmrw = nm
            neural_tmrw_p10 = _np.clip(_np.minimum(nm, nm + res_low), 0.0, None)
            neural_tmrw_p90 = _np.maximum(nm, nm + res_high)

    # Always compute Seasonal Baseline forecast for today & tomorrow
    seas_today, seas_today_p10, seas_today_p90 = predict_seasonal(complete_dates, int(hist["today_weekday"]))
    seas_tmrw, seas_tmrw_p10, seas_tmrw_p90 = predict_seasonal(complete_dates, int(hist["tomorrow_weekday"]))

    if seasonal_metrics is None:
        # Backtest seasonal baseline alone when history is too short for MLP
        test_slice = complete_dates[-test_days:]
        a_list, p_list, l_list, h_list = [], [], [], []
        for d_test in test_slice:
            prior = [d for d in complete_dates if d < d_test]
            if len(prior) < 3:
                continue
            sf, sl, sh = predict_seasonal(prior, days_map[d_test]["weekday"])
            act = _np.asarray(days_map[d_test]["hours"], dtype=float)
            a_list.append(act); p_list.append(sf); l_list.append(sl); h_list.append(sh)
            backtest_days_summary.append(
                {
                    "date": d_test,
                    "actual_kwh": round(float(_np.sum(act)), 2),
                    "neural_kwh": None,
                    "seasonal_kwh": round(float(_np.sum(sf)), 2),
                }
            )
        if a_list:
            seasonal_metrics = calc_metrics(_np.asarray(a_list), _np.asarray(p_list), _np.asarray(l_list), _np.asarray(h_list))

    # Pick winner based on matched held-out MAE (just like load_prog_demo.ipynb)
    if neural_today is not None and neural_metrics and seasonal_metrics:
        winner = "neural" if neural_metrics["mae_kwh"] <= seasonal_metrics["mae_kwh"] else "seasonal"
    elif neural_today is not None:
        winner = "neural"
    else:
        winner = "seasonal"

    def _round_list(arr):
        return [round(float(x), 3) for x in arr] if arr is not None else []

    return {
        "status": "ok",
        "winner": winner,
        "context_days": chosen_context_days,
        "complete_days": len(complete_dates),
        "sample_days": len(sample_dates),
        "observed_hours": observed_hours,
        "today_iso": today_iso,
        "tomorrow_iso": tomorrow_iso,
        "neural_available": neural_today is not None,
        "neural_today_kwh": _round_list(neural_today),
        "neural_today_p10": _round_list(neural_today_p10),
        "neural_today_p90": _round_list(neural_today_p90),
        "neural_tomorrow_kwh": _round_list(neural_tmrw),
        "neural_tomorrow_p10": _round_list(neural_tmrw_p10),
        "neural_tomorrow_p90": _round_list(neural_tmrw_p90),
        "seasonal_today_kwh": _round_list(seas_today),
        "seasonal_today_p10": _round_list(seas_today_p10),
        "seasonal_today_p90": _round_list(seas_today_p90),
        "seasonal_tomorrow_kwh": _round_list(seas_tmrw),
        "seasonal_tomorrow_p10": _round_list(seas_tmrw_p10),
        "seasonal_tomorrow_p90": _round_list(seas_tmrw_p90),
        "neural_metrics": neural_metrics,
        "seasonal_metrics": seasonal_metrics,
        "backtest_days": backtest_days_summary[-14:],
    }


def select_active_series(res: dict, selection: str):
    if selection == "KI-Modell (MLP 30d)" and res.get("neural_available"):
        model_key = "neural"
    elif selection == "Saisonale Baseline (56d)":
        model_key = "seasonal"
    elif selection == "Statisches Profil":
        model_key = "static"
    else:
        model_key = res.get("winner", "seasonal")

    if model_key == "neural" and res.get("neural_available"):
        return (
            "neural",
            res["neural_today_kwh"],
            res["neural_today_p10"],
            res["neural_today_p90"],
            res["neural_tomorrow_kwh"],
            res["neural_tomorrow_p10"],
            res["neural_tomorrow_p90"],
        )
    return (
        "seasonal" if model_key != "static" else "static",
        res["seasonal_today_kwh"],
        res["seasonal_today_p10"],
        res["seasonal_today_p90"],
        res["seasonal_tomorrow_kwh"],
        res["seasonal_tomorrow_p10"],
        res["seasonal_tomorrow_p90"],
    )


