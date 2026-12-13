"""Chat-Export: eine eigenständige HTML-Seite zum Lesen, Teilen oder Drucken (als PDF)."""
from __future__ import annotations

import base64
import html
import io
import logging
import re
from typing import Any, Callable

from homeassistant.util import dt as dt_util

from . import i18n
from .const import SYSTEM_SENDER

_LOGGER = logging.getLogger(__name__)

MAX_IMAGES = 400            # mehr Fotos werden nur noch als Dateiname aufgeführt
IMAGE_EDGE = 900            # längste Kante der eingebetteten Fotos (Pixel)
MAX_SOURCE_BYTES = 40 * 1024 * 1024
URL_RE = re.compile(r"(https?://[^\s<]+)")

CSS = """
*{box-sizing:border-box}
body{margin:0;background:#f3f1ec;font:15px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#1f2328}
main{max-width:760px;margin:0 auto;padding:24px 16px 48px}
header{margin-bottom:18px}
h1{font-size:22px;margin:0 0 4px}
.meta{color:#6b7280;font-size:13px}
.day{text-align:center;margin:22px 0 10px}
.day span{display:inline-block;background:#fff;border-radius:10px;padding:3px 12px;font-size:12.5px;color:#555;box-shadow:0 1px 2px rgba(0,0,0,.08)}
.m{display:flex;margin:4px 0}
.m.me{justify-content:flex-end}
.b{max-width:82%;background:#fff;border-radius:14px;padding:7px 11px 6px;box-shadow:0 1px 2px rgba(0,0,0,.08);break-inside:avoid;page-break-inside:avoid}
.me .b{background:#dcefff}
.sys .b{background:#fff6d6}
.imp .b{box-shadow:0 0 0 2px #d93025}
.s{font-size:13px;font-weight:600;color:#1565c0;margin-bottom:1px}
.sys .s{color:#b45309}
.t{white-space:pre-wrap;word-break:break-word}
.t a{color:#1565c0}
.x{font-size:11.5px;color:#7b8189;text-align:right;margin-top:2px}
.q{border-left:3px solid #9aa4b2;background:rgba(0,0,0,.04);border-radius:6px;padding:4px 8px;margin:2px 0 5px;font-size:13px;color:#4b5563}
.q b{display:block;font-size:12px}
.tag{font-size:12px;font-weight:600;color:#6b7280;margin-bottom:2px}
.tag.imp{color:#d93025}
img{display:block;max-width:100%;height:auto;border-radius:10px;margin:3px 0}
.file{background:rgba(0,0,0,.05);border-radius:8px;padding:6px 9px;margin:3px 0;font-size:14px}
.del{font-style:italic;color:#7b8189}
.poll{margin-top:4px}
.po{display:flex;justify-content:space-between;gap:10px;border:1px solid #d8dde4;border-radius:8px;padding:4px 8px;margin:3px 0;font-size:14px}
.po small{display:block;color:#7b8189;font-size:12px}
.btns{margin-top:5px;font-size:13px;color:#4b5563}
.rx{margin-top:3px;font-size:13px}
@media print{body{background:#fff}main{padding:0}.b{box-shadow:none;border:1px solid #ddd}}
"""


def _esc(text: Any) -> str:
    return html.escape(str(text or ""), quote=True)


def _linkify(text: str) -> str:
    out, last = [], 0
    for m in URL_RE.finditer(text):
        out.append(_esc(text[last:m.start()]))
        url = m.group(1)
        out.append(f'<a href="{_esc(url)}">{_esc(url)}</a>')
        last = m.end()
    out.append(_esc(text[last:]))
    return "".join(out)


def _thumb(path: str) -> str | None:
    """Foto verkleinert als data:-URL (JPEG). None, wenn es sich nicht öffnen lässt (z. B. HEIC)."""
    try:
        import os  # noqa: PLC0415

        if os.path.getsize(path) > MAX_SOURCE_BYTES:
            return None
        from PIL import Image, ImageOps  # noqa: PLC0415

        with Image.open(path) as im:
            im = ImageOps.exif_transpose(im)
            im.thumbnail((IMAGE_EDGE, IMAGE_EDGE))
            if im.mode not in ("RGB", "L"):
                bg = Image.new("RGB", im.size, (255, 255, 255))
                bg.paste(im.convert("RGBA"), mask=im.convert("RGBA").split()[-1])
                im = bg
            buf = io.BytesIO()
            im.convert("RGB").save(buf, "JPEG", quality=72, optimize=True)
        return "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode("ascii")
    except Exception:  # noqa: BLE001
        _LOGGER.debug("Foto %s nicht exportierbar", path, exc_info=True)
        return None


def _size(n: float, lang: str = "en") -> str:
    for unit in ("B", "KB", "MB", "GB"):
        if n < 1024 or unit == "GB":
            out = f"{n:.0f} {unit}" if unit == "B" else f"{n:.1f} {unit}"
            return out if lang == "en" else out.replace(".", ",")
        n /= 1024
    return f"{n} B"


