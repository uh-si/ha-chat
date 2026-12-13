"""Einrichtung und Optionen für HA Chat."""
from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.config_entries import ConfigEntry, ConfigFlow, ConfigFlowResult, OptionsFlow
from homeassistant.core import HomeAssistant, callback
from homeassistant.data_entry_flow import section
from homeassistant.helpers import selector

from .extras import bad_command_lines
from .const import (
    CONF_ASSIST,
    CONF_ASSIST_AGENT,
    CONF_COMMANDS,
    CONF_AGENDA_CALENDARS,
    CONF_AGENDA_HOME,
    CONF_AGENDA_PERSONAL,
    CONF_AGENDA_SKIP_EMPTY,
    CONF_AGENDA_TIME,
    CONF_FK_CREATE,
    CONF_PINS,
    CONF_POLLS,
    CONF_QUIET_ENABLED,
    CONF_QUIET_END,
    CONF_QUIET_START,
    CONF_REMINDERS,
    CONF_SCHEDULE,
    CONF_SENSOR_TEXT,
    CONF_SENSORS,
    DEFAULTS,
    CONF_DASHBOARD_PATH,
    CONF_EVENTS,
    CONF_PUSH,
    CONF_RETENTION_DAYS,
    CONF_USERS,
    DEFAULT_DASHBOARD_PATH,
    DEFAULT_RETENTION_DAYS,
    DOMAIN,
)


async def _schema(hass: HomeAssistant, current: dict[str, Any]) -> vol.Schema:
    users = [
        selector.SelectOptionDict(value=u.id, label=u.name or u.id)
        for u in await hass.auth.async_get_users()
        if not u.system_generated and u.is_active
    ]
    valid_ids = {o["value"] for o in users}
    default_users = [u for u in current.get(CONF_USERS, []) if u in valid_ids] or list(valid_ids)
    return vol.Schema({
        vol.Required(CONF_USERS, default=default_users): selector.SelectSelector(
            selector.SelectSelectorConfig(
                options=users, multiple=True, mode=selector.SelectSelectorMode.LIST
            )
        ),
        vol.Required(
            CONF_RETENTION_DAYS, default=current.get(CONF_RETENTION_DAYS, DEFAULT_RETENTION_DAYS)
        ): selector.NumberSelector(
            selector.NumberSelectorConfig(
                min=7, max=3650, step=1, mode=selector.NumberSelectorMode.BOX,
                unit_of_measurement="Tage",
            )
        ),
        vol.Required(CONF_PUSH, default=current.get(CONF_PUSH, True)): selector.BooleanSelector(),
        vol.Required(CONF_EVENTS, default=current.get(CONF_EVENTS, True)): selector.BooleanSelector(),
        vol.Required(
            CONF_DASHBOARD_PATH, default=current.get(CONF_DASHBOARD_PATH, DEFAULT_DASHBOARD_PATH)
        ): selector.TextSelector(),
    })


async def _options_schema(hass: HomeAssistant, current: dict[str, Any]) -> vol.Schema:
    base = await _schema(hass, current)
    return base.extend(_sections(current))


# Abschnitte der Optionen (eingeklappt) -> enthaltene Felder
SECTIONS: dict[str, tuple[str, ...]] = {
    "functions": (CONF_PINS, CONF_POLLS, CONF_SCHEDULE, CONF_REMINDERS, CONF_FK_CREATE),
    "quiet": (CONF_QUIET_ENABLED, CONF_QUIET_START, CONF_QUIET_END),
    "sensors": (CONF_SENSORS, CONF_SENSOR_TEXT),
    "agenda": (CONF_AGENDA_HOME, CONF_AGENDA_TIME, CONF_AGENDA_CALENDARS, CONF_AGENDA_PERSONAL,
               CONF_AGENDA_SKIP_EMPTY),
    "assist": (CONF_COMMANDS, CONF_ASSIST, CONF_ASSIST_AGENT),
}
TIME_KEYS = (CONF_QUIET_START, CONF_QUIET_END, CONF_AGENDA_TIME)


def _cur(current: dict[str, Any], key: str) -> Any:
    value = current.get(key)
    return DEFAULTS[key] if value is None else value


def _time_default(current: dict[str, Any], key: str) -> str:
    return f"{str(_cur(current, key))[:5]}:00"


