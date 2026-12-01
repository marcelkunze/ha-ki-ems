"""YAML topology config loader for KI-EMS (auto-seeds /config/ki_ems_config.yaml on first boot)."""

from __future__ import annotations

import logging
import shutil
from pathlib import Path
from typing import Any

import yaml

_LOGGER = logging.getLogger(__name__)
_CACHE: dict[str, Any] = {"path": "", "mtime": 0.0, "data": {}}


def ensure_and_load_config(config_dir: str, rel_path: str = "ki_ems_config.yaml") -> dict[str, Any]:
    """Ensure the editable topology YAML exists in /config and load with mtime caching."""
    target = Path(rel_path) if Path(rel_path).is_absolute() else (Path(config_dir) / rel_path)
    default_src = Path(__file__).resolve().parents[1] / "default_ems_config.yaml"

    if not target.exists() and default_src.exists():
        try:
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(default_src, target)
            _LOGGER.info("KI-EMS created default topology config at %s", target)
        except Exception as exc:
            _LOGGER.warning("Could not copy default config to %s: %s", target, exc)
            target = default_src

    try:
        mtime = target.stat().st_mtime
        if _CACHE["path"] == str(target) and _CACHE["mtime"] == mtime and _CACHE["data"]:
            return _CACHE["data"]
        data = yaml.safe_load(target.read_text(encoding="utf-8")) or {}
        if isinstance(data, dict):
            _CACHE["path"] = str(target)
            _CACHE["mtime"] = mtime
            _CACHE["data"] = data
            return data
    except Exception as exc:
        _LOGGER.warning("Failed reading KI-EMS config %s: %s", target, exc)

    return _CACHE["data"] or {}


def cfg_get(cfg: dict[str, Any] | None, *keys: str, default: Any = None) -> Any:
    cur: Any = cfg
    for k in keys:
        if not isinstance(cur, dict) or k not in cur:
            return default
        cur = cur[k]
    return default if cur is None else cur
