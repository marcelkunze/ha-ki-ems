"""Config Flow & Options Flow for KI-EMS Energiemanagement."""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant import config_entries
from homeassistant.core import callback
from homeassistant.data_entry_flow import FlowResult

from .const import (
    CONF_CONFIG_PATH,
    CONF_LATITUDE,
    CONF_LONGITUDE,
    CONF_SITE_NAME,
    DEFAULT_CONFIG_FILENAME,
    DEFAULT_SITE_NAME,
    DOMAIN,
)


class KiEmsConfigFlow(config_entries.ConfigFlow, domain=DOMAIN):
    """Handle a config flow for KI-EMS."""

    VERSION = 1

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> FlowResult:
        if self._async_current_entries():
            return self.async_abort(reason="already_configured")

        if user_input is not None:
            return self.async_create_entry(
                title=user_input.get(CONF_SITE_NAME) or DEFAULT_SITE_NAME,
                data=user_input,
            )

        default_lat = float(getattr(self.hass.config, "latitude", 49.40) or 49.40)
        default_lon = float(getattr(self.hass.config, "longitude", 8.78) or 8.78)

        schema = vol.Schema(
            {
                vol.Required(CONF_SITE_NAME, default=DEFAULT_SITE_NAME): str,
                vol.Required(CONF_LATITUDE, default=default_lat): vol.Coerce(float),
                vol.Required(CONF_LONGITUDE, default=default_lon): vol.Coerce(float),
                vol.Optional(CONF_CONFIG_PATH, default=DEFAULT_CONFIG_FILENAME): str,
            }
        )
        return self.async_show_form(step_id="user", data_schema=schema)

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: config_entries.ConfigEntry) -> config_entries.OptionsFlow:
        return KiEmsOptionsFlow(config_entry)


class KiEmsOptionsFlow(config_entries.OptionsFlow):
    """Handle options flow for KI-EMS."""

    def __init__(self, config_entry: config_entries.ConfigEntry) -> None:
        self._entry = config_entry

    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> FlowResult:
        if user_input is not None:
            return self.async_create_entry(title="", data=user_input)

        cur = {**self._entry.data, **self._entry.options}
        schema = vol.Schema(
            {
                vol.Required(CONF_SITE_NAME, default=cur.get(CONF_SITE_NAME, DEFAULT_SITE_NAME)): str,
                vol.Required(CONF_LATITUDE, default=float(cur.get(CONF_LATITUDE, 49.40))): vol.Coerce(float),
                vol.Required(CONF_LONGITUDE, default=float(cur.get(CONF_LONGITUDE, 8.78))): vol.Coerce(float),
                vol.Optional(CONF_CONFIG_PATH, default=cur.get(CONF_CONFIG_PATH, DEFAULT_CONFIG_FILENAME)): str,
            }
        )
        return self.async_show_form(step_id="init", data_schema=schema)
