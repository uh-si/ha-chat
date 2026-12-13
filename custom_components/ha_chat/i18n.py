"""Sprache der Texte, die der Server erzeugt: Push-Mitteilungen, Fehlermeldungen, Tagesübersicht, Export.

Die Karte meldet die Sprache jedes Benutzers (ha_chat/set_language); ohne Angabe gilt die
Sprache der Home-Assistant-Instanz. Unterstützt: Deutsch, Englisch, Spanisch, Französisch,
Ungarisch, Italienisch (wie der Familienkalender) – alles andere bekommt Englisch.
Fehlermeldungen werden im Code auf Deutsch geschrieben und hier übersetzt.
"""

from __future__ import annotations

import re

SUPPORTED = ("de", "en", "es", "fr", "hu", "it")


def norm(code: str | None) -> str:
    """Sprachcode (z. B. "de-AT", "en-GB", "fr-CA", "pt") auf eine unterstützte Sprache abbilden."""
    base = str(code or "").lower().replace("_", "-").split("-")[0]
    return base if base in SUPPORTED else "en"


def _t(de: str, en: str, es: str, fr: str, hu: str, it: str) -> dict[str, str]:
    return {"de": de, "en": en, "es": es, "fr": fr, "hu": hu, "it": it}


TEXTS: dict[str, dict[str, str]] = {
    "location": _t("📍 Standort", "📍 Location", "📍 Ubicación", "📍 Position", "📍 Helyzet", "📍 Posizione"),
    "photo": _t("Foto", "Photo", "Foto", "Photo", "Fotó", "Foto"),
    "video": _t("Video", "Video", "Vídeo", "Vidéo", "Videó", "Video"),
    "audio": _t("Audiodatei", "Audio file", "Archivo de audio", "Fichier audio", "Hangfájl", "File audio"),
    "file": _t("Datei", "File", "Archivo", "Fichier", "Fájl", "File"),
    "mentioned": _t("{name} hat dich erwähnt", "{name} mentioned you", "{name} te ha mencionado",
                    "{name} vous a mentionné", "{name} megemlített", "{name} ti ha menzionato"),
    "new_count": _t("({n} neue)", "({n} new)", "({n} nuevos)", "({n} nouveaux)", "({n} új)", "({n} nuovi)"),
    "reply": _t("Antworten", "Reply", "Responder", "Répondre", "Válasz", "Rispondi"),
    "send": _t("Senden", "Send", "Enviar", "Envoyer", "Küldés", "Invia"),
    "message": _t("Nachricht", "Message", "Mensaje", "Message", "Üzenet", "Messaggio"),
    "mark_read": _t("Als gelesen markieren", "Mark as read", "Marcar como leído", "Marquer comme lu",
                    "Megjelölés olvasottként", "Segna come letto"),
    "test_message": _t(
        "✅ Angekommen! Tippe hier – dann sollte sich der Chat öffnen.",
        "✅ It works! Tap here – the chat should open.",
        "✅ ¡Funciona! Toca aquí: debería abrirse el chat.",
        "✅ Ça marche ! Touchez ici – le chat devrait s'ouvrir.",
        "✅ Megérkezett! Koppints ide – ekkor meg kell nyílnia a csevegésnek.",
        "✅ Funziona! Tocca qui: dovrebbe aprirsi la chat.",
    ),
    "device": _t("Gerät", "Device", "Dispositivo", "Appareil", "Eszköz", "Dispositivo"),
    "reminder": _t("⏰ Erinnerung", "⏰ Reminder", "⏰ Recordatorio", "⏰ Rappel", "⏰ Emlékeztető", "⏰ Promemoria"),
    "poll": _t("📊 Umfrage", "📊 Poll", "📊 Encuesta", "📊 Sondage", "📊 Szavazás", "📊 Sondaggio"),
    "quiet_title": _t("Während der Ruhezeit", "During quiet hours", "Durante las horas de silencio",
                      "Pendant les heures calmes", "A csendes időszak alatt", "Durante le ore di silenzio"),
    "quiet_one": _t("1 neue Nachricht in „{chat}“", "1 new message in “{chat}”", "1 mensaje nuevo en «{chat}»",
                    "1 nouveau message dans « {chat} »", "1 új üzenet itt: „{chat}”", "1 nuovo messaggio in «{chat}»"),
    "quiet_chat": _t("{n} neue Nachrichten in „{chat}“", "{n} new messages in “{chat}”",
                     "{n} mensajes nuevos en «{chat}»", "{n} nouveaux messages dans « {chat} »",
                     "{n} új üzenet itt: „{chat}”", "{n} nuovi messaggi in «{chat}»"),
    "quiet_many": _t("{n} neue Nachrichten in {c} Chats", "{n} new messages in {c} chats",
                     "{n} mensajes nuevos en {c} chats", "{n} nouveaux messages dans {c} discussions",
                     "{n} új üzenet {c} csevegésben", "{n} nuovi messaggi in {c} chat"),
    "agenda_today": _t("📅 Heute, {date}", "📅 Today, {date}", "📅 Hoy, {date}", "📅 Aujourd'hui, {date}",
                       "📅 Ma, {date}", "📅 Oggi, {date}"),
    "agenda_none": _t("Keine Termine.", "No events.", "No hay eventos.", "Aucun événement.",
                      "Nincs esemény.", "Nessun evento."),
    "all_day": _t("Ganztägig", "All day", "Todo el día", "Toute la journée", "Egész nap", "Tutto il giorno"),
    # 2.2.0: Befehle, @Haus, Export
    "command_needs_confirm": _t(
        "Der Befehl {command} braucht eine Bestätigung. Bitte in der Chat-Karte senden – dort kommt eine Rückfrage.",
        "The command {command} needs to be confirmed. Please send it from the chat card – it will ask you there.",
        "El comando {command} necesita confirmación. Envíalo desde la tarjeta del chat: allí se te preguntará.",
        "La commande {command} doit être confirmée. Envoyez-la depuis la carte du chat – une confirmation y sera demandée.",
        "A(z) {command} parancsot meg kell erősíteni. Küldd el a csevegőkártyáról – ott rákérdez.",
        "Il comando {command} richiede una conferma. Invialo dalla scheda della chat: lì ti verrà chiesto.",
    ),
    "house": _t("Haus", "Home", "Casa", "Maison", "Ház", "Casa"),
    "assist_empty": _t("Assist hat keine Antwort gegeben.", "Assist did not answer.", "Assist no ha respondido.",
                       "Assist n'a pas répondu.", "Az Assist nem válaszolt.", "Assist non ha risposto."),
    "assist_failed": _t(
        "Assist ist gerade nicht erreichbar. Bitte später noch einmal versuchen.",
        "Assist is not available right now. Please try again later.",
        "Assist no está disponible en este momento. Inténtalo de nuevo más tarde.",
        "Assist n'est pas disponible pour le moment. Veuillez réessayer plus tard.",
        "Az Assist most nem érhető el. Próbáld újra később.",
        "Assist non è disponibile al momento. Riprova più tardi.",
    ),
    "export_title": _t("Chat „{name}“", "Chat “{name}”", "Chat «{name}»", "Discussion « {name} »",
                       "Csevegés: „{name}”", "Chat «{name}»"),
    "export_meta": _t(
        "Exportiert am {date} von {user} · {n} Nachrichten",
        "Exported on {date} by {user} · {n} messages",
        "Exportado el {date} por {user} · {n} mensajes",
        "Exporté le {date} par {user} · {n} messages",
        "Exportálva: {date}, {user} · {n} üzenet",
        "Esportato il {date} da {user} · {n} messaggi",
    ),
    "export_empty": _t("Keine Nachrichten.", "No messages.", "No hay mensajes.", "Aucun message.",
                       "Nincsenek üzenetek.", "Nessun messaggio."),
    "deleted": _t("Diese Nachricht wurde gelöscht.", "This message was deleted.", "Este mensaje se eliminó.",
                  "Ce message a été supprimé.", "Ezt az üzenetet törölték.", "Questo messaggio è stato eliminato."),
    "important": _t("Wichtig", "Important", "Importante", "Important", "Fontos", "Importante"),
    "forwarded": _t("Weitergeleitet", "Forwarded", "Reenviado", "Transféré", "Továbbított", "Inoltrato"),
    "edited": _t("bearbeitet", "edited", "editado", "modifié", "szerkesztve", "modificato"),
    "answered": _t("Antwort: {button} ({name})", "Answer: {button} ({name})", "Respuesta: {button} ({name})",
                   "Réponse : {button} ({name})", "Válasz: {button} ({name})", "Risposta: {button} ({name})"),
}

