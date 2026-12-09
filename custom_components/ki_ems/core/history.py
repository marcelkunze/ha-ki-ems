"""Historical Energy Statistics Service in Pyscript (with optional historical PV & Load forecasts).

Queries Home Assistant Recorder long-term statistics (`recorder/statistics_during_period`)
read-only from production HA (when HOME_ASSISTANT_URL + HOME_ASSISTANT_TOKEN are set in Dev)
or from the local HA Recorder, aggregates exact EMS3 energy buckets for Day/Week/Month/Year,
and optionally computes historical PV (Open-Meteo archive/previous-runs) and rolling-origin
household load forecasts for side-by-side comparison.
"""

import os
from datetime import datetime

DEFAULT_LAT = 49.40
DEFAULT_LON = 8.78


def build_query_window(period: str, date_str: str):
    from datetime import date as _date, datetime as _dt, timedelta as _td
    from zoneinfo import ZoneInfo as _ZI

    tz = _ZI("Europe/Berlin")
    today_d = _dt.now(tz).date()
    try:
        anchor = _date.fromisoformat(date_str[:10])
    except Exception:
        anchor = today_d

    months_de = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"]
    months_full_de = [
        "Januar", "Februar", "März", "April", "Mai", "Juni",
        "Juli", "August", "September", "Oktober", "November", "Dezember",
    ]
    weekdays_de = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"]

    if period == "week":
        start_d = anchor - _td(days=anchor.weekday())
        end_d = start_d + _td(days=7)
        last_d = end_d - _td(days=1)
        rec_period = "day"
        range_label = (
            f"{start_d.day:02d}. {months_de[start_d.month - 1]} – "
            f"{last_d.day:02d}. {months_de[last_d.month - 1]} {last_d.year}"
        )
    elif period == "month":
        start_d = _date(anchor.year, anchor.month, 1)
        if anchor.month == 12:
            end_d = _date(anchor.year + 1, 1, 1)
        else:
            end_d = _date(anchor.year, anchor.month + 1, 1)
        last_d = end_d - _td(days=1)
        rec_period = "day"
        range_label = f"{months_full_de[anchor.month - 1]} {anchor.year}"
    elif period == "year":
        start_d = _date(anchor.year, 1, 1)
        end_d = _date(anchor.year + 1, 1, 1)
        last_d = _date(anchor.year, 12, 31)
        rec_period = "month"
        range_label = f"{anchor.year}"
    else:
        period = "day"
        start_d = anchor
        end_d = anchor + _td(days=1)
        last_d = anchor
        rec_period = "hour"
        range_label = f"{weekdays_de[anchor.weekday()]}, {anchor.day:02d}. {months_de[anchor.month - 1]} {anchor.year}"

    start_dt = _dt(start_d.year, start_d.month, start_d.day, 0, 0, 0, tzinfo=tz)
    end_dt = _dt(end_d.year, end_d.month, end_d.day, 0, 0, 0, tzinfo=tz)

    return {
        "period": period,
        "rec_period": rec_period,
        "anchor_iso": anchor.isoformat(),
        "today_iso": today_d.isoformat(),
        "start_date_iso": start_d.isoformat(),
        "last_date_iso": last_d.isoformat(),
        "start_iso": start_dt.isoformat(),
        "end_iso": end_dt.isoformat(),
        "range_label": range_label,
    }


def _as_entity_list(val) -> list[str]:
    if isinstance(val, list):
        return [str(x) for x in val if x]
    if isinstance(val, str) and val.strip():
        return [val.strip()]
    return []


