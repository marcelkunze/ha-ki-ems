"""Native RestoreEntity Selects for KI-EMS."""

from __future__ import annotations

from homeassistant.components.select import SelectEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.helpers.restore_state import RestoreEntity

from .const import DOMAIN, SELECT_DEFS
from .coordinator import KiEmsCoordinator


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback) -> None:
    coord: KiEmsCoordinator = hass.data[DOMAIN][entry.entry_id]
    async_add_entities([KiEmsSelect(coord, key, cfg) for key, cfg in SELECT_DEFS.items()])


class KiEmsSelect(RestoreEntity, SelectEntity):
    """Persistent select controlling KI-EMS operating/model modes."""

    _attr_should_poll = False

    def __init__(self, coord: KiEmsCoordinator, key: str, cfg: dict) -> None:
        self._coord = coord
        self._key = key
        self._attr_unique_id = f"{DOMAIN}_{key}"
        self._attr_suggested_object_id = key
        self._attr_name = cfg["name"]
        self._attr_icon = cfg.get("icon")
        self._attr_options = list(cfg["options"])
        self._attr_current_option = str(coord.controls.get(key, cfg["default"]))

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        last = await self.async_get_last_state()
        if last is not None and last.state in self._attr_options:
            self._attr_current_option = last.state
            self._coord.controls[self._key] = last.state

    async def async_select_option(self, option: str) -> None:
        if option not in self._attr_options:
            return
        self._attr_current_option = option
        self.async_write_ha_state()
        await self._coord.async_set_control(self._key, option)