WEEKDAYS = {
    "de": ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"],
    "en": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    "es": ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"],
    "fr": ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"],
    "hu": ["hétfő", "kedd", "szerda", "csütörtök", "péntek", "szombat", "vasárnap"],
    "it": ["lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato", "domenica"],
}
MONTHS = {
    "de": ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September",
           "Oktober", "November", "Dezember"],
    "en": ["January", "February", "March", "April", "May", "June", "July", "August", "September",
           "October", "November", "December"],
    "es": ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre",
           "octubre", "noviembre", "diciembre"],
    "fr": ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre",
           "octobre", "novembre", "décembre"],
    "hu": ["január", "február", "március", "április", "május", "június", "július", "augusztus",
           "szeptember", "október", "november", "december"],
    "it": ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre",
           "ottobre", "novembre", "dicembre"],
}


def long_date(day, lang: str | None, year: bool = False) -> str:
    """Datum mit Wochentag, z. B. „Dienstag, 1. Dezember“ / “Tuesday, December 1” (auf Wunsch mit Jahr)."""
    lang = norm(lang)
    wd = WEEKDAYS[lang][day.weekday()]
    mon = MONTHS[lang][day.month - 1]
    d, y = day.day, day.year
    if lang == "de":
        return f"{wd}, {d}. {mon}" + (f" {y}" if year else "")
    if lang == "en":
        return f"{wd}, {mon} {d}" + (f", {y}" if year else "")
    if lang == "es":
        return f"{wd}, {d} de {mon}" + (f" de {y}" if year else "")
    if lang == "fr":
        return f"{wd} {'1er' if d == 1 else d} {mon}" + (f" {y}" if year else "")
    if lang == "it":
        return f"{wd} {d} {mon}" + (f" {y}" if year else "")
    return (f"{y}. " if year else "") + f"{mon} {d}., {wd}"  # hu