def system_sensor_spec(system_id: str, ems_cfg: dict | None = None) -> dict:
    """Build recorder sensor sets dynamically from YAML topology (with pilot defaults as fallback)."""
    if isinstance(ems_cfg, dict) and ems_cfg:
        rlm = ems_cfg.get("recorder_load_mapping") or {}
        meters = ems_cfg.get("meters") or {}
        bats = ems_cfg.get("batteries") or {}
        pv_arrays = ems_cfg.get("pv_arrays") or []

        def _pv_rec(sys_key: str) -> list[str]:
            out: list[str] = []
            for a in pv_arrays:
                if isinstance(a, dict) and a.get("system_id", "energiesystem") == sys_key:
                    out.extend(_as_entity_list(a.get("recorder_entities")))
            return out

        def _bat_tel(sys_key: str, field: str) -> list[str]:
            out: list[str] = []
            for b in bats.values():
                if isinstance(b, dict) and b.get("system_id", "energiesystem") == sys_key:
                    tel = b.get("telemetry") or {}
                    out.extend(_as_entity_list(tel.get(field)))
            return out

        es_solar = _as_entity_list(rlm.get("es_solar")) or _pv_rec("energiesystem") or _bat_tel("energiesystem", "solar_w")
        goethe_solar = _as_entity_list(rlm.get("goethe_solar")) or _pv_rec("goethe") or _bat_tel("goethe", "solar_w")

        es_bat = _as_entity_list(rlm.get("es_battery")) or _bat_tel("energiesystem", "battery_w")
        goethe_bat = _as_entity_list(rlm.get("goethe_battery")) or _bat_tel("goethe", "battery_w")

        es_charge = _as_entity_list(rlm.get("es_charge")) or _bat_tel("energiesystem", "power_in")
        es_discharge = _as_entity_list(rlm.get("es_discharge")) or _bat_tel("energiesystem", "power_out")
        es_inv_bat = _as_entity_list(rlm.get("es_inverted")) or _bat_tel("energiesystem", "grid_power_inverted")

        goethe_charge = _as_entity_list(rlm.get("marstek_in")) or _bat_tel("goethe", "power_in")
        goethe_discharge = _as_entity_list(rlm.get("marstek_out")) or _bat_tel("goethe", "power_out")
        goethe_inv_bat = _as_entity_list(rlm.get("marstek_inverted")) or _bat_tel("goethe", "grid_power_inverted")

        main_grid = (
            _as_entity_list(rlm.get("main_grid"))
            or _as_entity_list(meters.get("main_grid_signed"))
            or _as_entity_list(meters.get("main_grid_fallback"))
        )
        main_grid_fallback = _as_entity_list(rlm.get("main_grid_fallback")) or _as_entity_list(meters.get("main_grid_fallback"))

        submeters = meters.get("submeters") or {}
        goethe_grid = _as_entity_list(rlm.get("goethe_grid")) or [
            str(sm["power_entity"])
            for sm in submeters.values()
            if isinstance(sm, dict) and sm.get("system_id") == "goethe" and sm.get("power_entity")
        ]
        dedup = bool(meters.get("upstream_deduplication", bool(goethe_grid)))
        es_grid_subtract = goethe_grid if dedup else []

        es_soc = _as_entity_list(rlm.get("es_soc")) or _bat_tel("energiesystem", "soc")
        goethe_soc = _as_entity_list(rlm.get("goethe_soc")) or _bat_tel("goethe", "soc")
    else:
        es_solar = ["sensor.solar_energiesystem_solix_power_dock_solarleistung_gesamt"]
        es_bat = ["sensor.solar_energiesystem_solix_power_dock_akkuleistung_gesamt"]
        es_charge, es_discharge, es_inv_bat = [], [], []
        es_soc = [
            "sensor.solar_energiesystem_solix_power_dock_gesamtladestand",
            "sensor.solarbank_4_e5000_pro_ladestand",
            "sensor.solarbank_4_e5000_pro_ladestand_2",
            "sensor.solarbank_3_e2700_pro_ladestand",
        ]
        main_grid = ["sensor.solar_energiesystem_solix_power_dock_netzleistung"]
        main_grid_fallback = ["sensor.verteiler_smart_meter_gen_2_netzleistung"]

        goethe_solar = ["sensor.solix_1_solarleistung", "sensor.solix_2_solarleistung"]
        goethe_bat = [
            "sensor.solarbank_2_e1600_ac_akkuleistung",
            "sensor.solix_1_akkuleistung",
            "sensor.solix_2_akkuleistung",
        ]
        goethe_charge = ["sensor.marstek_venuse_3_0_power_in"]
        goethe_discharge = ["sensor.marstek_venuse_3_0_power_out"]
        goethe_inv_bat = ["sensor.marstek_venuse_3_0_grid_power"]
        goethe_grid = ["sensor.shellypro3em_ecc9ffe70b24_leistung"]
        es_grid_subtract = goethe_grid
        goethe_soc = [
            "sensor.solarbank_2_e1600_ac_ladestand",
            "sensor.solix_1_ladestand",
            "sensor.solix_2_ladestand",
            "sensor.marstek_venuse_3_0_state_of_charge",
        ]

    if system_id == "energiesystem":
        spec = {
            "solar": es_solar,
            "storage": es_bat,
            "charge": es_charge,
            "discharge": es_discharge,
            "inv_storage": es_inv_bat,
            "grid": main_grid,
            "grid_fallback": main_grid_fallback,
            "grid_subtract": es_grid_subtract,
            "soc": es_soc,
        }
    elif system_id == "goethe":
        spec = {
            "solar": goethe_solar,
            "storage": goethe_bat,
            "charge": goethe_charge,
            "discharge": goethe_discharge,
            "inv_storage": goethe_inv_bat,
            "grid": goethe_grid,
            "grid_fallback": [],
            "grid_subtract": [],
            "soc": goethe_soc,
        }
    else:
        spec = {
            "solar": list(dict.fromkeys(es_solar + goethe_solar)),
            "storage": list(dict.fromkeys(es_bat + goethe_bat)),
            "charge": list(dict.fromkeys(es_charge + goethe_charge)),
            "discharge": list(dict.fromkeys(es_discharge + goethe_discharge)),
            "inv_storage": list(dict.fromkeys(es_inv_bat + goethe_inv_bat)),
            "grid": main_grid,
            "grid_fallback": main_grid_fallback,
            "grid_subtract": [],
            "soc": list(dict.fromkeys(es_soc + goethe_soc)),
        }

    all_ids = sorted(
        set(
            spec["solar"]
            + spec["storage"]
            + spec["charge"]
            + spec["discharge"]
            + spec["inv_storage"]
            + spec["grid"]
            + spec["grid_fallback"]
            + spec["grid_subtract"]
            + spec["soc"]
        )
    )
    spec["all_ids"] = all_ids
    return spec


