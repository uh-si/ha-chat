from __future__ import annotations

import asyncio
import logging
import re
import time
from datetime import date, datetime, timedelta
from typing import TYPE_CHECKING, Any

from homeassistant.core import Context
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.util import dt as dt_util

from . import i18n
from .const import (
    CONF_AGENDA_CALENDARS,
    CONF_AGENDA_HOME,
    CONF_AGENDA_PERSONAL,
    CONF_AGENDA_SKIP_EMPTY,
    CONF_AGENDA_TIME,
    CONF_FK_CREATE,
    CONF_PINS,
    CONF_PUSH,
    CONF_POLLS,
    CONF_QUIET_ENABLED,
    CONF_QUIET_END,
    CONF_QUIET_START,
    CONF_REMINDERS,
    CONF_SCHEDULE,
    CONF_SENSOR_TEXT,
    CONF_QUICK,
    CONF_BADGE,
    MAX_QUICK,
    MAX_QUICK_LENGTH,
    DEFAULTS,
    EVENT_POLL_CLOSED,
    EVENT_POLL_VOTE,
    FK_DOMAIN,
    MAX_PINS,
    MAX_POLL_OPTIONS,
    MAX_SCHEDULED_PER_USER,
    MAX_TEXT_LENGTH,
    SIGNAL_UNREAD,
    SYSTEM_SENDER,
)

if TYPE_CHECKING:
    from .manager import ChatManager

_LOGGER = logging.getLogger(__name__)

TIME_RE = re.compile(r"^([01]?\d|2[0-3]):([0-5]\d)(:[0-5]\d)?$")
MUTE_DURATIONS = {"8h": 8 * 3600, "1w": 7 * 86400}
QUIET_MODES = ("default", "off", "on")
AGENDA_GRACE = timedelta(hours=6)
MAX_AHEAD = 366 * 86400


def parse_time(value: Any) -> tuple[int, int] | None:
    m = TIME_RE.match(str(value or "").strip())
    return (int(m.group(1)), int(m.group(2))) if m else None


def norm_time(value: Any, fallback: str) -> str:
    t = parse_time(value) or parse_time(fallback) or (0, 0)
    return f"{t[0]:02d}:{t[1]:02d}"


def in_window(now_min: int, start: str, end: str) -> bool:
    s, e = parse_time(start), parse_time(end)
    if not s or not e:
        return False
    s_min, e_min = s[0] * 60 + s[1], e[0] * 60 + e[1]
    if s_min == e_min:
        return False
    if s_min < e_min:
        return s_min <= now_min < e_min
    return now_min >= s_min or now_min < e_min


def _error(code: str, message: str) -> Exception:
    from .manager import ChatError

    return ChatError(code, message)


