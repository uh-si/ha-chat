"""Funktionen ab 2.2.0: eigene Befehle („/licht aus“), „@Haus“ (Assist) und Chat-Export."""
from __future__ import annotations

import asyncio
import logging
import re
import time
from typing import TYPE_CHECKING, Any

from homeassistant.core import Context

from . import i18n
from .const import (
    CONF_ASSIST,
    CONF_ASSIST_AGENT,
    CONF_COMMANDS,
    DEFAULTS,
    EVENT_COMMAND,
    SYSTEM_SENDER,
)

if TYPE_CHECKING:  # pragma: no cover
    from .manager import ChatManager

_LOGGER = logging.getLogger(__name__)

# Name eines Befehls: Buchstaben (auch Umlaute), Ziffern, Leerzeichen, - und _
COMMAND_NAME = re.compile(r"^[^\W_][\w\- ]{0,39}$", re.UNICODE)
MAX_COMMANDS = 50
# „@Haus“ in allen Sprachen der Karte (de, en, es, fr, hu, it)
ASSIST_TRIGGER = re.compile(
    r"^\s*@(haus|home|casa|maison|ház|haz)(?![\w])[\s,:;.!?-]*(.*)$", re.IGNORECASE | re.DOTALL
)
ASSIST_TIMEOUT = 30          # Sekunden, bis Assist als „nicht erreichbar“ gilt
ASSIST_FOLLOWUP = 300        # Sekunden, in denen eine Rückfrage zum selben Gespräch gehört
MAX_ASSIST_TEXT = 500


def parse_commands(text: Any) -> list[dict[str, Any]]:
    """Befehle aus den Optionen: eine Zeile je Befehl, „name = Beschreibung“, „!“ davor = mit Rückfrage."""
    out: list[dict[str, Any]] = []
    seen: set[str] = set()
    for raw in str(text or "").splitlines():
        line = raw.strip()
        if not line or line.startswith("#"):
            continue
        confirm = line.startswith("!")
        line = line.lstrip("!").strip()
        name, _, desc = line.partition("=")
        name = " ".join(name.strip().lstrip("/").split()).lower()
        if not COMMAND_NAME.match(name) or name in seen:
            continue
        seen.add(name)
        out.append({"name": name, "description": desc.strip()[:100], "confirm": confirm})
        if len(out) >= MAX_COMMANDS:
            break
    return out


def bad_command_lines(text: Any) -> list[str]:
    """Zeilen, die kein gültiger Befehl sind (für die Fehlermeldung in den Optionen)."""
    bad, names = [], set()
    for raw in str(text or "").splitlines():
        line = raw.strip()
        if not line or line.startswith("#"):
            continue
        name = " ".join(line.lstrip("!").strip().partition("=")[0].strip().lstrip("/").split()).lower()
        if not COMMAND_NAME.match(name) or name in names:
            bad.append(line[:40])
        names.add(name)
    return bad


def match_command(text: str, commands: list[dict[str, Any]]) -> tuple[dict[str, Any], str] | None:
    """„/licht aus küche“ -> (Befehl „licht aus“, „küche“). Der längste passende Name gewinnt."""
    if not text or not text.startswith("/"):
        return None
    body = " ".join(text[1:].split())
    low = body.lower()
    best = None
    for cmd in commands:
        n = cmd["name"]
        if (low == n or low.startswith(n + " ")) and (best is None or len(n) > len(best["name"])):
            best = cmd
    if best is None:
        return None
    return best, body[len(best["name"]):].strip()