def text(key: str, lang: str | None, **kwargs: object) -> str:
    """Fester Text in der gewünschten Sprache."""
    return TEXTS[key][norm(lang)].format(**kwargs)


def attachment_label(mime: str, lang: str | None) -> str:
    mime = mime or ""
    if mime.startswith("image/"):
        return text("photo", lang)
    if mime.startswith("video/"):
        return text("video", lang)
    if mime.startswith("audio/"):
        return text("audio", lang)
    return text("file", lang)


# Systemmeldungen werden auf Deutsch gespeichert und beim Anzeigen bzw. in der Push übersetzt
_SYSTEM: list[tuple[re.Pattern[str], dict[str, str]]] = [
    (re.compile(r"(.+) hat die Gruppe verlassen"),
     _t("{0} hat die Gruppe verlassen", "{0} left the group", "{0} ha salido del grupo", "{0} a quitté le groupe",
        "{0} kilépett a csoportból", "{0} ha lasciato il gruppo")),
]

# Fehlermeldungen: deutscher Text (als Muster) -> Übersetzungen (Platzhalter {0} = erste Gruppe)
_E = [
    (r"HA Chat ist nicht eingerichtet", "HA Chat is not set up", "HA Chat no está configurado",
     "HA Chat n'est pas configuré", "A HA Chat nincs beállítva", "HA Chat non è configurato"),
    (r"Bitte entweder „conversation“ oder „user“ angeben, nicht beides",
     'Please specify either "conversation" or "user", not both',
     'Indica «conversation» o «user», no ambos', "Indiquez « conversation » ou « user », pas les deux",
     "Add meg vagy a „conversation”, vagy a „user” mezőt, ne mindkettőt",
     "Indica «conversation» oppure «user», non entrambi"),
    (r"Unterhaltung '(.+)' nicht gefunden", "Conversation '{0}' not found", "No se encontró la conversación '{0}'",
     "Conversation '{0}' introuvable", "A(z) '{0}' beszélgetés nem található", "Conversazione '{0}' non trovata"),
    (r"Kein Benutzer angegeben", "No user specified", "No se indicó ningún usuario", "Aucun utilisateur indiqué",
     "Nincs megadva felhasználó", "Nessun utente indicato"),
    (r"Zur Person „(.+)“ gehört kein Chat-Benutzer", 'Person "{0}" has no chat user',
     "La persona «{0}» no tiene usuario de chat", "La personne « {0} » n'a pas d'utilisateur de chat",
     "„{0}” személyhez nem tartozik csevegő-felhasználó", "La persona «{0}» non ha un utente della chat"),
    (r"„(.+)“ passt auf mehrere Chat-Benutzer – bitte den vollen Namen angeben",
     '"{0}" matches several chat users – please use the full name',
     "«{0}» coincide con varios usuarios del chat: usa el nombre completo",
     "« {0} » correspond à plusieurs utilisateurs – indiquez le nom complet",
     "„{0}” több csevegő-felhasználóra is illik – add meg a teljes nevet",
     "«{0}» corrisponde a più utenti della chat: usa il nome completo"),
    (r"Chat-Benutzer „(.+)“ nicht gefunden", 'Chat user "{0}" not found', "Usuario de chat «{0}» no encontrado",
     "Utilisateur de chat « {0} » introuvable", "„{0}” csevegő-felhasználó nem található",
     "Utente della chat «{0}» non trovato"),
    (r"Unterhaltung nicht gefunden", "Conversation not found", "Conversación no encontrada",
     "Conversation introuvable", "A beszélgetés nem található", "Conversazione non trovata"),
    (r"Nur eigene Nachrichten können geändert werden", "Only your own messages can be changed",
     "Solo puedes cambiar tus propios mensajes", "Vous ne pouvez modifier que vos propres messages",
     "Csak a saját üzeneteidet módosíthatod", "Puoi modificare solo i tuoi messaggi"),
    (r"Bitte mindestens eine Person auswählen", "Please select at least one person",
     "Selecciona al menos una persona", "Sélectionnez au moins une personne", "Válassz legalább egy személyt",
     "Seleziona almeno una persona"),
    (r"Person ist nicht für den Chat freigegeben", "This person does not have access to the chat",
     "Esta persona no tiene acceso al chat", "Cette personne n'a pas accès au chat",
     "Ez a személy nem fér hozzá a csevegéshez", "Questa persona non ha accesso alla chat"),
    (r"Diese Unterhaltung kann nicht geändert werden", "This conversation can't be changed",
     "Esta conversación no se puede cambiar", "Cette conversation ne peut pas être modifiée",
     "Ez a beszélgetés nem módosítható", "Questa conversazione non può essere modificata"),
    (r"Nur der Ersteller kann Mitglieder entfernen", "Only the creator can remove members",
     "Solo el creador puede quitar miembros", "Seul le créateur peut retirer des membres",
     "Csak a létrehozó távolíthat el tagokat", "Solo il creatore può rimuovere membri"),
    (r"Diese Unterhaltung kann nicht verlassen werden", "This conversation can't be left",
     "No se puede salir de esta conversación", "Impossible de quitter cette conversation",
     "Ebből a beszélgetésből nem lehet kilépni", "Non è possibile lasciare questa conversazione"),
    (r"Nur der Ersteller kann die Gruppe löschen", "Only the creator can delete the group",
     "Solo el creador puede eliminar el grupo", "Seul le créateur peut supprimer le groupe",
     "Csak a létrehozó törölheti a csoportot", "Solo il creatore può eliminare il gruppo"),
    (r"Nachricht nicht gefunden", "Message not found", "Mensaje no encontrado", "Message introuvable",
     "Az üzenet nem található", "Messaggio non trovato"),
    (r"Anhang ungültig", "Invalid attachment", "Archivo adjunto no válido", "Pièce jointe non valide",
     "Érvénytelen melléklet", "Allegato non valido"),
    (r"Leere Nachricht", "Empty message", "Mensaje vacío", "Message vide", "Üres üzenet", "Messaggio vuoto"),
    (r"Unbekannter Knopf", "Unknown button", "Botón desconocido", "Bouton inconnu", "Ismeretlen gomb",
     "Pulsante sconosciuto"),
    (r"Diese Frage wurde bereits beantwortet", "This question has already been answered",
     "Esta pregunta ya se ha respondido", "Il a déjà été répondu à cette question",
     "Erre a kérdésre már válaszoltak", "A questa domanda è già stata data una risposta"),
    (r"Nur für eigene Nachrichten verfügbar", "Only available for your own messages",
     "Solo disponible para tus propios mensajes", "Disponible uniquement pour vos propres messages",
     "Csak a saját üzeneteidnél érhető el", "Disponibile solo per i tuoi messaggi"),
    (r"Unbekannte Reaktion", "Unknown reaction", "Reacción desconocida", "Réaction inconnue",
     "Ismeretlen reakció", "Reazione sconosciuta"),
    (r"Datei nicht erlaubt oder nicht gefunden: (.+)", "File not allowed or not found: {0}",
     "Archivo no permitido o no encontrado: {0}", "Fichier non autorisé ou introuvable : {0}",
     "A fájl nem engedélyezett vagy nem található: {0}", "File non consentito o non trovato: {0}"),
    (r"Datei zu groß \(max\. 100 MB\)", "File too large (max. 100 MB)", "Archivo demasiado grande (máx. 100 MB)",
     "Fichier trop volumineux (max. 100 Mo)", "Túl nagy fájl (max. 100 MB)", "File troppo grande (max. 100 MB)"),
    (r"Der Kanal „Home“ kann nur geleert, nicht gelöscht werden",
     'The "Home" channel can only be cleared, not deleted', "El canal «Home» solo se puede vaciar, no eliminar",
     "Le canal « Home » peut seulement être vidé, pas supprimé",
     "A „Home” csatorna csak üríthető, nem törölhető", "Il canale «Home» può solo essere svuotato, non eliminato"),
    (r"Bitte eine Anzahl Tage angeben", "Please specify a number of days", "Indica un número de días",
     "Indiquez un nombre de jours", "Adj meg napok számát", "Indica un numero di giorni"),
    (r"Unbekannte Aktion", "Unknown action", "Acción desconocida", "Action inconnue", "Ismeretlen művelet",
     "Azione sconosciuta"),
    (r"Bild zu groß \(max\. 512 KB\)", "Image too large (max. 512 KB)", "Imagen demasiado grande (máx. 512 KB)",
     "Image trop volumineuse (max. 512 Ko)", "Túl nagy kép (max. 512 KB)", "Immagine troppo grande (max. 512 KB)"),
    (r"Nur JPEG- oder PNG-Bilder sind erlaubt", "Only JPEG or PNG images are allowed",
     "Solo se permiten imágenes JPEG o PNG", "Seules les images JPEG ou PNG sont autorisées",
     "Csak JPEG- vagy PNG-képek engedélyezettek", "Sono consentite solo immagini JPEG o PNG"),
    (r"Ungültiger Standort", "Invalid location", "Ubicación no válida", "Position non valide",
     "Érvénytelen helyzet", "Posizione non valida"),
    (r"Kein Zugriff auf den Chat", "No access to the chat", "Sin acceso al chat", "Pas d'accès au chat",
     "Nincs hozzáférés a csevegéshez", "Nessun accesso alla chat"),
    (r"Nur für Administratoren", "Administrators only", "Solo para administradores", "Réservé aux administrateurs",
     "Csak rendszergazdáknak", "Solo per amministratori"),
    (r"Ungültige Bilddaten", "Invalid image data", "Datos de imagen no válidos", "Données d'image non valides",
     "Érvénytelen képadatok", "Dati immagine non validi"),
    (r"Kein Zugriff", "No access", "Sin acceso", "Pas d'accès", "Nincs hozzáférés", "Nessun accesso"),
    (r"Ungültige Unterhaltung", "Invalid conversation", "Conversación no válida", "Conversation non valide",
     "Érvénytelen beszélgetés", "Conversazione non valida"),
    (r"Kein Mitglied", "Not a member of this conversation", "No eres miembro de esta conversación",
     "Vous n'êtes pas membre de cette conversation", "Nem vagy tagja ennek a beszélgetésnek",
     "Non sei membro di questa conversazione"),
    (r"conversation_id muss vor der Datei kommen", "conversation_id must come before the file",
     "conversation_id debe ir antes del archivo", "conversation_id doit précéder le fichier",
     "A conversation_id mezőnek a fájl előtt kell lennie", "conversation_id deve precedere il file"),
    (r"Keine Datei erhalten", "No file received", "No se recibió ningún archivo", "Aucun fichier reçu",
     "Nem érkezett fájl", "Nessun file ricevuto"),
    (r"Diese Funktion ist ausgeschaltet", "This feature is turned off", "Esta función está desactivada",
     "Cette fonction est désactivée", "Ez a funkció ki van kapcsolva", "Questa funzione è disattivata"),
    (r"Unbekannte Dauer", "Unknown duration", "Duración desconocida", "Durée inconnue", "Ismeretlen időtartam",
     "Durata sconosciuta"),
    (r"Ungültige Uhrzeit", "Invalid time", "Hora no válida", "Heure non valide", "Érvénytelen időpont",
     "Orario non valido"),
    (r"Bitte eine Frage eingeben", "Please enter a question", "Escribe una pregunta", "Saisissez une question",
     "Írj be egy kérdést", "Inserisci una domanda"),
    (r"Bitte mindestens 2 Antworten angeben", "Please enter at least 2 options", "Indica al menos 2 respuestas",
     "Indiquez au moins 2 réponses", "Adj meg legalább 2 választ", "Indica almeno 2 risposte"),
    (r"Höchstens 10 Antworten möglich", "At most 10 options are possible", "Máximo 10 respuestas",
     "10 réponses au maximum", "Legfeljebb 10 válasz lehetséges", "Al massimo 10 risposte"),
    (r"Die Umfrage ist beendet", "The poll has ended", "La encuesta ha terminado", "Le sondage est terminé",
     "A szavazás lezárult", "Il sondaggio è terminato"),
    (r"Nur eine Antwort erlaubt", "Only one option allowed", "Solo se permite una respuesta",
     "Une seule réponse autorisée", "Csak egy válasz engedélyezett", "È consentita una sola risposta"),
    (r"Unbekannte Antwort", "Unknown option", "Respuesta desconocida", "Réponse inconnue", "Ismeretlen válasz",
     "Risposta sconosciuta"),
    (r"Nur der Ersteller kann die Umfrage beenden", "Only the creator can end the poll",
     "Solo el creador puede cerrar la encuesta", "Seul le créateur peut clore le sondage",
     "Csak a létrehozó zárhatja le a szavazást", "Solo il creatore può chiudere il sondaggio"),
    (r"Das ist keine Umfrage", "This is not a poll", "Esto no es una encuesta", "Ce n'est pas un sondage",
     "Ez nem szavazás", "Questo non è un sondaggio"),
    (r"Der Zeitpunkt liegt in der Vergangenheit", "That time is in the past", "Esa hora ya ha pasado",
     "Ce moment est déjà passé", "Ez az időpont már elmúlt", "Quell'orario è già passato"),
    (r"Höchstens ein Jahr im Voraus", "At most one year in advance", "Como máximo con un año de antelación",
     "Au maximum un an à l'avance", "Legfeljebb egy évvel előre", "Al massimo con un anno di anticipo"),
    (r"Zu viele geplante Nachrichten", "Too many scheduled messages", "Demasiados mensajes programados",
     "Trop de messages programmés", "Túl sok ütemezett üzenet", "Troppi messaggi programmati"),
    (r"Geplante Nachricht nicht gefunden", "Scheduled message not found", "Mensaje programado no encontrado",
     "Message programmé introuvable", "Az ütemezett üzenet nem található", "Messaggio programmato non trovato"),
    (r"Unbekannter Kalender", "Unknown calendar", "Calendario desconocido", "Calendrier inconnu",
     "Ismeretlen naptár", "Calendario sconosciuto"),
    (r"Eine Umfrage kann keine Datei und keine Knöpfe haben", "A poll can't have a file or buttons",
     "Una encuesta no puede tener archivo ni botones", "Un sondage ne peut avoir ni fichier ni boutons",
     "Szavazáshoz nem tartozhat fájl és gomb", "Un sondaggio non può avere file o pulsanti"),
]
_ERRORS: list[tuple[re.Pattern[str], dict[str, str]]] = [
    (re.compile(p), {"en": en, "es": es, "fr": fr, "hu": hu, "it": it}) for p, en, es, fr, hu, it in _E
]


def _translate(table: list[tuple[re.Pattern[str], dict[str, str]]], message: str, lang: str | None) -> str:
    lang = norm(lang)
    if lang == "de":
        return message
    for pattern, texts in table:
        match = pattern.fullmatch(message)
        if match:
            return texts[lang].format(*match.groups())
    return message


def error(message: str, lang: str | None) -> str:
    """Fehlermeldung (auf Deutsch geschrieben) in der Sprache des Empfängers."""
    return _translate(_ERRORS, message, lang)


def system_text(message: str, lang: str | None) -> str:
    """Systemmeldung (z. B. „… hat die Gruppe verlassen“) in der Sprache des Empfängers."""
    return _translate(_SYSTEM, message, lang)
