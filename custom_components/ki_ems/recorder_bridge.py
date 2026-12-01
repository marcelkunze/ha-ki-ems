"""Unified Recorder Statistics Bridge (Native Local HA Recorder + Optional Dev WebSocket Fallback).

On production Home Assistant (e.g. `ella`):
  Calls `homeassistant.components.recorder.statistics.statistics_during_period` directly
  inside HA's recorder executor — zero HTTP overhead, zero tokens, zero external config.

In isolated Dev containers where local Recorder is empty and `HOME_ASSISTANT_URL` +
`HOME_ASSISTANT_TOKEN` environment variables are provided:
  Automatically falls back to read-only WebSocket queries against the mirrored production HA.
"""

from __future__ import annotations

import logging
import os
from datetime import datetime
from typing import Any

import aiohttp
from homeassistant.core import HomeAssistant

_LOGGER = logging.getLogger(__name__)


async def async_fetch_statistics(
    hass: HomeAssistant,
    start_dt: datetime,
    end_dt: datetime,
    statistic_ids: list[str],
    period: str = "hour",
    types: set[str] | None = None,
) -> dict[str, list[dict[str, Any]]]:
    """Fetch long-term statistics from local HA Recorder (or optional Dev WS mirror)."""
    want_types = types or {"mean", "state"}
    stat_set = {s for s in statistic_ids if s}
    if not stat_set:
        return {}

    # 1) Try native in-process Home Assistant Recorder first (standard production path on ella!)
    local_result: dict[str, list[dict[str, Any]]] = {}
    try:
        from homeassistant.components.recorder import get_instance
        from homeassistant.components.recorder.statistics import statistics_during_period

        rec = get_instance(hass)
        local_result = await rec.async_add_executor_job(
            statistics_during_period,
            hass,
            start_dt,
            end_dt,
            stat_set,
            period,
            None,
            want_types,
        )
        if local_result and any(len(v) > 0 for v in local_result.values()):
            return local_result
    except Exception as exc:  # pragma: no cover - defensive fallback
        _LOGGER.debug("Local recorder query returned no data or failed: %s", exc)

    # 2) Optional Dev mirror fallback (only if env vars explicitly configured)
    base_url = os.environ.get("HOME_ASSISTANT_URL", "").strip()
    token = os.environ.get("HOME_ASSISTANT_TOKEN", "").strip()
    if not base_url or not token:
        return local_result

    ws_url = base_url.rstrip("/").replace("https://", "wss://").replace("http://", "ws://") + "/api/websocket"
    timeout = aiohttp.ClientTimeout(total=30)
    try:
        async with aiohttp.ClientSession(timeout=timeout) as session:
            async with session.ws_connect(ws_url, max_msg_size=64 * 1024 * 1024) as ws:
                greeting = await ws.receive_json()
                if greeting.get("type") != "auth_required":
                    raise RuntimeError(f"Unexpected WS greeting: {greeting}")
                await ws.send_json({"type": "auth", "access_token": token})
                auth = await ws.receive_json()
                if auth.get("type") != "auth_ok":
                    raise RuntimeError(f"WS auth failed: {auth}")
                await ws.send_json(
                    {
                        "id": 1,
                        "type": "recorder/statistics_during_period",
                        "start_time": start_dt.isoformat(),
                        "end_time": end_dt.isoformat(),
                        "statistic_ids": sorted(stat_set),
                        "period": period,
                        "types": sorted(want_types),
                    }
                )
                resp = await ws.receive_json()
                if not resp.get("success"):
                    raise RuntimeError(f"WS recorder query failed: {resp}")
                return resp.get("result") or {}
    except Exception as exc:
        _LOGGER.warning("Dev WS recorder fallback failed: %s", exc)
        return local_result