def _fetch_remote_statistics_sync(base_url: str, token: str, start_iso: str, end_iso: str, rec_period: str, stat_ids: list) -> dict:
    """Connect read-only to production HA WebSocket and query recorder/statistics_during_period."""
    import asyncio as _asyncio
    import aiohttp as _aiohttp

    ws_url = base_url.rstrip("/").replace("https://", "wss://").replace("http://", "ws://") + "/api/websocket"

    async def _run():
        timeout = _aiohttp.ClientTimeout(total=25)
        async with _aiohttp.ClientSession(timeout=timeout) as session:
            async with session.ws_connect(ws_url, max_msg_size=32 * 1024 * 1024) as ws:
                msg = await ws.receive_json()
                if msg.get("type") != "auth_required":
                    raise RuntimeError(f"Unexpected WS greeting: {msg}")
                await ws.send_json({"type": "auth", "access_token": token})
                auth = await ws.receive_json()
                if auth.get("type") != "auth_ok":
                    raise RuntimeError(f"WS auth failed: {auth}")

                await ws.send_json(
                    {
                        "id": 1,
                        "type": "recorder/statistics_during_period",
                        "start_time": start_iso,
                        "end_time": end_iso,
                        "statistic_ids": stat_ids,
                        "period": rec_period,
                        "types": ["mean", "change", "state"],
                    }
                )
                resp = await ws.receive_json()
                if not resp.get("success"):
                    raise RuntimeError(f"Recorder WS query failed: {resp}")
                return resp.get("result") or {}

    return _asyncio.run(_run())


