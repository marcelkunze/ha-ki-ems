"""Native RestoreEntity Switches for KI-EMS."""

from __future__ import annotations

from homeassistant.components.switch import SwitchEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.helpers.restore_state import RestoreEntity

from .const import DOMAIN, SWITCH_DEFS
from .coordinator import KiEmsCoordinator


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback) -> None:
    coord: KiEmsCoordinator = hass.data[DOMAIN][entry.entry_id]
    async_add_entities([KiEmsSwitch(coord, key, cfg) for key, cfg in SWITCH_DEFS.items()])


class KiEmsSwitch(RestoreEntity, SwitchEntity):
    """Persistent switch controlling a KI-EMS flag (e.g. Dry-Run, Auto-Control, § 14a)."""

    _attr_should_poll = False

    def __init__(self, coord: KiEmsCoordinator, key: str, cfg: dict) -> None:
        self._coord = coord
        self._key = key
        self._attr_unique_id = f"{DOMAIN}_{key}"
        self._attr_suggested_object_id = key
        self._attr_name = cfg["name"]
        self._attr_icon = cfg.get("icon")
        self._attr_is_on = bool(coord.controls.get(key, cfg["default"]))

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        last = await self.async_get_last_state()
        if last is not None and last.state in ("on", "off"):
            val = last.state == "on"
            self._attr_is_on = val
            self._coord.controls[self._key] = val

    async def async_turn_on(self, **kwargs) -> None:
        self._attr_is_on = True
        self.async_write_ha_state()
        await self._coord.async_set_control(self._key, True)

    async def async_turn_off(self, **kwargs) -> None:
        self._attr_is_on = False
        self.async_write_ha_state()
        await self._coord.async_set_control(self._key, False)