class ExtrasMixin:
    """Wird von ChatManager geerbt."""

    # ------------------------------------------------------------ Befehle
    def commands(self: ChatManager) -> list[dict[str, Any]]:
        return parse_commands(self.options.get(CONF_COMMANDS, DEFAULTS[CONF_COMMANDS]))

    async def _handle_command(
        self: ChatManager, sender_id: str, conv_id: int, msg: dict[str, Any], confirmed: bool
    ) -> None:
        if sender_id == SYSTEM_SENDER:
            return
        found = match_command(msg["text"] or "", self.commands())
        if found is None:
            return
        cmd, args = found
        if cmd["confirm"] and not confirmed:
            # z. B. als Antwort aus der Push-Benachrichtigung: dort gibt es keine Rückfrage
            note = i18n.text("command_needs_confirm", self.hass.config.language, command=f"/{cmd['name']}")
            await self.async_send(SYSTEM_SENDER, conv_id, note, reply_to=msg["id"])
            return
        conv = await self._run(self.store.get_conversation, conv_id)
        self.hass.bus.async_fire(
            EVENT_COMMAND,
            {
                "command": cmd["name"],
                "arguments": args,
                "message_id": msg["id"],
                "conversation_id": conv_id,
                "conversation_name": (conv or {}).get("name") or "",
                "user_id": sender_id,
                "user_name": self.user_name(sender_id),
            },
            context=Context(user_id=sender_id),
        )

    # ------------------------------------------------------------ @Haus (Assist)
    def assist_available(self: ChatManager) -> bool:
        value = self.options.get(CONF_ASSIST)
        enabled = DEFAULTS[CONF_ASSIST] if value is None else bool(value)
        return enabled and "conversation" in self.hass.config.components

    def _maybe_assist(self: ChatManager, sender_id: str, conv_id: int, msg: dict[str, Any]) -> None:
        if sender_id == SYSTEM_SENDER or not self.assist_available():
            return
        m = ASSIST_TRIGGER.match(msg["text"] or "")
        if not m or not m.group(2).strip():
            return
        if sender_id in self._assist_busy:
            return  # eine Frage nach der anderen
        self._assist_busy.add(sender_id)
        self.hass.async_create_background_task(
            self._ask_assist(sender_id, conv_id, msg["id"], m.group(2).strip()[:MAX_ASSIST_TEXT]),
            f"ha_chat_assist_{msg['id']}",
        )

    async def _ask_assist(self: ChatManager, sender_id: str, conv_id: int, msg_id: int, question: str) -> None:
        lang = self.lang(sender_id)
        members = await self._members(conv_id)
        typing = asyncio.Event()

        async def show_typing() -> None:
            # „Haus schreibt …“, bis die Antwort da ist
            while True:
                try:
                    await asyncio.wait_for(typing.wait(), 4)
                    return
                except asyncio.TimeoutError:
                    self._emit(members, lambda _t: {
                        "event": "typing", "conversation_id": conv_id, "user_id": SYSTEM_SENDER,
                        "name": i18n.text("house", self.lang(self._viewer)),
                    })

        self._emit(members, lambda _t: {
            "event": "typing", "conversation_id": conv_id, "user_id": SYSTEM_SENDER,
            "name": i18n.text("house", self.lang(self._viewer)),
        })
        typer = self.hass.async_create_background_task(show_typing(), f"ha_chat_assist_typing_{msg_id}")
        try:
            data: dict[str, Any] = {"text": question, "language": lang}
            agent = self.options.get(CONF_ASSIST_AGENT)
            if agent:
                data["agent_id"] = agent
            prev = self._assist_conv.get(conv_id)
            if prev and time.time() - prev[1] < ASSIST_FOLLOWUP:
                data["conversation_id"] = prev[0]
            try:
                resp = await asyncio.wait_for(
                    self.hass.services.async_call(
                        "conversation", "process", data, blocking=True, return_response=True,
                        context=Context(user_id=sender_id),
                    ),
                    ASSIST_TIMEOUT,
                )
                answer = (
                    (((resp or {}).get("response") or {}).get("speech") or {}).get("plain") or {}
                ).get("speech") or ""
                if (resp or {}).get("conversation_id"):
                    self._assist_conv[conv_id] = (resp["conversation_id"], time.time())
                answer = str(answer).strip() or i18n.text("assist_empty", lang)
            except Exception:  # noqa: BLE001
                _LOGGER.warning("HA Chat: Assist hat nicht geantwortet", exc_info=True)
                answer = i18n.text("assist_failed", lang)
            typing.set()
            if self.closed:
                return
            try:
                await self.async_send(
                    SYSTEM_SENDER, conv_id, answer, reply_to=msg_id,
                    ref={"kind": "assist", "asker": sender_id},
                )
            except Exception:  # noqa: BLE001  (z. B. Chat inzwischen gelöscht)
                _LOGGER.debug("Assist-Antwort konnte nicht gesendet werden", exc_info=True)
        finally:
            typing.set()
            typer.cancel()
            self._assist_busy.discard(sender_id)