def fetch_historical_pv_forecast(win: dict, lat: float, lon: float, arrays: list, live_today_kwh: list) -> dict:
    """Compute historical multi-array PV forecast per bucket via Open-Meteo (forecast/archive)."""
    import concurrent.futures as _cf
    import json as _json
    import urllib.parse as _parse
    import urllib.request as _urlreq
    from datetime import date as _date, datetime as _dt, timedelta as _td

    period = win["period"]
    start_d = _date.fromisoformat(win["start_date_iso"])
    last_d = _date.fromisoformat(win["last_date_iso"])
    today_d = _date.fromisoformat(win["today_iso"])

    active_arrays = [a for a in arrays if a.get("enabled")]
    if not active_arrays:
        return {}

    # Fast path: today's hourly PV forecast is already cached in HA state
    if period == "day" and start_d == today_d and len(live_today_kwh) >= 24:
        return {
            (start_d.year, start_d.month, start_d.day, h): float(live_today_kwh[h])
            for h in range(24)
        }

    req_end = min(last_d, today_d)
    if start_d > today_d:
        return {}

    days_ago = (today_d - start_d).days
    use_recent_api = days_ago <= 5 and req_end >= today_d - _td(days=1)

    def _fetch_plane(arr):
        if use_recent_api:
            params = _parse.urlencode(
                {
                    "latitude": f"{lat:.5f}",
                    "longitude": f"{lon:.5f}",
                    "hourly": "global_tilted_irradiance,shortwave_radiation,temperature_2m",
                    "tilt": f"{float(arr['tilt']):.1f}",
                    "azimuth": f"{float(arr['azimuth']):.1f}",
                    "timezone": "Europe/Berlin",
                    "past_days": str(min(7, max(1, days_ago + 1))),
                    "forecast_days": "2",
                }
            )
            url = f"https://api.open-meteo.com/v1/forecast?{params}"
        else:
            arch_end = min(req_end, today_d - _td(days=2))
            if arch_end < start_d:
                arch_end = start_d
            params = _parse.urlencode(
                {
                    "latitude": f"{lat:.5f}",
                    "longitude": f"{lon:.5f}",
                    "start_date": start_d.isoformat(),
                    "end_date": arch_end.isoformat(),
                    "hourly": "global_tilted_irradiance,shortwave_radiation,temperature_2m",
                    "tilt": f"{float(arr['tilt']):.1f}",
                    "azimuth": f"{float(arr['azimuth']):.1f}",
                    "timezone": "Europe/Berlin",
                }
            )
            url = f"https://archive-api.open-meteo.com/v1/archive?{params}"

        req = _urlreq.Request(url, headers={"User-Agent": "ha-ems-history-pv/2.0"})
        with _urlreq.urlopen(req, timeout=20) as resp:
            return arr, _json.loads(resp.read().decode("utf-8"))

    pr = 0.82
    buckets = {}
    with _cf.ThreadPoolExecutor(max_workers=len(active_arrays)) as pool:
        for arr, data in pool.map(_fetch_plane, active_arrays):
            kwp = float(arr["kwp"])
            hourly = data.get("hourly") or {}
            times = hourly.get("time") or []
            gti_list = hourly.get("global_tilted_irradiance") or hourly.get("shortwave_radiation") or []
            temps = hourly.get("temperature_2m") or []
            for i in range(min(len(times), len(gti_list))):
                try:
                    dt = _dt.fromisoformat(times[i])
                except Exception:
                    continue
                if dt.date() < start_d or dt.date() > last_d:
                    continue
                gti = float(gti_list[i] or 0.0)
                amb_t = float(temps[i]) if i < len(temps) and temps[i] is not None else 15.0
                cell_t = amb_t + (gti / 800.0) * 25.0
                temp_factor = max(0.72, min(1.06, 1.0 - 0.004 * (cell_t - 25.0)))
                w = min(kwp * 1000.0, max(0.0, gti * kwp * pr * temp_factor))
                kwh = w / 1000.0

                if period == "day":
                    key = (dt.year, dt.month, dt.day, dt.hour)
                elif period == "year":
                    key = (dt.year, dt.month)
                else:
                    key = (dt.year, dt.month, dt.day)
                buckets[key] = buckets.get(key, 0.0) + kwh

    # Overlay today's cached live forecast if period spans today (since archive lags 2 days)
    if len(live_today_kwh) >= 24 and start_d <= today_d <= last_d:
        if period == "day" and start_d == today_d:
            for h in range(24):
                buckets[(today_d.year, today_d.month, today_d.day, h)] = float(live_today_kwh[h])
        elif period in ("week", "month"):
            buckets[(today_d.year, today_d.month, today_d.day)] = sum(float(x) for x in live_today_kwh[:24])

    return buckets


