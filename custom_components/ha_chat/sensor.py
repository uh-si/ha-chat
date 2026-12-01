"""Sensoren: ungelesene Nachrichten je Chat-Benutzer – für Dashboards und Automationen."""
from __future__ import annotations

from typing import Any

from homeassistant.components.sensor import SensorEntity, SensorStateClass
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import DOMAIN, SIGNAL_UNREAD, SIGNAL_USERS, VERSION


async def async_setup_entry(
    hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback
) -> None:
    manager = hass.data[DOMAIN]["manager"]
    known: dict[str, UnreadSensor] = {}

    @callback
    def _sync() -> None:
        """Für jeden berechtigten Benutzer ein Sensor; Sensoren entfernter Benutzer verschwinden."""
        allowed = set(manager.allowed)
        new = [UnreadSensor(manager, entry, uid) for uid in allowed if uid not in known]
        for ent in new:
            known[ent.user_id] = ent
        if new:
            async_add_entities(new, True)
        reg = er.async_get(hass)
        for uid in [u for u in known if u not in allowed]:
            ent = known.pop(uid)
            entity_id = reg.async_get_entity_id("sensor", DOMAIN, ent.unique_id)
            if entity_id:
                reg.async_remove(entity_id)
        # Sensoren von Benutzern, die schon vor dem Start entfernt wurden
        for item in er.async_entries_for_config_entry(reg, entry.entry_id):
            if item.domain == "sensor" and item.unique_id.startswith(f"{entry.entry_id}_unread_"):
                uid = item.unique_id.rsplit("_unread_", 1)[1]
                if uid not in allowed:
                    reg.async_remove(item.entity_id)

    _sync()
    entry.async_on_unload(async_dispatcher_connect(hass, SIGNAL_USERS, _sync))


class UnreadSensor(SensorEntity):
    """Anzahl ungelesener Nachrichten eines Benutzers."""

    _attr_has_entity_name = True
    _attr_translation_key = "unread"
    _attr_icon = "mdi:message-badge"
    _attr_state_class = SensorStateClass.MEASUREMENT
    _attr_native_unit_of_measurement = None
    _attr_should_poll = False

    def __init__(self, manager: Any, entry: ConfigEntry, user_id: str) -> None:
        self.manager = manager
        self.user_id = user_id
        self._attr_unique_id = f"{entry.entry_id}_unread_{user_id}"
        self._attr_translation_placeholders = {"name": manager.user_name(user_id)}
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry.entry_id)},
            name="HA Chat",
            manufacturer="U. Hartung",
            model="HA Chat",
            sw_version=VERSION,
            entry_type=DeviceEntryType.SERVICE,
        )
        self._attr_native_value = 0
        self._attr_extra_state_attributes = {"user_id": user_id}

    async def async_added_to_hass(self) -> None:
        @callback
        def _changed(user_ids: list[str] | None) -> None:
            if user_ids is None or self.user_id in user_ids:
                self.async_schedule_update_ha_state(True)

        self.async_on_remove(async_dispatcher_connect(self.hass, SIGNAL_UNREAD, _changed))

    async def async_update(self) -> None:
        if self.manager.closed or not self.manager.is_allowed(self.user_id):
            return
        data = await self.manager.async_sensor_data(self.user_id)
        self._attr_native_value = data["total"]
        self._attr_extra_state_attributes = {
            "user_id": self.user_id, "user_name": self.manager.user_name(self.user_id), **data["attrs"],
        }