class FeaturesMixin:

    def opt(self: ChatManager, key: str) -> Any:
        value = self.options.get(key)
        return DEFAULTS[key] if value is None else value

    def fk_available(self: ChatManager) -> bool:
        return FK_DOMAIN in self.hass.config.components

    def features(self: ChatManager) -> dict[str, Any]:
        return {
            "pins": bool(self.opt(CONF_PINS)),
            "polls": bool(self.opt(CONF_POLLS)),
            "schedule": bool(self.opt(CONF_SCHEDULE)),
            "reminders": bool(self.opt(CONF_REMINDERS)),
            "fk_create": bool(self.opt(CONF_FK_CREATE)) and self.fk_available(),
            "agenda_personal": bool(self.opt(CONF_AGENDA_PERSONAL)),
            "quick": bool(self.opt(CONF_QUICK)),
        }

    def quick_view(self: ChatManager, user_id: str) -> list[str] | None:
        value = self.settings.get(user_id, {}).get("quick")
        return list(value) if isinstance(value, list) else None

    async def async_set_quick(self: ChatManager, user_id: str, texts: list[str] | None) -> list[str] | None:
        self._need(CONF_QUICK)
        clean: list[str] | None = None
        if texts is not None:
            clean = []
            for t in texts:
                t = " ".join(str(t).split())[:MAX_QUICK_LENGTH]
                if t and t not in clean:
                    clean.append(t)
            clean = clean[:MAX_QUICK]
        current = self.settings.setdefault(user_id, {"show_presence": True})
        current["quick"] = clean
        await self._run(self.store.set_quick, user_id, clean)
        self._emit([user_id], lambda _t: {"event": "quick", "quick": clean})
        return clean

    async def badge_count(self: ChatManager, user_id: str) -> int:
        rows = await self._run(self.store.unread_by_conversation, user_id)
        return sum(r["unread"] for r in rows if self.muted_until(user_id, r["conversation_id"]) is None)

    def apple_services(self: ChatManager, user_id: str) -> list[str]:
        return [
            d["service"] for d in self.push_devices(user_id)
            if d["service"] and d["os"].lower().replace(" ", "") in ("ios", "ipados", "macos")
        ]

    def _schedule_badge(self: ChatManager, user_ids: list[str] | None) -> None:
        if self.closed or not self.opt(CONF_BADGE) or not self.options.get(CONF_PUSH, True):
            return
        try:
            loop = asyncio.get_running_loop()
        except RuntimeError:
            return
        for uid in (self.allowed if user_ids is None else user_ids):
            if not self.is_allowed(uid) or not self.apple_services(uid):
                continue
            old = self._badge_timers.pop(uid, None)
            if old:
                old.cancel()
            self._badge_timers[uid] = loop.call_later(
                self._badge_delay(), lambda u=uid: self.hass.async_create_task(self._badge_update(u))
            )

    async def _badge_update(self: ChatManager, user_id: str) -> None:
        self._badge_timers.pop(user_id, None)
        if self.closed or not self.opt(CONF_BADGE):
            return
        n = await self.badge_count(user_id)
        if self._badge_sent.get(user_id) == n:
            return
        self._badge_sent[user_id] = n
        for service in self.apple_services(user_id):
            try:
                await self.hass.services.async_call(
                    "notify", service, {"message": "delete_alert", "data": {"push": {"badge": n}}}, blocking=False,
                )
                self._push_sent(service, 0)
            except Exception:
                _LOGGER.debug("Zähler-Update an %s fehlgeschlagen", service, exc_info=True)

    async def _badge_for_push(self: ChatManager, user_id: str, data: dict[str, Any]) -> int | None:
        if not self.opt(CONF_BADGE):
            return None
        n = await self.badge_count(user_id)
        data.setdefault("push", {})["badge"] = n
        return n

    def _badge_delivered(self: ChatManager, user_id: str, service: str, n: int | None) -> None:
        if n is not None and service in self.apple_services(user_id):
            self._badge_sent[user_id] = n

    def _need(self: ChatManager, key: str) -> None:
        if not self.opt(key):
            raise _error("disabled", "Diese Funktion ist ausgeschaltet")

    def _unread_changed(self: ChatManager, user_ids: list[str] | None = None) -> None:
        async_dispatcher_send(self.hass, SIGNAL_UNREAD, user_ids)
        self._schedule_badge(user_ids)

    def muted_until(self: ChatManager, user_id: str, conv_id: int) -> float | None:
        until = self.mutes.get(user_id, {}).get(conv_id)
        if until is None:
            return None
        if until == -1 or until > time.time():
            return until
        return None

    async def async_mute(self: ChatManager, user_id: str, conv_id: int, duration: str) -> float | None:
        await self._check_member(conv_id, user_id)
        if duration == "off":
            until = None
        elif duration == "always":
            until = -1.0
        elif duration in MUTE_DURATIONS:
            until = time.time() + MUTE_DURATIONS[duration]
        else:
            raise _error("invalid", "Unbekannte Dauer")
        await self._run(self.store.set_mute, user_id, conv_id, until)
        if until is None:
            self.mutes.get(user_id, {}).pop(conv_id, None)
        else:
            self.mutes.setdefault(user_id, {})[conv_id] = until
        await self._emit_conversation(conv_id, [user_id])
        self._unread_changed([user_id])
        return until

    async def _expire_mutes(self: ChatManager) -> None:
        now = time.time()
        for uid, convs in list(self.mutes.items()):
            for cid, until in list(convs.items()):
                if until != -1 and until <= now:
                    convs.pop(cid, None)
                    await self._run(self.store.set_mute, uid, cid, None)
                    await self._emit_conversation(cid, [uid])

    def quiet_window(self: ChatManager, user_id: str) -> tuple[str, str] | None:
        s = self.settings.get(user_id, {})
        mode = s.get("quiet_mode") or "default"
        if mode == "on":
            return (
                norm_time(s.get("quiet_start"), self.opt(CONF_QUIET_START)),
                norm_time(s.get("quiet_end"), self.opt(CONF_QUIET_END)),
            )
        if mode == "default" and self.opt(CONF_QUIET_ENABLED):
            return (
                norm_time(self.opt(CONF_QUIET_START), "22:00"),
                norm_time(self.opt(CONF_QUIET_END), "07:00"),
            )
        return None

    def in_quiet(self: ChatManager, user_id: str, now: datetime | None = None) -> bool:
        win = self.quiet_window(user_id)
        if not win:
            return False
        now = now or dt_util.now()
        return in_window(now.hour * 60 + now.minute, *win)

    def quiet_view(self: ChatManager, user_id: str) -> dict[str, Any]:
        s = self.settings.get(user_id, {})
        return {
            "mode": s.get("quiet_mode") or "default",
            "start": norm_time(s.get("quiet_start"), self.opt(CONF_QUIET_START)),
            "end": norm_time(s.get("quiet_end"), self.opt(CONF_QUIET_END)),
            "default": {
                "enabled": bool(self.opt(CONF_QUIET_ENABLED)),
                "start": norm_time(self.opt(CONF_QUIET_START), "22:00"),
                "end": norm_time(self.opt(CONF_QUIET_END), "07:00"),
            },
            "active": self.in_quiet(user_id),
        }

    async def async_set_quiet(self: ChatManager, user_id: str, mode: str, start: str | None, end: str | None) -> dict:
        if mode not in QUIET_MODES:
            raise _error("invalid", "Unbekannte Dauer")
        if mode == "on" and (not parse_time(start) or not parse_time(end)):
            raise _error("invalid", "Ungültige Uhrzeit")
        current = self.settings.setdefault(user_id, {"show_presence": True})
        start = norm_time(start, "22:00") if parse_time(start) else current.get("quiet_start")
        end = norm_time(end, "07:00") if parse_time(end) else current.get("quiet_end")
        current.update({"quiet_mode": mode, "quiet_start": start, "quiet_end": end})
        await self._run(self.store.set_quiet, user_id, mode, start, end)
        await self._quiet_summaries()
        self._unread_changed([user_id])
        return self.quiet_view(user_id)

    def _push_blocked(self: ChatManager, user_id: str, conv_id: int, msg: dict[str, Any]) -> bool:
        if msg.get("important"):
            return False
        if self.muted_until(user_id, conv_id) is not None:
            return True
        if (msg.get("ref") or {}).get("kind") == "reminder":
            return False
        if self.in_quiet(user_id):
            s = self.settings.setdefault(user_id, {"show_presence": True})
            convs = list(s.get("quiet_convs") or [])
            if conv_id not in convs:
                convs.append(conv_id)
            s["quiet_convs"] = convs
            s["quiet_missed"] = int(s.get("quiet_missed") or 0) + 1
            self.hass.async_create_background_task(
                self._run(self.store.set_quiet_missed, user_id, s["quiet_missed"], convs),
                f"ha_chat_quiet_{user_id}",
            )
            return True
        return False

    async def _quiet_summaries(self: ChatManager) -> None:
        for uid in self.allowed:
            s = self.settings.get(uid) or {}
            if not s.get("quiet_missed") or self.in_quiet(uid):
                continue
            convs = list(s.get("quiet_convs") or [])
            s["quiet_missed"] = 0
            s["quiet_convs"] = []
            await self._run(self.store.set_quiet_missed, uid, 0, [])
            total, chats = 0, []
            for cid in convs:
                if self.muted_until(uid, cid) is not None:
                    continue
                n = await self._run(self.store.unread_count, cid, uid)
                if n:
                    total += n
                    chats.append(cid)
            if not total:
                continue
            lang = self.lang(uid)
            if len(chats) == 1:
                view = await self.async_conversation_view(chats[0], uid, None)
                name = view["name"] if view else ""
                body = (
                    i18n.text("quiet_one", lang, chat=name) if total == 1
                    else i18n.text("quiet_chat", lang, n=total, chat=name)
                )
                link = self._dashboard_link(chats[0], uid)
            else:
                body = i18n.text("quiet_many", lang, n=total, c=len(chats))
                link = self._dashboard_link(None, uid)
            data = self._push_data("ha_chat_summary", link)
            badge = await self._badge_for_push(uid, data)
            for service in self.notify_services(uid):
                try:
                    await self.hass.services.async_call(
                        "notify", service,
                        {"title": i18n.text("quiet_title", lang), "message": body, "data": data},
                        blocking=False,
                    )
                    self._push_sent(service, 0)
                    self._badge_delivered(uid, service, badge)
                except Exception:
                    _LOGGER.warning("Push an %s fehlgeschlagen", service, exc_info=True)

    async def async_pin(self: ChatManager, user_id: str, msg_id: int, pinned: bool) -> None:
        self._need(CONF_PINS)
        msg = await self._run(self.store.get_message, msg_id)
        if msg is None or msg["deleted"]:
            raise _error("not_found", "Nachricht nicht gefunden")
        conv_id = msg["conversation_id"]
        await self._check_member(conv_id, user_id)
        if pinned:
            await self._run(self.store.pin, conv_id, msg_id, user_id, MAX_PINS)
        else:
            await self._run(self.store.unpin, conv_id, msg_id)
        await self._emit_conversation(conv_id, await self._members(conv_id))

    async def _pins_view(self: ChatManager, conv_id: int, user_id: str) -> list[dict[str, Any]]:
        if not self.opt(CONF_PINS):
            return []
        out = []
        for p in await self._run(self.store.get_pins, conv_id):
            m = await self._run(self.store.get_message, p["message_id"])
            if m is None or m["deleted"]:
                continue
            if user_id in await self._run(self.store.hidden_for, m["id"]):
                continue
            att = m.get("attachment")
            out.append({
                "id": m["id"], "sender_id": m["sender_id"], "sender_name": self.user_name(m["sender_id"]),
                "text": (m["text"] or "")[:200],
                "kind": "poll" if m.get("poll") else "location" if m.get("location")
                else (att["mime"] if att else ""),
                "pinned_by": self.user_name(p["pinned_by"]),
            })
        return out

    async def async_create_poll(
        self: ChatManager, sender_id: str, conv_id: int, question: str, options: list[str],
        multiple: bool = False, anonymous: bool = False, closes_at: float | None = None,
        push_title: str | None = None, important: bool = False,
    ) -> int:
        self._need(CONF_POLLS)
        question = str(question or "").strip()[:300]
        if not question:
            raise _error("invalid", "Bitte eine Frage eingeben")
        opts = list(dict.fromkeys(str(o).strip()[:100] for o in options or [] if str(o).strip()))
        if len(opts) < 2:
            raise _error("invalid", "Bitte mindestens 2 Antworten angeben")
        if len(opts) > MAX_POLL_OPTIONS:
            raise _error("invalid", "Höchstens 10 Antworten möglich")
        if closes_at is not None:
            if closes_at <= time.time():
                raise _error("invalid", "Der Zeitpunkt liegt in der Vergangenheit")
            if closes_at > time.time() + MAX_AHEAD:
                raise _error("invalid", "Höchstens ein Jahr im Voraus")
        poll = {
            "options": opts, "multiple": bool(multiple), "anonymous": bool(anonymous),
            "closes_at": closes_at, "closed": False,
        }
        return await self.async_send(
            sender_id, conv_id, question, poll=poll, push_title=push_title, important=important
        )

    @staticmethod
    def _poll_closed(poll: dict[str, Any]) -> bool:
        return bool(poll.get("closed")) or bool(poll.get("closes_at") and poll["closes_at"] <= time.time())

    def _poll_results(self: ChatManager, msg: dict[str, Any]) -> list[dict[str, Any]]:
        votes = msg.get("votes") or []
        return [
            {"option": title, "votes": sum(1 for _, o in votes if o == i)}
            for i, title in enumerate(msg["poll"]["options"])
        ]

    def present_poll(self: ChatManager, msg: dict[str, Any], viewer: str | None) -> dict[str, Any] | None:
        poll = msg.get("poll")
        if not poll:
            return None
        votes = msg.get("votes") or []
        anon = bool(poll.get("anonymous"))
        closed = self._poll_closed(poll)
        options = []
        for i, title in enumerate(poll.get("options") or []):
            voters = [u for u, o in votes if o == i]
            options.append({
                "title": title,
                "count": len(voters),
                "mine": viewer in voters if viewer else False,
                "voters": [] if anon else [self.user_name(u) for u in voters],
            })
        return {
            "options": options,
            "multiple": bool(poll.get("multiple")),
            "anonymous": anon,
            "closes_at": poll.get("closes_at"),
            "closed": closed,
            "voters": len({u for u, _ in votes}),
            "can_close": not closed and viewer is not None and msg["sender_id"] in (viewer, SYSTEM_SENDER),
        }

    async def async_vote(self: ChatManager, user_id: str, msg_id: int, options: list[int]) -> None:
        msg = await self._run(self.store.get_message, msg_id)
        if msg is None or msg["deleted"]:
            raise _error("not_found", "Nachricht nicht gefunden")
        poll = msg.get("poll")
        if not poll:
            raise _error("invalid", "Das ist keine Umfrage")
        await self._check_member(msg["conversation_id"], user_id)
        if self._poll_closed(poll):
            raise _error("closed", "Die Umfrage ist beendet")
        chosen = sorted({int(o) for o in options})
        if any(not 0 <= o < len(poll["options"]) for o in chosen):
            raise _error("invalid", "Unbekannte Antwort")
        if len(chosen) > 1 and not poll.get("multiple"):
            raise _error("invalid", "Nur eine Antwort erlaubt")
        await self._run(self.store.set_votes, msg_id, user_id, chosen)
        msg = await self._run(self.store.get_message, msg_id)
        conv = await self._run(self.store.get_conversation, msg["conversation_id"])
        anon = bool(poll.get("anonymous"))
        self.hass.bus.async_fire(
            EVENT_POLL_VOTE,
            {
                "message_id": msg_id,
                "conversation_id": msg["conversation_id"],
                "conversation_name": (conv or {}).get("name") or "",
                "question": msg["text"],
                "user_id": None if anon else user_id,
                "user_name": None if anon else self.user_name(user_id),
                "options": [poll["options"][o] for o in chosen],
                "results": self._poll_results(msg),
                "voters": len({u for u, _ in msg.get("votes") or []}),
            },
            context=Context(user_id=None if anon else user_id),
        )
        await self._emit_updated(msg["conversation_id"], msg_id)

    async def async_close_poll(self: ChatManager, user_id: str | None, msg_id: int) -> None:
        msg = await self._run(self.store.get_message, msg_id)
        if msg is None or msg["deleted"]:
            raise _error("not_found", "Nachricht nicht gefunden")
        poll = msg.get("poll")
        if not poll:
            raise _error("invalid", "Das ist keine Umfrage")
        if user_id is not None:
            await self._check_member(msg["conversation_id"], user_id)
            if msg["sender_id"] not in (user_id, SYSTEM_SENDER):
                raise _error("not_allowed", "Nur der Ersteller kann die Umfrage beenden")
        if poll.get("closed"):
            return
        poll["closed"] = True
        poll["closed_at"] = time.time()
        await self._run(self.store.set_poll, msg_id, poll)
        msg = await self._run(self.store.get_message, msg_id)
        results = self._poll_results(msg)
        top = max((r["votes"] for r in results), default=0)
        conv = await self._run(self.store.get_conversation, msg["conversation_id"])
        self.hass.bus.async_fire(
            EVENT_POLL_CLOSED,
            {
                "message_id": msg_id,
                "conversation_id": msg["conversation_id"],
                "conversation_name": (conv or {}).get("name") or "",
                "question": msg["text"],
                "results": results,
                "winners": [r["option"] for r in results if top and r["votes"] == top],
                "voters": len({u for u, _ in msg.get("votes") or []}),
            },
        )
        await self._emit_updated(msg["conversation_id"], msg_id)

    @staticmethod
    def _check_due(due: float) -> float:
        due = float(due)
        if due <= time.time():
            raise _error("invalid", "Der Zeitpunkt liegt in der Vergangenheit")
        if due > time.time() + MAX_AHEAD:
            raise _error("invalid", "Höchstens ein Jahr im Voraus")
        return due

    async def _check_quota(self: ChatManager, user_id: str) -> None:
        if len(await self._run(self.store.list_scheduled, user_id)) >= MAX_SCHEDULED_PER_USER:
            raise _error("invalid", "Zu viele geplante Nachrichten")

    async def async_schedule(
        self: ChatManager, user_id: str, conv_id: int, text: str, due: float, important: bool = False
    ) -> int:
        self._need(CONF_SCHEDULE)
        await self._check_member(conv_id, user_id)
        text = (text or "").strip()[:MAX_TEXT_LENGTH]
        if not text:
            raise _error("invalid", "Leere Nachricht")
        due = self._check_due(due)
        await self._check_quota(user_id)
        sid = await self._run(
            self.store.add_scheduled, "message", user_id, conv_id, None, text, important, due
        )
        self._emit_scheduled(user_id)
        return sid

    async def async_remind(self: ChatManager, user_id: str, msg_id: int, due: float) -> int:
        self._need(CONF_REMINDERS)
        msg = await self._run(self.store.get_message, msg_id)
        if msg is None or msg["deleted"]:
            raise _error("not_found", "Nachricht nicht gefunden")
        await self._check_member(msg["conversation_id"], user_id)
        due = self._check_due(due)
        await self._check_quota(user_id)
        text = msg["text"] or ""
        if not text and msg.get("location"):
            text = i18n.text("location", self.lang(user_id))
        att = msg.get("attachment")
        if att:
            kind = i18n.attachment_label(att["mime"], self.lang(user_id))
            text = f"{kind}: {text}" if text else kind
        sid = await self._run(
            self.store.add_scheduled, "reminder", user_id, msg["conversation_id"], msg_id,
            text[:MAX_TEXT_LENGTH], False, due,
        )
        self._emit_scheduled(user_id)
        return sid

    def _emit_scheduled(self: ChatManager, user_id: str) -> None:
        self._emit([user_id], lambda _t: {"event": "scheduled"})

    async def async_scheduled_list(self: ChatManager, user_id: str) -> list[dict[str, Any]]:
        out = []
        for item in await self._run(self.store.list_scheduled, user_id):
            view = None
            if item["conversation_id"]:
                view = await self.async_conversation_view(item["conversation_id"], user_id, None)
            out.append({
                "id": item["id"], "kind": item["kind"], "text": item["text"], "due": item["due"],
                "important": bool(item["important"]), "conversation_id": item["conversation_id"],
                "conversation_name": view["name"] if view else "", "message_id": item["message_id"],
            })
        return out

    async def _own_scheduled(self: ChatManager, user_id: str, sched_id: int) -> dict[str, Any]:
        item = await self._run(self.store.get_scheduled, sched_id)
        if item is None or item["user_id"] != user_id:
            raise _error("not_found", "Geplante Nachricht nicht gefunden")
        return item

    async def async_scheduled_delete(self: ChatManager, user_id: str, sched_id: int) -> None:
        await self._own_scheduled(user_id, sched_id)
        await self._run(self.store.delete_scheduled, sched_id)
        self._emit_scheduled(user_id)

    async def async_scheduled_send_now(self: ChatManager, user_id: str, sched_id: int) -> None:
        item = await self._own_scheduled(user_id, sched_id)
        await self._deliver(item, raise_errors=True)

    async def _deliver(self: ChatManager, item: dict[str, Any], raise_errors: bool = False) -> None:
        await self._run(self.store.delete_scheduled, item["id"])
        self._emit_scheduled(item["user_id"])
        try:
            if item["kind"] == "message":
                await self.async_send(
                    item["user_id"], item["conversation_id"], item["text"], important=bool(item["important"])
                )
            else:
                if not self.is_allowed(item["user_id"]):
                    return
                personal = await self.async_personal_home(item["user_id"])
                ref = {"kind": "reminder", "message_id": item["message_id"],
                       "conversation_id": item["conversation_id"]}
                await self.async_send(SYSTEM_SENDER, personal, item["text"] or "…", ref=ref)
        except Exception as err:
            if raise_errors:
                raise
            _LOGGER.warning("HA Chat: geplante Nachricht %s konnte nicht gesendet werden: %s", item["id"], err)

    def agenda_view(self: ChatManager, user_id: str) -> dict[str, Any]:
        a = self.settings.get(user_id, {}).get("agenda") or {}
        return {
            "enabled": bool(a.get("enabled")),
            "time": norm_time(a.get("time"), self.opt(CONF_AGENDA_TIME)),
            "calendars": list(a.get("calendars") or []),
        }

    def calendars(self: ChatManager) -> list[dict[str, str]]:
        return sorted(
            (
                {"entity_id": st.entity_id, "name": st.attributes.get("friendly_name") or st.entity_id}
                for st in self.hass.states.async_all("calendar")
            ),
            key=lambda c: c["name"].casefold(),
        )

    async def async_set_agenda(
        self: ChatManager, user_id: str, enabled: bool, at: str, calendars: list[str]
    ) -> dict[str, Any]:
        self._need(CONF_AGENDA_PERSONAL)
        if not parse_time(at):
            raise _error("invalid", "Ungültige Uhrzeit")
        known = {c["entity_id"] for c in self.calendars()}
        cals = [c for c in dict.fromkeys(calendars) if c in known]
        if len(cals) != len(set(calendars)):
            raise _error("invalid", "Unbekannter Kalender")
        agenda = {"enabled": bool(enabled), "time": norm_time(at, "07:00"), "calendars": cals}
        current = self.settings.setdefault(user_id, {"show_presence": True})
        current["agenda"] = agenda
        await self._run(self.store.set_agenda, user_id, agenda)
        return self.agenda_view(user_id)

    async def _agenda_due(self: ChatManager, key: str, at: str, now: datetime) -> bool:
        t = parse_time(at)
        if not t:
            return False
        target = now.replace(hour=t[0], minute=t[1], second=0, microsecond=0)
        if now < target or now - target > AGENDA_GRACE:
            return False
        today = now.date().isoformat()
        if await self._run(self.store.kv_get, key) == today:
            return False
        await self._run(self.store.kv_set, key, today)
        return True

    async def async_agenda_text(
        self: ChatManager, calendars: list[str], lang: str, day: date | None = None, skip_empty: bool = True
    ) -> str | None:
        day = day or dt_util.now().date()
        start = dt_util.start_of_local_day(day)
        end = start + timedelta(days=1)
        try:
            resp = await self.hass.services.async_call(
                "calendar", "get_events",
                {"entity_id": calendars, "start_date_time": start.isoformat(), "end_date_time": end.isoformat()},
                blocking=True, return_response=True,
            )
        except Exception:
            _LOGGER.warning("HA Chat: Termine konnten nicht gelesen werden", exc_info=True)
            return None
        names = {c["entity_id"]: c["name"] for c in self.calendars()}
        merged: dict[tuple[str, str, str], dict[str, Any]] = {}
        for entity_id, data in (resp or {}).items():
            for ev in (data or {}).get("events", []):
                key = (str(ev.get("summary") or ""), str(ev.get("start")), str(ev.get("end")))
                item = merged.setdefault(key, {"ev": ev, "cals": []})
                label = names.get(entity_id, entity_id)
                if label not in item["cals"]:
                    item["cals"].append(label)
        lines = []
        for (summary, s, e), item in sorted(merged.items(), key=lambda kv: (len(kv[0][1]) > 10, kv[0][1], kv[0][0])):
            if len(s) <= 10:
                when = i18n.text("all_day", lang)
            else:
                sd, ed = _parse_dt(s), _parse_dt(e)
                a = sd.strftime("%H:%M") if sd and sd.date() >= day else "…"
                b = ed.strftime("%H:%M") if ed and ed.date() <= day else "…"
                when = f"{a}–{b}"
            who = f" ({', '.join(item['cals'])})" if len(calendars) > 1 else ""
            loc = str(item["ev"].get("location") or "").strip()
            lines.append(f"• {when} · {summary or '–'}{who}" + (f" · 📍 {loc}" if loc else ""))
        if not lines and skip_empty:
            return None
        head = i18n.text("agenda_today", lang, date=i18n.long_date(day, lang))
        body = "\n".join(lines) if lines else i18n.text("agenda_none", lang)
        return f"{head}\n{body}"

    async def _agenda_tick(self: ChatManager) -> None:
        now = dt_util.now()
        skip = bool(self.opt(CONF_AGENDA_SKIP_EMPTY))
        cals = [c for c in self.opt(CONF_AGENDA_CALENDARS) or [] if c]
        if self.opt(CONF_AGENDA_HOME) and cals and await self._agenda_due(
            "agenda_home", self.opt(CONF_AGENDA_TIME), now
        ):
            text = await self.async_agenda_text(cals, self.hass.config.language, now.date(), skip)
            conv_id = await self._run(self.store.find_system)
            if text and conv_id:
                await self.async_send(SYSTEM_SENDER, conv_id, text)
        if not self.opt(CONF_AGENDA_PERSONAL):
            return
        for uid in self.allowed:
            a = self.agenda_view(uid)
            if not a["enabled"] or not a["calendars"]:
                continue
            if await self._agenda_due(f"agenda_{uid}", a["time"], now):
                text = await self.async_agenda_text(a["calendars"], self.lang(uid), now.date(), skip)
                if text:
                    await self.async_send(SYSTEM_SENDER, await self.async_personal_home(uid), text)

    async def async_tick(self: ChatManager, *_: Any) -> None:
        if self._ticking or self.closed:
            return
        self._ticking = True
        try:
            for item in await self._run(self.store.due_scheduled, time.time()):
                await self._deliver(item)
            for msg_id in await self._run(self.store.open_polls_due, time.time()):
                try:
                    await self.async_close_poll(None, msg_id)
                except Exception:
                    _LOGGER.debug("Umfrage %s konnte nicht beendet werden", msg_id, exc_info=True)
            await self._expire_mutes()
            await self._quiet_summaries()
            await self._agenda_tick()
        except Exception:
            _LOGGER.exception("HA Chat: Fehler im Zeitplan")
        finally:
            self._ticking = False

    async def async_sensor_data(self: ChatManager, user_id: str) -> dict[str, Any]:
        rows = await self._run(self.store.unread_by_conversation, user_id)
        chats: dict[str, int] = {}
        total = muted = 0
        last = None
        last_conv = None
        for r in rows:
            view = await self.async_conversation_view(r["conversation_id"], user_id, None)
            if view is None:
                continue
            chats[view["name"]] = chats.get(view["name"], 0) + r["unread"]
            total += r["unread"]
            if self.muted_until(user_id, r["conversation_id"]) is not None:
                muted += r["unread"]
            m = r.get("last")
            if m and (last is None or m["created_at"] > last["created_at"]):
                last, last_conv = m, view["name"]
        attrs: dict[str, Any] = {
            "chats": chats,
            "muted_unread": muted,
            "quiet_hours": self.in_quiet(user_id),
            "last_sender": None, "last_chat": None, "last_at": None,
        }
        if last:
            attrs["last_sender"] = self.user_name(last["sender_id"])
            attrs["last_chat"] = last_conv
            attrs["last_at"] = dt_util.utc_from_timestamp(last["created_at"]).isoformat()
            if self.opt(CONF_SENSOR_TEXT):
                text = last["text"] or ""
                if last["sender_id"] == SYSTEM_SENDER:
                    text = i18n.system_text(text, self.hass.config.language)
                attrs["last_text"] = text[:250]
        return {"total": total, "attrs": attrs}


def _parse_dt(value: str) -> datetime | None:
    try:
        d = datetime.fromisoformat(value)
    except (TypeError, ValueError):
        return None
    return dt_util.as_local(d) if d.tzinfo else d