def compute_historical_load_forecast_from_raw(raw: dict, spec: dict, win: dict, live_today_kwh: list) -> dict:
    """Compute leak-free rolling-origin weekday-hour median load forecast for historical windows."""
    import numpy as _np
    from datetime import date as _date, datetime as _dt, timedelta as _td
    from zoneinfo import ZoneInfo as _ZI

    period = win["period"]
    start_d = _date.fromisoformat(win["start_date_iso"])
    last_d = _date.fromisoformat(win["last_date_iso"])
    today_d = _date.fromisoformat(win["today_iso"])

    # Fast path: today's day view uses the active trained AI/Seasonal load forecast directly!
    if period == "day" and start_d == today_d and len(live_today_kwh) >= 24:
        return {
            (start_d.year, start_d.month, start_d.day, h): float(live_today_kwh[h])
            for h in range(24)
        }

    tz = _ZI("Europe/Berlin")
    lookback_days = 56
    hist_start_dt = _dt(start_d.year, start_d.month, start_d.day, 0, 0, 0, tzinfo=tz) - _td(days=lookback_days)
    hist_end_d = min(last_d, today_d) + _td(days=1)
    hist_end_dt = _dt(hist_end_d.year, hist_end_d.month, hist_end_d.day, 0, 0, 0, tzinfo=tz)

    # For day view query hourly stats; for week/month/year query daily stats (fast & exact!)
    rec_period = "hour" if period == "day" else "day"

    by_entity = {}
    for eid, samples in (raw or {}).items():
        if not isinstance(samples, list):
            continue
        emap = {}
        for s in samples:
            if not isinstance(s, dict):
                continue
            rt = s.get("start")
            rv = s.get("mean")
            if rv is None:
                rv = s.get("state")
            if rt is None or rv is None:
                continue
            try:
                val = float(rv)
            except (ValueError, TypeError):
                continue
            if isinstance(rt, (int, float)):
                ts = rt / 1000.0 if rt > 1e11 else float(rt)
                dt_l = _dt.fromtimestamp(ts, tz=tz)
            else:
                dt_l = _dt.fromisoformat(str(rt).replace("Z", "+00:00")).astimezone(tz)
            k = (dt_l.year, dt_l.month, dt_l.day, dt_l.hour) if rec_period == "hour" else (dt_l.year, dt_l.month, dt_l.day)
            emap[k] = val
        by_entity[eid] = emap

    grid_sensors = spec["grid"]
    if spec["grid_fallback"] and not any(bool(by_entity.get(e)) for e in grid_sensors):
        grid_sensors = spec["grid_fallback"]

    def _home_kwh_at(k, hours_mul):
        def _s(eids):
            tot = 0.0
            ok = False
            for e in eids:
                v = by_entity.get(e, {}).get(k)
                if v is not None:
                    tot += v
                    ok = True
            return tot, ok

        sol, f1 = _s(spec["solar"])
        bat, f2 = _s(spec["storage"])
        chg, f3 = _s(spec["charge"])
        dis, f4 = _s(spec["discharge"])
        inv, f5 = _s(spec["inv_storage"])
        grd, f6 = _s(grid_sensors)
        sub, _ = _s(spec["grid_subtract"])
        if not (f1 or f2 or f3 or f4 or f5 or f6):
            return None
        sol = max(0.0, sol)
        marstek = (abs(chg) - abs(dis)) if (abs(chg) > 0.5 or abs(dis) > 0.5) else -inv
        home_w = max(0.0, (grd - sub) + sol - (bat + marstek))
        return home_w / 1000.0 * hours_mul

    buckets = {}
    if period == "day":
        # Rolling-origin 56d weekday-hour median strictly BEFORE start_d
        target_wd = start_d.weekday()
        for h in range(24):
            same_wd = []
            all_recent = []
            for delta in range(1, lookback_days + 1):
                d_prev = start_d - _td(days=delta)
                v = _home_kwh_at((d_prev.year, d_prev.month, d_prev.day, h), 1.0)
                if v is None:
                    continue
                all_recent.append(v)
                if d_prev.weekday() == target_wd:
                    same_wd.append(v)
            vals = same_wd if len(same_wd) >= 3 else all_recent
            if vals:
                buckets[(start_d.year, start_d.month, start_d.day, h)] = float(_np.median(_np.asarray(vals, dtype=float)))
    else:
        # Daily rolling-origin 56d weekday median strictly BEFORE each day d
        d_cur = start_d
        while d_cur <= last_d:
            if d_cur == today_d and len(live_today_kwh) >= 24:
                pred_day = sum(float(x) for x in live_today_kwh[:24])
            else:
                target_wd = d_cur.weekday()
                same_wd = []
                all_recent = []
                for delta in range(1, lookback_days + 1):
                    d_prev = d_cur - _td(days=delta)
                    v = _home_kwh_at((d_prev.year, d_prev.month, d_prev.day), 24.0)
                    if v is None:
                        continue
                    all_recent.append(v)
                    if d_prev.weekday() == target_wd:
                        same_wd.append(v)
                vals = same_wd if len(same_wd) >= 3 else all_recent
                pred_day = float(_np.median(_np.asarray(vals, dtype=float))) if vals else None
            if pred_day is not None:
                bkey = (d_cur.year, d_cur.month) if period == "year" else (d_cur.year, d_cur.month, d_cur.day)
                buckets[bkey] = buckets.get(bkey, 0.0) + pred_day
            d_cur = d_cur + _td(days=1)

    return buckets