def _sections(current: dict[str, Any]) -> dict[Any, Any]:
    def boolean(key: str) -> tuple[Any, Any]:
        return vol.Required(key, default=bool(_cur(current, key))), selector.BooleanSelector()

    def clock(key: str) -> tuple[Any, Any]:
        return vol.Required(key, default=_time_default(current, key)), selector.TimeSelector()

    functions = dict(boolean(k) for k in SECTIONS["functions"])
    quiet = dict([boolean(CONF_QUIET_ENABLED), clock(CONF_QUIET_START), clock(CONF_QUIET_END)])
    sensors = dict(boolean(k) for k in SECTIONS["sensors"])
    agenda = dict([
        boolean(CONF_AGENDA_HOME),
        clock(CONF_AGENDA_TIME),
        (
            vol.Optional(CONF_AGENDA_CALENDARS, default=list(_cur(current, CONF_AGENDA_CALENDARS))),
            selector.EntitySelector(selector.EntitySelectorConfig(domain="calendar", multiple=True)),
        ),
        boolean(CONF_AGENDA_PERSONAL),
        boolean(CONF_AGENDA_SKIP_EMPTY),
    ])
    assist = {
        vol.Optional(CONF_COMMANDS, description={"suggested_value": _cur(current, CONF_COMMANDS) or ""}):
            selector.TextSelector(selector.TextSelectorConfig(multiline=True)),
        vol.Required(CONF_ASSIST, default=bool(_cur(current, CONF_ASSIST))): selector.BooleanSelector(),
        vol.Optional(CONF_ASSIST_AGENT, description={"suggested_value": current.get(CONF_ASSIST_AGENT)}):
            selector.ConversationAgentSelector(),
    }
    return {
        vol.Required("functions"): section(vol.Schema(functions), {"collapsed": True}),
        vol.Required("quiet"): section(vol.Schema(quiet), {"collapsed": True}),
        vol.Required("sensors"): section(vol.Schema(sensors), {"collapsed": True}),
        vol.Required("agenda"): section(vol.Schema(agenda), {"collapsed": True}),
        vol.Required("assist"): section(vol.Schema(assist), {"collapsed": True}),
    }


def _clean(user_input: dict[str, Any]) -> dict[str, Any]:
    data = dict(user_input)
    # Abschnitte flach speichern
    for name in SECTIONS:
        sub = data.pop(name, None)
        if isinstance(sub, dict):
            data.update(sub)
    for key in TIME_KEYS:
        if key in data:
            data[key] = str(data[key] or DEFAULTS[key])[:5]
    if "assist" in user_input:
        # leere Felder kommen gar nicht mit – dann gelten die Vorgaben
        data[CONF_COMMANDS] = str(data.get(CONF_COMMANDS) or "").strip()
        data[CONF_ASSIST_AGENT] = data.get(CONF_ASSIST_AGENT) or None
    if CONF_AGENDA_CALENDARS in data:
        data[CONF_AGENDA_CALENDARS] = list(dict.fromkeys(data[CONF_AGENDA_CALENDARS] or []))
    data[CONF_RETENTION_DAYS] = int(data.get(CONF_RETENTION_DAYS, DEFAULT_RETENTION_DAYS))
    path = str(data.get(CONF_DASHBOARD_PATH) or DEFAULT_DASHBOARD_PATH).strip()
    if not path.startswith("/"):
        path = "/" + path
    data[CONF_DASHBOARD_PATH] = path
    data[CONF_USERS] = list(dict.fromkeys(data.get(CONF_USERS, [])))
    return data


class HaChatConfigFlow(ConfigFlow, domain=DOMAIN):
    """Config-Flow."""

    VERSION = 1

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if self._async_current_entries():
            return self.async_abort(reason="single_instance_allowed")
        errors = {}
        if user_input is not None:
            if not user_input.get(CONF_USERS):
                errors["base"] = "no_users"
            else:
                return self.async_create_entry(title="HA Chat", data={}, options=_clean(user_input))
        return self.async_show_form(
            step_id="user", data_schema=await _schema(self.hass, user_input or {}), errors=errors
        )

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        return HaChatOptionsFlow()


class HaChatOptionsFlow(OptionsFlow):
    """Optionen: berechtigte Benutzer, Aufbewahrung, Push."""

    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        errors = {}
        current = dict(self.config_entry.options)
        if user_input is not None:
            data = _clean(user_input)
            if not user_input.get(CONF_USERS):
                errors["base"] = "no_users"
            elif bad_command_lines(data.get(CONF_COMMANDS, "")):
                errors["base"] = "invalid_commands"
            else:
                return self.async_create_entry(data=data)
            current = {**current, **data}  # Eingaben bei einem Fehler nicht verlieren
        return self.async_show_form(
            step_id="init",
            data_schema=await _options_schema(self.hass, current),
            errors=errors,
            description_placeholders={"bad": ", ".join(bad_command_lines(current.get(CONF_COMMANDS, "")))},
        )