def build_export(
    *,
    title: str,
    lang: str,
    viewer_name: str,
    viewer_id: str,
    messages: list[dict[str, Any]],
    user_name: Callable[[str], str],
    attachment_path: Callable[[str], str | None],
) -> bytes:
    """Baut die HTML-Seite. Läuft im Executor (Fotos verkleinern)."""
    t = lambda key, **kw: i18n.text(key, lang, **kw)  # noqa: E731
    by_id = {m["id"]: m for m in messages}
    now = dt_util.now()
    parts = [
        f'<!DOCTYPE html><html lang="{_esc(lang)}"><head><meta charset="utf-8">'
        f'<meta name="viewport" content="width=device-width,initial-scale=1">'
        f"<title>{_esc(t('export_title', name=title))}</title><style>{CSS}</style></head><body><main>",
        f"<header><h1>{_esc(t('export_title', name=title))}</h1>"
        f"<div class=\"meta\">{_esc(t('export_meta', date=i18n.long_date(now.date(), lang) + ' ' + now.strftime('%H:%M'), user=viewer_name, n=len(messages)))}</div></header>",
    ]
    images = 0
    last_day = None
    for m in messages:
        local = dt_util.as_local(dt_util.utc_from_timestamp(m["created_at"]))
        day = local.date()
        if day != last_day:
            parts.append(f'<div class="day"><span>{_esc(i18n.long_date(day, lang, year=True))}</span></div>')
            last_day = day
        sender = m["sender_id"]
        is_sys = sender == SYSTEM_SENDER
        cls = "m" + (" me" if sender == viewer_id else "") + (" sys" if is_sys else "") + (" imp" if m.get("important") else "")
        ref = m.get("ref") or {}
        name = t("house") if ref.get("kind") == "assist" else user_name(sender)
        b = [f'<div class="{cls}"><div class="b">']
        if sender != viewer_id:
            b.append(f'<div class="s">{_esc(name)}</div>')
        if m["deleted"]:
            b.append(f'<div class="t del">{_esc(t("deleted"))}</div>')
        else:
            if m.get("important"):
                b.append(f'<div class="tag imp">❗ {_esc(t("important"))}</div>')
            if m.get("forwarded"):
                b.append(f'<div class="tag">↪ {_esc(t("forwarded"))}</div>')
            if ref.get("kind") == "reminder":
                b.append(f'<div class="tag">{_esc(t("reminder"))}</div>')
            orig = by_id.get(m.get("reply_to")) if m.get("reply_to") else None
            if orig is not None:
                qt = t("deleted") if orig["deleted"] else (orig["text"] or "")[:160]
                b.append(f'<div class="q"><b>{_esc(user_name(orig["sender_id"]))}</b>{_esc(qt)}</div>')
            att = m.get("attachment")
            if att:
                mime = (att.get("mime") or "").lower()
                src = None
                if mime.startswith("image/") and images < MAX_IMAGES:
                    path = attachment_path(att["id"])
                    src = _thumb(path) if path else None
                    if src:
                        images += 1
                if src:
                    b.append(f'<img src="{src}" alt="{_esc(att.get("filename"))}">')
                else:
                    label = i18n.attachment_label(mime, lang)
                    b.append(f'<div class="file">📎 {_esc(label)}: {_esc(att.get("filename"))} ({_size(int(att.get("size") or 0), lang)})</div>')
            loc = m.get("location")
            if loc:
                lat, lon = loc.get("lat"), loc.get("lon")
                url = f"https://www.openstreetmap.org/?mlat={lat}&mlon={lon}#map=17/{lat}/{lon}"
                b.append(f'<div class="file"><a href="{_esc(url)}">{_esc(t("location"))}</a></div>')
            text = m["text"] or ""
            if is_sys and text:
                text = i18n.system_text(text, lang)
            poll = m.get("poll")
            if poll:
                b.append(f'<div class="tag">{_esc(t("poll"))}</div><div class="t"><b>{_linkify(text)}</b></div><div class="poll">')
                votes = m.get("votes") or []
                for i, opt in enumerate(poll.get("options") or []):
                    who = [u for u, o in votes if o == i]
                    names = "" if poll.get("anonymous") or not who else f"<small>{_esc(', '.join(user_name(u) for u in who))}</small>"
                    b.append(f'<div class="po"><span>{_esc(opt)}{names}</span><b>{len(who)}</b></div>')
                b.append("</div>")
            elif text:
                b.append(f'<div class="t">{_linkify(text)}</div>')
            buttons = m.get("buttons") or []
            if buttons:
                ans = m.get("answer")
                line = " · ".join(_esc(x.get("title")) for x in buttons)
                if ans:
                    line += " → " + _esc(t("answered", button=ans.get("title") or "", name=user_name(ans.get("user_id") or "")))
                b.append(f'<div class="btns">{line}</div>')
            rx = m.get("reactions") or []
            if rx:
                counts: dict[str, int] = {}
                for r in rx:
                    counts[r.get("emoji", "")] = counts.get(r.get("emoji", ""), 0) + 1
                b.append('<div class="rx">' + " ".join(_esc(f"{e} {n}" if n > 1 else e) for e, n in counts.items()) + "</div>")
        stamp = local.strftime("%H:%M")
        if m.get("edited_at") and not m["deleted"]:
            stamp = f"{t('edited')} · {stamp}"
        b.append(f'<div class="x">{_esc(stamp)}</div></div></div>')
        parts.append("".join(b))
    if not messages:
        parts.append(f'<p class="meta">{_esc(t("export_empty"))}</p>')
    parts.append("</main></body></html>")
    return "".join(parts).encode("utf-8")