def aggregate_statistics(
    raw_stats: dict,
    spec: dict,
    win: dict,
    import_price: float,
    export_price: float,
    pv_fc_map: dict,
    load_fc_map: dict,
) -> dict:
    """Aggregate raw HA recorder statistics + optional historical forecast overlays into EMS3 buckets."""
    from datetime import datetime as _dt, timedelta as _td
    from zoneinfo import ZoneInfo as _ZI

    tz = _ZI("Europe/Berlin")
    period = win["period"]
    start_dt = _dt.fromisoformat(win["start_iso"]).astimezone(tz)
    end_dt = _dt.fromisoformat(win["end_iso"]).astimezone(tz)

    months_de = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"]
    weekdays_de = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"]

    def bucket_key(dt_local):
        if period == "day":
            return (dt_local.year, dt_local.month, dt_local.day, dt_local.hour)
        if period == "year":
            return (dt_local.year, dt_local.month)
        return (dt_local.year, dt_local.month, dt_local.day)

    by_entity = {}
    for eid, samples in (raw_stats or {}).items():
        if not isinstance(samples, list):
            continue
        emap = {}
        for s in samples:
            if not isinstance(s, dict):
                continue
            rt = s.get("start")
            rv = s.get("mean")
            if rv is None:
                rv = s.get("change")
            if rv is None:
                rv = s.get("state")
            if rt is None or rv is None:
                continue
            try:
                val = float(rv)
            except (ValueError, TypeError):
                continue
            if isinstance(rt, (int, float)):
                ts = rt / 1000.0 if rt > 1e11 else float(rt)
                dt_local = _dt.fromtimestamp(ts, tz=tz)
            else:
                dt_local = _dt.fromisoformat(str(rt).replace("Z", "+00:00")).astimezone(tz)
            emap[bucket_key(dt_local)] = val
        by_entity[eid] = emap

    grid_sensors = spec["grid"]
    if spec["grid_fallback"]:
        has_primary = any(bool(by_entity.get(eid)) for eid in grid_sensors)
        if not has_primary:
            grid_sensors = spec["grid_fallback"]

    points = []
    cur = start_dt
    tot_solar = 0.0
    tot_home = 0.0
    tot_chg = 0.0
    tot_dis = 0.0
    tot_imp = 0.0
    tot_exp = 0.0
    has_any_data = False

    fc_pv_tot = 0.0
    fc_load_tot = 0.0
    pv_errs = []
    load_errs = []

    while cur < end_dt:
        if period == "day":
            nxt = cur + _td(hours=1)
            label = f"{cur.hour:02d}:00"
            full_label = f"{cur.day:02d}.{cur.month:02d}. {cur.hour:02d}:00–{nxt.hour:02d}:00"
        elif period == "year":
            if cur.month == 12:
                nxt = _dt(cur.year + 1, 1, 1, tzinfo=tz)
            else:
                nxt = _dt(cur.year, cur.month + 1, 1, tzinfo=tz)
            label = months_de[cur.month - 1]
            full_label = f"{months_de[cur.month - 1]} {cur.year}"
        elif period == "week":
            nxt = cur + _td(days=1)
            label = f"{weekdays_de[cur.weekday()]} {cur.day:02d}."
            full_label = f"{weekdays_de[cur.weekday()]}, {cur.day:02d}.{cur.month:02d}.{cur.year}"
        else:
            nxt = cur + _td(days=1)
            label = f"{cur.day:02d}."
            full_label = f"{cur.day:02d}.{cur.month:02d}.{cur.year}"

        interval_h = max(1.0, (nxt - cur).total_seconds() / 3600.0)
        key = bucket_key(cur)

        def _sum(eids):
            total = 0.0
            found = False
            for eid in eids:
                v = by_entity.get(eid, {}).get(key)
                if v is not None:
                    total += v
                    found = True
            return total, found

        solar_raw, f_sol = _sum(spec["solar"])
        bat_raw, f_bat = _sum(spec["storage"])
        chg_raw, f_chg = _sum(spec["charge"])
        dis_raw, f_dis = _sum(spec["discharge"])
        inv_raw, f_inv = _sum(spec["inv_storage"])
        grid_raw, f_grd = _sum(grid_sensors)
        sub_raw, _ = _sum(spec["grid_subtract"])

        bucket_has = f_sol or f_bat or f_chg or f_dis or f_inv or f_grd
        if bucket_has:
            has_any_data = True

        solar_w = max(0.0, solar_raw)
        if abs(chg_raw) > 0.5 or abs(dis_raw) > 0.5:
            marstek_w = abs(chg_raw) - abs(dis_raw)
        else:
            marstek_w = -inv_raw
        storage_w = bat_raw + marstek_w
        grid_w = grid_raw - sub_raw
        home_w = max(0.0, grid_w + solar_w - storage_w) if bucket_has else 0.0

        solar_kwh = round(solar_w / 1000.0 * interval_h, 3)
        home_kwh = round(home_w / 1000.0 * interval_h, 3)
        chg_kwh = round((storage_w / 1000.0 * interval_h) if storage_w > 0 else 0.0, 3)
        dis_kwh = round((-storage_w / 1000.0 * interval_h) if storage_w < 0 else 0.0, 3)
        imp_kwh = round((grid_w / 1000.0 * interval_h) if grid_w > 0 else 0.0, 3)
        exp_kwh = round((-grid_w / 1000.0 * interval_h) if grid_w < 0 else 0.0, 3)

        soc_vals = []
        for eid in spec["soc"]:
            v = by_entity.get(eid, {}).get(key)
            if v is not None:
                soc_vals.append(max(0.0, min(100.0, v)))
        avg_soc = round(sum(soc_vals) / len(soc_vals), 1) if soc_vals else None

        # Historical / live forecast overlays for this bucket
        fpv_kwh = pv_fc_map.get(key) if pv_fc_map else None
        fload_kwh = load_fc_map.get(key) if load_fc_map else None

        if fpv_kwh is not None:
            fpv_kwh = round(max(0.0, float(fpv_kwh)), 3)
            fpv_w = round(fpv_kwh * 1000.0 / interval_h, 1)
            fc_pv_tot += fpv_kwh
            if bucket_has:
                pv_errs.append(abs(fpv_kwh - solar_kwh))
        else:
            fpv_w = None

        if fload_kwh is not None:
            fload_kwh = round(max(0.0, float(fload_kwh)), 3)
            fload_w = round(fload_kwh * 1000.0 / interval_h, 1)
            fc_load_tot += fload_kwh
            if bucket_has:
                load_errs.append(abs(fload_kwh - home_kwh))
        else:
            fload_w = None

        tot_solar += solar_kwh
        tot_home += home_kwh
        tot_chg += chg_kwh
        tot_dis += dis_kwh
        tot_imp += imp_kwh
        tot_exp += exp_kwh

        points.append(
            {
                "ts": cur.isoformat(),
                "label": label,
                "full_label": full_label,
                "has_data": bucket_has,
                "solar_w": round(solar_w, 1),
                "home_w": round(home_w, 1),
                "storage_w": round(storage_w, 1),
                "grid_w": round(grid_w, 1),
                "solar_kwh": solar_kwh,
                "home_kwh": home_kwh,
                "storage_charged_kwh": chg_kwh,
                "storage_discharged_kwh": dis_kwh,
                "grid_import_kwh": imp_kwh,
                "grid_export_kwh": exp_kwh,
                "battery_soc": avg_soc,
                "forecast_pv_w": fpv_w,
                "forecast_pv_kwh": fpv_kwh,
                "forecast_load_w": fload_w,
                "forecast_load_kwh": fload_kwh,
            }
        )
        cur = nxt

    self_consumed = max(0.0, tot_solar - tot_exp)
    autarky = (max(0.0, min(tot_home, tot_home - tot_imp)) / tot_home * 100.0) if tot_home > 0.01 else (100.0 if tot_solar > 0 else 0.0)
    self_cons = (min(tot_solar, self_consumed) / tot_solar * 100.0) if tot_solar > 0.01 else 0.0
    savings = self_consumed * import_price + tot_exp * export_price
    co2_kg = tot_solar * 0.35

    return {
        "has_data": has_any_data,
        "points": points,
        "summary": {
            "solar_kwh": round(tot_solar, 2),
            "home_kwh": round(tot_home, 2),
            "storage_charged_kwh": round(tot_chg, 2),
            "storage_discharged_kwh": round(tot_dis, 2),
            "grid_import_kwh": round(tot_imp, 2),
            "grid_export_kwh": round(tot_exp, 2),
            "autarky_pct": round(autarky, 1),
            "self_consumption_pct": round(self_cons, 1),
            "estimated_savings_eur": round(savings, 2),
            "co2_saved_kg": round(co2_kg, 1),
            "forecast_pv_kwh": round(fc_pv_tot, 2) if pv_fc_map else None,
            "forecast_load_kwh": round(fc_load_tot, 2) if load_fc_map else None,
            "pv_mae_kwh": round(sum(pv_errs) / len(pv_errs), 3) if pv_errs else None,
            "load_mae_kwh": round(sum(load_errs) / len(load_errs), 3) if load_errs else None,
        },
    }


