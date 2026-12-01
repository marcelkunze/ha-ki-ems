"""Native RestoreEntity Numbers for KI-EMS."""

from __future__ import annotations

from homeassistant.components.number import NumberEntity, NumberMode
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.helpers.restore_state import RestoreEntity

from .const import DOMAIN, NUMBER_DEFS
from .coordinator import KiEmsCoordinator


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback) -> None:
    coord: KiEmsCoordinator = hass.data[DOMAIN][entry.entry_id]
    async_add_entities([KiEmsNumber(coord, key, cfg) for key, cfg in NUMBER_DEFS.items()])


class KiEmsNumber(RestoreEntity, NumberEntity):
    """Persistent numeric parameter for KI-EMS optimization & forecasts."""

    _attr_should_poll = False
    _attr_mode = NumberMode.BOX

    def __init__(self, coord: KiEmsCoordinator, key: str, cfg: dict) -> None:
        self._coord = coord
        self._key = key
        self._attr_unique_id = f"{DOMAIN}_{key}"
        self._attr_suggested_object_id = key
        self._attr_name = cfg["name"]
        self._attr_icon = cfg.get("icon")
        self._attr_native_min_value = float(cfg["min"])
        self._attr_native_max_value = float(cfg["max"])
        self._attr_native_step = float(cfg["step"])
        if cfg.get("unit"):
            self._attr_native_unit_of_measurement = cfg["unit"]
        self._attr_native_value = float(coord.controls.get(key, cfg["default"]))

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        last = await self.async_get_last_state()
        if last is not None:
            try:
                val = float(last.state)
                if self._attr_native_min_value <= val <= self._attr_native_max_value:
                    self._attr_native_value = val
                    self._coord.controls[self._key] = val
            except (ValueError, TypeError):
                pass

    async def async_set_native_value(self, value: float) -> None:
        val = float(value)
        self._attr_native_value = val
        self.async_write_ha_state()
        await self._coord.async_set_control(self._key, val)
