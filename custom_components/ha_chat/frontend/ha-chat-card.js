(() => {
  const VERSION = "2.5.0";
  const SYSTEM = "__system__";
  if (customElements.get("ha-chat-card")) return;

  const EN = {
    "Dateien hier ablegen": "Drop files here",
    "Ich": "Me",
    " und ": " and ",
    "1 Anhang": "1 attachment",
    "1 Datei": "1 file",
    "1 Nachricht": "1 message",
    "1 verwaiste Datei": "1 orphaned file",
    "<b>In {s} Sekunden</b> kommt eine Test-Benachrichtigung auf dein Gerät.": "<b>In {s} seconds</b> a test notification will arrive on your device.",
    "<b>In {s} Sekunden</b> kommt eine Test-Benachrichtigung auf {n} Geräte.": "<b>In {s} seconds</b> a test notification will arrive on {n} devices.",
    "<b>Kein Standort verfügbar.</b> Bitte prüfen:<br>• Ist auf dem Handy die Standortermittlung (GPS) eingeschaltet?<br>• Darf die Companion App den Standort verwenden – auch im Hintergrund? (In der App: Einstellungen → Companion App → Sensoren bzw. Standort)<br>• Ist dein Home-Assistant-Benutzer einer Person mit diesem Handy zugeordnet? (Einstellungen → Personen)": "<b>No location available.</b> Please check:<br>• Is location (GPS) turned on on the phone?<br>• May the Companion app use your location – also in the background? (In the app: Settings → Companion app → Sensors or Location)<br>• Is your Home Assistant user assigned to a person with this phone? (Settings → People)",
    "Abbrechen": "Cancel",
    "Abfrage fehlgeschlagen": "Request failed",
    "Achtung: Ein aktueller Standort war nicht verfügbar. Das ist der <b>letzte bekannte Standort von vor {age}</b>.": "Note: a current location was not available. This is the <b>last known location from {age} ago</b>.",
    "Akku: „Nicht eingeschränkt“ bzw. Akku-Optimierung für Home Assistant ausschalten.": "Battery: set to “Unrestricted” or turn off battery optimisation for Home Assistant.",
    "Alle": "All",
    "Alle Bilder, Videos und Dateien in „{name}“ löschen?": "Delete all photos, videos and files in “{name}”?",
    "Alle Nachrichten in „{name}“ löschen?": "Delete all messages in “{name}”?",
    "Alle Nachrichten löschen, die älter als {n} Tage sind?": "Delete all messages older than {n} days?",
    "Alle bisherigen Nachrichten verschwinden nur bei dir. Die anderen sehen sie weiterhin, neue Nachrichten kommen ganz normal an.": "All previous messages disappear for you only. The others still see them, and new messages arrive as usual.",
    "Alter in Tagen": "Age in days",
    "An {n} Chats weitergeleitet": "Forwarded to {n} chats",
    "Andere sehen, ob du gerade online bist und wann du zuletzt online warst. Schaltest du das aus, siehst du auch den Status der anderen nicht.": "Others can see whether you are online and when you were last online. If you turn this off, you won't see the status of others either.",
    "Anhang": "Attachment",
    "Anhängen": "Attach",
    "Anhängen: Kamera, Fotos, Datei oder Standort": "Attach: camera, photos, file or location",
    "Antwort": "Answer",
    "Antwort an {name} …": "Reply to {name}…",
    "Antworten": "Reply",
    "Anzahl angezeigter Nachrichten": "Number of messages shown",
    "App nicht erreichbar": "app not reachable",
    "Audiodatei": "Audio file",
    "Auf dem Handy bildschirmfüllend": "Fill the screen on phones",
    "Automatisch (Sprache des Benutzerprofils)": "Automatic (language of the user profile)",
    "Bearbeiten": "Edit",
    "Benachrichtigungsdienst fehlt (Home Assistant neu starten)": "notification service missing (restart Home Assistant)",
    "Beschreibung bearbeiten": "Edit description",
    "Beschreibung entfernt": "Description removed",
    "Beschreibung gespeichert": "Description saved",
    "Beschreibung hinzufügen": "Add description",
    "Bild": "Image",
    "Bilder, Videos & Dateien": "Photos, videos & files",
    "Bitte Gruppennamen eingeben": "Please enter a group name",
    "Bitte warten, das kann bis zu 25 Sekunden dauern …": "Please wait, this can take up to 25 seconds…",
    "Chat": "Chat",
    "Chat für beide löschen": "Delete chat for both",
    "Chat löschen": "Delete chat",
    "Chat schließen": "Close chat",
    "Chat starten": "Start chat",
    "Chat und alle Nachrichten löschen?": "Delete the chat and all messages?",
    "Chat {name} öffnen": "Open chat {name}",
    "Chat „{name}“ komplett löschen?": "Delete chat “{name}” completely?",
    "Chats durchsuchen": "Search chats",
    "Dashboard zum Öffnen (statt Fenster)": "Dashboard to open (instead of a pop-up)",
    "Datei": "File",
    "Dateien": "Files",
    "Dein Benutzer ist keiner Person zugeordnet": "your user is not assigned to a person",
    "Dein persönlicher Kanal: Hier schickt Home Assistant Meldungen aus Automationen, die nur für dich bestimmt sind. Niemand sonst sieht diesen Chat.": "Your personal channel: Home Assistant sends messages from automations here that are meant only for you. Nobody else sees this chat.",
    "Deine Geräte können zurzeit keine Push empfangen. Öffne die Companion App einmal, erlaube Benachrichtigungen und starte Home Assistant ggf. neu.": "Your devices can't receive push notifications right now. Open the Companion app once, allow notifications and restart Home Assistant if needed.",
    "Der Chat wird für euch beide gelöscht.": "The chat will be deleted for both of you.",
    "Der Name ist dein Anzeigename aus deinem Home-Assistant-Profil (unten links auf deinen Namen tippen).": "The name is the display name from your Home Assistant profile (tap your name at the bottom left).",
    "Der Standort ist ungenau (±{acc} m).": "The location is inaccurate (±{acc} m).",
    "Die App darf im Hintergrund bleiben; Wegwischen schadet nicht – die Push kommt von Apple.": "The app may stay in the background; swiping it away does no harm – the push comes from Apple.",
    "Die App nie mit „Beenden erzwingen“ stoppen – danach kommen keine Pushs, bis sie wieder geöffnet wurde.": "Never stop the app with “Force stop” – after that no pushes arrive until it is opened again.",
    "Die Integration „HA Chat“ ist noch nicht eingerichtet (Einstellungen → Geräte & Dienste).": "The “HA Chat” integration is not set up yet (Settings → Devices & services).",
    "Die Nachricht verschwindet nur bei dir. Alle anderen sehen sie weiterhin.": "The message disappears for you only. Everyone else still sees it.",
    "Die kostenlose Push-Zustellung von Home Assistant erlaubt 500 Benachrichtigungen pro Gerät und Tag – für alle Automationen zusammen. Kurz hintereinander geschriebene Nachrichten fasst HA Chat zu einer Push zusammen. Ab 350 Chat-Pushs an einem Tag wird gedrosselt (höchstens eine je Chat alle 10 Minuten, Nachrichten mit höchster Priorität ausgenommen), damit z. B. Alarm-Meldungen nicht ausfallen.": "Home Assistant's free push delivery allows 500 notifications per device and day – for all automations together. HA Chat combines messages written in quick succession into one push. From 350 chat pushes a day it throttles (at most one per chat every 10 minutes, highest-priority messages excepted) so that e.g. alarm notifications don't get lost.",
    "Dienst fehlt – Home Assistant neu starten": "service missing – restart Home Assistant",
    "Diese Dateien gehören zu keiner Nachricht mehr (z. B. abgebrochene Uploads).": "These files no longer belong to any message (e.g. cancelled uploads).",
    "Diese Nachricht wurde gelöscht": "This message was deleted",
    "Dieses Bildformat kann hier nicht gelesen werden. Bitte ein JPEG- oder PNG-Bild wählen.": "This image format can't be read here. Please choose a JPEG or PNG image.",
    "Direktchat": "Direct chat",
    "Direktnachricht": "Direct message",
    "Dort „Zeitkritische Mitteilungen“ erlauben – nötig, damit Nachrichten mit <b>höchster Priorität</b> auch im Fokus- bzw. „Nicht stören“-Modus durchkommen.": "Allow “Time Sensitive Notifications” there – needed so that messages with <b>highest priority</b> also get through in Focus / Do Not Disturb mode.",
    "Du": "You",
    "Du bist für den Chat nicht freigeschaltet.": "You don't have access to the chat.",
    "Du bist für den Chat nicht freigeschaltet. Ein Administrator kann dich unter Einstellungen → Geräte & Dienste → HA Chat → Konfigurieren hinzufügen.": "You don't have access to the chat. An administrator can add you under Settings → Devices & services → HA Chat → Configure.",
    "Ein genauerer Standort kann noch kommen …": "A more accurate location may still arrive…",
    "Einstellungen → Apps → Home Assistant → Benachrichtigungen: erlauben; Kategorie „Chat“ auf „Ton und Pop-up“.": "Settings → Apps → Home Assistant → Notifications: allow; set the “Chat” category to “Sound and pop-up”.",
    "Einstellungen → Mitteilungen → Home Assistant: „Mitteilungen erlauben“, Sperrbildschirm, Banner und Töne einschalten.": "Settings → Notifications → Home Assistant: turn on “Allow Notifications”, Lock Screen, Banners and Sounds.",
    "Emoji": "Emoji",
    "Emoji einfügen": "Insert emoji",
    "Entfernen": "Remove",
    "Erledigt": "Done",
    "Erledigt – {what} entfernt": "Done – {what} removed",
    "Erreichbarkeit": "Reachability",
    "Erreichbarkeit testen": "Test reachability",
    "Ersteller": "creator",
    "Es werden die 80 neuesten Treffer angezeigt – Suchbegriff genauer fassen.": "Showing the 80 newest results – try a more specific search term.",
    "Essen & Trinken": "Food & drink",
    "Fokus-Modi (Einstellungen → Fokus): bei Home Assistant „Zeitkritische Mitteilungen“ zulassen. Normale Chat-Nachrichten halten sich an den Fokus.": "Focus modes (Settings → Focus): allow “Time Sensitive Notifications” for Home Assistant. Normal chat messages respect Focus.",
    "Foto": "Photo",
    "Foto aufnehmen": "Take photo",
    "Fotos & Videos aus der Galerie": "Photos & videos from the gallery",
    "Für Dringendes: kommt auch bei „Nicht stören“ an": "For urgent things: gets through Do Not Disturb",
    "Für alle Mitglieder, mit allen Nachrichten und Dateien.": "For all members, with all messages and files.",
    "Für alle Mitglieder, mitsamt Anhängen. Der Chat selbst bleibt bestehen.": "For all members, including attachments. The chat itself remains.",
    "Für alle Mitglieder. Textnachrichten bleiben erhalten. Das lässt sich nicht rückgängig machen.": "For all members. Text messages are kept. This can't be undone.",
    "Für alle löschen": "Delete for everyone",
    "Für deinen Benutzer ist kein Smartphone mit der <b>Home Assistant Companion App</b> angemeldet. Installiere die App und melde dich mit deinem Benutzer an – dann bekommst du Chat-Nachrichten als Push.": "No phone with the <b>Home Assistant Companion app</b> is signed in for your user. Install the app and sign in with your user – then you'll get chat messages as push notifications.",
    "Für mich löschen": "Delete for me",
    "GPS dieses Geräts": "This device's GPS",
    "Gelesen": "Read",
    "Gelesen ({n})": "Read ({n})",
    "Gelöschte Nachricht": "Deleted message",
    "Gemeinsamer Kanal aller {n} Chat-Benutzer. Hier schreibt auch Home Assistant selbst (z. B. Meldungen aus Automationen).": "Shared channel of all {n} chat users. Home Assistant itself writes here too (e.g. messages from automations).",
    "Gesamt": "Total",
    "Gesendet": "Sent",
    "Gesichter": "Faces",
    "Gesten & Menschen": "Gestures & people",
    "Gestern": "Yesterday",
    "Gruppe": "Group",
    "Gruppe für alle löschen?": "Delete the group for everyone?",
    "Gruppe löschen": "Delete group",
    "Gruppe umbenennen": "Rename group",
    "Gruppe verlassen": "Leave group",
    "Gruppe verlassen?": "Leave the group?",
    "Gruppe · {n} Mitglieder": "Group · {n} members",
    "Gruppenbeschreibung": "Group description",
    "Gruppenbild entfernen": "Remove group picture",
    "Gruppenbild festlegen": "Set group picture",
    "Gruppenbild gespeichert": "Group picture saved",
    "Gruppenbild ändern": "Change group picture",
    "Gruppeninfo": "Group info",
    "Gruppeninfo: Bild, Name & Beschreibung": "Group info: picture, name & description",
    "Gruppenname (bei mehreren Personen)": "Group name (for several people)",
    "HA Chat ist noch nicht eingerichtet.": "HA Chat is not set up yet.",
    "Herunterladen": "Download",
    "Herzen & Symbole": "Hearts & symbols",
    "Heute": "Today",
    "Hinzufügen": "Add",
    "Häufig": "Frequent",
    "Höchste Priorität": "Highest priority",
    "Höchste Priorität ausschalten": "Turn off highest priority",
    "Höchstens 10 Chats": "At most 10 chats",
    "Höchstens 10 Dateien auf einmal": "At most 10 files at once",
    "Höhe auf PC/Tablet": "Height on PC/tablet",
    "Im Chat zeigen": "Show in chat",
    "In allen Chats": "In all chats",
    "In allen Chats und für alle Benutzer, mitsamt Anhängen.": "In all chats and for all users, including attachments.",
    "In allen Nachrichten nach „{q}“ suchen": "Search all messages for “{q}”",
    "In diesem Chat suchen": "Search in this chat",
    "In „{name}“": "In “{name}”",
    "Info": "Info",
    "Info: gelesen von …": "Info: read by…",
    "Jeder kann seine Erreichbarkeit unter Profil → „Erreichbarkeit testen“ selbst prüfen.": "Everyone can check their own reachability under Profile → “Test reachability”.",
    "Kanal": "Channel",
    "Karte {card} ≠ Integration {server} · neu laden": "Card {card} ≠ integration {server} · reload",
    "Kategorie „Chat – Wichtig“ (erscheint nach der ersten Nachricht mit höchster Priorität): „Nicht stören ignorieren“ erlauben.": "Category “Chat – Important” (appears after the first highest-priority message): allow “Override Do Not Disturb”.",
    "Kein Smartphone mit der Companion App – bekommt keine Push-Nachrichten": "No phone with the Companion app – gets no push notifications",
    "Keine Chats mit diesem Namen": "No chats with this name",
    "Keine Nachrichten mit „{q}“ gefunden.": "No messages found for “{q}”.",
    "Keine neuen Nachrichten": "No new messages",
    "Keine weiteren berechtigten Personen vorhanden.": "There are no other people with access.",
    "Kommt bei den Empfängern auch durch „Nicht stören“ bzw. den Fokus-Modus (wenn erlaubt). Gilt für die nächste Nachricht.": "Gets through Do Not Disturb / Focus mode for the recipients (if allowed). Applies to the next message.",
    "Kompakt": "Compact",
    "Kontaktinfo": "Contact info",
    "Lade Nachrichten …": "Loading messages…",
    "Lade …": "Loading…",
    "Laden fehlgeschlagen": "Loading failed",
    "Leeren": "Clear",
    "Links": "Links",
    "Löschen": "Delete",
    "Medien": "Media",
    "Medien löschen": "Delete media",
    "Medien, Dateien & Links": "Media, files & links",
    "Mehr laden": "Load more",
    "Mein Profil": "My profile",
    "Mindestens 2 Zeichen eingeben. Gesucht wird in Texten und Dateinamen.": "Enter at least 2 characters. Texts and file names are searched.",
    "Mit höchster Priorität senden": "Send with highest priority",
    "Mitglieder": "Members",
    "Mitglieder ({n})": "Members ({n})",
    "Mitglieder hinzufügen": "Add members",
    "Nachricht bearbeiten": "Edit message",
    "Nachricht für alle löschen?": "Delete the message for everyone?",
    "Nachricht gelöscht": "Message deleted",
    "Nachricht schreiben": "Write a message",
    "Nachrichten (Datenbank)": "Messages (database)",
    "Nachrichten durchsuchen": "Search messages",
    "Nachrichten werden automatisch nach {n} Tagen gelöscht (änderbar unter Einstellungen → Geräte & Dienste → HA Chat → Konfigurieren).": "Messages are deleted automatically after {n} days (can be changed under Settings → Devices & services → HA Chat → Configure).",
    "Nachrichteninfo": "Message info",
    "Neuer Chat": "New chat",
    "Neuere Nachrichten werden geladen …": "Loading newer messages…",
    "Noch keine Chats – starte mit +": "No chats yet – start with +",
    "Noch keine Chats.": "No chats yet.",
    "Noch keine Dateien": "No files yet",
    "Noch keine Fotos oder Videos": "No photos or videos yet",
    "Noch keine Gruppenbeschreibung": "No group description yet",
    "Noch keine Links": "No links yet",
    "Noch keine Nachrichten": "No messages yet",
    "Noch nicht gelesen ({n})": "Not read yet ({n})",
    "Noch von niemandem": "Not by anyone yet",
    "Nur für Administratoren": "Administrators only",
    "Nur für dich löschen?": "Delete for you only?",
    "Online-Status ist verborgen": "Online status is hidden",
    "Online-Status wird angezeigt": "Online status is shown",
    "Online-Status zeigen": "Show online status",
    "Optional: Text dazu schreiben": "Optional: add a text",
    "Originalqualität (nicht verkleinern)": "Original quality (don't resize)",
    "Platzbedarf je Chat": "Space used per chat",
    "Privater Chat für berechtigte Benutzer (WhatsApp-ähnlich).": "Private chat for authorised users (WhatsApp-like).",
    "Profil- & Gruppenbilder": "Profile & group pictures",
    "Profilbild entfernen": "Remove profile picture",
    "Profilbild festlegen": "Set profile picture",
    "Profilbild ändern": "Change profile picture",
    "Push bereit": "push ready",
    "Push nicht eingerichtet": "push not set up",
    "Reaktion": "Reaction",
    "Reaktionen": "Reactions",
    "Reaktionen anzeigen": "Show reactions",
    "Schließen": "Close",
    "Schnell antworten an {name}": "Quick reply to {name}",
    "Seite bzw. App neu laden": "Reload the page or app",
    "Sende … (noch {n})": "Sending… ({n} left)",
    "Senden": "Send",
    "Speicher": "Storage",
    "Speicher & Geräte": "Storage & devices",
    "Speicher & Geräte (Admin)": "Storage & devices (admin)",
    "Speichern": "Save",
    "Sperre jetzt das Display oder wechsle in eine andere App – so prüfst du, ob Nachrichten auch bei geschlossener App ankommen.": "Lock the screen now or switch to another app – this checks that messages also arrive when the app is closed.",
    "Sprache": "Language",
    "Stand vor {age}": "{age} ago",
    "Standort": "Location",
    "Standort in Karten-App öffnen": "Open location in maps app",
    "Standort senden": "Send location",
    "Standort wird bei der Companion App angefragt …": "requesting location from the Companion app…",
    "Suchbegriff": "Search term",
    "Suche fehlgeschlagen": "Search failed",
    "Suche schließen": "Close search",
    "Suche …": "Searching…",
    "Text kopieren": "Copy text",
    "Tiere & Natur": "Animals & nature",
    "Tipps, falls keine Benachrichtigung ankommt": "Tips if no notification arrives",
    "Tippst du die Benachrichtigung an, öffnet sich <b>{link}</b> – dort, wo du die Chat-Karte benutzt.": "Tapping the notification opens <b>{link}</b> – where you use the chat card.",
    "Titel": "Title",
    "Trotzdem senden": "Send anyway",
    "Unbekannt": "Unknown",
    "Ungelesene Nachrichten, letzte Nachrichten und Schnellantwort.": "Unread messages, latest messages and quick reply.",
    "Upload fehlgeschlagen ({status})": "Upload failed ({status})",
    "Verlassen": "Leave",
    "Verlauf leeren": "Clear history",
    "Verlauf von „{name}“ leeren?": "Clear the history of “{name}”?",
    "Version der Chat-Karte": "Version of the chat card",
    "Version ohne Google-Dienste (F-Droid): Companion App → Server → „Dauerhafte Verbindung“ auf „Immer“.": "Version without Google services (F-Droid): Companion app → Server → set “Persistent connection” to “Always”.",
    "Verwaiste Dateien entfernen?": "Remove orphaned files?",
    "Video": "Video",
    "Weitere Optionen": "More options",
    "Weitergeleitet": "Forwarded",
    "Weiterleiten": "Forward",
    "Weiterleiten an …": "Forward to…",
    "Wichtig": "Important",
    "Wichtige Nachricht schreiben": "Write an important message",
    "Worum geht es in dieser Gruppe? (für alle Mitglieder sichtbar)": "What is this group about? (visible to all members)",
    "Wähle links einen Chat aus oder starte einen neuen.": "Choose a chat on the left or start a new one.",
    "Xiaomi, Huawei, Honor, Oppo, teils Samsung: „Autostart“ erlauben und die App von „Schlafende Apps“ ausnehmen.": "Xiaomi, Huawei, Honor, Oppo, some Samsung: allow “Autostart” and exclude the app from “Sleeping apps”.",
    "Zu den neuesten Nachrichten": "To the newest messages",
    "Zugriff verweigert": "access denied",
    "Zuhause & Alltag": "Home & everyday",
    "Zuletzt verwendet": "Recently used",
    "Zum Empfangen braucht das Handy keine Verbindung nach Hause – Home Assistant selbst muss aber Internet haben. Zum Antworten aus der Benachrichtigung unterwegs ist Fernzugriff nötig (z. B. Home Assistant Cloud).": "To receive notifications the phone needs no connection to home – but Home Assistant itself needs internet access. Replying from the notification while away needs remote access (e.g. Home Assistant Cloud).",
    "Zurück": "Back",
    "bearbeitet": "edited",
    "gehören zu keiner Nachricht mehr.": "no longer belong to any message.",
    "gelesen": "read",
    "heute": "today",
    "heute 1 Chat-Push": "1 chat push today",
    "heute {n} Chat-Pushs": "{n} chat pushes today",
    "in Karten öffnen": "open in maps",
    "kein aktueller Standort erhalten": "no current location received",
    "keine Standortdaten von der App": "no location data from the app",
    "nicht verfügbar": "not available",
    "nur über HTTPS möglich": "only possible over HTTPS",
    "online": "online",
    "seit {date}": "since {date}",
    "wird ermittelt …": "locating…",
    "z. B. /dashboard-chat/0 – leer lassen, um den Chat in einem Fenster zu öffnen": "e.g. /dashboard-chat/0 – leave empty to open the chat in a pop-up",
    "z. B. 600px oder 80vh": "e.g. 600px or 80vh",
    "zu groß (max. 100 MB)": "too large (max. 100 MB)",
    "zuletzt online am {date} um {time}": "last seen {date} at {time}",
    "zuletzt online gestern um {time}": "last seen yesterday at {time}",
    "zuletzt online heute um {time}": "last seen today at {time}",
    "{name} entfernen": "Remove {name}",
    "{name} hat die Gruppe verlassen": "{name} left the group",
    "{name} schreibt": "{name} is typing",
    "{name} schreibt …": "{name} is typing…",
    "{n} Anhänge": "{n} attachments",
    "{n} Dateien": "{n} files",
    "{n} Dateien – der Text wird mit der ersten gesendet": "{n} files – the text is sent with the first one",
    "{n} Min.": "{n} min",
    "{n} Nachrichten": "{n} messages",
    "{n} Sek.": "{n} s",
    "{n} Std.": "{n} h",
    "{n} Tage": "{n} days",
    "{n} Tagen": "{n} days",
    "{n} neu": "{n} new",
    "{n} online": "{n} online",
    "{n} ungelesen": "{n} unread",
    "{n} verwaiste Dateien": "{n} orphaned files",
    "Ältere Nachrichten in allen Chats löschen: älter als": "Delete older messages in all chats: older than",
    "Ältere Nachrichten werden geladen …": "Loading older messages…",
    "Öffnen": "Open",
    "„App-Aktivität pausieren, wenn nicht verwendet“ ausschalten.": "Turn off “Pause app activity if unused”.",
    "heute, {time}": "today, {time}",
    "morgen, {time}": "tomorrow, {time}",
    "Stummgeschaltet: immer": "Muted: always",
    "Stummgeschaltet bis {when}": "Muted until {when}",
    "Aus": "Off",
    "{start}–{end} Uhr": "{start}–{end}",
    "Vorgabe: {start}–{end} Uhr": "Default: {start}–{end}",
    "Vorgabe: aus": "Default: off",
    "gerade aktiv": "active now",
    "Täglich um {time} Uhr": "Daily at {time}",
    "In 1 Stunde": "In 1 hour",
    "Heute 18:00": "Today 6 pm",
    "Morgen 08:00": "Tomorrow 8 am",
    "Morgen 18:00": "Tomorrow 6 pm",
    "Montag 08:00": "Monday 8 am",
    "Datum und Uhrzeit": "Date and time",
    "{n} Mitglieder": "{n} members",
    "Angeheftet": "Pinned",
    "Erinnerung": "Reminder",
    "Zur Nachricht": "Go to message",
    "Umfrage beenden?": "End poll?",
    "Beenden": "End",
    "Danach kann niemand mehr abstimmen.": "After that, nobody can vote anymore.",
    "Nicht mehr anheften": "Unpin",
    "Anheften": "Pin",
    "Erinnere mich": "Remind me",
    "Als Termin übernehmen": "Add as event",
    "Nicht mehr angeheftet": "Unpinned",
    "Stummschaltung ändern": "Change mute",
    "Stummschalten": "Mute",
    "Geplante Nachrichten ({n})": "Scheduled messages ({n})",
    "Ruhezeiten": "Quiet hours",
    "Tagesübersicht": "Daily agenda",
    "Geplant & Erinnerungen": "Scheduled & reminders",
    "{n} ausstehend": "{n} pending",
    "Nichts geplant": "Nothing scheduled",
    "Umfrage": "Poll",
    "Später senden": "Send later",
    "Text jetzt schreiben, zu einer gewählten Zeit senden": "Write now, send at a chosen time",
    "„{name}“ stummschalten": "Mute “{name}”",
    "Keine Push-Benachrichtigungen für diesen Chat. Nachrichten kommen weiter an und zählen als ungelesen. Nachrichten mit höchster Priorität kommen trotzdem durch.": "No push notifications for this chat. Messages still arrive and count as unread. Messages with highest priority still come through.",
    "8 Stunden": "8 hours",
    "1 Woche": "1 week",
    "Immer": "Always",
    "Stummschaltung aufheben": "Unmute",
    "Stummschaltung aufgehoben": "Unmuted",
    "Chat stummgeschaltet": "Chat muted",
    "Angeheftet ({i}/{n})": "Pinned ({i}/{n})",
    "Mehrfachauswahl": "multiple choice",
    "anonym": "anonymous",
    "1 Person hat abgestimmt": "1 person voted",
    "{n} Personen haben abgestimmt": "{n} people voted",
    "Noch keine Stimmen": "No votes yet",
    "beendet": "ended",
    "endet {when}": "ends {when}",
    "Umfrage beenden": "End poll",
    "Umfrage erstellen": "Create poll",
    "Frage": "Question",
    "Mehrere Antworten erlauben": "Allow multiple answers",
    "Anonym": "Anonymous",
    "Man sieht nur die Anzahl der Stimmen, nicht wer wofür gestimmt hat.": "Only the number of votes is shown, not who voted for what.",
    "Automatisch beenden": "End automatically",
    "Erstellen": "Create",
    "Bitte mindestens 2 Antworten angeben": "Please enter at least 2 options",
    "Bitte Datum und Uhrzeit wählen": "Please choose a date and time",
    "Der Zeitpunkt liegt in der Vergangenheit": "That time is in the past",
    "An „{name}“": "To “{name}”",
    "Planen": "Schedule",
    "Geplant: {when}": "Scheduled: {when}",
    "Zur gewählten Zeit kommt eine Erinnerung in deinen Kanal „Home – Messages“ – auch während deiner Ruhezeit.": "At the chosen time a reminder arrives in your “Home – Messages” channel – even during your quiet hours.",
    "Erinnern": "Remind",
    "Erinnerung: {when}": "Reminder: {when}",
    "Erinnerung · {name}": "Reminder · {name}",
    "An {name}": "To {name}",
    "Jetzt senden": "Send now",
    "Nicht senden": "Don't send",
    "Geplante Nachrichten": "Scheduled messages",
    "Nichts geplant. Eine Nachricht planst du über das Uhr-Symbol unter dem Eingabefeld, eine Erinnerung über eine Nachricht → „Erinnere mich“.": "Nothing scheduled. Schedule a message with the clock icon below the input field, set a reminder from a message → “Remind me”.",
    "Entfernt": "Removed",
    "ausgeschaltet": "off",
    "In der Ruhezeit bekommst du keine Push-Benachrichtigungen, danach eine Zusammenfassung. Nachrichten mit höchster Priorität und deine Erinnerungen kommen immer durch.": "During quiet hours you get no push notifications, followed by one summary. Messages with highest priority and your reminders always come through.",
    "Vorgabe des Administrators": "Administrator's default",
    "Eigene Ruhezeit": "My own quiet hours",
    "Beginn": "Start",
    "Ende": "End",
    "Keine Ruhezeit": "No quiet hours",
    "Ruhezeiten gespeichert": "Quiet hours saved",
    "Jeden Morgen deine Termine des Tages als Nachricht in „Home – Messages“. An Tagen ohne Termine kommt je nach Einstellung des Administrators nichts.": "Every morning, your events of the day as a message in “Home – Messages”. On days without events, depending on the administrator's setting, nothing is sent.",
    "Tagesübersicht senden": "Send daily agenda",
    "Uhrzeit": "Time",
    "Kalender": "Calendars",
    "Keine Kalender gefunden.": "No calendars found.",
    "Bitte mindestens einen Kalender wählen": "Please choose at least one calendar",
    "Tagesübersicht gespeichert": "Daily agenda saved",
    "Der Familienplaner ist nicht erreichbar.": "The family planner is not available.",
    "Du darfst im Familienplaner keine Termine anlegen. Bitte wende dich an den Administrator.": "You are not allowed to create events in the family planner. Please contact the administrator.",
    "Datum": "Date",
    "Ganztägig": "All day",
    "Für wen?": "For whom?",
    "Im Familienplaner sind keine Personen angelegt.": "No people have been set up in the family planner.",
    "Die Nachricht wird als Notiz zum Termin übernommen.": "The message is added to the event as a note.",
    "Eintragen": "Add",
    "Bitte ein Datum wählen": "Please choose a date",
    "Bitte mindestens eine Person auswählen": "Please select at least one person",
    "Termin im Familienplaner eingetragen": "Event added to the family planner",
    "Haus": "Home",
    "Chat exportieren": "Export chat",
    "„/{name}“ ausführen?": "Run “/{name}”?",
    "Ausführen": "Run",
    "Dieser Befehl löst eine Aktion in Home Assistant aus.": "This command triggers an action in Home Assistant.",
    "Wichtige Nachricht": "Important message",
    "Nachricht": "Message",
    "Assist fragen, z. B. „Ist die Haustür zu?“": "Ask Assist, e.g. “Is the front door closed?”",
    "„{name}“ exportieren": "Export “{name}”",
    "Die Seite enthält alle Nachrichten, die du in diesem Chat siehst – mit verkleinerten Fotos. Über „Teilen“ oder „Drucken“ kannst du sie als PDF sichern.": "The page contains all messages you can see in this chat – with downsized photos. Use “Share” or “Print” to save it as a PDF.",
    "Bei langen Chats mit vielen Fotos dauert das Öffnen etwas. Der Link gilt 10 Minuten.": "Long chats with many photos take a moment to open. The link is valid for 10 minutes.",
    "Export öffnen": "Open export",
    "Erwähnen": "Mention",
    "Befehl": "Command",
    "Vollbild": "Fullscreen",
    "Chat im Vollbild auf dem Handy – die Leiste von Home Assistant bleibt bedienbar. Am besten allein auf einem eigenen Tab.": "Fullscreen chat on the phone – the Home Assistant header stays usable. Best on a view of its own.",
    "Schnellantworten": "Quick replies",
    "Vorlagen bearbeiten …": "Edit templates…",
    "Vorlage hinzufügen": "Add template",
    "Standard wiederherstellen": "Restore defaults",
    "Noch keine Vorlagen": "No templates yet",
    "Vorlage": "Template",
    "Bin unterwegs 🚗": "On my way 🚗",
    "Komme etwas später": "Running a bit late",
    "Bin gleich da": "Almost there",
    "Essen ist fertig! 😋": "Food's ready! 😋",
    "Ruf mich bitte an 📞": "Please call me 📞",
  };
  const L10N = {
    es: {
      "Schnellantworten": "Respuestas rápidas",
      "Vorlagen bearbeiten …": "Editar plantillas…",
      "Vorlage hinzufügen": "Añadir plantilla",
      "Standard wiederherstellen": "Restablecer valores predeterminados",
      "Noch keine Vorlagen": "Aún no hay plantillas",
      "Vorlage": "Plantilla",
      "Bin unterwegs 🚗": "Voy de camino 🚗",
      "Komme etwas später": "Llego un poco tarde",
      "Bin gleich da": "Ya casi llego",
      "Essen ist fertig! 😋": "¡La comida está lista! 😋",
      "Ruf mich bitte an 📞": "Llámame, por favor 📞",
      "Dateien hier ablegen": "Suelta los archivos aquí",
      "Ich": "Yo",
      " und ": " y ",
      "1 Anhang": "1 archivo adjunto",
      "1 Datei": "1 archivo",
      "1 Nachricht": "1 mensaje",
      "1 verwaiste Datei": "1 archivo huérfano",
      "<b>In {s} Sekunden</b> kommt eine Test-Benachrichtigung auf dein Gerät.": "<b>En {s} segundos</b> llegará una notificación de prueba a tu dispositivo.",
      "<b>In {s} Sekunden</b> kommt eine Test-Benachrichtigung auf {n} Geräte.": "<b>En {s} segundos</b> llegará una notificación de prueba a {n} dispositivos.",
      "<b>Kein Standort verfügbar.</b> Bitte prüfen:<br>• Ist auf dem Handy die Standortermittlung (GPS) eingeschaltet?<br>• Darf die Companion App den Standort verwenden – auch im Hintergrund? (In der App: Einstellungen → Companion App → Sensoren bzw. Standort)<br>• Ist dein Home-Assistant-Benutzer einer Person mit diesem Handy zugeordnet? (Einstellungen → Personen)": "<b>No hay ubicación disponible.</b> Comprueba:<br>• ¿Está activada la ubicación (GPS) en el móvil?<br>• ¿Puede la app Companion usar tu ubicación, también en segundo plano? (En la app: Ajustes → App Companion → Sensores o Ubicación)<br>• ¿Está tu usuario de Home Assistant asignado a una persona con este móvil? (Ajustes → Personas)",
      "Abbrechen": "Cancelar",
      "Abfrage fehlgeschlagen": "Error en la solicitud",
      "Achtung: Ein aktueller Standort war nicht verfügbar. Das ist der <b>letzte bekannte Standort von vor {age}</b>.": "Aviso: no había una ubicación actual. Esta es la <b>última ubicación conocida de hace {age}</b>.",
      "Akku: „Nicht eingeschränkt“ bzw. Akku-Optimierung für Home Assistant ausschalten.": "Batería: elige «Sin restricciones» o desactiva la optimización de batería para Home Assistant.",
      "Alle": "Todos",
      "Alle Bilder, Videos und Dateien in „{name}“ löschen?": "¿Eliminar todas las fotos, vídeos y archivos de «{name}»?",
      "Alle Nachrichten in „{name}“ löschen?": "¿Eliminar todos los mensajes de «{name}»?",
      "Alle Nachrichten löschen, die älter als {n} Tage sind?": "¿Eliminar todos los mensajes con más de {n} días?",
      "Alle bisherigen Nachrichten verschwinden nur bei dir. Die anderen sehen sie weiterhin, neue Nachrichten kommen ganz normal an.": "Todos los mensajes anteriores desaparecen solo para ti. Los demás los siguen viendo y los mensajes nuevos llegan como siempre.",
      "Alter in Tagen": "Antigüedad en días",
      "An {n} Chats weitergeleitet": "Reenviado a {n} chats",
      "Andere sehen, ob du gerade online bist und wann du zuletzt online warst. Schaltest du das aus, siehst du auch den Status der anderen nicht.": "Los demás ven si estás en línea y cuándo estuviste por última vez. Si lo desactivas, tampoco verás el estado de los demás.",
      "Anhang": "Archivo adjunto",
      "Anhängen": "Adjuntar",
      "Anhängen: Kamera, Fotos, Datei oder Standort": "Adjuntar: cámara, fotos, archivo o ubicación",
      "Antwort": "Respuesta",
      "Antwort an {name} …": "Responder a {name}…",
      "Antworten": "Responder",
      "Anzahl angezeigter Nachrichten": "Número de mensajes mostrados",
      "App nicht erreichbar": "app no accesible",
      "Audiodatei": "Archivo de audio",
      "Auf dem Handy bildschirmfüllend": "Pantalla completa en el móvil",
      "Automatisch (Sprache des Benutzerprofils)": "Automático (idioma del perfil de usuario)",
      "Bearbeiten": "Editar",
      "Benachrichtigungsdienst fehlt (Home Assistant neu starten)": "falta el servicio de notificación (reinicia Home Assistant)",
      "Beschreibung bearbeiten": "Editar descripción",
      "Beschreibung entfernt": "Descripción eliminada",
      "Beschreibung gespeichert": "Descripción guardada",
      "Beschreibung hinzufügen": "Añadir descripción",
      "Bild": "Imagen",
      "Bilder, Videos & Dateien": "Fotos, vídeos y archivos",
      "Bitte Gruppennamen eingeben": "Escribe un nombre para el grupo",
      "Bitte warten, das kann bis zu 25 Sekunden dauern …": "Espera, puede tardar hasta 25 segundos…",
      "Chat": "Chat",
      "Chat für beide löschen": "Eliminar el chat para ambos",
      "Chat löschen": "Eliminar chat",
      "Chat schließen": "Cerrar chat",
      "Chat starten": "Iniciar chat",
      "Chat und alle Nachrichten löschen?": "¿Eliminar el chat y todos los mensajes?",
      "Chat {name} öffnen": "Abrir el chat {name}",
      "Chat „{name}“ komplett löschen?": "¿Eliminar por completo el chat «{name}»?",
      "Chats durchsuchen": "Buscar chats",
      "Dashboard zum Öffnen (statt Fenster)": "Panel que se abre (en lugar de una ventana)",
      "Datei": "Archivo",
      "Dateien": "Archivos",
      "Dein Benutzer ist keiner Person zugeordnet": "tu usuario no está asignado a una persona",
      "Dein persönlicher Kanal: Hier schickt Home Assistant Meldungen aus Automationen, die nur für dich bestimmt sind. Niemand sonst sieht diesen Chat.": "Tu canal personal: aquí Home Assistant envía mensajes de automatizaciones que son solo para ti. Nadie más ve este chat.",
      "Deine Geräte können zurzeit keine Push empfangen. Öffne die Companion App einmal, erlaube Benachrichtigungen und starte Home Assistant ggf. neu.": "Tus dispositivos no pueden recibir notificaciones push en este momento. Abre la app Companion una vez, permite las notificaciones y, si es necesario, reinicia Home Assistant.",
      "Der Chat wird für euch beide gelöscht.": "El chat se eliminará para los dos.",
      "Der Name ist dein Anzeigename aus deinem Home-Assistant-Profil (unten links auf deinen Namen tippen).": "El nombre es el nombre visible de tu perfil de Home Assistant (toca tu nombre abajo a la izquierda).",
      "Der Standort ist ungenau (±{acc} m).": "La ubicación es imprecisa (±{acc} m).",
      "Die App darf im Hintergrund bleiben; Wegwischen schadet nicht – die Push kommt von Apple.": "La app puede quedarse en segundo plano; cerrarla deslizándola no es un problema: el push viene de Apple.",
      "Die App nie mit „Beenden erzwingen“ stoppen – danach kommen keine Pushs, bis sie wieder geöffnet wurde.": "No detengas nunca la app con «Forzar detención»: después no llegan notificaciones hasta que se vuelva a abrir.",
      "Die Integration „HA Chat“ ist noch nicht eingerichtet (Einstellungen → Geräte & Dienste).": "La integración «HA Chat» aún no está configurada (Ajustes → Dispositivos y servicios).",
      "Die Nachricht verschwindet nur bei dir. Alle anderen sehen sie weiterhin.": "El mensaje desaparece solo para ti. Los demás lo siguen viendo.",
      "Die kostenlose Push-Zustellung von Home Assistant erlaubt 500 Benachrichtigungen pro Gerät und Tag – für alle Automationen zusammen. Kurz hintereinander geschriebene Nachrichten fasst HA Chat zu einer Push zusammen. Ab 350 Chat-Pushs an einem Tag wird gedrosselt (höchstens eine je Chat alle 10 Minuten, Nachrichten mit höchster Priorität ausgenommen), damit z. B. Alarm-Meldungen nicht ausfallen.": "El servicio push gratuito de Home Assistant permite 500 notificaciones por dispositivo y día, para todas las automatizaciones juntas. HA Chat agrupa en un solo push los mensajes escritos seguidos. A partir de 350 push de chat al día limita (como mucho uno por chat cada 10 minutos, salvo los de máxima prioridad) para que, por ejemplo, no se pierdan los avisos de alarma.",
      "Dienst fehlt – Home Assistant neu starten": "falta el servicio: reinicia Home Assistant",
      "Diese Dateien gehören zu keiner Nachricht mehr (z. B. abgebrochene Uploads).": "Estos archivos ya no pertenecen a ningún mensaje (p. ej. subidas canceladas).",
      "Diese Nachricht wurde gelöscht": "Este mensaje se eliminó",
      "Dieses Bildformat kann hier nicht gelesen werden. Bitte ein JPEG- oder PNG-Bild wählen.": "Este formato de imagen no se puede leer aquí. Elige una imagen JPEG o PNG.",
      "Direktchat": "Chat directo",
      "Direktnachricht": "Mensaje directo",
      "Dort „Zeitkritische Mitteilungen“ erlauben – nötig, damit Nachrichten mit <b>höchster Priorität</b> auch im Fokus- bzw. „Nicht stören“-Modus durchkommen.": "Permite allí las «Notificaciones urgentes»: así los mensajes con <b>máxima prioridad</b> llegan también en modo Concentración / No molestar.",
      "Du": "Tú",
      "Du bist für den Chat nicht freigeschaltet.": "No tienes acceso al chat.",
      "Du bist für den Chat nicht freigeschaltet. Ein Administrator kann dich unter Einstellungen → Geräte & Dienste → HA Chat → Konfigurieren hinzufügen.": "No tienes acceso al chat. Un administrador puede añadirte en Ajustes → Dispositivos y servicios → HA Chat → Configurar.",
      "Ein genauerer Standort kann noch kommen …": "Puede que aún llegue una ubicación más precisa…",
      "Einstellungen → Apps → Home Assistant → Benachrichtigungen: erlauben; Kategorie „Chat“ auf „Ton und Pop-up“.": "Ajustes → Aplicaciones → Home Assistant → Notificaciones: permitir; categoría «Chat» en «Sonido y ventana emergente».",
      "Einstellungen → Mitteilungen → Home Assistant: „Mitteilungen erlauben“, Sperrbildschirm, Banner und Töne einschalten.": "Ajustes → Notificaciones → Home Assistant: activa «Permitir notificaciones», Pantalla bloqueada, Avisos y Sonidos.",
      "Emoji": "Emoji",
      "Emoji einfügen": "Insertar emoji",
      "Entfernen": "Quitar",
      "Erledigt": "Hecho",
      "Erledigt – {what} entfernt": "Hecho: {what} eliminado",
      "Erreichbarkeit": "Recepción",
      "Erreichbarkeit testen": "Probar la recepción",
      "Ersteller": "creador",
      "Es werden die 80 neuesten Treffer angezeigt – Suchbegriff genauer fassen.": "Se muestran los 80 resultados más recientes; prueba con un término más concreto.",
      "Essen & Trinken": "Comida y bebida",
      "Fokus-Modi (Einstellungen → Fokus): bei Home Assistant „Zeitkritische Mitteilungen“ zulassen. Normale Chat-Nachrichten halten sich an den Fokus.": "Modos de concentración (Ajustes → Concentración): permite «Notificaciones urgentes» para Home Assistant. Los mensajes normales del chat respetan la concentración.",
      "Foto": "Foto",
      "Foto aufnehmen": "Hacer foto",
      "Fotos & Videos aus der Galerie": "Fotos y vídeos de la galería",
      "Für Dringendes: kommt auch bei „Nicht stören“ an": "Para lo urgente: llega también con No molestar",
      "Für alle Mitglieder, mit allen Nachrichten und Dateien.": "Para todos los miembros, con todos los mensajes y archivos.",
      "Für alle Mitglieder, mitsamt Anhängen. Der Chat selbst bleibt bestehen.": "Para todos los miembros, incluidos los adjuntos. El chat se mantiene.",
      "Für alle Mitglieder. Textnachrichten bleiben erhalten. Das lässt sich nicht rückgängig machen.": "Para todos los miembros. Los mensajes de texto se conservan. No se puede deshacer.",
      "Für alle löschen": "Eliminar para todos",
      "Für deinen Benutzer ist kein Smartphone mit der <b>Home Assistant Companion App</b> angemeldet. Installiere die App und melde dich mit deinem Benutzer an – dann bekommst du Chat-Nachrichten als Push.": "Ningún móvil con la <b>app Companion de Home Assistant</b> ha iniciado sesión con tu usuario. Instala la app e inicia sesión con tu usuario: así recibirás los mensajes del chat como notificaciones push.",
      "Für mich löschen": "Eliminar para mí",
      "GPS dieses Geräts": "GPS de este dispositivo",
      "Gelesen": "Leído",
      "Gelesen ({n})": "Leído ({n})",
      "Gelöschte Nachricht": "Mensaje eliminado",
      "Gemeinsamer Kanal aller {n} Chat-Benutzer. Hier schreibt auch Home Assistant selbst (z. B. Meldungen aus Automationen).": "Canal común de los {n} usuarios del chat. Home Assistant también escribe aquí (p. ej. mensajes de automatizaciones).",
      "Gesamt": "Total",
      "Gesendet": "Enviado",
      "Gesichter": "Caras",
      "Gesten & Menschen": "Gestos y personas",
      "Gestern": "Ayer",
      "Gruppe": "Grupo",
      "Gruppe für alle löschen?": "¿Eliminar el grupo para todos?",
      "Gruppe löschen": "Eliminar grupo",
      "Gruppe umbenennen": "Renombrar grupo",
      "Gruppe verlassen": "Salir del grupo",
      "Gruppe verlassen?": "¿Salir del grupo?",
      "Gruppe · {n} Mitglieder": "Grupo · {n} miembros",
      "Gruppenbeschreibung": "Descripción del grupo",
      "Gruppenbild entfernen": "Quitar la foto del grupo",
      "Gruppenbild festlegen": "Poner foto del grupo",
      "Gruppenbild gespeichert": "Foto del grupo guardada",
      "Gruppenbild ändern": "Cambiar la foto del grupo",
      "Gruppeninfo": "Información del grupo",
      "Gruppeninfo: Bild, Name & Beschreibung": "Información del grupo: foto, nombre y descripción",
      "Gruppenname (bei mehreren Personen)": "Nombre del grupo (para varias personas)",
      "HA Chat ist noch nicht eingerichtet.": "HA Chat aún no está configurado.",
      "Herunterladen": "Descargar",
      "Herzen & Symbole": "Corazones y símbolos",
      "Heute": "Hoy",
      "Hinzufügen": "Añadir",
      "Häufig": "Frecuentes",
      "Höchste Priorität": "Máxima prioridad",
      "Höchste Priorität ausschalten": "Desactivar la máxima prioridad",
      "Höchstens 10 Chats": "Como máximo 10 chats",
      "Höchstens 10 Dateien auf einmal": "Como máximo 10 archivos a la vez",
      "Höhe auf PC/Tablet": "Altura en PC/tableta",
      "Im Chat zeigen": "Mostrar en el chat",
      "In allen Chats": "En todos los chats",
      "In allen Chats und für alle Benutzer, mitsamt Anhängen.": "En todos los chats y para todos los usuarios, incluidos los adjuntos.",
      "In allen Nachrichten nach „{q}“ suchen": "Buscar «{q}» en todos los mensajes",
      "In diesem Chat suchen": "Buscar en este chat",
      "In „{name}“": "En «{name}»",
      "Info": "Información",
      "Info: gelesen von …": "Información: leído por…",
      "Jeder kann seine Erreichbarkeit unter Profil → „Erreichbarkeit testen“ selbst prüfen.": "Cada uno puede comprobar su recepción en Perfil → «Probar la recepción».",
      "Kanal": "Canal",
      "Karte {card} ≠ Integration {server} · neu laden": "Tarjeta {card} ≠ integración {server} · recargar",
      "Kategorie „Chat – Wichtig“ (erscheint nach der ersten Nachricht mit höchster Priorität): „Nicht stören ignorieren“ erlauben.": "Categoría «Chat – Importante» (aparece tras el primer mensaje con máxima prioridad): permite «Ignorar No molestar».",
      "Kein Smartphone mit der Companion App – bekommt keine Push-Nachrichten": "Ningún móvil con la app Companion: no recibe notificaciones push",
      "Keine Chats mit diesem Namen": "No hay chats con este nombre",
      "Keine Nachrichten mit „{q}“ gefunden.": "No se encontraron mensajes para «{q}».",
      "Keine neuen Nachrichten": "No hay mensajes nuevos",
      "Keine weiteren berechtigten Personen vorhanden.": "No hay más personas con acceso.",
      "Kommt bei den Empfängern auch durch „Nicht stören“ bzw. den Fokus-Modus (wenn erlaubt). Gilt für die nächste Nachricht.": "Llega también con el modo No molestar / Concentración de los destinatarios (si está permitido). Se aplica al siguiente mensaje.",
      "Kompakt": "Compacta",
      "Kontaktinfo": "Info. de contacto",
      "Lade Nachrichten …": "Cargando mensajes…",
      "Lade …": "Cargando…",
      "Laden fehlgeschlagen": "Error al cargar",
      "Leeren": "Vaciar",
      "Links": "Enlaces",
      "Löschen": "Eliminar",
      "Medien": "Medios",
      "Medien löschen": "Eliminar medios",
      "Medien, Dateien & Links": "Medios, archivos y enlaces",
      "Mehr laden": "Cargar más",
      "Mein Profil": "Mi perfil",
      "Mindestens 2 Zeichen eingeben. Gesucht wird in Texten und Dateinamen.": "Escribe al menos 2 caracteres. Se buscan textos y nombres de archivo.",
      "Mit höchster Priorität senden": "Enviar con máxima prioridad",
      "Mitglieder": "Miembros",
      "Mitglieder ({n})": "Miembros ({n})",
      "Mitglieder hinzufügen": "Añadir miembros",
      "Nachricht bearbeiten": "Editar mensaje",
      "Nachricht für alle löschen?": "¿Eliminar el mensaje para todos?",
      "Nachricht gelöscht": "Mensaje eliminado",
      "Nachricht schreiben": "Escribe un mensaje",
      "Nachrichten (Datenbank)": "Mensajes (base de datos)",
      "Nachrichten durchsuchen": "Buscar mensajes",
      "Nachrichten werden automatisch nach {n} Tagen gelöscht (änderbar unter Einstellungen → Geräte & Dienste → HA Chat → Konfigurieren).": "Los mensajes se eliminan automáticamente después de {n} días (se puede cambiar en Ajustes → Dispositivos y servicios → HA Chat → Configurar).",
      "Nachrichteninfo": "Info. del mensaje",
      "Neuer Chat": "Nuevo chat",
      "Neuere Nachrichten werden geladen …": "Cargando mensajes más recientes…",
      "Noch keine Chats – starte mit +": "Aún no hay chats: empieza con +",
      "Noch keine Chats.": "Aún no hay chats.",
      "Noch keine Dateien": "Aún no hay archivos",
      "Noch keine Fotos oder Videos": "Aún no hay fotos ni vídeos",
      "Noch keine Gruppenbeschreibung": "Aún no hay descripción del grupo",
      "Noch keine Links": "Aún no hay enlaces",
      "Noch keine Nachrichten": "Aún no hay mensajes",
      "Noch nicht gelesen ({n})": "Aún no leído ({n})",
      "Noch von niemandem": "Nadie todavía",
      "Nur für Administratoren": "Solo para administradores",
      "Nur für dich löschen?": "¿Eliminar solo para ti?",
      "Online-Status ist verborgen": "El estado en línea está oculto",
      "Online-Status wird angezeigt": "El estado en línea se muestra",
      "Online-Status zeigen": "Mostrar el estado en línea",
      "Optional: Text dazu schreiben": "Opcional: añade un texto",
      "Originalqualität (nicht verkleinern)": "Calidad original (sin reducir)",
      "Platzbedarf je Chat": "Espacio ocupado por chat",
      "Privater Chat für berechtigte Benutzer (WhatsApp-ähnlich).": "Chat privado para usuarios autorizados (como WhatsApp).",
      "Profil- & Gruppenbilder": "Fotos de perfil y de grupo",
      "Profilbild entfernen": "Quitar la foto de perfil",
      "Profilbild festlegen": "Poner foto de perfil",
      "Profilbild ändern": "Cambiar la foto de perfil",
      "Push bereit": "push listo",
      "Push nicht eingerichtet": "push sin configurar",
      "Reaktion": "Reacción",
      "Reaktionen": "Reacciones",
      "Reaktionen anzeigen": "Mostrar reacciones",
      "Schließen": "Cerrar",
      "Schnell antworten an {name}": "Respuesta rápida a {name}",
      "Seite bzw. App neu laden": "Recarga la página o la app",
      "Sende … (noch {n})": "Enviando… (quedan {n})",
      "Senden": "Enviar",
      "Speicher": "Almacenamiento",
      "Speicher & Geräte": "Almacenamiento y dispositivos",
      "Speicher & Geräte (Admin)": "Almacenamiento y dispositivos (admin)",
      "Speichern": "Guardar",
      "Sperre jetzt das Display oder wechsle in eine andere App – so prüfst du, ob Nachrichten auch bei geschlossener App ankommen.": "Bloquea ahora la pantalla o cambia a otra app: así se comprueba que los mensajes llegan también con la app cerrada.",
      "Sprache": "Idioma",
      "Stand vor {age}": "hace {age}",
      "Standort": "Ubicación",
      "Standort in Karten-App öffnen": "Abrir la ubicación en la app de mapas",
      "Standort senden": "Enviar ubicación",
      "Standort wird bei der Companion App angefragt …": "solicitando la ubicación a la app Companion…",
      "Suchbegriff": "Término de búsqueda",
      "Suche fehlgeschlagen": "Error en la búsqueda",
      "Suche schließen": "Cerrar la búsqueda",
      "Suche …": "Buscando…",
      "Text kopieren": "Copiar texto",
      "Tiere & Natur": "Animales y naturaleza",
      "Tipps, falls keine Benachrichtigung ankommt": "Consejos si no llega ninguna notificación",
      "Tippst du die Benachrichtigung an, öffnet sich <b>{link}</b> – dort, wo du die Chat-Karte benutzt.": "Al tocar la notificación se abre <b>{link}</b>, donde usas la tarjeta del chat.",
      "Titel": "Título",
      "Trotzdem senden": "Enviar de todos modos",
      "Unbekannt": "Desconocido",
      "Ungelesene Nachrichten, letzte Nachrichten und Schnellantwort.": "Mensajes sin leer, últimos mensajes y respuesta rápida.",
      "Upload fehlgeschlagen ({status})": "Error al subir ({status})",
      "Verlassen": "Salir",
      "Verlauf leeren": "Vaciar el historial",
      "Verlauf von „{name}“ leeren?": "¿Vaciar el historial de «{name}»?",
      "Version der Chat-Karte": "Versión de la tarjeta del chat",
      "Version ohne Google-Dienste (F-Droid): Companion App → Server → „Dauerhafte Verbindung“ auf „Immer“.": "Versión sin servicios de Google (F-Droid): app Companion → Servidor → «Conexión persistente» en «Siempre».",
      "Verwaiste Dateien entfernen?": "¿Eliminar los archivos huérfanos?",
      "Video": "Vídeo",
      "Weitere Optionen": "Más opciones",
      "Weitergeleitet": "Reenviado",
      "Weiterleiten": "Reenviar",
      "Weiterleiten an …": "Reenviar a…",
      "Wichtig": "Importante",
      "Wichtige Nachricht schreiben": "Escribe un mensaje importante",
      "Worum geht es in dieser Gruppe? (für alle Mitglieder sichtbar)": "¿De qué trata este grupo? (visible para todos los miembros)",
      "Wähle links einen Chat aus oder starte einen neuen.": "Elige un chat a la izquierda o empieza uno nuevo.",
      "Xiaomi, Huawei, Honor, Oppo, teils Samsung: „Autostart“ erlauben und die App von „Schlafende Apps“ ausnehmen.": "Xiaomi, Huawei, Honor, Oppo, algunos Samsung: permite el «Inicio automático» y excluye la app de las «Aplicaciones en suspensión».",
      "Zu den neuesten Nachrichten": "Ir a los mensajes más recientes",
      "Zugriff verweigert": "acceso denegado",
      "Zuhause & Alltag": "Hogar y día a día",
      "Zuletzt verwendet": "Usados recientemente",
      "Zum Empfangen braucht das Handy keine Verbindung nach Hause – Home Assistant selbst muss aber Internet haben. Zum Antworten aus der Benachrichtigung unterwegs ist Fernzugriff nötig (z. B. Home Assistant Cloud).": "Para recibir notificaciones el móvil no necesita conexión con casa, pero Home Assistant sí necesita acceso a internet. Para responder desde la notificación fuera de casa hace falta acceso remoto (p. ej. Home Assistant Cloud).",
      "Zurück": "Atrás",
      "bearbeitet": "editado",
      "gehören zu keiner Nachricht mehr.": "ya no pertenecen a ningún mensaje.",
      "gelesen": "leído",
      "heute": "hoy",
      "heute 1 Chat-Push": "1 push del chat hoy",
      "heute {n} Chat-Pushs": "{n} push del chat hoy",
      "in Karten öffnen": "abrir en mapas",
      "kein aktueller Standort erhalten": "no se recibió ninguna ubicación actual",
      "keine Standortdaten von der App": "la app no envía datos de ubicación",
      "nicht verfügbar": "no disponible",
      "nur über HTTPS möglich": "solo es posible con HTTPS",
      "online": "en línea",
      "seit {date}": "desde {date}",
      "wird ermittelt …": "localizando…",
      "z. B. /dashboard-chat/0 – leer lassen, um den Chat in einem Fenster zu öffnen": "p. ej. /dashboard-chat/0; déjalo vacío para abrir el chat en una ventana",
      "z. B. 600px oder 80vh": "p. ej. 600px u 80vh",
      "zu groß (max. 100 MB)": "demasiado grande (máx. 100 MB)",
      "zuletzt online am {date} um {time}": "última vez el {date} a las {time}",
      "zuletzt online gestern um {time}": "última vez ayer a las {time}",
      "zuletzt online heute um {time}": "última vez hoy a las {time}",
      "{name} entfernen": "Quitar a {name}",
      "{name} hat die Gruppe verlassen": "{name} ha salido del grupo",
      "{name} schreibt": "{name} está escribiendo",
      "{name} schreibt …": "{name} está escribiendo…",
      "{n} Anhänge": "{n} archivos adjuntos",
      "{n} Dateien": "{n} archivos",
      "{n} Dateien – der Text wird mit der ersten gesendet": "{n} archivos: el texto se envía con el primero",
      "{n} Min.": "{n} min",
      "{n} Nachrichten": "{n} mensajes",
      "{n} Sek.": "{n} s",
      "{n} Std.": "{n} h",
      "{n} Tage": "{n} días",
      "{n} Tagen": "{n} días",
      "{n} neu": "{n} nuevos",
      "{n} online": "{n} en línea",
      "{n} ungelesen": "{n} sin leer",
      "{n} verwaiste Dateien": "{n} archivos huérfanos",
      "Ältere Nachrichten in allen Chats löschen: älter als": "Eliminar los mensajes antiguos de todos los chats: con más de",
      "Ältere Nachrichten werden geladen …": "Cargando mensajes anteriores…",
      "Öffnen": "Abrir",
      "„App-Aktivität pausieren, wenn nicht verwendet“ ausschalten.": "Desactiva «Pausar la actividad de la app si no se usa».",
      "heute, {time}": "hoy, {time}",
      "morgen, {time}": "mañana, {time}",
      "Stummgeschaltet: immer": "Silenciado: siempre",
      "Stummgeschaltet bis {when}": "Silenciado hasta {when}",
      "Aus": "Desactivado",
      "{start}–{end} Uhr": "{start}–{end}",
      "Vorgabe: {start}–{end} Uhr": "Predeterminado: {start}–{end}",
      "Vorgabe: aus": "Predeterminado: desactivado",
      "gerade aktiv": "activo ahora",
      "Täglich um {time} Uhr": "Cada día a las {time}",
      "In 1 Stunde": "En 1 hora",
      "Heute 18:00": "Hoy 18:00",
      "Morgen 08:00": "Mañana 08:00",
      "Morgen 18:00": "Mañana 18:00",
      "Montag 08:00": "Lunes 08:00",
      "Datum und Uhrzeit": "Fecha y hora",
      "{n} Mitglieder": "{n} miembros",
      "Angeheftet": "Fijado",
      "Erinnerung": "Recordatorio",
      "Zur Nachricht": "Ir al mensaje",
      "Umfrage beenden?": "¿Cerrar la encuesta?",
      "Beenden": "Cerrar",
      "Danach kann niemand mehr abstimmen.": "Después nadie podrá votar.",
      "Nicht mehr anheften": "Dejar de fijar",
      "Anheften": "Fijar",
      "Erinnere mich": "Recuérdamelo",
      "Als Termin übernehmen": "Añadir como evento",
      "Nicht mehr angeheftet": "Ya no está fijado",
      "Stummschaltung ändern": "Cambiar silencio",
      "Stummschalten": "Silenciar",
      "Geplante Nachrichten ({n})": "Mensajes programados ({n})",
      "Ruhezeiten": "Horas de silencio",
      "Tagesübersicht": "Resumen del día",
      "Geplant & Erinnerungen": "Programados y recordatorios",
      "{n} ausstehend": "{n} pendientes",
      "Nichts geplant": "Nada programado",
      "Umfrage": "Encuesta",
      "Später senden": "Enviar más tarde",
      "Text jetzt schreiben, zu einer gewählten Zeit senden": "Escribe ahora, envía a la hora elegida",
      "„{name}“ stummschalten": "Silenciar «{name}»",
      "Keine Push-Benachrichtigungen für diesen Chat. Nachrichten kommen weiter an und zählen als ungelesen. Nachrichten mit höchster Priorität kommen trotzdem durch.": "Sin notificaciones push para este chat. Los mensajes siguen llegando y cuentan como no leídos. Los mensajes con máxima prioridad llegan igualmente.",
      "8 Stunden": "8 horas",
      "1 Woche": "1 semana",
      "Immer": "Siempre",
      "Stummschaltung aufheben": "Dejar de silenciar",
      "Stummschaltung aufgehoben": "Ya no está silenciado",
      "Chat stummgeschaltet": "Chat silenciado",
      "Angeheftet ({i}/{n})": "Fijado ({i}/{n})",
      "Mehrfachauswahl": "selección múltiple",
      "anonym": "anónima",
      "1 Person hat abgestimmt": "1 persona ha votado",
      "{n} Personen haben abgestimmt": "{n} personas han votado",
      "Noch keine Stimmen": "Aún no hay votos",
      "beendet": "cerrada",
      "endet {when}": "termina {when}",
      "Umfrage beenden": "Cerrar la encuesta",
      "Umfrage erstellen": "Crear encuesta",
      "Frage": "Pregunta",
      "Mehrere Antworten erlauben": "Permitir varias respuestas",
      "Anonym": "Anónima",
      "Man sieht nur die Anzahl der Stimmen, nicht wer wofür gestimmt hat.": "Solo se muestra el número de votos, no quién votó qué.",
      "Automatisch beenden": "Cerrar automáticamente",
      "Erstellen": "Crear",
      "Bitte mindestens 2 Antworten angeben": "Indica al menos 2 respuestas",
      "Bitte Datum und Uhrzeit wählen": "Elige fecha y hora",
      "Der Zeitpunkt liegt in der Vergangenheit": "Esa hora ya ha pasado",
      "An „{name}“": "Para «{name}»",
      "Planen": "Programar",
      "Geplant: {when}": "Programado: {when}",
      "Zur gewählten Zeit kommt eine Erinnerung in deinen Kanal „Home – Messages“ – auch während deiner Ruhezeit.": "A la hora elegida llega un recordatorio a tu canal «Home – Messages», incluso durante tus horas de silencio.",
      "Erinnern": "Recordar",
      "Erinnerung: {when}": "Recordatorio: {when}",
      "Erinnerung · {name}": "Recordatorio · {name}",
      "An {name}": "Para {name}",
      "Jetzt senden": "Enviar ahora",
      "Nicht senden": "No enviar",
      "Geplante Nachrichten": "Mensajes programados",
      "Nichts geplant. Eine Nachricht planst du über das Uhr-Symbol unter dem Eingabefeld, eine Erinnerung über eine Nachricht → „Erinnere mich“.": "Nada programado. Programa un mensaje con el icono del reloj bajo el campo de texto y un recordatorio desde un mensaje → «Recuérdamelo».",
      "Entfernt": "Eliminado",
      "ausgeschaltet": "desactivado",
      "In der Ruhezeit bekommst du keine Push-Benachrichtigungen, danach eine Zusammenfassung. Nachrichten mit höchster Priorität und deine Erinnerungen kommen immer durch.": "Durante las horas de silencio no recibes notificaciones push; después, un resumen. Los mensajes con máxima prioridad y tus recordatorios llegan siempre.",
      "Vorgabe des Administrators": "Predeterminado del administrador",
      "Eigene Ruhezeit": "Mis propias horas de silencio",
      "Beginn": "Inicio",
      "Ende": "Fin",
      "Keine Ruhezeit": "Sin horas de silencio",
      "Ruhezeiten gespeichert": "Horas de silencio guardadas",
      "Jeden Morgen deine Termine des Tages als Nachricht in „Home – Messages“. An Tagen ohne Termine kommt je nach Einstellung des Administrators nichts.": "Cada mañana, tus eventos del día como mensaje en «Home – Messages». Los días sin eventos, según la configuración del administrador, no se envía nada.",
      "Tagesübersicht senden": "Enviar resumen del día",
      "Uhrzeit": "Hora",
      "Kalender": "Calendarios",
      "Keine Kalender gefunden.": "No se encontraron calendarios.",
      "Bitte mindestens einen Kalender wählen": "Elige al menos un calendario",
      "Tagesübersicht gespeichert": "Resumen del día guardado",
      "Der Familienplaner ist nicht erreichbar.": "El planificador familiar no está disponible.",
      "Du darfst im Familienplaner keine Termine anlegen. Bitte wende dich an den Administrator.": "No puedes crear eventos en el planificador familiar. Ponte en contacto con el administrador.",
      "Datum": "Fecha",
      "Ganztägig": "Todo el día",
      "Für wen?": "¿Para quién?",
      "Im Familienplaner sind keine Personen angelegt.": "No hay personas configuradas en el planificador familiar.",
      "Die Nachricht wird als Notiz zum Termin übernommen.": "El mensaje se añade al evento como nota.",
      "Eintragen": "Añadir",
      "Bitte ein Datum wählen": "Elige una fecha",
      "Bitte mindestens eine Person auswählen": "Selecciona al menos una persona",
      "Termin im Familienplaner eingetragen": "Evento añadido al planificador familiar",
      "Haus": "Casa",
      "Chat exportieren": "Exportar chat",
      "„/{name}“ ausführen?": "¿Ejecutar «/{name}»?",
      "Ausführen": "Ejecutar",
      "Dieser Befehl löst eine Aktion in Home Assistant aus.": "Este comando ejecuta una acción en Home Assistant.",
      "Wichtige Nachricht": "Mensaje importante",
      "Nachricht": "Mensaje",
      "Assist fragen, z. B. „Ist die Haustür zu?“": "Preguntar a Assist, p. ej. «¿Está cerrada la puerta?»",
      "„{name}“ exportieren": "Exportar «{name}»",
      "Die Seite enthält alle Nachrichten, die du in diesem Chat siehst – mit verkleinerten Fotos. Über „Teilen“ oder „Drucken“ kannst du sie als PDF sichern.": "La página contiene todos los mensajes que ves en este chat, con las fotos reducidas. Con «Compartir» o «Imprimir» puedes guardarla como PDF.",
      "Bei langen Chats mit vielen Fotos dauert das Öffnen etwas. Der Link gilt 10 Minuten.": "Los chats largos con muchas fotos tardan un poco en abrirse. El enlace es válido durante 10 minutos.",
      "Export öffnen": "Abrir exportación",
      "Erwähnen": "Mencionar",
      "Befehl": "Comando",
      "Vollbild": "Pantalla completa",
      "Chat im Vollbild auf dem Handy – die Leiste von Home Assistant bleibt bedienbar. Am besten allein auf einem eigenen Tab.": "Chat a pantalla completa en el móvil; la barra de Home Assistant sigue disponible. Lo ideal es usarlo solo en una vista propia."
    },
    fr: {
      "Schnellantworten": "Réponses rapides",
      "Vorlagen bearbeiten …": "Modifier les modèles…",
      "Vorlage hinzufügen": "Ajouter un modèle",
      "Standard wiederherstellen": "Rétablir les valeurs par défaut",
      "Noch keine Vorlagen": "Aucun modèle pour l'instant",
      "Vorlage": "Modèle",
      "Bin unterwegs 🚗": "Je suis en route 🚗",
      "Komme etwas später": "J'arrive un peu plus tard",
      "Bin gleich da": "J'arrive tout de suite",
      "Essen ist fertig! 😋": "À table ! 😋",
      "Ruf mich bitte an 📞": "Appelle-moi, s'il te plaît 📞",
      "Dateien hier ablegen": "Déposez les fichiers ici",
      "Ich": "Moi",
      " und ": " et ",
      "1 Anhang": "1 pièce jointe",
      "1 Datei": "1 fichier",
      "1 Nachricht": "1 message",
      "1 verwaiste Datei": "1 fichier orphelin",
      "<b>In {s} Sekunden</b> kommt eine Test-Benachrichtigung auf dein Gerät.": "<b>Dans {s} secondes</b>, une notification de test arrivera sur votre appareil.",
      "<b>In {s} Sekunden</b> kommt eine Test-Benachrichtigung auf {n} Geräte.": "<b>Dans {s} secondes</b>, une notification de test arrivera sur {n} appareils.",
      "<b>Kein Standort verfügbar.</b> Bitte prüfen:<br>• Ist auf dem Handy die Standortermittlung (GPS) eingeschaltet?<br>• Darf die Companion App den Standort verwenden – auch im Hintergrund? (In der App: Einstellungen → Companion App → Sensoren bzw. Standort)<br>• Ist dein Home-Assistant-Benutzer einer Person mit diesem Handy zugeordnet? (Einstellungen → Personen)": "<b>Aucune position disponible.</b> Vérifiez :<br>• La localisation (GPS) est-elle activée sur le téléphone ?<br>• L'application Companion peut-elle utiliser votre position, aussi en arrière-plan ? (Dans l'app : Paramètres → Application Companion → Capteurs ou Localisation)<br>• Votre utilisateur Home Assistant est-il associé à une personne avec ce téléphone ? (Paramètres → Personnes)",
      "Abbrechen": "Annuler",
      "Abfrage fehlgeschlagen": "La demande a échoué",
      "Achtung: Ein aktueller Standort war nicht verfügbar. Das ist der <b>letzte bekannte Standort von vor {age}</b>.": "Remarque : aucune position actuelle n'était disponible. Voici la <b>dernière position connue, il y a {age}</b>.",
      "Akku: „Nicht eingeschränkt“ bzw. Akku-Optimierung für Home Assistant ausschalten.": "Batterie : choisissez « Non restreinte » ou désactivez l'optimisation de la batterie pour Home Assistant.",
      "Alle": "Tous",
      "Alle Bilder, Videos und Dateien in „{name}“ löschen?": "Supprimer toutes les photos, vidéos et fichiers de « {name} » ?",
      "Alle Nachrichten in „{name}“ löschen?": "Supprimer tous les messages de « {name} » ?",
      "Alle Nachrichten löschen, die älter als {n} Tage sind?": "Supprimer tous les messages de plus de {n} jours ?",
      "Alle bisherigen Nachrichten verschwinden nur bei dir. Die anderen sehen sie weiterhin, neue Nachrichten kommen ganz normal an.": "Tous les messages précédents disparaissent uniquement pour vous. Les autres les voient toujours et les nouveaux messages arrivent normalement.",
      "Alter in Tagen": "Ancienneté en jours",
      "An {n} Chats weitergeleitet": "Transféré à {n} discussions",
      "Andere sehen, ob du gerade online bist und wann du zuletzt online warst. Schaltest du das aus, siehst du auch den Status der anderen nicht.": "Les autres voient si vous êtes en ligne et quand vous l'étiez pour la dernière fois. Si vous désactivez cette option, vous ne verrez pas non plus le statut des autres.",
      "Anhang": "Pièce jointe",
      "Anhängen": "Joindre",
      "Anhängen: Kamera, Fotos, Datei oder Standort": "Joindre : appareil photo, photos, fichier ou position",
      "Antwort": "Réponse",
      "Antwort an {name} …": "Répondre à {name}…",
      "Antworten": "Répondre",
      "Anzahl angezeigter Nachrichten": "Nombre de messages affichés",
      "App nicht erreichbar": "application injoignable",
      "Audiodatei": "Fichier audio",
      "Auf dem Handy bildschirmfüllend": "Plein écran sur le téléphone",
      "Automatisch (Sprache des Benutzerprofils)": "Automatique (langue du profil utilisateur)",
      "Bearbeiten": "Modifier",
      "Benachrichtigungsdienst fehlt (Home Assistant neu starten)": "service de notification manquant (redémarrez Home Assistant)",
      "Beschreibung bearbeiten": "Modifier la description",
      "Beschreibung entfernt": "Description supprimée",
      "Beschreibung gespeichert": "Description enregistrée",
      "Beschreibung hinzufügen": "Ajouter une description",
      "Bild": "Image",
      "Bilder, Videos & Dateien": "Photos, vidéos et fichiers",
      "Bitte Gruppennamen eingeben": "Saisissez un nom de groupe",
      "Bitte warten, das kann bis zu 25 Sekunden dauern …": "Patientez, cela peut prendre jusqu'à 25 secondes…",
      "Chat": "Discussion",
      "Chat für beide löschen": "Supprimer la discussion pour les deux",
      "Chat löschen": "Supprimer la discussion",
      "Chat schließen": "Fermer la discussion",
      "Chat starten": "Démarrer la discussion",
      "Chat und alle Nachrichten löschen?": "Supprimer la discussion et tous les messages ?",
      "Chat {name} öffnen": "Ouvrir la discussion {name}",
      "Chat „{name}“ komplett löschen?": "Supprimer complètement la discussion « {name} » ?",
      "Chats durchsuchen": "Rechercher des discussions",
      "Dashboard zum Öffnen (statt Fenster)": "Tableau de bord à ouvrir (au lieu d'une fenêtre)",
      "Datei": "Fichier",
      "Dateien": "Fichiers",
      "Dein Benutzer ist keiner Person zugeordnet": "votre utilisateur n'est associé à aucune personne",
      "Dein persönlicher Kanal: Hier schickt Home Assistant Meldungen aus Automationen, die nur für dich bestimmt sind. Niemand sonst sieht diesen Chat.": "Votre canal personnel : Home Assistant y envoie les messages d'automatisations qui ne concernent que vous. Personne d'autre ne voit cette discussion.",
      "Deine Geräte können zurzeit keine Push empfangen. Öffne die Companion App einmal, erlaube Benachrichtigungen und starte Home Assistant ggf. neu.": "Vos appareils ne peuvent pas recevoir de notifications push pour le moment. Ouvrez une fois l'application Companion, autorisez les notifications et redémarrez Home Assistant si nécessaire.",
      "Der Chat wird für euch beide gelöscht.": "La discussion sera supprimée pour vous deux.",
      "Der Name ist dein Anzeigename aus deinem Home-Assistant-Profil (unten links auf deinen Namen tippen).": "Le nom est le nom d'affichage de votre profil Home Assistant (touchez votre nom en bas à gauche).",
      "Der Standort ist ungenau (±{acc} m).": "La position est imprécise (±{acc} m).",
      "Die App darf im Hintergrund bleiben; Wegwischen schadet nicht – die Push kommt von Apple.": "L'application peut rester en arrière-plan ; la fermer d'un balayage ne pose pas de problème – le push vient d'Apple.",
      "Die App nie mit „Beenden erzwingen“ stoppen – danach kommen keine Pushs, bis sie wieder geöffnet wurde.": "N'arrêtez jamais l'application avec « Forcer l'arrêt » – ensuite, plus aucun push n'arrive jusqu'à sa réouverture.",
      "Die Integration „HA Chat“ ist noch nicht eingerichtet (Einstellungen → Geräte & Dienste).": "L'intégration « HA Chat » n'est pas encore configurée (Paramètres → Appareils et services).",
      "Die Nachricht verschwindet nur bei dir. Alle anderen sehen sie weiterhin.": "Le message disparaît uniquement pour vous. Les autres le voient toujours.",
      "Die kostenlose Push-Zustellung von Home Assistant erlaubt 500 Benachrichtigungen pro Gerät und Tag – für alle Automationen zusammen. Kurz hintereinander geschriebene Nachrichten fasst HA Chat zu einer Push zusammen. Ab 350 Chat-Pushs an einem Tag wird gedrosselt (höchstens eine je Chat alle 10 Minuten, Nachrichten mit höchster Priorität ausgenommen), damit z. B. Alarm-Meldungen nicht ausfallen.": "Le service push gratuit de Home Assistant autorise 500 notifications par appareil et par jour, pour toutes les automatisations ensemble. HA Chat regroupe en un seul push les messages écrits à la suite. À partir de 350 push de discussion par jour, il limite (au plus un par discussion toutes les 10 minutes, sauf priorité maximale) pour que, par exemple, les alertes d'alarme ne se perdent pas.",
      "Dienst fehlt – Home Assistant neu starten": "service manquant – redémarrez Home Assistant",
      "Diese Dateien gehören zu keiner Nachricht mehr (z. B. abgebrochene Uploads).": "Ces fichiers n'appartiennent plus à aucun message (p. ex. envois annulés).",
      "Diese Nachricht wurde gelöscht": "Ce message a été supprimé",
      "Dieses Bildformat kann hier nicht gelesen werden. Bitte ein JPEG- oder PNG-Bild wählen.": "Ce format d'image ne peut pas être lu ici. Choisissez une image JPEG ou PNG.",
      "Direktchat": "Discussion directe",
      "Direktnachricht": "Message direct",
      "Dort „Zeitkritische Mitteilungen“ erlauben – nötig, damit Nachrichten mit <b>höchster Priorität</b> auch im Fokus- bzw. „Nicht stören“-Modus durchkommen.": "Autorisez-y les « Notifications urgentes » – nécessaire pour que les messages en <b>priorité maximale</b> passent aussi en mode Concentration / Ne pas déranger.",
      "Du": "Vous",
      "Du bist für den Chat nicht freigeschaltet.": "Vous n'avez pas accès à la discussion.",
      "Du bist für den Chat nicht freigeschaltet. Ein Administrator kann dich unter Einstellungen → Geräte & Dienste → HA Chat → Konfigurieren hinzufügen.": "Vous n'avez pas accès à la discussion. Un administrateur peut vous ajouter sous Paramètres → Appareils et services → HA Chat → Configurer.",
      "Ein genauerer Standort kann noch kommen …": "Une position plus précise peut encore arriver…",
      "Einstellungen → Apps → Home Assistant → Benachrichtigungen: erlauben; Kategorie „Chat“ auf „Ton und Pop-up“.": "Paramètres → Applications → Home Assistant → Notifications : autoriser ; catégorie « Chat » sur « Son et fenêtre contextuelle ».",
      "Einstellungen → Mitteilungen → Home Assistant: „Mitteilungen erlauben“, Sperrbildschirm, Banner und Töne einschalten.": "Réglages → Notifications → Home Assistant : activez « Autoriser les notifications », Écran verrouillé, Bannières et Sons.",
      "Emoji": "Emoji",
      "Emoji einfügen": "Insérer un emoji",
      "Entfernen": "Retirer",
      "Erledigt": "Terminé",
      "Erledigt – {what} entfernt": "Terminé – {what} supprimé(s)",
      "Erreichbarkeit": "Réception",
      "Erreichbarkeit testen": "Tester la réception",
      "Ersteller": "créateur",
      "Es werden die 80 neuesten Treffer angezeigt – Suchbegriff genauer fassen.": "Affichage des 80 résultats les plus récents – essayez un terme plus précis.",
      "Essen & Trinken": "Nourriture et boissons",
      "Fokus-Modi (Einstellungen → Fokus): bei Home Assistant „Zeitkritische Mitteilungen“ zulassen. Normale Chat-Nachrichten halten sich an den Fokus.": "Modes de concentration (Réglages → Concentration) : autorisez les « Notifications urgentes » pour Home Assistant. Les messages normaux respectent la concentration.",
      "Foto": "Photo",
      "Foto aufnehmen": "Prendre une photo",
      "Fotos & Videos aus der Galerie": "Photos et vidéos de la galerie",
      "Für Dringendes: kommt auch bei „Nicht stören“ an": "Pour les urgences : passe outre le mode Ne pas déranger",
      "Für alle Mitglieder, mit allen Nachrichten und Dateien.": "Pour tous les membres, avec tous les messages et fichiers.",
      "Für alle Mitglieder, mitsamt Anhängen. Der Chat selbst bleibt bestehen.": "Pour tous les membres, pièces jointes comprises. La discussion est conservée.",
      "Für alle Mitglieder. Textnachrichten bleiben erhalten. Das lässt sich nicht rückgängig machen.": "Pour tous les membres. Les messages texte sont conservés. Action irréversible.",
      "Für alle löschen": "Supprimer pour tous",
      "Für deinen Benutzer ist kein Smartphone mit der <b>Home Assistant Companion App</b> angemeldet. Installiere die App und melde dich mit deinem Benutzer an – dann bekommst du Chat-Nachrichten als Push.": "Aucun téléphone avec l'<b>application Companion de Home Assistant</b> n'est connecté avec votre utilisateur. Installez l'application et connectez-vous avec votre utilisateur – vous recevrez alors les messages en notifications push.",
      "Für mich löschen": "Supprimer pour moi",
      "GPS dieses Geräts": "GPS de cet appareil",
      "Gelesen": "Lu",
      "Gelesen ({n})": "Lu ({n})",
      "Gelöschte Nachricht": "Message supprimé",
      "Gemeinsamer Kanal aller {n} Chat-Benutzer. Hier schreibt auch Home Assistant selbst (z. B. Meldungen aus Automationen).": "Canal commun des {n} utilisateurs du chat. Home Assistant y écrit aussi (p. ex. messages d'automatisations).",
      "Gesamt": "Total",
      "Gesendet": "Envoyé",
      "Gesichter": "Visages",
      "Gesten & Menschen": "Gestes et personnes",
      "Gestern": "Hier",
      "Gruppe": "Groupe",
      "Gruppe für alle löschen?": "Supprimer le groupe pour tous ?",
      "Gruppe löschen": "Supprimer le groupe",
      "Gruppe umbenennen": "Renommer le groupe",
      "Gruppe verlassen": "Quitter le groupe",
      "Gruppe verlassen?": "Quitter le groupe ?",
      "Gruppe · {n} Mitglieder": "Groupe · {n} membres",
      "Gruppenbeschreibung": "Description du groupe",
      "Gruppenbild entfernen": "Retirer la photo du groupe",
      "Gruppenbild festlegen": "Définir la photo du groupe",
      "Gruppenbild gespeichert": "Photo du groupe enregistrée",
      "Gruppenbild ändern": "Changer la photo du groupe",
      "Gruppeninfo": "Infos du groupe",
      "Gruppeninfo: Bild, Name & Beschreibung": "Infos du groupe : photo, nom et description",
      "Gruppenname (bei mehreren Personen)": "Nom du groupe (pour plusieurs personnes)",
      "HA Chat ist noch nicht eingerichtet.": "HA Chat n'est pas encore configuré.",
      "Herunterladen": "Télécharger",
      "Herzen & Symbole": "Cœurs et symboles",
      "Heute": "Aujourd'hui",
      "Hinzufügen": "Ajouter",
      "Häufig": "Fréquents",
      "Höchste Priorität": "Priorité maximale",
      "Höchste Priorität ausschalten": "Désactiver la priorité maximale",
      "Höchstens 10 Chats": "10 discussions au maximum",
      "Höchstens 10 Dateien auf einmal": "10 fichiers au maximum à la fois",
      "Höhe auf PC/Tablet": "Hauteur sur PC/tablette",
      "Im Chat zeigen": "Afficher dans la discussion",
      "In allen Chats": "Dans toutes les discussions",
      "In allen Chats und für alle Benutzer, mitsamt Anhängen.": "Dans toutes les discussions et pour tous les utilisateurs, pièces jointes comprises.",
      "In allen Nachrichten nach „{q}“ suchen": "Rechercher « {q} » dans tous les messages",
      "In diesem Chat suchen": "Rechercher dans cette discussion",
      "In „{name}“": "Dans « {name} »",
      "Info": "Infos",
      "Info: gelesen von …": "Infos : lu par…",
      "Jeder kann seine Erreichbarkeit unter Profil → „Erreichbarkeit testen“ selbst prüfen.": "Chacun peut vérifier sa réception sous Profil → « Tester la réception ».",
      "Kanal": "Canal",
      "Karte {card} ≠ Integration {server} · neu laden": "Carte {card} ≠ intégration {server} · recharger",
      "Kategorie „Chat – Wichtig“ (erscheint nach der ersten Nachricht mit höchster Priorität): „Nicht stören ignorieren“ erlauben.": "Catégorie « Chat – Important » (apparaît après le premier message en priorité maximale) : autorisez « Ignorer Ne pas déranger ».",
      "Kein Smartphone mit der Companion App – bekommt keine Push-Nachrichten": "Aucun téléphone avec l'application Companion – ne reçoit pas de notifications push",
      "Keine Chats mit diesem Namen": "Aucune discussion portant ce nom",
      "Keine Nachrichten mit „{q}“ gefunden.": "Aucun message trouvé pour « {q} ».",
      "Keine neuen Nachrichten": "Aucun nouveau message",
      "Keine weiteren berechtigten Personen vorhanden.": "Aucune autre personne n'a accès.",
      "Kommt bei den Empfängern auch durch „Nicht stören“ bzw. den Fokus-Modus (wenn erlaubt). Gilt für die nächste Nachricht.": "Passe outre le mode Ne pas déranger / Concentration des destinataires (si autorisé). S'applique au prochain message.",
      "Kompakt": "Compacte",
      "Kontaktinfo": "Infos du contact",
      "Lade Nachrichten …": "Chargement des messages…",
      "Lade …": "Chargement…",
      "Laden fehlgeschlagen": "Échec du chargement",
      "Leeren": "Vider",
      "Links": "Liens",
      "Löschen": "Supprimer",
      "Medien": "Médias",
      "Medien löschen": "Supprimer les médias",
      "Medien, Dateien & Links": "Médias, fichiers et liens",
      "Mehr laden": "Charger plus",
      "Mein Profil": "Mon profil",
      "Mindestens 2 Zeichen eingeben. Gesucht wird in Texten und Dateinamen.": "Saisissez au moins 2 caractères. Les textes et noms de fichiers sont recherchés.",
      "Mit höchster Priorität senden": "Envoyer en priorité maximale",
      "Mitglieder": "Membres",
      "Mitglieder ({n})": "Membres ({n})",
      "Mitglieder hinzufügen": "Ajouter des membres",
      "Nachricht bearbeiten": "Modifier le message",
      "Nachricht für alle löschen?": "Supprimer le message pour tous ?",
      "Nachricht gelöscht": "Message supprimé",
      "Nachricht schreiben": "Écrire un message",
      "Nachrichten (Datenbank)": "Messages (base de données)",
      "Nachrichten durchsuchen": "Rechercher des messages",
      "Nachrichten werden automatisch nach {n} Tagen gelöscht (änderbar unter Einstellungen → Geräte & Dienste → HA Chat → Konfigurieren).": "Les messages sont supprimés automatiquement après {n} jours (modifiable sous Paramètres → Appareils et services → HA Chat → Configurer).",
      "Nachrichteninfo": "Infos du message",
      "Neuer Chat": "Nouvelle discussion",
      "Neuere Nachrichten werden geladen …": "Chargement des messages plus récents…",
      "Noch keine Chats – starte mit +": "Pas encore de discussion – commencez avec +",
      "Noch keine Chats.": "Pas encore de discussion.",
      "Noch keine Dateien": "Pas encore de fichiers",
      "Noch keine Fotos oder Videos": "Pas encore de photos ni de vidéos",
      "Noch keine Gruppenbeschreibung": "Pas encore de description du groupe",
      "Noch keine Links": "Pas encore de liens",
      "Noch keine Nachrichten": "Pas encore de messages",
      "Noch nicht gelesen ({n})": "Pas encore lu ({n})",
      "Noch von niemandem": "Personne pour l'instant",
      "Nur für Administratoren": "Réservé aux administrateurs",
      "Nur für dich löschen?": "Supprimer uniquement pour vous ?",
      "Online-Status ist verborgen": "Le statut en ligne est masqué",
      "Online-Status wird angezeigt": "Le statut en ligne est affiché",
      "Online-Status zeigen": "Afficher le statut en ligne",
      "Optional: Text dazu schreiben": "Facultatif : ajoutez un texte",
      "Originalqualität (nicht verkleinern)": "Qualité d'origine (ne pas réduire)",
      "Platzbedarf je Chat": "Espace occupé par discussion",
      "Privater Chat für berechtigte Benutzer (WhatsApp-ähnlich).": "Discussion privée pour les utilisateurs autorisés (comme WhatsApp).",
      "Profil- & Gruppenbilder": "Photos de profil et de groupe",
      "Profilbild entfernen": "Retirer la photo de profil",
      "Profilbild festlegen": "Définir la photo de profil",
      "Profilbild ändern": "Changer la photo de profil",
      "Push bereit": "push prêt",
      "Push nicht eingerichtet": "push non configuré",
      "Reaktion": "Réaction",
      "Reaktionen": "Réactions",
      "Reaktionen anzeigen": "Afficher les réactions",
      "Schließen": "Fermer",
      "Schnell antworten an {name}": "Réponse rapide à {name}",
      "Seite bzw. App neu laden": "Rechargez la page ou l'application",
      "Sende … (noch {n})": "Envoi… (encore {n})",
      "Senden": "Envoyer",
      "Speicher": "Stockage",
      "Speicher & Geräte": "Stockage et appareils",
      "Speicher & Geräte (Admin)": "Stockage et appareils (admin)",
      "Speichern": "Enregistrer",
      "Sperre jetzt das Display oder wechsle in eine andere App – so prüfst du, ob Nachrichten auch bei geschlossener App ankommen.": "Verrouillez maintenant l'écran ou passez à une autre application – cela vérifie que les messages arrivent aussi quand l'application est fermée.",
      "Sprache": "Langue",
      "Stand vor {age}": "il y a {age}",
      "Standort": "Position",
      "Standort in Karten-App öffnen": "Ouvrir la position dans l'application de cartes",
      "Standort senden": "Envoyer la position",
      "Standort wird bei der Companion App angefragt …": "demande de la position à l'application Companion…",
      "Suchbegriff": "Terme recherché",
      "Suche fehlgeschlagen": "Échec de la recherche",
      "Suche schließen": "Fermer la recherche",
      "Suche …": "Recherche…",
      "Text kopieren": "Copier le texte",
      "Tiere & Natur": "Animaux et nature",
      "Tipps, falls keine Benachrichtigung ankommt": "Conseils si aucune notification n'arrive",
      "Tippst du die Benachrichtigung an, öffnet sich <b>{link}</b> – dort, wo du die Chat-Karte benutzt.": "Toucher la notification ouvre <b>{link}</b> – là où vous utilisez la carte de discussion.",
      "Titel": "Titre",
      "Trotzdem senden": "Envoyer quand même",
      "Unbekannt": "Inconnu",
      "Ungelesene Nachrichten, letzte Nachrichten und Schnellantwort.": "Messages non lus, derniers messages et réponse rapide.",
      "Upload fehlgeschlagen ({status})": "Échec de l'envoi ({status})",
      "Verlassen": "Quitter",
      "Verlauf leeren": "Vider l'historique",
      "Verlauf von „{name}“ leeren?": "Vider l'historique de « {name} » ?",
      "Version der Chat-Karte": "Version de la carte de discussion",
      "Version ohne Google-Dienste (F-Droid): Companion App → Server → „Dauerhafte Verbindung“ auf „Immer“.": "Version sans services Google (F-Droid) : application Companion → Serveur → « Connexion persistante » sur « Toujours ».",
      "Verwaiste Dateien entfernen?": "Supprimer les fichiers orphelins ?",
      "Video": "Vidéo",
      "Weitere Optionen": "Plus d'options",
      "Weitergeleitet": "Transféré",
      "Weiterleiten": "Transférer",
      "Weiterleiten an …": "Transférer à…",
      "Wichtig": "Important",
      "Wichtige Nachricht schreiben": "Écrire un message important",
      "Worum geht es in dieser Gruppe? (für alle Mitglieder sichtbar)": "De quoi parle ce groupe ? (visible par tous les membres)",
      "Wähle links einen Chat aus oder starte einen neuen.": "Choisissez une discussion à gauche ou commencez-en une nouvelle.",
      "Xiaomi, Huawei, Honor, Oppo, teils Samsung: „Autostart“ erlauben und die App von „Schlafende Apps“ ausnehmen.": "Xiaomi, Huawei, Honor, Oppo, certains Samsung : autorisez le « Démarrage automatique » et excluez l'application des « Applications en veille ».",
      "Zu den neuesten Nachrichten": "Aller aux messages les plus récents",
      "Zugriff verweigert": "accès refusé",
      "Zuhause & Alltag": "Maison et quotidien",
      "Zuletzt verwendet": "Utilisés récemment",
      "Zum Empfangen braucht das Handy keine Verbindung nach Hause – Home Assistant selbst muss aber Internet haben. Zum Antworten aus der Benachrichtigung unterwegs ist Fernzugriff nötig (z. B. Home Assistant Cloud).": "Pour recevoir des notifications, le téléphone n'a pas besoin de connexion à la maison – mais Home Assistant a besoin d'un accès à Internet. Pour répondre depuis la notification hors de chez vous, il faut un accès à distance (p. ex. Home Assistant Cloud).",
      "Zurück": "Retour",
      "bearbeitet": "modifié",
      "gehören zu keiner Nachricht mehr.": "n'appartiennent plus à aucun message.",
      "gelesen": "lu",
      "heute": "aujourd'hui",
      "heute 1 Chat-Push": "1 push de discussion aujourd'hui",
      "heute {n} Chat-Pushs": "{n} push de discussion aujourd'hui",
      "in Karten öffnen": "ouvrir dans les cartes",
      "kein aktueller Standort erhalten": "aucune position actuelle reçue",
      "keine Standortdaten von der App": "aucune donnée de position de l'application",
      "nicht verfügbar": "non disponible",
      "nur über HTTPS möglich": "possible uniquement en HTTPS",
      "online": "en ligne",
      "seit {date}": "depuis le {date}",
      "wird ermittelt …": "localisation…",
      "z. B. /dashboard-chat/0 – leer lassen, um den Chat in einem Fenster zu öffnen": "p. ex. /dashboard-chat/0 – laisser vide pour ouvrir la discussion dans une fenêtre",
      "z. B. 600px oder 80vh": "p. ex. 600px ou 80vh",
      "zu groß (max. 100 MB)": "trop volumineux (max. 100 Mo)",
      "zuletzt online am {date} um {time}": "vu le {date} à {time}",
      "zuletzt online gestern um {time}": "vu hier à {time}",
      "zuletzt online heute um {time}": "vu aujourd'hui à {time}",
      "{name} entfernen": "Retirer {name}",
      "{name} hat die Gruppe verlassen": "{name} a quitté le groupe",
      "{name} schreibt": "{name} écrit",
      "{name} schreibt …": "{name} écrit…",
      "{n} Anhänge": "{n} pièces jointes",
      "{n} Dateien": "{n} fichiers",
      "{n} Dateien – der Text wird mit der ersten gesendet": "{n} fichiers – le texte est envoyé avec le premier",
      "{n} Min.": "{n} min",
      "{n} Nachrichten": "{n} messages",
      "{n} Sek.": "{n} s",
      "{n} Std.": "{n} h",
      "{n} Tage": "{n} jours",
      "{n} Tagen": "{n} jours",
      "{n} neu": "{n} nouveaux",
      "{n} online": "{n} en ligne",
      "{n} ungelesen": "{n} non lus",
      "{n} verwaiste Dateien": "{n} fichiers orphelins",
      "Ältere Nachrichten in allen Chats löschen: älter als": "Supprimer les anciens messages de toutes les discussions : plus anciens que",
      "Ältere Nachrichten werden geladen …": "Chargement des messages plus anciens…",
      "Öffnen": "Ouvrir",
      "„App-Aktivität pausieren, wenn nicht verwendet“ ausschalten.": "Désactivez « Suspendre l'activité de l'appli si elle n'est pas utilisée ».",
      "heute, {time}": "aujourd'hui, {time}",
      "morgen, {time}": "demain, {time}",
      "Stummgeschaltet: immer": "En sourdine : toujours",
      "Stummgeschaltet bis {when}": "En sourdine jusqu'à {when}",
      "Aus": "Désactivé",
      "{start}–{end} Uhr": "{start}–{end}",
      "Vorgabe: {start}–{end} Uhr": "Par défaut : {start}–{end}",
      "Vorgabe: aus": "Par défaut : désactivé",
      "gerade aktiv": "actif maintenant",
      "Täglich um {time} Uhr": "Tous les jours à {time}",
      "In 1 Stunde": "Dans 1 heure",
      "Heute 18:00": "Aujourd'hui 18:00",
      "Morgen 08:00": "Demain 08:00",
      "Morgen 18:00": "Demain 18:00",
      "Montag 08:00": "Lundi 08:00",
      "Datum und Uhrzeit": "Date et heure",
      "{n} Mitglieder": "{n} membres",
      "Angeheftet": "Épinglé",
      "Erinnerung": "Rappel",
      "Zur Nachricht": "Aller au message",
      "Umfrage beenden?": "Clore le sondage ?",
      "Beenden": "Clore",
      "Danach kann niemand mehr abstimmen.": "Ensuite, plus personne ne pourra voter.",
      "Nicht mehr anheften": "Désépingler",
      "Anheften": "Épingler",
      "Erinnere mich": "Me le rappeler",
      "Als Termin übernehmen": "Ajouter comme événement",
      "Nicht mehr angeheftet": "Désépinglé",
      "Stummschaltung ändern": "Modifier la sourdine",
      "Stummschalten": "Mettre en sourdine",
      "Geplante Nachrichten ({n})": "Messages programmés ({n})",
      "Ruhezeiten": "Heures calmes",
      "Tagesübersicht": "Programme du jour",
      "Geplant & Erinnerungen": "Programmés et rappels",
      "{n} ausstehend": "{n} en attente",
      "Nichts geplant": "Rien de programmé",
      "Umfrage": "Sondage",
      "Später senden": "Envoyer plus tard",
      "Text jetzt schreiben, zu einer gewählten Zeit senden": "Écrire maintenant, envoyer à l'heure choisie",
      "„{name}“ stummschalten": "Mettre « {name} » en sourdine",
      "Keine Push-Benachrichtigungen für diesen Chat. Nachrichten kommen weiter an und zählen als ungelesen. Nachrichten mit höchster Priorität kommen trotzdem durch.": "Pas de notification push pour cette discussion. Les messages arrivent toujours et comptent comme non lus. Les messages en priorité maximale passent quand même.",
      "8 Stunden": "8 heures",
      "1 Woche": "1 semaine",
      "Immer": "Toujours",
      "Stummschaltung aufheben": "Réactiver le son",
      "Stummschaltung aufgehoben": "Son réactivé",
      "Chat stummgeschaltet": "Discussion en sourdine",
      "Angeheftet ({i}/{n})": "Épinglé ({i}/{n})",
      "Mehrfachauswahl": "choix multiple",
      "anonym": "anonyme",
      "1 Person hat abgestimmt": "1 personne a voté",
      "{n} Personen haben abgestimmt": "{n} personnes ont voté",
      "Noch keine Stimmen": "Pas encore de votes",
      "beendet": "clos",
      "endet {when}": "se termine {when}",
      "Umfrage beenden": "Clore le sondage",
      "Umfrage erstellen": "Créer un sondage",
      "Frage": "Question",
      "Mehrere Antworten erlauben": "Autoriser plusieurs réponses",
      "Anonym": "Anonyme",
      "Man sieht nur die Anzahl der Stimmen, nicht wer wofür gestimmt hat.": "Seul le nombre de votes est affiché, pas qui a voté pour quoi.",
      "Automatisch beenden": "Clore automatiquement",
      "Erstellen": "Créer",
      "Bitte mindestens 2 Antworten angeben": "Indiquez au moins 2 réponses",
      "Bitte Datum und Uhrzeit wählen": "Choisissez une date et une heure",
      "Der Zeitpunkt liegt in der Vergangenheit": "Ce moment est déjà passé",
      "An „{name}“": "À « {name} »",
      "Planen": "Programmer",
      "Geplant: {when}": "Programmé : {when}",
      "Zur gewählten Zeit kommt eine Erinnerung in deinen Kanal „Home – Messages“ – auch während deiner Ruhezeit.": "À l'heure choisie, un rappel arrive dans votre canal « Home – Messages » – même pendant vos heures calmes.",
      "Erinnern": "Rappeler",
      "Erinnerung: {when}": "Rappel : {when}",
      "Erinnerung · {name}": "Rappel · {name}",
      "An {name}": "À {name}",
      "Jetzt senden": "Envoyer maintenant",
      "Nicht senden": "Ne pas envoyer",
      "Geplante Nachrichten": "Messages programmés",
      "Nichts geplant. Eine Nachricht planst du über das Uhr-Symbol unter dem Eingabefeld, eine Erinnerung über eine Nachricht → „Erinnere mich“.": "Rien de programmé. Programmez un message avec l'icône d'horloge sous le champ de saisie, un rappel depuis un message → « Me le rappeler ».",
      "Entfernt": "Supprimé",
      "ausgeschaltet": "désactivé",
      "In der Ruhezeit bekommst du keine Push-Benachrichtigungen, danach eine Zusammenfassung. Nachrichten mit höchster Priorität und deine Erinnerungen kommen immer durch.": "Pendant les heures calmes, vous ne recevez pas de notifications push, puis un seul récapitulatif. Les messages en priorité maximale et vos rappels passent toujours.",
      "Vorgabe des Administrators": "Valeur par défaut de l'administrateur",
      "Eigene Ruhezeit": "Mes propres heures calmes",
      "Beginn": "Début",
      "Ende": "Fin",
      "Keine Ruhezeit": "Pas d'heures calmes",
      "Ruhezeiten gespeichert": "Heures calmes enregistrées",
      "Jeden Morgen deine Termine des Tages als Nachricht in „Home – Messages“. An Tagen ohne Termine kommt je nach Einstellung des Administrators nichts.": "Chaque matin, vos événements du jour sous forme de message dans « Home – Messages ». Les jours sans événement, selon le réglage de l'administrateur, rien n'est envoyé.",
      "Tagesübersicht senden": "Envoyer le programme du jour",
      "Uhrzeit": "Heure",
      "Kalender": "Calendriers",
      "Keine Kalender gefunden.": "Aucun calendrier trouvé.",
      "Bitte mindestens einen Kalender wählen": "Choisissez au moins un calendrier",
      "Tagesübersicht gespeichert": "Programme du jour enregistré",
      "Der Familienplaner ist nicht erreichbar.": "Le planificateur familial n'est pas disponible.",
      "Du darfst im Familienplaner keine Termine anlegen. Bitte wende dich an den Administrator.": "Vous n'êtes pas autorisé à créer des événements dans le planificateur familial. Contactez l'administrateur.",
      "Datum": "Date",
      "Ganztägig": "Toute la journée",
      "Für wen?": "Pour qui ?",
      "Im Familienplaner sind keine Personen angelegt.": "Aucune personne n'est configurée dans le planificateur familial.",
      "Die Nachricht wird als Notiz zum Termin übernommen.": "Le message est ajouté à l'événement comme note.",
      "Eintragen": "Ajouter",
      "Bitte ein Datum wählen": "Choisissez une date",
      "Bitte mindestens eine Person auswählen": "Sélectionnez au moins une personne",
      "Termin im Familienplaner eingetragen": "Événement ajouté au planificateur familial",
      "Haus": "Maison",
      "Chat exportieren": "Exporter la discussion",
      "„/{name}“ ausführen?": "Exécuter « /{name} » ?",
      "Ausführen": "Exécuter",
      "Dieser Befehl löst eine Aktion in Home Assistant aus.": "Cette commande déclenche une action dans Home Assistant.",
      "Wichtige Nachricht": "Message important",
      "Nachricht": "Message",
      "Assist fragen, z. B. „Ist die Haustür zu?“": "Demander à Assist, p. ex. « La porte d'entrée est-elle fermée ? »",
      "„{name}“ exportieren": "Exporter « {name} »",
      "Die Seite enthält alle Nachrichten, die du in diesem Chat siehst – mit verkleinerten Fotos. Über „Teilen“ oder „Drucken“ kannst du sie als PDF sichern.": "La page contient tous les messages que vous voyez dans cette discussion – avec des photos réduites. Avec « Partager » ou « Imprimer », vous pouvez l'enregistrer en PDF.",
      "Bei langen Chats mit vielen Fotos dauert das Öffnen etwas. Der Link gilt 10 Minuten.": "Les longues discussions avec beaucoup de photos mettent un moment à s'ouvrir. Le lien est valable 10 minutes.",
      "Export öffnen": "Ouvrir l'export",
      "Erwähnen": "Mentionner",
      "Befehl": "Commande",
      "Vollbild": "Plein écran",
      "Chat im Vollbild auf dem Handy – die Leiste von Home Assistant bleibt bedienbar. Am besten allein auf einem eigenen Tab.": "Discussion en plein écran sur le téléphone – la barre de Home Assistant reste utilisable. Idéalement seule sur une vue dédiée."
    },
    hu: {
      "Schnellantworten": "Gyorsválaszok",
      "Vorlagen bearbeiten …": "Sablonok szerkesztése…",
      "Vorlage hinzufügen": "Sablon hozzáadása",
      "Standard wiederherstellen": "Alapértelmezések visszaállítása",
      "Noch keine Vorlagen": "Még nincsenek sablonok",
      "Vorlage": "Sablon",
      "Bin unterwegs 🚗": "Úton vagyok 🚗",
      "Komme etwas später": "Kicsit később érkezem",
      "Bin gleich da": "Mindjárt ott vagyok",
      "Essen ist fertig! 😋": "Kész az étel! 😋",
      "Ruf mich bitte an 📞": "Hívj fel, kérlek 📞",
      "Dateien hier ablegen": "Húzd ide a fájlokat",
      "Ich": "Én",
      " und ": " és ",
      "1 Anhang": "1 melléklet",
      "1 Datei": "1 fájl",
      "1 Nachricht": "1 üzenet",
      "1 verwaiste Datei": "1 árva fájl",
      "<b>In {s} Sekunden</b> kommt eine Test-Benachrichtigung auf dein Gerät.": "<b>{s} másodperc múlva</b> tesztértesítés érkezik az eszközödre.",
      "<b>In {s} Sekunden</b> kommt eine Test-Benachrichtigung auf {n} Geräte.": "<b>{s} másodperc múlva</b> tesztértesítés érkezik {n} eszközre.",
      "<b>Kein Standort verfügbar.</b> Bitte prüfen:<br>• Ist auf dem Handy die Standortermittlung (GPS) eingeschaltet?<br>• Darf die Companion App den Standort verwenden – auch im Hintergrund? (In der App: Einstellungen → Companion App → Sensoren bzw. Standort)<br>• Ist dein Home-Assistant-Benutzer einer Person mit diesem Handy zugeordnet? (Einstellungen → Personen)": "<b>Nincs elérhető helyzet.</b> Ellenőrizd:<br>• Be van kapcsolva a helymeghatározás (GPS) a telefonon?<br>• Használhatja a Companion app a helyzetedet, a háttérben is? (Az appban: Beállítások → Companion app → Érzékelők vagy Helyzet)<br>• A Home Assistant-felhasználód hozzá van rendelve egy személyhez ezzel a telefonnal? (Beállítások → Személyek)",
      "Abbrechen": "Mégse",
      "Abfrage fehlgeschlagen": "A kérés sikertelen",
      "Achtung: Ein aktueller Standort war nicht verfügbar. Das ist der <b>letzte bekannte Standort von vor {age}</b>.": "Megjegyzés: nem volt elérhető aktuális helyzet. Ez az <b>utolsó ismert helyzet {age} ezelőttről</b>.",
      "Akku: „Nicht eingeschränkt“ bzw. Akku-Optimierung für Home Assistant ausschalten.": "Akkumulátor: állítsd „Korlátlan” értékre, vagy kapcsold ki az akkumulátor-optimalizálást a Home Assistant számára.",
      "Alle": "Összes",
      "Alle Bilder, Videos und Dateien in „{name}“ löschen?": "Törlöd az összes fotót, videót és fájlt itt: „{name}”?",
      "Alle Nachrichten in „{name}“ löschen?": "Törlöd az összes üzenetet itt: „{name}”?",
      "Alle Nachrichten löschen, die älter als {n} Tage sind?": "Törlöd a(z) {n} napnál régebbi üzeneteket?",
      "Alle bisherigen Nachrichten verschwinden nur bei dir. Die anderen sehen sie weiterhin, neue Nachrichten kommen ganz normal an.": "Az összes korábbi üzenet csak számodra tűnik el. A többiek továbbra is látják, az új üzenetek a szokásos módon érkeznek.",
      "Alter in Tagen": "Kor napokban",
      "An {n} Chats weitergeleitet": "Továbbítva {n} csevegésbe",
      "Andere sehen, ob du gerade online bist und wann du zuletzt online warst. Schaltest du das aus, siehst du auch den Status der anderen nicht.": "Mások látják, hogy online vagy-e, és mikor voltál utoljára. Ha kikapcsolod, te sem látod mások állapotát.",
      "Anhang": "Melléklet",
      "Anhängen": "Csatolás",
      "Anhängen: Kamera, Fotos, Datei oder Standort": "Csatolás: kamera, fotók, fájl vagy helyzet",
      "Antwort": "Válasz",
      "Antwort an {name} …": "Válasz neki: {name}…",
      "Antworten": "Válaszolás",
      "Anzahl angezeigter Nachrichten": "Megjelenített üzenetek száma",
      "App nicht erreichbar": "az app nem érhető el",
      "Audiodatei": "Hangfájl",
      "Auf dem Handy bildschirmfüllend": "Teljes képernyő a telefonon",
      "Automatisch (Sprache des Benutzerprofils)": "Automatikus (a felhasználói profil nyelve)",
      "Bearbeiten": "Szerkesztés",
      "Benachrichtigungsdienst fehlt (Home Assistant neu starten)": "hiányzik az értesítési szolgáltatás (indítsd újra a Home Assistantot)",
      "Beschreibung bearbeiten": "Leírás szerkesztése",
      "Beschreibung entfernt": "Leírás eltávolítva",
      "Beschreibung gespeichert": "Leírás mentve",
      "Beschreibung hinzufügen": "Leírás hozzáadása",
      "Bild": "Kép",
      "Bilder, Videos & Dateien": "Fotók, videók és fájlok",
      "Bitte Gruppennamen eingeben": "Adj meg egy csoportnevet",
      "Bitte warten, das kann bis zu 25 Sekunden dauern …": "Várj, ez akár 25 másodpercig is tarthat…",
      "Chat": "Csevegés",
      "Chat für beide löschen": "Csevegés törlése mindkettőtöknél",
      "Chat löschen": "Csevegés törlése",
      "Chat schließen": "Csevegés bezárása",
      "Chat starten": "Csevegés indítása",
      "Chat und alle Nachrichten löschen?": "Törlöd a csevegést és az összes üzenetet?",
      "Chat {name} öffnen": "{name} csevegés megnyitása",
      "Chat „{name}“ komplett löschen?": "Teljesen törlöd a(z) „{name}” csevegést?",
      "Chats durchsuchen": "Csevegések keresése",
      "Dashboard zum Öffnen (statt Fenster)": "Megnyitandó irányítópult (ablak helyett)",
      "Datei": "Fájl",
      "Dateien": "Fájlok",
      "Dein Benutzer ist keiner Person zugeordnet": "a felhasználód nincs személyhez rendelve",
      "Dein persönlicher Kanal: Hier schickt Home Assistant Meldungen aus Automationen, die nur für dich bestimmt sind. Niemand sonst sieht diesen Chat.": "A személyes csatornád: ide küldi a Home Assistant az automatizálások csak neked szóló üzeneteit. Senki más nem látja ezt a csevegést.",
      "Deine Geräte können zurzeit keine Push empfangen. Öffne die Companion App einmal, erlaube Benachrichtigungen und starte Home Assistant ggf. neu.": "Az eszközeid most nem tudnak push-értesítést fogadni. Nyisd meg egyszer a Companion appot, engedélyezd az értesítéseket, és szükség esetén indítsd újra a Home Assistantot.",
      "Der Chat wird für euch beide gelöscht.": "A csevegés mindkettőtöknél törlődik.",
      "Der Name ist dein Anzeigename aus deinem Home-Assistant-Profil (unten links auf deinen Namen tippen).": "A név a Home Assistant-profilod megjelenített neve (koppints a nevedre bal lent).",
      "Der Standort ist ungenau (±{acc} m).": "A helyzet pontatlan (±{acc} m).",
      "Die App darf im Hintergrund bleiben; Wegwischen schadet nicht – die Push kommt von Apple.": "Az app maradhat a háttérben; ha elhúzással bezárod, az sem baj – a push az Apple-től jön.",
      "Die App nie mit „Beenden erzwingen“ stoppen – danach kommen keine Pushs, bis sie wieder geöffnet wurde.": "Soha ne állítsd le az appot a „Kényszerített leállítás” funkcióval – utána nem érkezik push, amíg újra meg nem nyitod.",
      "Die Integration „HA Chat“ ist noch nicht eingerichtet (Einstellungen → Geräte & Dienste).": "A „HA Chat” integráció még nincs beállítva (Beállítások → Eszközök és szolgáltatások).",
      "Die Nachricht verschwindet nur bei dir. Alle anderen sehen sie weiterhin.": "Az üzenet csak számodra tűnik el. Mindenki más továbbra is látja.",
      "Die kostenlose Push-Zustellung von Home Assistant erlaubt 500 Benachrichtigungen pro Gerät und Tag – für alle Automationen zusammen. Kurz hintereinander geschriebene Nachrichten fasst HA Chat zu einer Push zusammen. Ab 350 Chat-Pushs an einem Tag wird gedrosselt (höchstens eine je Chat alle 10 Minuten, Nachrichten mit höchster Priorität ausgenommen), damit z. B. Alarm-Meldungen nicht ausfallen.": "A Home Assistant ingyenes push-szolgáltatása eszközönként napi 500 értesítést enged – az összes automatizálásra együtt. A HA Chat a gyorsan egymás után írt üzeneteket egyetlen pushba vonja össze. Napi 350 csevegő-push felett korlátoz (csevegésenként legfeljebb 10 percenként egyet, kivéve a legmagasabb prioritást), hogy például a riasztási értesítések ne vesszenek el.",
      "Dienst fehlt – Home Assistant neu starten": "hiányzik a szolgáltatás – indítsd újra a Home Assistantot",
      "Diese Dateien gehören zu keiner Nachricht mehr (z. B. abgebrochene Uploads).": "Ezek a fájlok már egyetlen üzenethez sem tartoznak (pl. megszakított feltöltések).",
      "Diese Nachricht wurde gelöscht": "Ezt az üzenetet törölték",
      "Dieses Bildformat kann hier nicht gelesen werden. Bitte ein JPEG- oder PNG-Bild wählen.": "Ez a képformátum itt nem olvasható. Válassz JPEG- vagy PNG-képet.",
      "Direktchat": "Közvetlen csevegés",
      "Direktnachricht": "Közvetlen üzenet",
      "Dort „Zeitkritische Mitteilungen“ erlauben – nötig, damit Nachrichten mit <b>höchster Priorität</b> auch im Fokus- bzw. „Nicht stören“-Modus durchkommen.": "Engedélyezd ott az „Időérzékeny értesítéseket” – így a <b>legmagasabb prioritású</b> üzenetek Fókusz / Ne zavarjanak módban is átjutnak.",
      "Du": "Te",
      "Du bist für den Chat nicht freigeschaltet.": "Nincs hozzáférésed a csevegéshez.",
      "Du bist für den Chat nicht freigeschaltet. Ein Administrator kann dich unter Einstellungen → Geräte & Dienste → HA Chat → Konfigurieren hinzufügen.": "Nincs hozzáférésed a csevegéshez. Egy rendszergazda hozzáadhat itt: Beállítások → Eszközök és szolgáltatások → HA Chat → Konfigurálás.",
      "Ein genauerer Standort kann noch kommen …": "Még érkezhet pontosabb helyzet…",
      "Einstellungen → Apps → Home Assistant → Benachrichtigungen: erlauben; Kategorie „Chat“ auf „Ton und Pop-up“.": "Beállítások → Alkalmazások → Home Assistant → Értesítések: engedélyezés; a „Chat” kategória legyen „Hang és felugró ablak”.",
      "Einstellungen → Mitteilungen → Home Assistant: „Mitteilungen erlauben“, Sperrbildschirm, Banner und Töne einschalten.": "Beállítások → Értesítések → Home Assistant: kapcsold be az „Értesítések engedélyezése”, a Zárolási képernyő, a Szalagok és a Hangok opciót.",
      "Emoji": "Emoji",
      "Emoji einfügen": "Emoji beszúrása",
      "Entfernen": "Eltávolítás",
      "Erledigt": "Kész",
      "Erledigt – {what} entfernt": "Kész – {what} eltávolítva",
      "Erreichbarkeit": "Elérhetőség",
      "Erreichbarkeit testen": "Elérhetőség tesztelése",
      "Ersteller": "létrehozó",
      "Es werden die 80 neuesten Treffer angezeigt – Suchbegriff genauer fassen.": "A 80 legújabb találat látható – próbálj pontosabb keresőszót.",
      "Essen & Trinken": "Étel és ital",
      "Fokus-Modi (Einstellungen → Fokus): bei Home Assistant „Zeitkritische Mitteilungen“ zulassen. Normale Chat-Nachrichten halten sich an den Fokus.": "Fókusz módok (Beállítások → Fókusz): engedélyezd az „Időérzékeny értesítéseket” a Home Assistant számára. A normál csevegőüzenetek tiszteletben tartják a Fókuszt.",
      "Foto": "Fotó",
      "Foto aufnehmen": "Fotó készítése",
      "Fotos & Videos aus der Galerie": "Fotók és videók a galériából",
      "Für Dringendes: kommt auch bei „Nicht stören“ an": "Sürgős esetekre: átjut a Ne zavarjanak módon",
      "Für alle Mitglieder, mit allen Nachrichten und Dateien.": "Minden tagnak, az összes üzenettel és fájllal.",
      "Für alle Mitglieder, mitsamt Anhängen. Der Chat selbst bleibt bestehen.": "Minden tagnak, a mellékletekkel együtt. Maga a csevegés megmarad.",
      "Für alle Mitglieder. Textnachrichten bleiben erhalten. Das lässt sich nicht rückgängig machen.": "Minden tagnak. A szöveges üzenetek megmaradnak. Nem vonható vissza.",
      "Für alle löschen": "Törlés mindenkinél",
      "Für deinen Benutzer ist kein Smartphone mit der <b>Home Assistant Companion App</b> angemeldet. Installiere die App und melde dich mit deinem Benutzer an – dann bekommst du Chat-Nachrichten als Push.": "Egyetlen telefon sincs bejelentkezve a <b>Home Assistant Companion appal</b> a felhasználódhoz. Telepítsd az appot, és jelentkezz be a felhasználóddal – így push-értesítésként kapod a csevegőüzeneteket.",
      "Für mich löschen": "Törlés nálam",
      "GPS dieses Geräts": "Ennek az eszköznek a GPS-e",
      "Gelesen": "Olvasott",
      "Gelesen ({n})": "Olvasott ({n})",
      "Gelöschte Nachricht": "Törölt üzenet",
      "Gemeinsamer Kanal aller {n} Chat-Benutzer. Hier schreibt auch Home Assistant selbst (z. B. Meldungen aus Automationen).": "Mind a(z) {n} csevegő-felhasználó közös csatornája. Ide maga a Home Assistant is ír (pl. automatizálások üzenetei).",
      "Gesamt": "Összesen",
      "Gesendet": "Elküldve",
      "Gesichter": "Arcok",
      "Gesten & Menschen": "Gesztusok és emberek",
      "Gestern": "Tegnap",
      "Gruppe": "Csoport",
      "Gruppe für alle löschen?": "Törlöd a csoportot mindenkinél?",
      "Gruppe löschen": "Csoport törlése",
      "Gruppe umbenennen": "Csoport átnevezése",
      "Gruppe verlassen": "Kilépés a csoportból",
      "Gruppe verlassen?": "Kilépsz a csoportból?",
      "Gruppe · {n} Mitglieder": "Csoport · {n} tag",
      "Gruppenbeschreibung": "Csoport leírása",
      "Gruppenbild entfernen": "Csoportkép eltávolítása",
      "Gruppenbild festlegen": "Csoportkép beállítása",
      "Gruppenbild gespeichert": "Csoportkép mentve",
      "Gruppenbild ändern": "Csoportkép módosítása",
      "Gruppeninfo": "Csoportinfó",
      "Gruppeninfo: Bild, Name & Beschreibung": "Csoportinfó: kép, név és leírás",
      "Gruppenname (bei mehreren Personen)": "Csoportnév (több személy esetén)",
      "HA Chat ist noch nicht eingerichtet.": "A HA Chat még nincs beállítva.",
      "Herunterladen": "Letöltés",
      "Herzen & Symbole": "Szívek és szimbólumok",
      "Heute": "Ma",
      "Hinzufügen": "Hozzáadás",
      "Häufig": "Gyakori",
      "Höchste Priorität": "Legmagasabb prioritás",
      "Höchste Priorität ausschalten": "Legmagasabb prioritás kikapcsolása",
      "Höchstens 10 Chats": "Legfeljebb 10 csevegés",
      "Höchstens 10 Dateien auf einmal": "Egyszerre legfeljebb 10 fájl",
      "Höhe auf PC/Tablet": "Magasság PC-n/tableten",
      "Im Chat zeigen": "Megjelenítés a csevegésben",
      "In allen Chats": "Minden csevegésben",
      "In allen Chats und für alle Benutzer, mitsamt Anhängen.": "Minden csevegésben és minden felhasználónál, a mellékletekkel együtt.",
      "In allen Nachrichten nach „{q}“ suchen": "„{q}” keresése az összes üzenetben",
      "In diesem Chat suchen": "Keresés ebben a csevegésben",
      "In „{name}“": "Itt: „{name}”",
      "Info": "Infó",
      "Info: gelesen von …": "Infó: olvasta…",
      "Jeder kann seine Erreichbarkeit unter Profil → „Erreichbarkeit testen“ selbst prüfen.": "Mindenki ellenőrizheti a saját elérhetőségét: Profil → „Elérhetőség tesztelése”.",
      "Kanal": "Csatorna",
      "Karte {card} ≠ Integration {server} · neu laden": "Kártya {card} ≠ integráció {server} · újratöltés",
      "Kategorie „Chat – Wichtig“ (erscheint nach der ersten Nachricht mit höchster Priorität): „Nicht stören ignorieren“ erlauben.": "„Chat – Fontos” kategória (az első legmagasabb prioritású üzenet után jelenik meg): engedélyezd a „Ne zavarjanak felülbírálását”.",
      "Kein Smartphone mit der Companion App – bekommt keine Push-Nachrichten": "Nincs telefon Companion appal – nem kap push-értesítést",
      "Keine Chats mit diesem Namen": "Nincs ilyen nevű csevegés",
      "Keine Nachrichten mit „{q}“ gefunden.": "Nincs találat erre: „{q}”.",
      "Keine neuen Nachrichten": "Nincsenek új üzenetek",
      "Keine weiteren berechtigten Personen vorhanden.": "Nincs más hozzáféréssel rendelkező személy.",
      "Kommt bei den Empfängern auch durch „Nicht stören“ bzw. den Fokus-Modus (wenn erlaubt). Gilt für die nächste Nachricht.": "A címzetteknél átjut a Ne zavarjanak / Fókusz módon (ha engedélyezett). A következő üzenetre vonatkozik.",
      "Kompakt": "Kompakt",
      "Kontaktinfo": "Kapcsolatinfó",
      "Lade Nachrichten …": "Üzenetek betöltése…",
      "Lade …": "Betöltés…",
      "Laden fehlgeschlagen": "A betöltés sikertelen",
      "Leeren": "Ürítés",
      "Links": "Hivatkozások",
      "Löschen": "Törlés",
      "Medien": "Média",
      "Medien löschen": "Média törlése",
      "Medien, Dateien & Links": "Média, fájlok és hivatkozások",
      "Mehr laden": "Továbbiak betöltése",
      "Mein Profil": "Profilom",
      "Mindestens 2 Zeichen eingeben. Gesucht wird in Texten und Dateinamen.": "Adj meg legalább 2 karaktert. A keresés a szövegekre és a fájlnevekre terjed ki.",
      "Mit höchster Priorität senden": "Küldés legmagasabb prioritással",
      "Mitglieder": "Tagok",
      "Mitglieder ({n})": "Tagok ({n})",
      "Mitglieder hinzufügen": "Tagok hozzáadása",
      "Nachricht bearbeiten": "Üzenet szerkesztése",
      "Nachricht für alle löschen?": "Törlöd az üzenetet mindenkinél?",
      "Nachricht gelöscht": "Üzenet törölve",
      "Nachricht schreiben": "Írj üzenetet",
      "Nachrichten (Datenbank)": "Üzenetek (adatbázis)",
      "Nachrichten durchsuchen": "Üzenetek keresése",
      "Nachrichten werden automatisch nach {n} Tagen gelöscht (änderbar unter Einstellungen → Geräte & Dienste → HA Chat → Konfigurieren).": "Az üzenetek {n} nap után automatikusan törlődnek (módosítható: Beállítások → Eszközök és szolgáltatások → HA Chat → Konfigurálás).",
      "Nachrichteninfo": "Üzenetinfó",
      "Neuer Chat": "Új csevegés",
      "Neuere Nachrichten werden geladen …": "Újabb üzenetek betöltése…",
      "Noch keine Chats – starte mit +": "Még nincs csevegés – kezdd a + gombbal",
      "Noch keine Chats.": "Még nincs csevegés.",
      "Noch keine Dateien": "Még nincsenek fájlok",
      "Noch keine Fotos oder Videos": "Még nincsenek fotók vagy videók",
      "Noch keine Gruppenbeschreibung": "Még nincs csoportleírás",
      "Noch keine Links": "Még nincsenek hivatkozások",
      "Noch keine Nachrichten": "Még nincsenek üzenetek",
      "Noch nicht gelesen ({n})": "Még nem olvasta ({n})",
      "Noch von niemandem": "Még senki",
      "Nur für Administratoren": "Csak rendszergazdáknak",
      "Nur für dich löschen?": "Csak nálad törlöd?",
      "Online-Status ist verborgen": "Az online állapot rejtve",
      "Online-Status wird angezeigt": "Az online állapot látható",
      "Online-Status zeigen": "Online állapot megjelenítése",
      "Optional: Text dazu schreiben": "Nem kötelező: adj hozzá szöveget",
      "Originalqualität (nicht verkleinern)": "Eredeti minőség (nincs kicsinyítés)",
      "Platzbedarf je Chat": "Foglalt hely csevegésenként",
      "Privater Chat für berechtigte Benutzer (WhatsApp-ähnlich).": "Privát csevegés jogosult felhasználóknak (WhatsApp-szerű).",
      "Profil- & Gruppenbilder": "Profil- és csoportképek",
      "Profilbild entfernen": "Profilkép eltávolítása",
      "Profilbild festlegen": "Profilkép beállítása",
      "Profilbild ändern": "Profilkép módosítása",
      "Push bereit": "push kész",
      "Push nicht eingerichtet": "push nincs beállítva",
      "Reaktion": "Reakció",
      "Reaktionen": "Reakciók",
      "Reaktionen anzeigen": "Reakciók megjelenítése",
      "Schließen": "Bezárás",
      "Schnell antworten an {name}": "Gyors válasz neki: {name}",
      "Seite bzw. App neu laden": "Töltsd újra az oldalt vagy az appot",
      "Sende … (noch {n})": "Küldés… (még {n})",
      "Senden": "Küldés",
      "Speicher": "Tárhely",
      "Speicher & Geräte": "Tárhely és eszközök",
      "Speicher & Geräte (Admin)": "Tárhely és eszközök (admin)",
      "Speichern": "Mentés",
      "Sperre jetzt das Display oder wechsle in eine andere App – so prüfst du, ob Nachrichten auch bei geschlossener App ankommen.": "Zárold le most a képernyőt, vagy válts egy másik appra – így ellenőrizhető, hogy az üzenetek bezárt app mellett is megérkeznek-e.",
      "Sprache": "Nyelv",
      "Stand vor {age}": "{age} ezelőtt",
      "Standort": "Helyzet",
      "Standort in Karten-App öffnen": "Helyzet megnyitása a térképappban",
      "Standort senden": "Helyzet küldése",
      "Standort wird bei der Companion App angefragt …": "helyzet lekérése a Companion apptól…",
      "Suchbegriff": "Keresőszó",
      "Suche fehlgeschlagen": "A keresés sikertelen",
      "Suche schließen": "Keresés bezárása",
      "Suche …": "Keresés…",
      "Text kopieren": "Szöveg másolása",
      "Tiere & Natur": "Állatok és természet",
      "Tipps, falls keine Benachrichtigung ankommt": "Tippek, ha nem érkezik értesítés",
      "Tippst du die Benachrichtigung an, öffnet sich <b>{link}</b> – dort, wo du die Chat-Karte benutzt.": "Az értesítésre koppintva megnyílik: <b>{link}</b> – ahol a csevegőkártyát használod.",
      "Titel": "Cím",
      "Trotzdem senden": "Küldés mégis",
      "Unbekannt": "Ismeretlen",
      "Ungelesene Nachrichten, letzte Nachrichten und Schnellantwort.": "Olvasatlan üzenetek, legutóbbi üzenetek és gyors válasz.",
      "Upload fehlgeschlagen ({status})": "A feltöltés sikertelen ({status})",
      "Verlassen": "Kilépés",
      "Verlauf leeren": "Előzmények ürítése",
      "Verlauf von „{name}“ leeren?": "Üríted a(z) „{name}” előzményeit?",
      "Version der Chat-Karte": "A csevegőkártya verziója",
      "Version ohne Google-Dienste (F-Droid): Companion App → Server → „Dauerhafte Verbindung“ auf „Immer“.": "Google-szolgáltatások nélküli verzió (F-Droid): Companion app → Szerver → „Állandó kapcsolat”: „Mindig”.",
      "Verwaiste Dateien entfernen?": "Eltávolítod az árva fájlokat?",
      "Video": "Videó",
      "Weitere Optionen": "További lehetőségek",
      "Weitergeleitet": "Továbbított",
      "Weiterleiten": "Továbbítás",
      "Weiterleiten an …": "Továbbítás ide…",
      "Wichtig": "Fontos",
      "Wichtige Nachricht schreiben": "Írj fontos üzenetet",
      "Worum geht es in dieser Gruppe? (für alle Mitglieder sichtbar)": "Miről szól ez a csoport? (minden tag látja)",
      "Wähle links einen Chat aus oder starte einen neuen.": "Válassz egy csevegést bal oldalon, vagy indíts újat.",
      "Xiaomi, Huawei, Honor, Oppo, teils Samsung: „Autostart“ erlauben und die App von „Schlafende Apps“ ausnehmen.": "Xiaomi, Huawei, Honor, Oppo, egyes Samsung készülékek: engedélyezd az „Automatikus indítást”, és vedd ki az appot az „Alvó alkalmazások” közül.",
      "Zu den neuesten Nachrichten": "Ugrás a legújabb üzenetekhez",
      "Zugriff verweigert": "hozzáférés megtagadva",
      "Zuhause & Alltag": "Otthon és hétköznapok",
      "Zuletzt verwendet": "Nemrég használt",
      "Zum Empfangen braucht das Handy keine Verbindung nach Hause – Home Assistant selbst muss aber Internet haben. Zum Antworten aus der Benachrichtigung unterwegs ist Fernzugriff nötig (z. B. Home Assistant Cloud).": "Az értesítések fogadásához a telefonnak nem kell kapcsolódnia az otthoni hálózathoz – de a Home Assistantnak internet-hozzáférés kell. Ha úton az értesítésből válaszolnál, távoli hozzáférés szükséges (pl. Home Assistant Cloud).",
      "Zurück": "Vissza",
      "bearbeitet": "szerkesztve",
      "gehören zu keiner Nachricht mehr.": "már egyetlen üzenethez sem tartoznak.",
      "gelesen": "olvasva",
      "heute": "ma",
      "heute 1 Chat-Push": "ma 1 csevegő-push",
      "heute {n} Chat-Pushs": "ma {n} csevegő-push",
      "in Karten öffnen": "megnyitás a térképen",
      "kein aktueller Standort erhalten": "nem érkezett aktuális helyzet",
      "keine Standortdaten von der App": "nincs helyzetadat az apptól",
      "nicht verfügbar": "nem érhető el",
      "nur über HTTPS möglich": "csak HTTPS-en keresztül lehetséges",
      "online": "online",
      "seit {date}": "{date} óta",
      "wird ermittelt …": "helymeghatározás…",
      "z. B. /dashboard-chat/0 – leer lassen, um den Chat in einem Fenster zu öffnen": "pl. /dashboard-chat/0 – hagyd üresen, ha a csevegés ablakban nyíljon meg",
      "z. B. 600px oder 80vh": "pl. 600px vagy 80vh",
      "zu groß (max. 100 MB)": "túl nagy (max. 100 MB)",
      "zuletzt online am {date} um {time}": "utoljára {date} {time}-kor",
      "zuletzt online gestern um {time}": "utoljára tegnap {time}-kor",
      "zuletzt online heute um {time}": "utoljára ma {time}-kor",
      "{name} entfernen": "{name} eltávolítása",
      "{name} hat die Gruppe verlassen": "{name} kilépett a csoportból",
      "{name} schreibt": "{name} ír",
      "{name} schreibt …": "{name} ír…",
      "{n} Anhänge": "{n} melléklet",
      "{n} Dateien": "{n} fájl",
      "{n} Dateien – der Text wird mit der ersten gesendet": "{n} fájl – a szöveg az elsővel megy",
      "{n} Min.": "{n} perc",
      "{n} Nachrichten": "{n} üzenet",
      "{n} Sek.": "{n} mp",
      "{n} Std.": "{n} óra",
      "{n} Tage": "{n} nap",
      "{n} Tagen": "{n} nap",
      "{n} neu": "{n} új",
      "{n} online": "{n} online",
      "{n} ungelesen": "{n} olvasatlan",
      "{n} verwaiste Dateien": "{n} árva fájl",
      "Ältere Nachrichten in allen Chats löschen: älter als": "Régi üzenetek törlése minden csevegésben: régebbiek, mint",
      "Ältere Nachrichten werden geladen …": "Régebbi üzenetek betöltése…",
      "Öffnen": "Megnyitás",
      "„App-Aktivität pausieren, wenn nicht verwendet“ ausschalten.": "Kapcsold ki az „Alkalmazástevékenység szüneteltetése, ha nincs használatban” opciót.",
      "heute, {time}": "ma, {time}",
      "morgen, {time}": "holnap, {time}",
      "Stummgeschaltet: immer": "Némítva: mindig",
      "Stummgeschaltet bis {when}": "Némítva eddig: {when}",
      "Aus": "Ki",
      "{start}–{end} Uhr": "{start}–{end}",
      "Vorgabe: {start}–{end} Uhr": "Alapértelmezés: {start}–{end}",
      "Vorgabe: aus": "Alapértelmezés: ki",
      "gerade aktiv": "most aktív",
      "Täglich um {time} Uhr": "Naponta {time}-kor",
      "In 1 Stunde": "1 óra múlva",
      "Heute 18:00": "Ma 18:00",
      "Morgen 08:00": "Holnap 08:00",
      "Morgen 18:00": "Holnap 18:00",
      "Montag 08:00": "Hétfő 08:00",
      "Datum und Uhrzeit": "Dátum és idő",
      "{n} Mitglieder": "{n} tag",
      "Angeheftet": "Kitűzve",
      "Erinnerung": "Emlékeztető",
      "Zur Nachricht": "Ugrás az üzenethez",
      "Umfrage beenden?": "Lezárod a szavazást?",
      "Beenden": "Lezárás",
      "Danach kann niemand mehr abstimmen.": "Utána senki sem szavazhat.",
      "Nicht mehr anheften": "Kitűzés megszüntetése",
      "Anheften": "Kitűzés",
      "Erinnere mich": "Emlékeztess",
      "Als Termin übernehmen": "Hozzáadás eseményként",
      "Nicht mehr angeheftet": "Kitűzés megszüntetve",
      "Stummschaltung ändern": "Némítás módosítása",
      "Stummschalten": "Némítás",
      "Geplante Nachrichten ({n})": "Ütemezett üzenetek ({n})",
      "Ruhezeiten": "Csendes időszak",
      "Tagesübersicht": "Napi áttekintés",
      "Geplant & Erinnerungen": "Ütemezések és emlékeztetők",
      "{n} ausstehend": "{n} függőben",
      "Nichts geplant": "Nincs ütemezve semmi",
      "Umfrage": "Szavazás",
      "Später senden": "Küldés később",
      "Text jetzt schreiben, zu einer gewählten Zeit senden": "Írd meg most, a választott időpontban megy el",
      "„{name}“ stummschalten": "„{name}” némítása",
      "Keine Push-Benachrichtigungen für diesen Chat. Nachrichten kommen weiter an und zählen als ungelesen. Nachrichten mit höchster Priorität kommen trotzdem durch.": "Nincs push-értesítés ehhez a csevegéshez. Az üzenetek továbbra is megérkeznek, és olvasatlannak számítanak. A legmagasabb prioritású üzenetek így is átjutnak.",
      "8 Stunden": "8 óra",
      "1 Woche": "1 hét",
      "Immer": "Mindig",
      "Stummschaltung aufheben": "Némítás feloldása",
      "Stummschaltung aufgehoben": "Némítás feloldva",
      "Chat stummgeschaltet": "Csevegés némítva",
      "Angeheftet ({i}/{n})": "Kitűzve ({i}/{n})",
      "Mehrfachauswahl": "több válasz",
      "anonym": "névtelen",
      "1 Person hat abgestimmt": "1 személy szavazott",
      "{n} Personen haben abgestimmt": "{n} személy szavazott",
      "Noch keine Stimmen": "Még nincs szavazat",
      "beendet": "lezárva",
      "endet {when}": "vége: {when}",
      "Umfrage beenden": "Szavazás lezárása",
      "Umfrage erstellen": "Szavazás létrehozása",
      "Frage": "Kérdés",
      "Mehrere Antworten erlauben": "Több válasz engedélyezése",
      "Anonym": "Névtelen",
      "Man sieht nur die Anzahl der Stimmen, nicht wer wofür gestimmt hat.": "Csak a szavazatok száma látszik, az nem, hogy ki mire szavazott.",
      "Automatisch beenden": "Automatikus lezárás",
      "Erstellen": "Létrehozás",
      "Bitte mindestens 2 Antworten angeben": "Adj meg legalább 2 választ",
      "Bitte Datum und Uhrzeit wählen": "Válassz dátumot és időt",
      "Der Zeitpunkt liegt in der Vergangenheit": "Ez az időpont már elmúlt",
      "An „{name}“": "Neki: „{name}”",
      "Planen": "Ütemezés",
      "Geplant: {when}": "Ütemezve: {when}",
      "Zur gewählten Zeit kommt eine Erinnerung in deinen Kanal „Home – Messages“ – auch während deiner Ruhezeit.": "A választott időpontban emlékeztető érkezik a „Home – Messages” csatornádba – a csendes időszakban is.",
      "Erinnern": "Emlékeztetés",
      "Erinnerung: {when}": "Emlékeztető: {when}",
      "Erinnerung · {name}": "Emlékeztető · {name}",
      "An {name}": "Neki: {name}",
      "Jetzt senden": "Küldés most",
      "Nicht senden": "Ne küldd el",
      "Geplante Nachrichten": "Ütemezett üzenetek",
      "Nichts geplant. Eine Nachricht planst du über das Uhr-Symbol unter dem Eingabefeld, eine Erinnerung über eine Nachricht → „Erinnere mich“.": "Nincs ütemezve semmi. Üzenetet a beviteli mező alatti óra ikonnal ütemezhetsz, emlékeztetőt egy üzenetből → „Emlékeztess”.",
      "Entfernt": "Eltávolítva",
      "ausgeschaltet": "kikapcsolva",
      "In der Ruhezeit bekommst du keine Push-Benachrichtigungen, danach eine Zusammenfassung. Nachrichten mit höchster Priorität und deine Erinnerungen kommen immer durch.": "A csendes időszakban nem kapsz push-értesítést, utána egyetlen összefoglalót. A legmagasabb prioritású üzenetek és az emlékeztetőid mindig átjutnak.",
      "Vorgabe des Administrators": "A rendszergazda alapértelmezése",
      "Eigene Ruhezeit": "Saját csendes időszak",
      "Beginn": "Kezdés",
      "Ende": "Vége",
      "Keine Ruhezeit": "Nincs csendes időszak",
      "Ruhezeiten gespeichert": "Csendes időszak mentve",
      "Jeden Morgen deine Termine des Tages als Nachricht in „Home – Messages“. An Tagen ohne Termine kommt je nach Einstellung des Administrators nichts.": "Minden reggel a napi eseményeid üzenetként a „Home – Messages” csatornában. Esemény nélküli napokon – a rendszergazda beállításától függően – nem érkezik semmi.",
      "Tagesübersicht senden": "Napi áttekintés küldése",
      "Uhrzeit": "Időpont",
      "Kalender": "Naptárak",
      "Keine Kalender gefunden.": "Nem található naptár.",
      "Bitte mindestens einen Kalender wählen": "Válassz legalább egy naptárt",
      "Tagesübersicht gespeichert": "Napi áttekintés mentve",
      "Der Familienplaner ist nicht erreichbar.": "A családi tervező nem érhető el.",
      "Du darfst im Familienplaner keine Termine anlegen. Bitte wende dich an den Administrator.": "Nem hozhatsz létre eseményt a családi tervezőben. Fordulj a rendszergazdához.",
      "Datum": "Dátum",
      "Ganztägig": "Egész nap",
      "Für wen?": "Kinek?",
      "Im Familienplaner sind keine Personen angelegt.": "A családi tervezőben nincsenek személyek.",
      "Die Nachricht wird als Notiz zum Termin übernommen.": "Az üzenet jegyzetként kerül az eseményhez.",
      "Eintragen": "Hozzáadás",
      "Bitte ein Datum wählen": "Válassz dátumot",
      "Bitte mindestens eine Person auswählen": "Válassz legalább egy személyt",
      "Termin im Familienplaner eingetragen": "Esemény hozzáadva a családi tervezőhöz",
      "Haus": "Ház",
      "Chat exportieren": "Csevegés exportálása",
      "„/{name}“ ausführen?": "Futtatod: „/{name}”?",
      "Ausführen": "Futtatás",
      "Dieser Befehl löst eine Aktion in Home Assistant aus.": "Ez a parancs műveletet indít a Home Assistantban.",
      "Wichtige Nachricht": "Fontos üzenet",
      "Nachricht": "Üzenet",
      "Assist fragen, z. B. „Ist die Haustür zu?“": "Kérdezd az Assistot, pl. „Zárva van a bejárati ajtó?”",
      "„{name}“ exportieren": "„{name}” exportálása",
      "Die Seite enthält alle Nachrichten, die du in diesem Chat siehst – mit verkleinerten Fotos. Über „Teilen“ oder „Drucken“ kannst du sie als PDF sichern.": "Az oldal tartalmazza az összes üzenetet, amelyet ebben a csevegésben látsz – kicsinyített fotókkal. A „Megosztás” vagy „Nyomtatás” funkcióval PDF-ként mentheted.",
      "Bei langen Chats mit vielen Fotos dauert das Öffnen etwas. Der Link gilt 10 Minuten.": "A sok fotót tartalmazó hosszú csevegések megnyitása eltarthat egy ideig. A hivatkozás 10 percig érvényes.",
      "Export öffnen": "Export megnyitása",
      "Erwähnen": "Megemlítés",
      "Befehl": "Parancs",
      "Vollbild": "Teljes képernyő",
      "Chat im Vollbild auf dem Handy – die Leiste von Home Assistant bleibt bedienbar. Am besten allein auf einem eigenen Tab.": "Teljes képernyős csevegés a telefonon – a Home Assistant sávja használható marad. Legjobb egyedül egy külön nézetben."
    },
    it: {
      "Schnellantworten": "Risposte rapide",
      "Vorlagen bearbeiten …": "Modifica modelli…",
      "Vorlage hinzufügen": "Aggiungi modello",
      "Standard wiederherstellen": "Ripristina i modelli predefiniti",
      "Noch keine Vorlagen": "Ancora nessun modello",
      "Vorlage": "Modello",
      "Bin unterwegs 🚗": "Sto arrivando 🚗",
      "Komme etwas später": "Arrivo un po' più tardi",
      "Bin gleich da": "Arrivo subito",
      "Essen ist fertig! 😋": "È pronto in tavola! 😋",
      "Ruf mich bitte an 📞": "Chiamami, per favore 📞",
      "Dateien hier ablegen": "Trascina qui i file",
      "Ich": "Io",
      " und ": " e ",
      "1 Anhang": "1 allegato",
      "1 Datei": "1 file",
      "1 Nachricht": "1 messaggio",
      "1 verwaiste Datei": "1 file orfano",
      "<b>In {s} Sekunden</b> kommt eine Test-Benachrichtigung auf dein Gerät.": "<b>Tra {s} secondi</b> arriverà una notifica di prova sul tuo dispositivo.",
      "<b>In {s} Sekunden</b> kommt eine Test-Benachrichtigung auf {n} Geräte.": "<b>Tra {s} secondi</b> arriverà una notifica di prova su {n} dispositivi.",
      "<b>Kein Standort verfügbar.</b> Bitte prüfen:<br>• Ist auf dem Handy die Standortermittlung (GPS) eingeschaltet?<br>• Darf die Companion App den Standort verwenden – auch im Hintergrund? (In der App: Einstellungen → Companion App → Sensoren bzw. Standort)<br>• Ist dein Home-Assistant-Benutzer einer Person mit diesem Handy zugeordnet? (Einstellungen → Personen)": "<b>Nessuna posizione disponibile.</b> Controlla:<br>• La localizzazione (GPS) è attiva sul telefono?<br>• L'app Companion può usare la tua posizione, anche in background? (Nell'app: Impostazioni → App Companion → Sensori o Posizione)<br>• Il tuo utente di Home Assistant è assegnato a una persona con questo telefono? (Impostazioni → Persone)",
      "Abbrechen": "Annulla",
      "Abfrage fehlgeschlagen": "Richiesta non riuscita",
      "Achtung: Ein aktueller Standort war nicht verfügbar. Das ist der <b>letzte bekannte Standort von vor {age}</b>.": "Nota: non era disponibile una posizione attuale. Questa è l'<b>ultima posizione nota di {age} fa</b>.",
      "Akku: „Nicht eingeschränkt“ bzw. Akku-Optimierung für Home Assistant ausschalten.": "Batteria: imposta «Senza restrizioni» o disattiva l'ottimizzazione della batteria per Home Assistant.",
      "Alle": "Tutti",
      "Alle Bilder, Videos und Dateien in „{name}“ löschen?": "Eliminare tutte le foto, i video e i file di «{name}»?",
      "Alle Nachrichten in „{name}“ löschen?": "Eliminare tutti i messaggi di «{name}»?",
      "Alle Nachrichten löschen, die älter als {n} Tage sind?": "Eliminare tutti i messaggi più vecchi di {n} giorni?",
      "Alle bisherigen Nachrichten verschwinden nur bei dir. Die anderen sehen sie weiterhin, neue Nachrichten kommen ganz normal an.": "Tutti i messaggi precedenti spariscono solo per te. Gli altri continuano a vederli e i nuovi messaggi arrivano come sempre.",
      "Alter in Tagen": "Età in giorni",
      "An {n} Chats weitergeleitet": "Inoltrato a {n} chat",
      "Andere sehen, ob du gerade online bist und wann du zuletzt online warst. Schaltest du das aus, siehst du auch den Status der anderen nicht.": "Gli altri vedono se sei online e quando lo sei stato l'ultima volta. Se lo disattivi, non vedrai nemmeno lo stato degli altri.",
      "Anhang": "Allegato",
      "Anhängen": "Allega",
      "Anhängen: Kamera, Fotos, Datei oder Standort": "Allega: fotocamera, foto, file o posizione",
      "Antwort": "Risposta",
      "Antwort an {name} …": "Rispondi a {name}…",
      "Antworten": "Rispondi",
      "Anzahl angezeigter Nachrichten": "Numero di messaggi mostrati",
      "App nicht erreichbar": "app non raggiungibile",
      "Audiodatei": "File audio",
      "Auf dem Handy bildschirmfüllend": "Schermo intero sul telefono",
      "Automatisch (Sprache des Benutzerprofils)": "Automatico (lingua del profilo utente)",
      "Bearbeiten": "Modifica",
      "Benachrichtigungsdienst fehlt (Home Assistant neu starten)": "servizio di notifica mancante (riavvia Home Assistant)",
      "Beschreibung bearbeiten": "Modifica descrizione",
      "Beschreibung entfernt": "Descrizione rimossa",
      "Beschreibung gespeichert": "Descrizione salvata",
      "Beschreibung hinzufügen": "Aggiungi descrizione",
      "Bild": "Immagine",
      "Bilder, Videos & Dateien": "Foto, video e file",
      "Bitte Gruppennamen eingeben": "Inserisci un nome per il gruppo",
      "Bitte warten, das kann bis zu 25 Sekunden dauern …": "Attendi, può richiedere fino a 25 secondi…",
      "Chat": "Chat",
      "Chat für beide löschen": "Elimina la chat per entrambi",
      "Chat löschen": "Elimina chat",
      "Chat schließen": "Chiudi chat",
      "Chat starten": "Avvia chat",
      "Chat und alle Nachrichten löschen?": "Eliminare la chat e tutti i messaggi?",
      "Chat {name} öffnen": "Apri la chat {name}",
      "Chat „{name}“ komplett löschen?": "Eliminare completamente la chat «{name}»?",
      "Chats durchsuchen": "Cerca chat",
      "Dashboard zum Öffnen (statt Fenster)": "Dashboard da aprire (invece di una finestra)",
      "Datei": "File",
      "Dateien": "File",
      "Dein Benutzer ist keiner Person zugeordnet": "il tuo utente non è assegnato a una persona",
      "Dein persönlicher Kanal: Hier schickt Home Assistant Meldungen aus Automationen, die nur für dich bestimmt sind. Niemand sonst sieht diesen Chat.": "Il tuo canale personale: qui Home Assistant invia i messaggi delle automazioni destinati solo a te. Nessun altro vede questa chat.",
      "Deine Geräte können zurzeit keine Push empfangen. Öffne die Companion App einmal, erlaube Benachrichtigungen und starte Home Assistant ggf. neu.": "I tuoi dispositivi al momento non possono ricevere notifiche push. Apri una volta l'app Companion, consenti le notifiche e, se necessario, riavvia Home Assistant.",
      "Der Chat wird für euch beide gelöscht.": "La chat verrà eliminata per entrambi.",
      "Der Name ist dein Anzeigename aus deinem Home-Assistant-Profil (unten links auf deinen Namen tippen).": "Il nome è il nome visualizzato del tuo profilo di Home Assistant (tocca il tuo nome in basso a sinistra).",
      "Der Standort ist ungenau (±{acc} m).": "La posizione è imprecisa (±{acc} m).",
      "Die App darf im Hintergrund bleiben; Wegwischen schadet nicht – die Push kommt von Apple.": "L'app può restare in background; chiuderla con uno swipe non è un problema: la notifica push arriva da Apple.",
      "Die App nie mit „Beenden erzwingen“ stoppen – danach kommen keine Pushs, bis sie wieder geöffnet wurde.": "Non chiudere mai l'app con «Termina» / «Arresto forzato»: dopo non arrivano più notifiche finché non viene riaperta.",
      "Die Integration „HA Chat“ ist noch nicht eingerichtet (Einstellungen → Geräte & Dienste).": "L'integrazione «HA Chat» non è ancora configurata (Impostazioni → Dispositivi e servizi).",
      "Die Nachricht verschwindet nur bei dir. Alle anderen sehen sie weiterhin.": "Il messaggio sparisce solo per te. Tutti gli altri continuano a vederlo.",
      "Die kostenlose Push-Zustellung von Home Assistant erlaubt 500 Benachrichtigungen pro Gerät und Tag – für alle Automationen zusammen. Kurz hintereinander geschriebene Nachrichten fasst HA Chat zu einer Push zusammen. Ab 350 Chat-Pushs an einem Tag wird gedrosselt (höchstens eine je Chat alle 10 Minuten, Nachrichten mit höchster Priorität ausgenommen), damit z. B. Alarm-Meldungen nicht ausfallen.": "Il servizio push gratuito di Home Assistant consente 500 notifiche per dispositivo al giorno, per tutte le automazioni insieme. HA Chat raggruppa in una sola notifica i messaggi scritti in rapida successione. Da 350 notifiche della chat al giorno le limita (al massimo una per chat ogni 10 minuti, tranne la priorità massima), così che ad esempio gli avvisi di allarme non vadano persi.",
      "Dienst fehlt – Home Assistant neu starten": "servizio mancante: riavvia Home Assistant",
      "Diese Dateien gehören zu keiner Nachricht mehr (z. B. abgebrochene Uploads).": "Questi file non appartengono più a nessun messaggio (ad es. caricamenti annullati).",
      "Diese Nachricht wurde gelöscht": "Questo messaggio è stato eliminato",
      "Dieses Bildformat kann hier nicht gelesen werden. Bitte ein JPEG- oder PNG-Bild wählen.": "Questo formato di immagine non può essere letto qui. Scegli un'immagine JPEG o PNG.",
      "Direktchat": "Chat diretta",
      "Direktnachricht": "Messaggio diretto",
      "Dort „Zeitkritische Mitteilungen“ erlauben – nötig, damit Nachrichten mit <b>höchster Priorität</b> auch im Fokus- bzw. „Nicht stören“-Modus durchkommen.": "Consenti lì le «Notifiche urgenti»: servono perché i messaggi con <b>priorità massima</b> arrivino anche in modalità Full immersion / Non disturbare.",
      "Du": "Tu",
      "Du bist für den Chat nicht freigeschaltet.": "Non hai accesso alla chat.",
      "Du bist für den Chat nicht freigeschaltet. Ein Administrator kann dich unter Einstellungen → Geräte & Dienste → HA Chat → Konfigurieren hinzufügen.": "Non hai accesso alla chat. Un amministratore può aggiungerti in Impostazioni → Dispositivi e servizi → HA Chat → Configura.",
      "Ein genauerer Standort kann noch kommen …": "Potrebbe ancora arrivare una posizione più precisa…",
      "Einstellungen → Apps → Home Assistant → Benachrichtigungen: erlauben; Kategorie „Chat“ auf „Ton und Pop-up“.": "Impostazioni → App → Home Assistant → Notifiche: consenti; categoria «Chat» su «Suono e pop-up».",
      "Einstellungen → Mitteilungen → Home Assistant: „Mitteilungen erlauben“, Sperrbildschirm, Banner und Töne einschalten.": "Impostazioni → Notifiche → Home Assistant: attiva «Consenti notifiche», Schermata di blocco, Banner e Suoni.",
      "Emoji": "Emoji",
      "Emoji einfügen": "Inserisci emoji",
      "Entfernen": "Rimuovi",
      "Erledigt": "Fatto",
      "Erledigt – {what} entfernt": "Fatto: {what} rimosso",
      "Erreichbarkeit": "Ricezione",
      "Erreichbarkeit testen": "Prova la ricezione",
      "Ersteller": "creatore",
      "Es werden die 80 neuesten Treffer angezeigt – Suchbegriff genauer fassen.": "Vengono mostrati gli 80 risultati più recenti: prova un termine più preciso.",
      "Essen & Trinken": "Cibo e bevande",
      "Fokus-Modi (Einstellungen → Fokus): bei Home Assistant „Zeitkritische Mitteilungen“ zulassen. Normale Chat-Nachrichten halten sich an den Fokus.": "Full immersion (Impostazioni → Full immersion): consenti le «Notifiche urgenti» per Home Assistant. I normali messaggi della chat rispettano la modalità.",
      "Foto": "Foto",
      "Foto aufnehmen": "Scatta foto",
      "Fotos & Videos aus der Galerie": "Foto e video dalla galleria",
      "Für Dringendes: kommt auch bei „Nicht stören“ an": "Per le urgenze: arriva anche con Non disturbare",
      "Für alle Mitglieder, mit allen Nachrichten und Dateien.": "Per tutti i membri, con tutti i messaggi e i file.",
      "Für alle Mitglieder, mitsamt Anhängen. Der Chat selbst bleibt bestehen.": "Per tutti i membri, allegati inclusi. La chat resta.",
      "Für alle Mitglieder. Textnachrichten bleiben erhalten. Das lässt sich nicht rückgängig machen.": "Per tutti i membri. I messaggi di testo restano. Non si può annullare.",
      "Für alle löschen": "Elimina per tutti",
      "Für deinen Benutzer ist kein Smartphone mit der <b>Home Assistant Companion App</b> angemeldet. Installiere die App und melde dich mit deinem Benutzer an – dann bekommst du Chat-Nachrichten als Push.": "Nessun telefono con l'<b>app Companion di Home Assistant</b> ha effettuato l'accesso con il tuo utente. Installa l'app e accedi con il tuo utente: così riceverai i messaggi della chat come notifiche push.",
      "Für mich löschen": "Elimina per me",
      "GPS dieses Geräts": "GPS di questo dispositivo",
      "Gelesen": "Letto",
      "Gelesen ({n})": "Letto ({n})",
      "Gelöschte Nachricht": "Messaggio eliminato",
      "Gemeinsamer Kanal aller {n} Chat-Benutzer. Hier schreibt auch Home Assistant selbst (z. B. Meldungen aus Automationen).": "Canale comune di tutti i {n} utenti della chat. Anche Home Assistant scrive qui (ad es. messaggi delle automazioni).",
      "Gesamt": "Totale",
      "Gesendet": "Inviato",
      "Gesichter": "Facce",
      "Gesten & Menschen": "Gesti e persone",
      "Gestern": "Ieri",
      "Gruppe": "Gruppo",
      "Gruppe für alle löschen?": "Eliminare il gruppo per tutti?",
      "Gruppe löschen": "Elimina gruppo",
      "Gruppe umbenennen": "Rinomina gruppo",
      "Gruppe verlassen": "Lascia il gruppo",
      "Gruppe verlassen?": "Lasciare il gruppo?",
      "Gruppe · {n} Mitglieder": "Gruppo · {n} membri",
      "Gruppenbeschreibung": "Descrizione del gruppo",
      "Gruppenbild entfernen": "Rimuovi l'immagine del gruppo",
      "Gruppenbild festlegen": "Imposta l'immagine del gruppo",
      "Gruppenbild gespeichert": "Immagine del gruppo salvata",
      "Gruppenbild ändern": "Cambia l'immagine del gruppo",
      "Gruppeninfo": "Info gruppo",
      "Gruppeninfo: Bild, Name & Beschreibung": "Info gruppo: immagine, nome e descrizione",
      "Gruppenname (bei mehreren Personen)": "Nome del gruppo (per più persone)",
      "HA Chat ist noch nicht eingerichtet.": "HA Chat non è ancora configurato.",
      "Herunterladen": "Scarica",
      "Herzen & Symbole": "Cuori e simboli",
      "Heute": "Oggi",
      "Hinzufügen": "Aggiungi",
      "Häufig": "Frequenti",
      "Höchste Priorität": "Priorità massima",
      "Höchste Priorität ausschalten": "Disattiva la priorità massima",
      "Höchstens 10 Chats": "Al massimo 10 chat",
      "Höchstens 10 Dateien auf einmal": "Al massimo 10 file alla volta",
      "Höhe auf PC/Tablet": "Altezza su PC/tablet",
      "Im Chat zeigen": "Mostra nella chat",
      "In allen Chats": "In tutte le chat",
      "In allen Chats und für alle Benutzer, mitsamt Anhängen.": "In tutte le chat e per tutti gli utenti, allegati inclusi.",
      "In allen Nachrichten nach „{q}“ suchen": "Cerca «{q}» in tutti i messaggi",
      "In diesem Chat suchen": "Cerca in questa chat",
      "In „{name}“": "In «{name}»",
      "Info": "Info",
      "Info: gelesen von …": "Info: letto da…",
      "Jeder kann seine Erreichbarkeit unter Profil → „Erreichbarkeit testen“ selbst prüfen.": "Ognuno può verificare la propria ricezione in Profilo → «Prova la ricezione».",
      "Kanal": "Canale",
      "Karte {card} ≠ Integration {server} · neu laden": "Scheda {card} ≠ integrazione {server} · ricarica",
      "Kategorie „Chat – Wichtig“ (erscheint nach der ersten Nachricht mit höchster Priorität): „Nicht stören ignorieren“ erlauben.": "Categoria «Chat – Importante» (compare dopo il primo messaggio con priorità massima): consenti «Ignora Non disturbare».",
      "Kein Smartphone mit der Companion App – bekommt keine Push-Nachrichten": "Nessun telefono con l'app Companion: non riceve notifiche push",
      "Keine Chats mit diesem Namen": "Nessuna chat con questo nome",
      "Keine Nachrichten mit „{q}“ gefunden.": "Nessun messaggio trovato per «{q}».",
      "Keine neuen Nachrichten": "Nessun nuovo messaggio",
      "Keine weiteren berechtigten Personen vorhanden.": "Non ci sono altre persone con accesso.",
      "Kommt bei den Empfängern auch durch „Nicht stören“ bzw. den Fokus-Modus (wenn erlaubt). Gilt für die nächste Nachricht.": "Arriva anche con la modalità Non disturbare / Full immersion dei destinatari (se consentito). Vale per il prossimo messaggio.",
      "Kompakt": "Compatta",
      "Kontaktinfo": "Info contatto",
      "Lade Nachrichten …": "Caricamento dei messaggi…",
      "Lade …": "Caricamento…",
      "Laden fehlgeschlagen": "Caricamento non riuscito",
      "Leeren": "Svuota",
      "Links": "Link",
      "Löschen": "Elimina",
      "Medien": "Media",
      "Medien löschen": "Elimina media",
      "Medien, Dateien & Links": "Media, file e link",
      "Mehr laden": "Carica altri",
      "Mein Profil": "Il mio profilo",
      "Mindestens 2 Zeichen eingeben. Gesucht wird in Texten und Dateinamen.": "Inserisci almeno 2 caratteri. Vengono cercati testi e nomi dei file.",
      "Mit höchster Priorität senden": "Invia con priorità massima",
      "Mitglieder": "Membri",
      "Mitglieder ({n})": "Membri ({n})",
      "Mitglieder hinzufügen": "Aggiungi membri",
      "Nachricht bearbeiten": "Modifica messaggio",
      "Nachricht für alle löschen?": "Eliminare il messaggio per tutti?",
      "Nachricht gelöscht": "Messaggio eliminato",
      "Nachricht schreiben": "Scrivi un messaggio",
      "Nachrichten (Datenbank)": "Messaggi (database)",
      "Nachrichten durchsuchen": "Cerca messaggi",
      "Nachrichten werden automatisch nach {n} Tagen gelöscht (änderbar unter Einstellungen → Geräte & Dienste → HA Chat → Konfigurieren).": "I messaggi vengono eliminati automaticamente dopo {n} giorni (modificabile in Impostazioni → Dispositivi e servizi → HA Chat → Configura).",
      "Nachrichteninfo": "Info messaggio",
      "Neuer Chat": "Nuova chat",
      "Neuere Nachrichten werden geladen …": "Caricamento dei messaggi più recenti…",
      "Noch keine Chats – starte mit +": "Ancora nessuna chat: inizia con +",
      "Noch keine Chats.": "Ancora nessuna chat.",
      "Noch keine Dateien": "Ancora nessun file",
      "Noch keine Fotos oder Videos": "Ancora nessuna foto o video",
      "Noch keine Gruppenbeschreibung": "Ancora nessuna descrizione del gruppo",
      "Noch keine Links": "Ancora nessun link",
      "Noch keine Nachrichten": "Ancora nessun messaggio",
      "Noch nicht gelesen ({n})": "Non ancora letto ({n})",
      "Noch von niemandem": "Ancora da nessuno",
      "Nur für Administratoren": "Solo per amministratori",
      "Nur für dich löschen?": "Eliminare solo per te?",
      "Online-Status ist verborgen": "Lo stato online è nascosto",
      "Online-Status wird angezeigt": "Lo stato online è visibile",
      "Online-Status zeigen": "Mostra lo stato online",
      "Optional: Text dazu schreiben": "Facoltativo: aggiungi un testo",
      "Originalqualität (nicht verkleinern)": "Qualità originale (non ridimensionare)",
      "Platzbedarf je Chat": "Spazio occupato per chat",
      "Privater Chat für berechtigte Benutzer (WhatsApp-ähnlich).": "Chat privata per utenti autorizzati (come WhatsApp).",
      "Profil- & Gruppenbilder": "Immagini del profilo e dei gruppi",
      "Profilbild entfernen": "Rimuovi l'immagine del profilo",
      "Profilbild festlegen": "Imposta l'immagine del profilo",
      "Profilbild ändern": "Cambia l'immagine del profilo",
      "Push bereit": "push pronto",
      "Push nicht eingerichtet": "push non configurato",
      "Reaktion": "Reazione",
      "Reaktionen": "Reazioni",
      "Reaktionen anzeigen": "Mostra reazioni",
      "Schließen": "Chiudi",
      "Schnell antworten an {name}": "Risposta rapida a {name}",
      "Seite bzw. App neu laden": "Ricarica la pagina o l'app",
      "Sende … (noch {n})": "Invio… (ne mancano {n})",
      "Senden": "Invia",
      "Speicher": "Spazio",
      "Speicher & Geräte": "Spazio e dispositivi",
      "Speicher & Geräte (Admin)": "Spazio e dispositivi (admin)",
      "Speichern": "Salva",
      "Sperre jetzt das Display oder wechsle in eine andere App – so prüfst du, ob Nachrichten auch bei geschlossener App ankommen.": "Blocca ora lo schermo o passa a un'altra app: così si verifica che i messaggi arrivino anche con l'app chiusa.",
      "Sprache": "Lingua",
      "Stand vor {age}": "{age} fa",
      "Standort": "Posizione",
      "Standort in Karten-App öffnen": "Apri la posizione nell'app delle mappe",
      "Standort senden": "Invia posizione",
      "Standort wird bei der Companion App angefragt …": "richiesta della posizione all'app Companion…",
      "Suchbegriff": "Termine di ricerca",
      "Suche fehlgeschlagen": "Ricerca non riuscita",
      "Suche schließen": "Chiudi la ricerca",
      "Suche …": "Ricerca…",
      "Text kopieren": "Copia testo",
      "Tiere & Natur": "Animali e natura",
      "Tipps, falls keine Benachrichtigung ankommt": "Consigli se non arriva nessuna notifica",
      "Tippst du die Benachrichtigung an, öffnet sich <b>{link}</b> – dort, wo du die Chat-Karte benutzt.": "Toccando la notifica si apre <b>{link}</b>, dove usi la scheda della chat.",
      "Titel": "Titolo",
      "Trotzdem senden": "Invia comunque",
      "Unbekannt": "Sconosciuto",
      "Ungelesene Nachrichten, letzte Nachrichten und Schnellantwort.": "Messaggi non letti, ultimi messaggi e risposta rapida.",
      "Upload fehlgeschlagen ({status})": "Caricamento non riuscito ({status})",
      "Verlassen": "Esci",
      "Verlauf leeren": "Svuota la cronologia",
      "Verlauf von „{name}“ leeren?": "Svuotare la cronologia di «{name}»?",
      "Version der Chat-Karte": "Versione della scheda della chat",
      "Version ohne Google-Dienste (F-Droid): Companion App → Server → „Dauerhafte Verbindung“ auf „Immer“.": "Versione senza servizi Google (F-Droid): app Companion → Server → «Connessione persistente» su «Sempre».",
      "Verwaiste Dateien entfernen?": "Rimuovere i file orfani?",
      "Video": "Video",
      "Weitere Optionen": "Altre opzioni",
      "Weitergeleitet": "Inoltrato",
      "Weiterleiten": "Inoltra",
      "Weiterleiten an …": "Inoltra a…",
      "Wichtig": "Importante",
      "Wichtige Nachricht schreiben": "Scrivi un messaggio importante",
      "Worum geht es in dieser Gruppe? (für alle Mitglieder sichtbar)": "Di cosa tratta questo gruppo? (visibile a tutti i membri)",
      "Wähle links einen Chat aus oder starte einen neuen.": "Scegli una chat a sinistra o iniziane una nuova.",
      "Xiaomi, Huawei, Honor, Oppo, teils Samsung: „Autostart“ erlauben und die App von „Schlafende Apps“ ausnehmen.": "Xiaomi, Huawei, Honor, Oppo, alcuni Samsung: consenti l'«Avvio automatico» ed escludi l'app dalle «App in sospensione».",
      "Zu den neuesten Nachrichten": "Vai ai messaggi più recenti",
      "Zugriff verweigert": "accesso negato",
      "Zuhause & Alltag": "Casa e quotidiano",
      "Zuletzt verwendet": "Usati di recente",
      "Zum Empfangen braucht das Handy keine Verbindung nach Hause – Home Assistant selbst muss aber Internet haben. Zum Antworten aus der Benachrichtigung unterwegs ist Fernzugriff nötig (z. B. Home Assistant Cloud).": "Per ricevere notifiche il telefono non ha bisogno di collegarsi a casa, ma Home Assistant ha bisogno dell'accesso a internet. Per rispondere dalla notifica fuori casa serve l'accesso remoto (ad es. Home Assistant Cloud).",
      "Zurück": "Indietro",
      "bearbeitet": "modificato",
      "gehören zu keiner Nachricht mehr.": "non appartengono più a nessun messaggio.",
      "gelesen": "letto",
      "heute": "oggi",
      "heute 1 Chat-Push": "1 notifica della chat oggi",
      "heute {n} Chat-Pushs": "{n} notifiche della chat oggi",
      "in Karten öffnen": "apri nelle mappe",
      "kein aktueller Standort erhalten": "nessuna posizione attuale ricevuta",
      "keine Standortdaten von der App": "nessun dato di posizione dall'app",
      "nicht verfügbar": "non disponibile",
      "nur über HTTPS möglich": "possibile solo con HTTPS",
      "online": "online",
      "seit {date}": "dal {date}",
      "wird ermittelt …": "localizzazione…",
      "z. B. /dashboard-chat/0 – leer lassen, um den Chat in einem Fenster zu öffnen": "ad es. /dashboard-chat/0 – lascia vuoto per aprire la chat in una finestra",
      "z. B. 600px oder 80vh": "ad es. 600px o 80vh",
      "zu groß (max. 100 MB)": "troppo grande (max. 100 MB)",
      "zuletzt online am {date} um {time}": "ultimo accesso il {date} alle {time}",
      "zuletzt online gestern um {time}": "ultimo accesso ieri alle {time}",
      "zuletzt online heute um {time}": "ultimo accesso oggi alle {time}",
      "{name} entfernen": "Rimuovi {name}",
      "{name} hat die Gruppe verlassen": "{name} ha lasciato il gruppo",
      "{name} schreibt": "{name} sta scrivendo",
      "{name} schreibt …": "{name} sta scrivendo…",
      "{n} Anhänge": "{n} allegati",
      "{n} Dateien": "{n} file",
      "{n} Dateien – der Text wird mit der ersten gesendet": "{n} file: il testo viene inviato con il primo",
      "{n} Min.": "{n} min",
      "{n} Nachrichten": "{n} messaggi",
      "{n} Sek.": "{n} s",
      "{n} Std.": "{n} h",
      "{n} Tage": "{n} giorni",
      "{n} Tagen": "{n} giorni",
      "{n} neu": "{n} nuovi",
      "{n} online": "{n} online",
      "{n} ungelesen": "{n} non letti",
      "{n} verwaiste Dateien": "{n} file orfani",
      "Ältere Nachrichten in allen Chats löschen: älter als": "Elimina i messaggi vecchi in tutte le chat: più vecchi di",
      "Ältere Nachrichten werden geladen …": "Caricamento dei messaggi precedenti…",
      "Öffnen": "Apri",
      "„App-Aktivität pausieren, wenn nicht verwendet“ ausschalten.": "Disattiva «Sospendi attività app se non utilizzata».",
      "heute, {time}": "oggi, {time}",
      "morgen, {time}": "domani, {time}",
      "Stummgeschaltet: immer": "Silenziata: sempre",
      "Stummgeschaltet bis {when}": "Silenziata fino a {when}",
      "Aus": "Disattivato",
      "{start}–{end} Uhr": "{start}–{end}",
      "Vorgabe: {start}–{end} Uhr": "Predefinito: {start}–{end}",
      "Vorgabe: aus": "Predefinito: disattivato",
      "gerade aktiv": "attivo ora",
      "Täglich um {time} Uhr": "Ogni giorno alle {time}",
      "In 1 Stunde": "Tra 1 ora",
      "Heute 18:00": "Oggi 18:00",
      "Morgen 08:00": "Domani 08:00",
      "Morgen 18:00": "Domani 18:00",
      "Montag 08:00": "Lunedì 08:00",
      "Datum und Uhrzeit": "Data e ora",
      "{n} Mitglieder": "{n} membri",
      "Angeheftet": "Fissato",
      "Erinnerung": "Promemoria",
      "Zur Nachricht": "Vai al messaggio",
      "Umfrage beenden?": "Chiudere il sondaggio?",
      "Beenden": "Chiudi",
      "Danach kann niemand mehr abstimmen.": "Dopo, nessuno potrà più votare.",
      "Nicht mehr anheften": "Non fissare più",
      "Anheften": "Fissa",
      "Erinnere mich": "Ricordamelo",
      "Als Termin übernehmen": "Aggiungi come evento",
      "Nicht mehr angeheftet": "Non più fissato",
      "Stummschaltung ändern": "Modifica silenzio",
      "Stummschalten": "Silenzia",
      "Geplante Nachrichten ({n})": "Messaggi programmati ({n})",
      "Ruhezeiten": "Ore di silenzio",
      "Tagesübersicht": "Agenda del giorno",
      "Geplant & Erinnerungen": "Programmati e promemoria",
      "{n} ausstehend": "{n} in attesa",
      "Nichts geplant": "Niente di programmato",
      "Umfrage": "Sondaggio",
      "Später senden": "Invia più tardi",
      "Text jetzt schreiben, zu einer gewählten Zeit senden": "Scrivi ora, invia all'ora scelta",
      "„{name}“ stummschalten": "Silenzia «{name}»",
      "Keine Push-Benachrichtigungen für diesen Chat. Nachrichten kommen weiter an und zählen als ungelesen. Nachrichten mit höchster Priorität kommen trotzdem durch.": "Nessuna notifica push per questa chat. I messaggi continuano ad arrivare e contano come non letti. I messaggi con priorità massima arrivano comunque.",
      "8 Stunden": "8 ore",
      "1 Woche": "1 settimana",
      "Immer": "Sempre",
      "Stummschaltung aufheben": "Riattiva le notifiche",
      "Stummschaltung aufgehoben": "Notifiche riattivate",
      "Chat stummgeschaltet": "Chat silenziata",
      "Angeheftet ({i}/{n})": "Fissato ({i}/{n})",
      "Mehrfachauswahl": "scelta multipla",
      "anonym": "anonimo",
      "1 Person hat abgestimmt": "1 persona ha votato",
      "{n} Personen haben abgestimmt": "{n} persone hanno votato",
      "Noch keine Stimmen": "Ancora nessun voto",
      "beendet": "chiuso",
      "endet {when}": "termina {when}",
      "Umfrage beenden": "Chiudi il sondaggio",
      "Umfrage erstellen": "Crea sondaggio",
      "Frage": "Domanda",
      "Mehrere Antworten erlauben": "Consenti più risposte",
      "Anonym": "Anonimo",
      "Man sieht nur die Anzahl der Stimmen, nicht wer wofür gestimmt hat.": "Si vede solo il numero di voti, non chi ha votato cosa.",
      "Automatisch beenden": "Chiudi automaticamente",
      "Erstellen": "Crea",
      "Bitte mindestens 2 Antworten angeben": "Indica almeno 2 risposte",
      "Bitte Datum und Uhrzeit wählen": "Scegli data e ora",
      "Der Zeitpunkt liegt in der Vergangenheit": "Quell'orario è già passato",
      "An „{name}“": "A «{name}»",
      "Planen": "Programma",
      "Geplant: {when}": "Programmato: {when}",
      "Zur gewählten Zeit kommt eine Erinnerung in deinen Kanal „Home – Messages“ – auch während deiner Ruhezeit.": "All'ora scelta arriva un promemoria nel tuo canale «Home – Messages», anche durante le tue ore di silenzio.",
      "Erinnern": "Ricorda",
      "Erinnerung: {when}": "Promemoria: {when}",
      "Erinnerung · {name}": "Promemoria · {name}",
      "An {name}": "A {name}",
      "Jetzt senden": "Invia ora",
      "Nicht senden": "Non inviare",
      "Geplante Nachrichten": "Messaggi programmati",
      "Nichts geplant. Eine Nachricht planst du über das Uhr-Symbol unter dem Eingabefeld, eine Erinnerung über eine Nachricht → „Erinnere mich“.": "Niente di programmato. Programma un messaggio con l'icona dell'orologio sotto il campo di testo, un promemoria da un messaggio → «Ricordamelo».",
      "Entfernt": "Rimosso",
      "ausgeschaltet": "disattivato",
      "In der Ruhezeit bekommst du keine Push-Benachrichtigungen, danach eine Zusammenfassung. Nachrichten mit höchster Priorität und deine Erinnerungen kommen immer durch.": "Durante le ore di silenzio non ricevi notifiche push, poi un unico riepilogo. I messaggi con priorità massima e i tuoi promemoria arrivano sempre.",
      "Vorgabe des Administrators": "Predefinito dell'amministratore",
      "Eigene Ruhezeit": "Le mie ore di silenzio",
      "Beginn": "Inizio",
      "Ende": "Fine",
      "Keine Ruhezeit": "Nessuna ora di silenzio",
      "Ruhezeiten gespeichert": "Ore di silenzio salvate",
      "Jeden Morgen deine Termine des Tages als Nachricht in „Home – Messages“. An Tagen ohne Termine kommt je nach Einstellung des Administrators nichts.": "Ogni mattina i tuoi eventi del giorno come messaggio in «Home – Messages». Nei giorni senza eventi, a seconda dell'impostazione dell'amministratore, non viene inviato nulla.",
      "Tagesübersicht senden": "Invia l'agenda del giorno",
      "Uhrzeit": "Ora",
      "Kalender": "Calendari",
      "Keine Kalender gefunden.": "Nessun calendario trovato.",
      "Bitte mindestens einen Kalender wählen": "Scegli almeno un calendario",
      "Tagesübersicht gespeichert": "Agenda del giorno salvata",
      "Der Familienplaner ist nicht erreichbar.": "Il pianificatore familiare non è disponibile.",
      "Du darfst im Familienplaner keine Termine anlegen. Bitte wende dich an den Administrator.": "Non puoi creare eventi nel pianificatore familiare. Rivolgiti all'amministratore.",
      "Datum": "Data",
      "Ganztägig": "Tutto il giorno",
      "Für wen?": "Per chi?",
      "Im Familienplaner sind keine Personen angelegt.": "Nel pianificatore familiare non sono configurate persone.",
      "Die Nachricht wird als Notiz zum Termin übernommen.": "Il messaggio viene aggiunto all'evento come nota.",
      "Eintragen": "Aggiungi",
      "Bitte ein Datum wählen": "Scegli una data",
      "Bitte mindestens eine Person auswählen": "Seleziona almeno una persona",
      "Termin im Familienplaner eingetragen": "Evento aggiunto al pianificatore familiare",
      "Haus": "Casa",
      "Chat exportieren": "Esporta chat",
      "„/{name}“ ausführen?": "Eseguire «/{name}»?",
      "Ausführen": "Esegui",
      "Dieser Befehl löst eine Aktion in Home Assistant aus.": "Questo comando avvia un'azione in Home Assistant.",
      "Wichtige Nachricht": "Messaggio importante",
      "Nachricht": "Messaggio",
      "Assist fragen, z. B. „Ist die Haustür zu?“": "Chiedi ad Assist, ad es. «La porta d'ingresso è chiusa?»",
      "„{name}“ exportieren": "Esporta «{name}»",
      "Die Seite enthält alle Nachrichten, die du in diesem Chat siehst – mit verkleinerten Fotos. Über „Teilen“ oder „Drucken“ kannst du sie als PDF sichern.": "La pagina contiene tutti i messaggi che vedi in questa chat, con le foto ridotte. Con «Condividi» o «Stampa» puoi salvarla come PDF.",
      "Bei langen Chats mit vielen Fotos dauert das Öffnen etwas. Der Link gilt 10 Minuten.": "Le chat lunghe con molte foto richiedono un momento per aprirsi. Il link è valido per 10 minuti.",
      "Export öffnen": "Apri l'esportazione",
      "Erwähnen": "Menziona",
      "Befehl": "Comando",
      "Vollbild": "Schermo intero",
      "Chat im Vollbild auf dem Handy – die Leiste von Home Assistant bleibt bedienbar. Am besten allein auf einem eigenen Tab.": "Chat a schermo intero sul telefono: la barra di Home Assistant resta utilizzabile. Ideale da sola in una vista dedicata."
    }
  };
  const LANGS = ["de", "en", "es", "fr", "hu", "it"];
  const QUICK_DEFAULTS = ["Bin unterwegs 🚗", "Komme etwas später", "Bin gleich da", "Essen ist fertig! 😋", "Ruf mich bitte an 📞", "OK 👍"];
  const LOCALES = { de: "de-DE", en: "en-GB", es: "es-ES", fr: "fr-FR", hu: "hu-HU", it: "it-IT" };
  const langOf = (code) => {
    const b = String(code || "").toLowerCase().replace("_", "-").split("-")[0];
    return LANGS.includes(b) ? b : "en";
  };
  const I18N = { lang: langOf(document.documentElement.lang || navigator.language), locale: "de-DE", forced: null };
  I18N.locale = LOCALES[I18N.lang];
  const T = (s, v) => {
    let out = I18N.lang === "de" ? s : (L10N[I18N.lang]?.[s] ?? EN[s] ?? s);
    if (v) out = out.replace(/\{(\w+)\}/g, (m, k) => (v[k] ?? m));
    return out;
  };
  const setLang = (hass, cfgLang) => {
    if (LANGS.includes(cfgLang)) I18N.forced = cfgLang;
    const hl = hass?.locale?.language || hass?.language || "";
    const lang = I18N.forced || (hl ? langOf(hl) : I18N.lang);
    const locale = hl && langOf(hl) === lang && hl.includes("-") ? hl : LOCALES[lang];
    const changed = lang !== I18N.lang || locale !== I18N.locale;
    I18N.lang = lang;
    I18N.locale = locale;
    return changed;
  };
  const sysText = (m) => {
    const s = m?.text || "";
    if (m?.sender_id !== SYSTEM || I18N.lang === "de") return s;
    const g = s.match(/^(.+) hat die Gruppe verlassen$/);
    return g ? T("{name} hat die Gruppe verlassen", { name: g[1] }) : s;
  };
  const LANG_OPTIONS = () => [
    { value: "auto", label: T("Automatisch (Sprache des Benutzerprofils)") },
    { value: "de", label: "Deutsch" },
    { value: "en", label: "English" },
    { value: "es", label: "Español" },
    { value: "fr", label: "Français" },
    { value: "it", label: "Italiano" },
    { value: "hu", label: "Magyar" },
  ];
  const FORM_LABELS = () => ({
    language: T("Sprache"), height: T("Höhe auf PC/Tablet"), fit_screen: T("Auf dem Handy bildschirmfüllend"),
    title: T("Titel"), messages: T("Anzahl angezeigter Nachrichten"), navigation_path: T("Dashboard zum Öffnen (statt Fenster)"),
  });
  const FORM_HELPERS = () => ({
    height: T("z. B. 600px oder 80vh"),
    navigation_path: T("z. B. /dashboard-chat/0 – leer lassen, um den Chat in einem Fenster zu öffnen"),
  });

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const linkify = (s) =>
    esc(s).replace(/(https?:\/\/[^\s<]+)/g, (u) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${u}</a>`);
  const pad = (n) => String(n).padStart(2, "0");
  const fmtTime = (ts) => {
    const d = new Date(ts * 1000);
    return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  };
  const dayKey = (ts) => new Date(ts * 1000).toDateString();
  const fmtDay = (ts) => {
    const d = new Date(ts * 1000);
    const today = new Date();
    const y = new Date(); y.setDate(today.getDate() - 1);
    if (d.toDateString() === today.toDateString()) return T("Heute");
    if (d.toDateString() === y.toDateString()) return T("Gestern");
    return d.toLocaleDateString(I18N.locale, { weekday: "long", day: "2-digit", month: "2-digit", year: "numeric" });
  };
  const fmtListTime = (ts) => {
    if (!ts) return "";
    const d = new Date(ts * 1000);
    const now = new Date();
    if (d.toDateString() === now.toDateString()) return fmtTime(ts);
    const diff = (now - d) / 86400000;
    if (diff < 2 && fmtDay(ts) === T("Gestern")) return T("Gestern");
    if (diff < 7) return d.toLocaleDateString(I18N.locale, { weekday: "short" });
    return d.toLocaleDateString(I18N.locale, { day: "2-digit", month: "2-digit" });
  };
  const INLINE = new Set(["image/jpeg", "image/png", "image/gif", "image/webp", "image/avif", "image/heic", "image/heif", "image/bmp",
    "video/mp4", "video/webm", "video/quicktime", "video/ogg", "video/3gpp"]);
  const mediaKind = (mime) => {
    const m = String(mime || "").split(";")[0].trim().toLowerCase();
    if (!INLINE.has(m)) return "file";
    return m.split("/")[0];
  };
  const fmtSize = (b) => (b > 1048576 ? (b / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(b / 1024)) + " KB");
  const initials = (name) => {
    const word = String(name || "").trim().split(/\s+/).map((w) => w.replace(/^[^\p{L}\p{N}]+/u, "")).find(Boolean) || "";
    const ch = Array.from(word);
    if (!ch.length) return "?";
    const a = ch[0].toLocaleUpperCase(I18N.locale);
    const b = ch[1] && /[\p{L}\p{N}]/u.test(ch[1]) ? ch[1].toLocaleLowerCase(I18N.locale) : "";
    return (a.length > 1 ? ch[0] : a) + b;
  };
  const PALETTE = ["#00796b", "#c2185b", "#5e35b1", "#1565c0", "#2e7d32", "#6d4c41", "#ad1457", "#455a64", "#ef6c00", "#00838f"];
  const colorFor = (key) => {
    let h = 0;
    for (const c of String(key)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    return PALETTE[h % PALETTE.length];
  };
  const attLabel = (mime) =>
    mime?.startsWith("image/") ? T("Foto") : mime?.startsWith("video/") ? T("Video") : mime?.startsWith("audio/") ? T("Audiodatei") : T("Datei");
  const preview = (m) => {
    if (!m) return "";
    if (m.deleted) return T("Nachricht gelöscht");
    const imp = m.important ? "❗ " : "";
    if (m.poll) return imp + "📊 " + m.text;
    if (m.ref?.kind === "reminder") return "⏰ " + (m.text || "");
    if (m.location && !m.text) return imp + "📍 " + T("Standort");
    const att = m.attachment ? attLabel(m.attachment.mime) : "";
    return imp + (att && m.text ? `${att}: ${sysText(m)}` : att || sysText(m));
  };
  const highlight = (text, q) => {
    const t = String(text || "");
    const i = t.toLowerCase().indexOf(q.toLowerCase());
    if (i < 0) return esc(t.length > 120 ? t.slice(0, 120) + " …" : t);
    const start = Math.max(0, i - 40);
    const end = Math.min(t.length, i + q.length + 70);
    return (start > 0 ? "… " : "") + esc(t.slice(start, i)) + "<mark>" + esc(t.slice(i, i + q.length)) + "</mark>" + esc(t.slice(i + q.length, end)) + (end < t.length ? " …" : "");
  };
  const reEsc = (t) => String(t).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const fmtDateTime = (ts) => {
    const d = new Date(ts * 1000);
    const today = d.toDateString() === new Date().toDateString();
    return (today ? T("heute") : d.toLocaleDateString(I18N.locale, { day: "2-digit", month: "2-digit" })) + ", " + fmtTime(ts);
  };
  const fmtLastSeen = (ts) => {
    const d = new Date(ts * 1000);
    const now = new Date();
    const yest = new Date(now);
    yest.setDate(now.getDate() - 1);
    const time = fmtTime(ts);
    if (d.toDateString() === now.toDateString()) return T("zuletzt online heute um {time}", { time });
    if (d.toDateString() === yest.toDateString()) return T("zuletzt online gestern um {time}", { time });
    const date = d.toLocaleDateString(I18N.locale, d.getFullYear() === now.getFullYear() ? { day: "2-digit", month: "2-digit" } : { day: "2-digit", month: "2-digit", year: "numeric" });
    return T("zuletzt online am {date} um {time}", { date, time });
  };
  const fmtBytes = (b) => (!b ? "0 KB" : b >= 1073741824 ? (b / 1073741824).toFixed(2) + " GB" : fmtSize(b));
  const withDot = (html, on) => (on ? `<span class="avw">${html}<span class="dot" title="online"></span></span>` : html);
  const devicePlatform = () => {
    const ua = navigator.userAgent || "";
    if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && "ontouchend" in document)) return "ios";
    if (/Android/i.test(ua)) return "android";
    return null;
  };
  const fmtAge = (sec) => {
    sec = Math.max(0, Math.round(sec));
    if (sec < 60) return T("{n} Sek.", { n: sec });
    if (sec < 3600) return T("{n} Min.", { n: Math.round(sec / 60) });
    if (sec < 86400) return T("{n} Std.", { n: Math.round(sec / 3600) });
    return T("{n} Tagen", { n: Math.round(sec / 86400) });
  };

  const shrinkImage = (file, max = 1920, quality = 0.85) =>
    new Promise((resolve) => {
      if (!/^image\/(jpeg|png|webp|heic|heif|bmp|avif)$/i.test(file.type)) return resolve(file);
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        const w = img.naturalWidth, h = img.naturalHeight;
        const scale = Math.min(1, max / Math.max(w, h));
        if (scale === 1 && file.size < 600 * 1024) { URL.revokeObjectURL(url); return resolve(file); }
        const c = document.createElement("canvas");
        c.width = Math.round(w * scale);
        c.height = Math.round(h * scale);
        const ctx = c.getContext("2d");
        ctx.fillStyle = "#fff";
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        c.toBlob((blob) => {
          if (!blob || blob.size >= file.size) return resolve(file);
          const name = (file.name || "foto").replace(/\.[^.]+$/, "") + ".jpg";
          resolve(new File([blob], name, { type: "image/jpeg" }));
        }, "image/jpeg", quality);
      };
      img.onerror = () => { URL.revokeObjectURL(url); resolve(file); };
      img.src = url;
    });

  const mapHtml = (l, w, h) => {
    const z = 16, n = 2 ** z;
    const latR = (l.lat * Math.PI) / 180;
    const x = ((l.lon + 180) / 360) * n;
    const y = ((1 - Math.log(Math.tan(latR) + 1 / Math.cos(latR)) / Math.PI) / 2) * n;
    const tx = Math.floor(x), ty = Math.floor(y);
    const px = (x - tx) * 256, py = (y - ty) * 256;
    let tiles = "";
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      tiles += `<img src="https://tile.openstreetmap.org/${z}/${(((tx + dx) % n) + n) % n}/${ty + dy}.png" style="left:${(dx + 1) * 256}px;top:${(dy + 1) * 256}px" alt="" loading="lazy" onerror="this.remove()">`;
    }
    const mpp = (156543.03392 * Math.cos(latR)) / n;
    const r = l.acc ? l.acc / mpp : 0;
    const circle = r > 4 && r < Math.max(w, h) ? `<span class="acc" style="width:${2 * r}px;height:${2 * r}px;left:${w / 2 - r}px;top:${h / 2 - r}px"></span>` : "";
    return `<span class="map" style="width:${w}px;height:${h}px"><span class="tiles" style="left:${w / 2 - 256 - px}px;top:${h / 2 - 256 - py}px">${tiles}</span>${circle}<span class="pin">${icon("pin", 30)}</span><span class="osm">© OpenStreetMap</span></span>`;
  };
  const mapsLink = (l) => {
    const ua = navigator.userAgent || "";
    if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return `https://maps.apple.com/?ll=${l.lat},${l.lon}&q=${encodeURIComponent(T("Standort"))}`;
    if (/Android/.test(ua)) return `https://www.google.com/maps/search/?api=1&query=${l.lat},${l.lon}`;
    return `https://www.openstreetmap.org/?mlat=${l.lat}&mlon=${l.lon}#map=17/${l.lat}/${l.lon}`;
  };

  const EMOJIS = {
    "Häufig": "😀 😂 🥰 😍 😘 😊 😉 😎 🤔 😅 😢 😭 😡 😴 🙄 😮 👍 👎 👏 🙏 💪 🤝 👋 ❤️ 🔥 🎉 ✅ ❌",
    "Gesichter": "😃 😄 😁 😆 🤣 🙂 🙃 😇 🤩 😋 😛 😜 🤪 🤗 🤭 🤫 😐 😑 😶 😏 😬 😌 😔 😪 🤤 😷 🤒 🤕 🥵 🥶 🥳 🤯 😱 😨 😰 😥 🤬 😈 🤡 💩",
    "Gesten & Menschen": "👌 ✌️ 🤞 🤟 🤙 👈 👉 👆 👇 ☝️ ✋ 🖐️ 🙌 🫶 👐 💅 🤳 🏃 🚶 🧑‍🍳 👪 👶 🧓",
    "Herzen & Symbole": "🧡 💛 💚 💙 💜 🖤 🤍 💔 💕 💯 ⭐ ✨ ⚡ 💤 ❗ ❓ ⚠️ 🔔 ⏰ 📌 📍",
    "Zuhause & Alltag": "🏠 🛋️ 🛏️ 🚿 🧺 🧹 🔑 🚪 💡 🔌 📦 🛒 🧾 💶 📅 📞 📷 🎁 🚗 🚲 🚌 ✈️ 🌧️ ☀️ ❄️",
    "Essen & Trinken": "☕ 🍵 🥛 🍺 🍷 🥂 🍕 🍔 🍟 🌭 🥪 🥗 🍝 🍜 🍣 🍰 🎂 🍪 🍫 🍦 🍎 🍌 🍓 🥕",
    "Tiere & Natur": "🐶 🐱 🐭 🐰 🦊 🐻 🐼 🐨 🐯 🦁 🐮 🐷 🐸 🐵 🐔 🐦 🐝 🦋 🐢 🐟 🌸 🌻 🌳 🍀",
  };
  const navigate = (path) => {
    history.pushState(null, "", path);
    window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
  };

  const inApp = () => /Home ?Assistant\//.test(navigator.userAgent || "") || !!window.externalApp || !!window.webkit?.messageHandlers?.externalBus;
  const LIVE = new Set();
  const deepLinkId = () => {
    const v = new URLSearchParams(location.search).get("ha_chat");
    return v && /^\d+$/.test(v) ? v : null;
  };
  let deepWant = null;
  const goTo = (path, id) => {
    history.replaceState(history.state, "", `${path}?ha_chat=${id}`);
    window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: true } }));
  };
  const routeDeepLink = () => {
    let timer = 0;
    let tries = 0;
    const run = async () => {
      const now = deepLinkId();
      if (deepWant && Date.now() - deepWant.t > 30000) deepWant = null;
      const id = now ?? deepWant?.id ?? null;
      if (id === null) return;
      if (LIVE.size) {
        if (now === null) goTo(location.pathname, id);
        return;
      }
      const hass = document.querySelector("home-assistant")?.hass;
      if (!hass?.callWS) {
        if (++tries < 30) timer = setTimeout(run, 1000);
        return;
      }
      try {
        const info = await hass.callWS({ type: "ha_chat/info" });
        const target = info?.allowed ? info.chat_path : null;
        if (!target || target === location.pathname || LIVE.size || (deepWant?.id ?? deepLinkId()) !== id) return;
        goTo(target, id);
      } catch (e) {
      }
    };
    const check = () => {
      clearTimeout(timer);
      tries = 0;
      const id = deepLinkId();
      if (id !== null && deepWant?.id !== id) deepWant = { id, t: Date.now() };
      if (deepWant) timer = setTimeout(run, 2500);
    };
    window.addEventListener("location-changed", () => setTimeout(check, 60));
    window.addEventListener("popstate", check);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) check(); });
    check();
  };

  const I = {
    plus: '<path d="M12 5v14M5 12h14"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    more: '<circle cx="12" cy="5" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="19" r="1.4" fill="currentColor"/>',
    quick: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="m13 7-3 4h4l-3 4"/>',
    clip: '<path d="m20 11-8.5 8.5a5 5 0 0 1-7-7L13 4a3.3 3.3 0 0 1 4.7 4.7L9.2 17.2a1.7 1.7 0 0 1-2.4-2.4L14.5 7"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    send: '<path d="M4 12 20 4l-6 16-3-7z"/><path d="m11 13 9-9"/>',
    sendf: '<path d="M3.4 11.2 20.2 3.6c.6-.3 1.2.3.9.9l-7.6 16.8c-.3.7-1.3.6-1.5-.1l-1.6-6.1a1 1 0 0 0-.7-.7L3.6 12.8c-.8-.2-.9-1.2-.2-1.6z" fill="currentColor" stroke="none"/>',
    at: '<circle cx="12" cy="12" r="3.6"/><path d="M15.6 8.6v4.6a2.6 2.6 0 0 0 5.2 0V12a8.8 8.8 0 1 0-3.4 6.9"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    reply: '<path d="M10 8 4 13l6 5"/><path d="M4 13h10a6 6 0 0 1 6 6"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
    house: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/>',
    file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>',
    check: '<path d="m4 12 5 5 11-11"/>',
    dcheck: '<path d="m2 13 4 4 8-9"/><path d="m10 16 1 1 8-9"/>',
    people: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 4 6"/>',
    leave: '<path d="M14 4h5v16h-5"/><path d="M10 8l-4 4 4 4M6 12h10"/>',
    rename: '<path d="M4 20h16"/><path d="M6 16l9-9 3 3-9 9H6z"/>',
    down: '<path d="M12 5v14"/><path d="m6 13 6 6 6-6"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0"/><path d="M9 9.5h.01M15 9.5h.01"/>',
    pin: '<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    image: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="m21 16-5-5-8 8"/>',
    forward: '<path d="M14 8l6 5-6 5"/><path d="M20 13H10a6 6 0 0 0-6 6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    play: '<path d="M8 5v14l11-7z"/>',
    bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    db: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
    eraser: '<path d="M7 21h12"/><path d="m4.5 14.5 9-9 6 6-7.5 7.5H8z"/><path d="m9 10 6 6"/>',
    eyeoff: '<path d="m3 3 18 18"/><path d="M10.6 6.1A9.7 9.7 0 0 1 12 6c5 0 9 6 9 6a16 16 0 0 1-3.1 3.7M6.5 7.6A16 16 0 0 0 3 12s4 6 9 6a8.8 8.8 0 0 0 3.9-.9"/><path d="M9.9 10a3 3 0 0 0 4.2 4.2"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18h2"/>',
    alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5h.01"/>',
    mute: '<path d="M6 16v-5a6 6 0 0 1 9.3-5"/><path d="M18 11v5l2 2H8"/><path d="M10 20a2 2 0 0 0 4 0"/><path d="m3 3 18 18"/>',
    tack: '<path d="M9 4h6l-1 6 3 3v2H7v-2l3-3z"/><path d="M12 15v6"/>',
    poll: '<path d="M5 20V10M12 20V4M19 20v-7"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    alarm: '<circle cx="12" cy="13" r="7"/><path d="M12 10v3l2 1.5M5 4 2.5 6.5M19 4l2.5 2.5"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M12 13v4M10 15h4"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    bolt: '<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>',
    export: '<path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/>',
  };
  const icon = (name, size = 20) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[name]}</svg>`;

  const isoDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const localInput = (ts) => { const d = new Date(ts * 1000); return `${isoDate(d)}T${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  const addHour = (hm) => { const [h, m] = String(hm || "09:00").split(":").map(Number); return `${pad(Math.min(23, (h || 0) + 1))}:${pad(h >= 23 ? 59 : m || 0)}`; };
  const fmtWhen = (ts) => {
    const d = new Date(ts * 1000);
    const day = new Date(); day.setHours(0, 0, 0, 0);
    const diff = Math.round((new Date(d).setHours(0, 0, 0, 0) - day) / 86400000);
    const time = fmtTime(ts);
    if (diff === 0) return T("heute, {time}", { time });
    if (diff === 1) return T("morgen, {time}", { time });
    return d.toLocaleDateString(I18N.locale, { weekday: "short", day: "2-digit", month: "2-digit" }) + ", " + time;
  };
  const muteText = (until) => (until === -1 ? T("Stummgeschaltet: immer") : T("Stummgeschaltet bis {when}", { when: fmtWhen(until) }));
  const matchCommand = (text, commands) => {
    if (!text || text[0] !== "/" || !commands?.length) return null;
    const body = text.slice(1).split(/\s+/).filter(Boolean).join(" ");
    const low = body.toLowerCase();
    let best = null;
    for (const c of commands) if ((low === c.name || low.startsWith(c.name + " ")) && (!best || c.name.length > best.name.length)) best = c;
    return best ? [best, body.slice(best.name.length).trim()] : null;
  };
  const senderName = (m) => (m?.ref?.kind === "assist" ? T("Haus") : m?.sender_name || "");
  const quietText = (q) => {
    if (!q) return "";
    let t;
    if (q.mode === "off") t = T("Aus");
    else if (q.mode === "on") t = T("{start}–{end} Uhr", { start: q.start, end: q.end });
    else t = q.default?.enabled ? T("Vorgabe: {start}–{end} Uhr", { start: q.default.start, end: q.default.end }) : T("Vorgabe: aus");
    return q.active ? `${t} · ${T("gerade aktiv")}` : t;
  };
  const agendaText = (a) => (a?.enabled ? T("Täglich um {time} Uhr", { time: a.time }) : T("Aus"));
  const pinText = (p) => {
    if (p.kind === "poll") return "📊 " + p.text;
    if (p.kind === "location") return "📍 " + T("Standort");
    const t = sysText({ sender_id: p.sender_id, text: p.text });
    if (p.kind) { const a = attLabel(p.kind); return t ? `${a}: ${t}` : a; }
    return t;
  };
  const whenChoices = () => {
    const now = new Date();
    const at = (days, h, m = 0) => { const d = new Date(now); d.setDate(d.getDate() + days); d.setHours(h, m, 0, 0); return d.getTime() / 1000; };
    const out = [{ label: T("In 1 Stunde"), ts: Math.round(now.getTime() / 60000 + 60) * 60 }];
    if (now.getHours() < 17) out.push({ label: T("Heute 18:00"), ts: at(0, 18) });
    out.push({ label: T("Morgen 08:00"), ts: at(1, 8) });
    if (now.getHours() >= 17) out.push({ label: T("Morgen 18:00"), ts: at(1, 18) });
    const toMon = ((8 - now.getDay()) % 7) || 7;
    out.push({ label: T("Montag 08:00"), ts: at(toMon, 8) });
    return out;
  };
  const whenHtml = (def) => {
    const ch = whenChoices();
    const val = def || ch[0].ts;
    return `<div class="whens">${ch.map((c) => `<button type="button" class="chipb ${c.ts === val ? "on" : ""}" data-ts="${c.ts}">${esc(c.label)}</button>`).join("")}</div>
      <input type="datetime-local" class="inp wdt" value="${localInput(val)}" aria-label="${T("Datum und Uhrzeit")}">`;
  };
  const bindWhen = (dlg) => {
    const inp = dlg.querySelector(".wdt");
    if (!inp) return;
    dlg.querySelectorAll(".whens [data-ts]").forEach((b) => b.addEventListener("click", () => {
      inp.value = localInput(Number(b.dataset.ts));
      dlg.querySelectorAll(".whens .chipb").forEach((x) => x.classList.toggle("on", x === b));
    }));
    inp.addEventListener("input", () => dlg.querySelectorAll(".whens .chipb").forEach((x) => x.classList.remove("on")));
  };
  const WEEKDAYS = [
    ["sonntag", "sunday", "so", "sun"], ["montag", "monday", "mo", "mon"], ["dienstag", "tuesday", "di", "tue", "tues"],
    ["mittwoch", "wednesday", "mi", "wed"], ["donnerstag", "thursday", "do", "thu", "thur", "thurs"],
    ["freitag", "friday", "fr", "fri"], ["samstag", "saturday", "sa", "sat"],
  ];
  const WHEN_WORDS = {
    es: { d2: "pasado mañana", d1: "mañana", d0: "hoy|esta noche", days: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"] },
    fr: { d2: "après-demain", d1: "demain", d0: "aujourd'hui|aujourd’hui|ce soir", days: ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"] },
    it: { d2: "dopodomani", d1: "domani", d0: "oggi|stasera", days: ["domenica", "lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato"] },
    hu: { d2: "holnapután", d1: "holnap", d0: "ma este|ma", days: ["vasárnap", "hétfő", "kedd", "szerda", "csütörtök", "péntek", "szombat"] },
  };
  const parseWhen = (text, now = new Date()) => {
    const orig = String(text || "").split("\n")[0];
    const WW = WHEN_WORDS[I18N.lang];
    let s = orig.toLowerCase();
    if (s.length !== orig.length) s = orig.replace(/[A-ZÄÖÜ]/g, (c) => c.toLowerCase());
    const spans = [];
    const take = (re, group = 0) => {
      const m = s.match(re);
      if (!m) return null;
      const part = m[group];
      const i = m.index + m[0].indexOf(part);
      spans.push([i, part.length]);
      s = s.slice(0, i) + " ".repeat(part.length) + s.slice(i + part.length);
      return m;
    };
    const d0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const plus = (n) => { const d = new Date(d0); d.setDate(d.getDate() + n); return d; };
    const NL = "(?<![\\p{L}\\d])", NR = "(?![\\p{L}\\d])";
    const R = (src) => new RegExp(NL + src + NR, "u");
    let date = null, time = null, m;
    if ((m = take(R("(\\d{4})-(\\d{2})-(\\d{2})")))) date = new Date(+m[1], +m[2] - 1, +m[3]);
    else if ((m = take(new RegExp(NL + "(\\d{1,2})\\.(\\d{1,2})\\.(\\d{2,4})?(?!\\d)", "u")))) {
      let y = m[3] ? +m[3] : d0.getFullYear();
      if (y < 100) y += 2000;
      date = new Date(y, +m[2] - 1, +m[1]);
      if (!m[3] && date < d0) date.setFullYear(y + 1);
    } else if (take(R("(?:übermorgen|day after tomorrow" + (WW ? "|" + WW.d2 : "") + ")"))) date = plus(2);
    else if (take(R("(?:morgen|tomorrow" + (WW ? "|" + WW.d1 : "") + ")"))) date = plus(1);
    else if (take(R("(?:heute|today|tonight" + (WW ? "|" + WW.d0 : "") + ")"))) date = d0;
    else {
      for (let i = 0; i < 7 && !date; i++) {
        for (const w of WW ? [...WEEKDAYS[i], WW.days[i]] : WEEKDAYS[i]) {
          const res = w.length > 4
            ? [new RegExp(NL + "((?:am |on |next |nächsten |el |le |il |)?" + w + ")" + NR, "u")]
            : [new RegExp(NL + "(" + w + "\\.)" + NR, "u"), new RegExp(NL + "(" + w + ")(?=\\s+(?:um |at |ab )?\\d)", "u")];
          if (res.some((re) => take(re, 1))) { date = plus((i - d0.getDay() + 7) % 7); break; }
        }
      }
    }
    const hm = (h, mi = 0, ap = "") => {
      h = +h; mi = +mi;
      if (ap === "pm" && h < 12) h += 12;
      if (ap === "am" && h === 12) h = 0;
      return h >= 0 && h <= 23 && mi >= 0 && mi <= 59 ? `${pad(h)}:${pad(mi)}` : null;
    };
    const AT = "(?:um |at |ab |à |a las |alle |ore )?";
    if ((m = take(R(AT + "(\\d{1,2}):(\\d{2})(?:\\s*(am|pm|uhr|h)|-kor|\\s*órakor)?")))) time = hm(m[1], m[2], m[3]);
    else if ((m = take(R(AT + "(\\d{1,2})\\.(\\d{2})\\s*(?:uhr|h)")))) time = hm(m[1], m[2]);
    else if ((m = take(R("(?:at )?(\\d{1,2})\\s*(am|pm)")))) time = hm(m[1], 0, m[2]);
    else if ((m = take(R(AT + "(\\d{1,2})\\s?h(\\d{2})?")))) time = hm(m[1], m[2] || 0);
    else if ((m = take(R(AT + "(\\d{1,2})(?:\\s*(?:uhr|órakor)|-kor)")))) time = hm(m[1]);
    else if ((m = take(R("(?:um|at|a las|alle|à|ore) (\\d{1,2})")))) time = hm(m[1]);
    if (!date) {
      date = d0;
      if (time) { const [h, mi] = time.split(":").map(Number); if (h * 60 + mi <= now.getHours() * 60 + now.getMinutes()) date = plus(1); }
    }
    let title = orig;
    for (const [i, len] of spans.sort((a, b) => b[0] - a[0])) title = title.slice(0, i) + " " + title.slice(i + len);
    title = title.replace(/\s+/g, " ").replace(/\s+([.,;:!?])/g, "$1").replace(/[\s,;:.]+$/, "").replace(/\s*(?<![\p{L}])(am|um|ab|at|on|von|bis|from|el|le|il|a las|alle|à|ore)\s*$/iu, "").replace(/^[\s,;:–-]+|[\s,;:–-]+$/g, "").trim();
    return { date, time, title: (title || orig.trim()).slice(0, 200) };
  };

  const avatar = (name, picture, key, size = 44, isHouse = false, round = false) => {
    const r = round ? "50%" : Math.round(size * 0.36) + "px";
    const st = `width:${size}px;height:${size}px;font-size:${Math.max(9, Math.round(size * 0.36))}px;letter-spacing:-.02em;border-radius:${r};`;
    if (isHouse) return `<span class="av" style="${st}--c:#1d4ed8">${icon("house", Math.round(size * 0.5))}</span>`;
    const img = picture ? `<img src="${esc(picture)}" alt="" onerror="this.remove()">` : "";
    return `<span class="av" style="${st}--c:${colorFor(key)}">${esc(initials(name))}${img}</span>`;
  };

  class ChatClient {
    static get(hass) {
      let c = window.__haChatClient;
      if (!c || c.conn !== hass.connection) {
        c = new ChatClient(hass);
        window.__haChatClient = c;
      } else c.hass = hass;
      return c;
    }

    constructor(hass) {
      this.hass = hass;
      this.conn = hass.connection;
      this.listeners = new Set();
      this.info = null;
      this.convs = new Map();
      this.msgs = new Map();
      this.typing = new Map();
      this.scheduled = [];
      this.focus = null;
      this.lastActivity = Date.now();
      this._trackActivity();
      this.ready = this._init();
    }

    ws(msg) {
      return this.hass.callWS(msg);
    }

    isActive() {
      return document.visibilityState === "visible" && document.hasFocus() && Date.now() - this.lastActivity < 60000;
    }

    _trackActivity() {
      const onAct = () => {
        const was = this.isActive();
        this.lastActivity = Date.now();
        if (!was && this.isActive()) {
          this._sendFocus();
          this.emit();
        }
      };
      for (const ev of ["pointerdown", "keydown", "touchstart", "wheel", "mousemove", "focus"]) {
        window.addEventListener(ev, onAct, { capture: true, passive: true });
      }
      setInterval(() => this._sendFocus(), 15000);
    }

    attach(listener) {
      this.listeners.add(listener);
      this._sendFocus();
    }

    detach(listener) {
      this.listeners.delete(listener);
      this._sendFocus();
    }

    presence(uid) {
      return this.info?.presence?.[uid] || null;
    }

    pendingDeepLink() {
      const v = new URLSearchParams(location.search).get("ha_chat");
      return v && /^\d+$/.test(v) ? Number(v) : null;
    }

    consumeDeepLink() {
      const id = this.pendingDeepLink();
      deepWant = null;
      if (id === null) return null;
      try {
        const u = new URL(location.href);
        u.searchParams.delete("ha_chat");
        history.replaceState(history.state, "", u.pathname + u.search + u.hash);
      } catch (e) {
      }
      return id;
    }

    reportLanguage(lang) {
      if (!this._subscribed || this._reportedLang === lang) return;
      this._reportedLang = lang;
      this.ws({ type: "ha_chat/set_language", language: lang }).catch(() => { this._reportedLang = null; });
    }

    reportView(kind) {
      if (!this._subscribed) return;
      const path = location.pathname;
      this._reported = this._reported || {};
      for (const k of inApp() ? [kind, "app"] : [kind]) {
        if (this._reported[k] === path) continue;
        this._reported[k] = path;
        this.ws({ type: "ha_chat/view_path", path, kind: k }).catch(() => { delete this._reported[k]; });
      }
    }

    async _init() {
      this.info = await this.ws({ type: "ha_chat/info" });
      if (!this.info.allowed) return;
      await this.conn.subscribeMessage((ev) => this._onEvent(ev), { type: "ha_chat/subscribe" });
      this._subscribed = true;
      this._sendFocus(true);
      await this.loadConversations();
      await this.loadScheduled();
      this.conn.addEventListener("ready", () => this._resync());
      document.addEventListener("visibilitychange", () => this._sendFocus());
      setInterval(() => this._resync(), 6 * 3600 * 1000);
    }

    async _resync() {
      try {
        this.info = await this.ws({ type: "ha_chat/info" });
        await this.loadConversations();
        await this.loadScheduled();
        for (const id of this.msgs.keys()) await this.loadMessages(id, true);
        this._sendFocus(true);
      } catch (e) {
      }
    }

    emit() {
      for (const l of this.listeners) l();
    }

    async loadConversations() {
      const list = await this.ws({ type: "ha_chat/conversations" });
      this.convs = new Map(list.map((c) => [c.id, c]));
      this.emit();
    }

    async loadScheduled() {
      const f = this.info?.features || {};
      if (!f.schedule && !f.reminders) {
        this.scheduled = [];
        return;
      }
      try {
        this.scheduled = await this.ws({ type: "ha_chat/scheduled" });
      } catch (e) {
        this.scheduled = [];
      }
      this.emit();
    }

    sortedConversations() {
      return [...this.convs.values()].sort((a, b) => b.updated_at - a.updated_at);
    }

    async loadMessages(convId, force = false) {
      const st = this.msgs.get(convId);
      if (st && !force) return st;
      const list = await this.ws({ type: "ha_chat/messages", conversation_id: convId, limit: 50 });
      const ns = { list, all: list.length < 50, newest: true, loading: false };
      this.msgs.set(convId, ns);
      this.emit();
      return ns;
    }

    async loadAround(convId, msgId) {
      const list = await this.ws({ type: "ha_chat/messages", conversation_id: convId, around: msgId });
      const idx = list.findIndex((m) => m.id === msgId);
      const ns = { list, all: idx >= 0 && idx < 25, newest: idx < 0 || list.length - idx - 1 < 25, loading: false };
      this.msgs.set(convId, ns);
      this.emit();
      return ns;
    }

    async loadNewer(convId) {
      const st = this.msgs.get(convId);
      if (!st || st.newest || st.loading || !st.list.length) return false;
      st.loading = true;
      try {
        const newer = await this.ws({ type: "ha_chat/messages", conversation_id: convId, after: st.list[st.list.length - 1].id, limit: 50 });
        st.list = [...st.list, ...newer.filter((m) => !st.list.some((x) => x.id === m.id))];
        st.newest = newer.length < 50;
      } finally {
        st.loading = false;
      }
      this.emit();
      return true;
    }

    async loadOlder(convId) {
      const st = this.msgs.get(convId);
      if (!st || st.all || st.loading || !st.list.length) return false;
      st.loading = true;
      try {
        const older = await this.ws({ type: "ha_chat/messages", conversation_id: convId, before: st.list[0].id, limit: 50 });
        st.list = [...older, ...st.list];
        st.all = older.length < 50;
      } finally {
        st.loading = false;
      }
      this.emit();
      return true;
    }

    _onEvent(ev) {
      if (ev.event === "message") {
        const st = this.msgs.get(ev.message.conversation_id);
        if (st && st.newest && !st.list.some((m) => m.id === ev.message.id)) st.list.push(ev.message);
        this.typing.delete(ev.message.conversation_id);
      } else if (ev.event === "message_updated") {
        const st = this.msgs.get(ev.message.conversation_id);
        if (st) st.list = st.list.map((m) => (m.id === ev.message.id ? ev.message : m));
      } else if (ev.event === "conversation") {
        this.convs.set(ev.conversation.id, ev.conversation);
      } else if (ev.event === "conversation_removed") {
        this.convs.delete(ev.conversation_id);
        this.msgs.delete(ev.conversation_id);
      } else if (ev.event === "read") {
        const c = this.convs.get(ev.conversation_id);
        if (c) c.members = c.members.map((m) => (m.user_id === ev.user_id ? { ...m, last_read: ev.last_read } : m));
      } else if (ev.event === "messages_hidden") {
        const st = this.msgs.get(ev.conversation_id);
        if (st) st.list = st.list.filter((m) => !ev.message_ids.includes(m.id));
      } else if (ev.event === "history_cleared") {
        const st = this.msgs.get(ev.conversation_id);
        if (st) { st.list = st.list.filter((m) => m.id > ev.upto); st.all = true; }
      } else if (ev.event === "presence") {
        if (this.info) {
          const p = { ...(this.info.presence || {}) };
          if (ev.hidden) delete p[ev.user_id];
          else p[ev.user_id] = { online: ev.online, last_seen: ev.last_seen };
          this.info.presence = p;
        }
      } else if (ev.event === "quick") {
        if (this.info) this.info.quick = ev.quick;
      } else if (ev.event === "presence_snapshot") {
        if (this.info) { this.info.presence = ev.presence; this.info.show_presence = ev.show_presence; }
      } else if (ev.event === "users_changed" || ev.event === "resync") {
        clearTimeout(this._usersTimer);
        this._usersTimer = setTimeout(() => this._resync(), 300);
        return;
      } else if (ev.event === "scheduled") {
        clearTimeout(this._schedTimer);
        this._schedTimer = setTimeout(() => this.loadScheduled(), 200);
        return;
      } else if (ev.event === "typing") {
        this.typing.set(ev.conversation_id, { name: ev.name, until: Date.now() + 5000 });
        setTimeout(() => this.emit(), 5100);
      }
      this.emit();
    }

    setFocus(convId) {
      this.focus = convId;
      this._sendFocus();
    }

    _sendFocus(force = false) {
      if (!this._subscribed) return;
      const active = this.isActive() && this.listeners.size > 0;
      const value = active ? this.focus : null;
      const key = `${value}|${active}`;
      if (!force && key === this._sentFocus) return;
      this._sentFocus = key;
      this.ws({ type: "ha_chat/focus", conversation_id: value, active }).catch(() => {});
    }

    async markRead(convId) {
      const c = this.convs.get(convId);
      const st = this.msgs.get(convId);
      if (!c || !c.unread || !st || !st.newest || !this.isActive()) return;
      if (this._reading === convId) return;
      this._reading = convId;
      try {
        const last = st.list.length ? st.list[st.list.length - 1].id : null;
        await this.ws({ type: "ha_chat/read", conversation_id: convId, message_id: last });
      } finally {
        this._reading = null;
      }
    }

    async upload(convId, file) {
      const fd = new FormData();
      fd.append("conversation_id", String(convId));
      fd.append("file", file, file.name || "datei");
      const resp = await this.hass.fetchWithAuth("/api/ha_chat/upload", { method: "POST", body: fd });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) throw new Error(data.message || T("Upload fehlgeschlagen ({status})", { status: resp.status }));
      return data;
    }

    me() {
      return (this.info?.users || []).find((u) => u.id === this.info?.me) || { id: this.info?.me, name: T("Ich"), picture: null };
    }

    totalUnread() {
      let n = 0;
      for (const c of this.convs.values()) n += c.unread || 0;
      return n;
    }
  }

  const STYLE = `
  :host{display:block}
  [hidden]{display:none!important}
  ha-card{overflow:hidden;height:100%;border-radius:max(var(--ha-card-border-radius,12px),24px)}
  *{box-sizing:border-box}
  button{font:inherit;color:inherit;cursor:pointer}
  .wrap{--hc-bg:var(--card-background-color,#fff);--hc-text:var(--primary-text-color,#212121);--hc-sub:var(--secondary-text-color,#616161);
    --hc-div:var(--divider-color,rgba(0,0,0,.12));--hc-acc:var(--primary-color,#03a9f4);--hc-on-acc:var(--text-primary-color,#fff);
    --hc-chat:color-mix(in srgb,var(--hc-text) 4%,var(--hc-bg));--hc-out:color-mix(in srgb,var(--hc-acc) 22%,var(--hc-bg));
    --hc-in:color-mix(in srgb,var(--hc-text) 2%,var(--hc-bg));--hc-hover:color-mix(in srgb,var(--hc-text) 6%,transparent);
    --hc-sel:color-mix(in srgb,var(--hc-acc) 14%,transparent);
    --hc-panel:color-mix(in srgb,var(--hc-text) 4%,var(--hc-bg));--hc-soft:color-mix(in srgb,var(--hc-acc) 13%,transparent);
    --hc-pat:#efeae2;--hc-dot:rgba(84,101,111,.11);--hc-bin:#ffffff;--hc-bout:color-mix(in srgb,var(--hc-acc) 15%,#ffffff);
    --hc-btext:#111b21;--hc-bmeta:#667781;--hc-tick:#2a9fd6;--hc-day:#ffffff;--hc-dayt:#54656f;--hc-bsh:0 1px .5px rgba(11,20,26,.13);
    position:relative;display:flex;gap:12px;padding:12px;color:var(--hc-text);font-family:var(--paper-font-body1_-_font-family,inherit);min-height:320px}
  .wrap.dark{--hc-pat:#0b141a;--hc-dot:rgba(233,237,239,.06);--hc-bin:#202c33;--hc-bout:color-mix(in srgb,var(--hc-acc) 38%,#111b21);
    --hc-btext:#e9edef;--hc-bmeta:#8696a0;--hc-tick:#53bdeb;--hc-day:#182229;--hc-dayt:#8696a0;--hc-bsh:none}
  .list{width:300px;flex-shrink:0;display:flex;flex-direction:column;gap:10px;min-height:0;background:var(--hc-panel);border-radius:24px;padding:12px}
  .chat{flex:1;display:flex;flex-direction:column;gap:10px;min-width:0;min-height:0}
  .wrap.narrow{padding:6px;gap:6px}
  .wrap.narrow .list{padding:10px;border-radius:22px}
  .wrap.narrow .chat{gap:6px}
  .wrap.kb{border-radius:0;background:var(--hc-bg);box-sizing:border-box;min-height:0}
  .wrap.kb .pop{max-height:max(90px,calc(100% - 170px))}
  .kbdiag{position:absolute;left:8px;right:8px;top:50%;z-index:20;background:rgba(0,0,0,.78);color:#fff;font:11px/1.35 monospace;padding:6px 8px;border-radius:8px;pointer-events:none;word-break:break-all}
  .wrap.kb .chead{min-height:40px}
  .wrap.kb-s .pinbar,.wrap.kb-xs .tools,.wrap.kb-xs .prio small{display:none!important}
  .wrap.kb{padding:6px}.wrap.kb-s .list{display:none}.wrap.kb .chat{gap:4px}.wrap.kb-s .chead{min-height:36px;padding-top:0;padding-bottom:0}.wrap.kb-s .chead .av{transform:scale(.8)}
  .wrap.narrow .msgs{border-radius:22px}
  .wrap.narrow .chead{padding:2px 2px 0 0}
  .wrap.narrow .ctitle .n{font-size:17px}
  .wrap.narrow .list{width:100%}
  .wrap.narrow.open .list{display:none}
  .wrap.narrow:not(.open) .chat{display:none}
  .wrap:not(.narrow) .backbtn{display:none}
  .head{display:flex;align-items:center;gap:10px;padding:2px 2px 0 4px;min-height:44px}
  .head h2{margin:0;font-size:22px;font-weight:700;letter-spacing:-.3px;flex:1}
  .ib{width:40px;height:40px;border:none;background:transparent;border-radius:14px;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--hc-text)}
  .ib:hover{background:var(--hc-hover)}
  .ib.card{background:var(--hc-bg)}
  .ib.pri{background:var(--hc-acc);color:var(--hc-on-acc)}
  .ib.acc{background:var(--hc-acc);color:var(--hc-on-acc);width:44px;height:44px;border-radius:22px}
  .ib.acc:disabled{opacity:.4;cursor:default}
  .ib.soft{background:var(--hc-sel)}
  .infochips{display:flex;gap:6px;flex-wrap:wrap;padding:0 2px}
  .ichip{height:30px;display:inline-flex;align-items:center;gap:6px;padding:0 11px;border-radius:15px;background:var(--hc-bg);font-size:12.5px;font-weight:500}
  .ichip i{width:8px;height:8px;border-radius:50%;background:var(--hc-acc)}.ichip i.on{background:#2e9e47}
  .search{padding:0}
  .search label{display:flex;align-items:center;gap:8px;background:var(--hc-bg);border-radius:20px;padding:0 12px;height:40px;color:var(--hc-sub)}
  .search input{border:none;background:transparent;outline:none;font:inherit;font-size:14px;flex:1;color:var(--hc-text);min-width:0}
  .items{overflow-y:auto;overscroll-behavior:contain;flex:1;display:flex;flex-direction:column;gap:8px;margin:0 -4px;padding:2px 4px}
  .item{display:flex;align-items:center;gap:12px;padding:10px;border:none;background:var(--hc-bg);border-radius:20px;width:100%;text-align:left;flex-shrink:0}
  .item:hover{background:color-mix(in srgb,var(--hc-text) 3%,var(--hc-bg))}.item.sel{box-shadow:0 0 0 2px var(--hc-acc)}
  .item .txt{display:flex;flex-direction:column;gap:3px;flex:1;min-width:0}
  .row{display:flex;align-items:center;gap:6px}
  .name{font-size:15px;font-weight:600;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .time{font-size:12px;color:var(--hc-sub)}.time.new{color:var(--hc-acc);font-weight:500}
  .prev{font-size:13px;color:var(--hc-sub);flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .badge{min-width:20px;height:20px;padding:0 6px;border-radius:10px;background:var(--hc-acc);color:var(--hc-on-acc);font-size:12px;font-weight:700;display:inline-flex;align-items:center;justify-content:center}
  .av{border-radius:50%;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;font-weight:700;overflow:hidden;
    background:color-mix(in srgb,var(--c,#455a64) 17%,var(--hc-bg));color:color-mix(in srgb,var(--c,#455a64) 66%,var(--hc-text))}
  .av{position:relative}
  .av img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
  .me{border:none;background:transparent;padding:0;border-radius:14px;cursor:pointer;display:inline-flex}
  .me:focus-visible{outline:2px solid var(--hc-acc);outline-offset:2px}
  .prof{display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center}
  .prof .hint{font-size:12px;color:var(--hc-sub)}
  .ctitle{display:flex;flex-direction:column;flex:1;min-width:0}
  .ctitle .n{font-size:18px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .ctitle .s{font-size:13px;color:var(--hc-sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .chead{padding:4px 4px 0 6px}.chead .ib:not(.backbtn){background:var(--hc-panel)}
  .ctitle .s.typing{color:var(--success-color,#2e7d32)}
  .msgs{flex:1;overflow-y:auto;overscroll-behavior:contain;overflow-anchor:none;-webkit-overflow-scrolling:touch;border-radius:24px;background-color:var(--hc-pat);
    background-image:radial-gradient(var(--hc-dot) 1.2px,transparent 1.3px),radial-gradient(var(--hc-dot) 1.2px,transparent 1.3px);
    background-size:22px 22px;background-position:0 0,11px 11px;padding:14px 28px;display:flex;flex-direction:column;gap:7px;color:var(--hc-btext)}
  .wrap.narrow .msgs{padding:12px 16px}
  .empty{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;color:var(--hc-bmeta);gap:8px;text-align:center;padding:24px;background:transparent}
  .day{align-self:center;font-size:12px;font-weight:500;color:var(--hc-dayt);background:var(--hc-day);padding:5px 12px;border-radius:14px;margin:6px 0;box-shadow:var(--hc-bsh)}
  .m{max-width:min(70%,560px);display:flex;flex-direction:column;position:relative}
  .wrap.narrow .m{max-width:84%}
  .m.in{align-self:flex-start}.m.out{align-self:flex-end}
  .m.react{margin-bottom:12px}
  .b{position:relative;padding:6px 10px;border-radius:16px;box-shadow:var(--hc-bsh);color:var(--hc-btext);cursor:pointer;user-select:text;-webkit-user-select:text}
  .b::before{content:"";position:absolute;top:0;width:8px;height:13px;background:inherit}
  .in .b{background:var(--hc-bin);border-top-left-radius:0}
  .in .b::before{left:-8px;clip-path:polygon(0 0,100% 0,100% 100%)}
  .out .b{background:var(--hc-bout);border-top-right-radius:0}
  .out .b::before{right:-8px;clip-path:polygon(0 0,100% 0,0 100%)}
  .m.sys .b{background:color-mix(in srgb,#ffb300 20%,var(--hc-bin))}
  .sn{font-size:12.8px;font-weight:600;margin-bottom:1px;color:color-mix(in srgb,var(--c,#455a64) 72%,var(--hc-btext))}
  .t{font-size:14.5px;line-height:1.38;white-space:pre-wrap;word-break:break-word;display:flow-root}
  .t a{color:var(--hc-tick)}
  .del{font-style:italic;color:var(--hc-bmeta);font-size:14px}
  .meta{display:flex;justify-content:flex-end;align-items:center;gap:3px;font-size:11px;color:var(--hc-bmeta);margin-top:2px;white-space:nowrap}
  .meta.fl{float:right;display:inline-flex;margin:7px -2px -4px 12px}
  .meta .rd{color:var(--hc-tick)}
  .q{background:color-mix(in srgb,var(--hc-btext) 6%,transparent);box-shadow:inset 4px 0 0 color-mix(in srgb,var(--c,var(--hc-acc)) 80%,var(--hc-btext));border-radius:12px;padding:5px 9px 5px 13px;margin-bottom:5px;font-size:12.8px;cursor:pointer}
  .q b{display:block;font-size:12.5px;font-weight:600;color:color-mix(in srgb,var(--c,var(--hc-acc)) 72%,var(--hc-btext))}
  .q span{color:var(--hc-bmeta);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .media{display:block;max-width:100%;max-height:320px;border-radius:12px;margin:2px 0 4px;background:#0002}
  img.media{cursor:zoom-in}
  .fileatt{display:flex;align-items:center;gap:10px;padding:8px;border-radius:12px;background:color-mix(in srgb,var(--hc-btext) 6%,transparent);margin-bottom:4px;text-decoration:none;color:inherit}
  .fileatt small{display:block;color:var(--hc-bmeta)}
  .rx{position:absolute;bottom:-14px;display:flex;gap:2px;background:var(--hc-bin);color:var(--hc-btext);border:none;box-shadow:0 1px 2px rgba(11,20,26,.25);border-radius:12px;padding:1px 7px;font-size:13px;cursor:pointer;white-space:nowrap}
  .in .rx{left:10px}.out .rx{right:10px}
  .rx .c{font-size:11px;color:var(--hc-bmeta);margin-left:2px;align-self:center}
  .typing-dots{align-self:flex-start;background:var(--hc-bin);box-shadow:var(--hc-bsh);border-radius:16px;padding:10px 14px;display:flex;gap:4px}
  .typing-dots i{width:7px;height:7px;border-radius:50%;background:var(--hc-bmeta);animation:hcb 1.2s infinite}
  .typing-dots i:nth-child(2){animation-delay:.2s}.typing-dots i:nth-child(3){animation-delay:.4s}
  @keyframes hcb{0%,60%,100%{opacity:.3}30%{opacity:1}}
  .bar{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:20px;background:var(--hc-panel)}
  .bar .q{flex:1;margin:0;cursor:default}
  .composer{display:flex;flex-direction:column;margin:-4px -4px -6px;padding:0}
  .crow{display:flex;align-items:flex-end;gap:2px}
  .composer textarea{flex:1;resize:none;min-height:46px;max-height:140px;border:none;border-radius:0;padding:12px 10px 10px 12px;font:inherit;font-size:15px;line-height:1.4;outline:none;background:transparent;color:var(--hc-text)}
  .composer textarea::placeholder{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--hc-sub);opacity:.8}
  .sendb{width:46px;height:46px;color:var(--hc-acc)}
  .sendb:disabled{color:var(--hc-sub);opacity:.35;cursor:default}
  .sendb:not(:disabled):hover{background:var(--hc-soft)}
  .sendb.imp:not(:disabled){color:#d32f2f}
  .tools{display:flex;align-items:center;justify-content:space-between;gap:0;padding:0;overflow-x:auto;scrollbar-width:none}
  .tools::-webkit-scrollbar{display:none}
  .tools .ib{flex:1 1 0;width:auto;min-width:30px;max-width:56px;height:40px;color:var(--hc-sub);border-radius:12px}
  .tools .ib svg{width:24px;height:24px;stroke-width:1.6}
  .tools .ib.act{color:var(--hc-acc);background:color-mix(in srgb,var(--hc-acc) 12%,transparent)}
  .att{left:auto;right:auto;width:min(300px,calc(100% - 8px))}
  .att.quick{width:min(320px,calc(100% - 8px));max-height:min(340px,calc(100% - 100px))}
  .att .qedit{position:sticky;bottom:0;background:var(--hc-bg)}
  .att .qt .cmdt{white-space:normal}
  .att .qedit{border-top:1px solid var(--hc-div);color:var(--hc-sub)}
  .att .qempty{padding:12px 14px;color:var(--hc-sub);font-size:14px}
  .qrow{display:flex;align-items:center;gap:6px;margin:6px 0}
  .qrow .inp{flex:1;margin:0;min-width:0}
  .qadd,.qreset{display:inline-flex;align-items:center;gap:6px;margin:8px 8px 0 0}
  .tools .ib.on{color:#d32f2f;background:color-mix(in srgb,#d32f2f 12%,transparent)}
  .err{position:absolute;left:50%;transform:translateX(-50%);bottom:110px;background:#c62828;color:#fff;padding:8px 14px;border-radius:14px;font-size:13px;z-index:5;max-width:90%}
  .ov{position:absolute;inset:0;background:rgba(0,0,0,.4);display:flex;align-items:center;justify-content:center;z-index:10;padding:16px}
  .dlg{background:var(--hc-bg);color:var(--hc-text);border-radius:26px;width:min(380px,100%);max-height:100%;overflow:auto;padding:16px;display:flex;flex-direction:column;gap:12px;box-shadow:0 8px 28px rgba(0,0,0,.3)}
  .dlg h3{margin:0;font-size:18px;font-weight:500}
  .dlg>*{flex-shrink:0}
  .rxrow{display:flex;justify-content:space-between;gap:4px}
  .rxrow button{font-size:24px;width:44px;height:44px;border-radius:22px;border:none;background:var(--hc-chat)}
  .rxrow button.on{background:var(--hc-sel);outline:2px solid var(--hc-acc)}
  .act{display:flex;align-items:center;gap:12px;padding:10px 8px;border:none;background:transparent;border-radius:14px;text-align:left;font-size:15px;width:100%;min-height:44px}
  .act:hover{background:var(--hc-hover)}.act.danger{color:var(--error-color,#c62828)}
  .chk{display:flex;align-items:center;gap:12px;padding:6px 4px;min-height:44px;cursor:pointer}
  .chk input{width:20px;height:20px;accent-color:var(--hc-acc)}
  .inp{height:44px;border-radius:14px;border:1px solid var(--hc-div);padding:0 12px;font:inherit;font-size:15px;background:var(--hc-bg);color:var(--hc-text);outline:none;width:100%}
  .btns{display:flex;justify-content:flex-end;gap:8px}
  .btn{height:40px;padding:0 18px;border-radius:20px;border:none;font-weight:500;background:var(--hc-panel)}
  .btn.p{background:var(--hc-acc);color:var(--hc-on-acc)}
  .sp{position:absolute;inset:0;z-index:15;background:var(--hc-bg);display:flex;flex-direction:column}
  .sp .bar2{display:flex;align-items:center;gap:6px;padding:8px 10px;border-bottom:1px solid var(--hc-div)}
  .sp .bar2 label{flex:1;display:flex;align-items:center;gap:8px;background:var(--hc-chat);border-radius:20px;padding:0 14px;height:42px;color:var(--hc-sub)}
  .sp .bar2 input{border:none;background:transparent;outline:none;font:inherit;font-size:15px;flex:1;color:var(--hc-text);min-width:0}
  .sp .scope{display:flex;gap:8px;padding:8px 14px;flex-wrap:wrap}
  .chipb{height:32px;padding:0 14px;border-radius:16px;border:1px solid var(--hc-div);background:transparent;font-size:13px}
  .chipb.on{background:var(--hc-acc);color:var(--hc-on-acc);border-color:var(--hc-acc)}
  .sp .res{flex:1;overflow-y:auto}
  .hit{display:flex;gap:12px;padding:10px 14px;border:none;background:transparent;width:100%;text-align:left;align-items:flex-start}
  .hit:hover{background:var(--hc-hover)}
  .hit .txt{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}
  .hit .snip{font-size:13.5px;color:var(--hc-sub);line-height:1.4;word-break:break-word}
  .hit mark{background:color-mix(in srgb,var(--hc-acc) 30%,transparent);color:var(--hc-text);border-radius:3px;padding:0 1px}
  .sp .note{padding:24px;text-align:center;color:var(--hc-sub);font-size:14px}
  .msearch{display:flex;align-items:center;gap:8px;padding:10px 12px;border:none;background:var(--hc-bg);border-radius:20px;width:100%;text-align:left;color:var(--hc-acc);font-size:14px;flex-shrink:0}
  .flash .b{animation:hcflash 1.8s ease}
  @keyframes hcflash{0%,40%{box-shadow:0 0 0 3px var(--hc-acc)}100%{box-shadow:0 1px 1px rgba(0,0,0,.06)}}
  .tolatest{position:absolute;right:20px;bottom:104px;z-index:4;width:44px;height:44px;border-radius:22px;border:1px solid var(--hc-div);background:var(--hc-bg);color:var(--hc-text);box-shadow:0 2px 8px rgba(0,0,0,.18);display:flex;align-items:center;justify-content:center}
  .chat{position:relative}
  .tray{border-radius:20px;background:var(--hc-panel);padding:8px 12px;display:flex;flex-direction:column;gap:6px}
  .thumbs{display:flex;gap:8px;overflow-x:auto;padding-bottom:2px}
  .th{position:relative;width:84px;flex-shrink:0;display:flex;flex-direction:column;gap:1px}
  .th .pv{width:84px;height:84px;border-radius:12px;overflow:hidden;background:var(--hc-chat);display:flex;align-items:center;justify-content:center;color:var(--hc-sub)}
  .th .pv img,.th .pv video{width:100%;height:100%;object-fit:cover}
  .th .nm{font-size:10.5px;color:var(--hc-sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .th .x{position:absolute;top:-6px;right:-6px;width:24px;height:24px;border-radius:12px;border:none;background:var(--hc-text);color:var(--hc-bg);display:flex;align-items:center;justify-content:center}
  .trow{display:flex;align-items:center;gap:10px;font-size:12.5px;color:var(--hc-sub)}
  .trow label{display:flex;align-items:center;gap:6px;cursor:pointer}
  .chat.dropping::after{content:attr(data-drop);position:absolute;inset:8px;border:2px dashed var(--hc-acc);border-radius:12px;background:color-mix(in srgb,var(--hc-acc) 10%,var(--hc-bg));display:flex;align-items:center;justify-content:center;font-size:16px;color:var(--hc-acc);z-index:6}
  .pop{position:absolute;left:4px;right:4px;bottom:90px;z-index:7;background:var(--hc-bg);border:1px solid var(--hc-div);border-radius:18px;box-shadow:0 6px 20px rgba(0,0,0,.18);max-height:min(260px,calc(100% - 100px));overflow-y:auto}
  .emo{padding:6px 8px}
  .emo h4{margin:8px 4px 4px;font-size:12px;font-weight:500;color:var(--hc-sub)}
  .emo .g{display:grid;grid-template-columns:repeat(auto-fill,minmax(40px,1fr))}
  .emo button{font-size:24px;height:42px;border:none;background:transparent;border-radius:8px;font-family:"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif}
  .emo button:hover{background:var(--hc-hover)}
  .mlist button{display:flex;align-items:center;gap:10px;width:100%;padding:8px 12px;border:none;background:transparent;text-align:left;font-size:14px;min-height:44px}
  .mlist button:hover{background:var(--hc-hover)}
  .mention{color:var(--hc-acc);font-weight:500}
  .m.mentioned .b{outline:2px solid color-mix(in srgb,var(--hc-acc) 45%,transparent)}
  .fwd{display:flex;align-items:center;gap:4px;font-size:12px;font-style:italic;color:var(--hc-bmeta);margin-bottom:2px}
  .qbtns{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
  .qb{min-height:36px;padding:0 14px;border-radius:18px;border:1px solid var(--hc-acc);background:transparent;color:inherit;font-size:14px;font-weight:500}
  .qb.on{background:var(--hc-acc);color:var(--hc-on-acc)}
  .qb:disabled{cursor:default}
  .qb:disabled:not(.on){opacity:.45}
  .ans{font-size:12px;color:var(--hc-bmeta);margin-top:4px}
  .loc{display:flex;flex-direction:column;gap:4px;text-decoration:none;color:inherit;margin-bottom:4px}
  .lt{display:flex;flex-direction:column}.lt small{color:var(--hc-bmeta);font-size:11.5px}
  .map{position:relative;display:block;overflow:hidden;border-radius:12px;background:color-mix(in srgb,#4caf50 12%,var(--hc-chat));max-width:100%}
  .map .tiles{position:absolute;width:768px;height:768px}
  .map .tiles img{position:absolute;width:256px;height:256px}
  .map .pin{position:absolute;left:50%;top:50%;transform:translate(-50%,-100%);color:#d32f2f;filter:drop-shadow(0 1px 1px rgba(0,0,0,.4))}
  .map .pin svg{fill:#d32f2f;stroke:#fff;stroke-width:1.5}
  .map .acc{position:absolute;border-radius:50%;background:rgba(3,169,244,.18);border:1px solid rgba(3,169,244,.6)}
  .map .osm{position:absolute;right:2px;bottom:1px;font-size:9px;background:rgba(255,255,255,.75);color:#333;padding:0 3px;border-radius:3px}
  .locbox{display:flex;flex-direction:column;gap:10px;font-size:14px}
  .locsrc{display:flex;gap:8px;align-items:flex-start;font-size:13px;color:var(--hc-sub)}
  .locsrc b{color:var(--hc-text);font-weight:500}
  .warn{background:color-mix(in srgb,#ff9800 16%,var(--hc-bg));border-radius:12px;padding:8px 10px;font-size:13px}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:4px;padding:8px}
  .grid button{aspect-ratio:1;border:none;padding:0;background:var(--hc-chat);border-radius:10px;overflow:hidden;color:var(--hc-sub);display:flex;align-items:center;justify-content:center}
  .grid img{width:100%;height:100%;object-fit:cover}
  .toast{position:absolute;left:50%;transform:translateX(-50%);bottom:110px;background:var(--hc-text);color:var(--hc-bg);padding:8px 14px;border-radius:14px;font-size:13px;z-index:30}
  .viewer{position:absolute;inset:0;background:rgba(0,0,0,.92);z-index:20;display:flex;flex-direction:column}
  .viewer .vb{display:flex;justify-content:flex-end;gap:6px;padding:8px}
  .viewer .vb a,.viewer .vb button{color:#fff}
  .viewer img{flex:1;min-height:0;object-fit:contain;width:100%}
  .info{padding:24px;color:var(--hc-sub);text-align:center}
  .m.imp .b{box-shadow:0 0 0 2px color-mix(in srgb,#d32f2f 55%,transparent)}
  .impl{display:flex;align-items:center;gap:4px;font-size:12px;font-weight:700;color:#d32f2f;margin-bottom:2px}
  .prio{color:#d32f2f;font-size:13px;gap:8px}
  .prio span{flex:1;line-height:1.35}.prio span small{display:block;color:var(--hc-sub);font-size:12px}
  .ib.acc.imp{background:#d32f2f}
  .act.on{background:color-mix(in srgb,#d32f2f 12%,transparent);color:#c62828}
  .act small{display:block;font-size:12px;color:var(--hc-sub);margin-top:1px}
  .ver{flex-shrink:0;padding:0 4px;text-align:right;font-size:10.5px;line-height:14px;color:var(--hc-sub);opacity:.7;user-select:text}
  .ver.warn{opacity:1;text-align:left}
  .ver button{border:none;background:transparent;padding:2px 0;font:inherit;font-size:11.5px;color:#e65100;text-decoration:underline;cursor:pointer;text-align:left}
  .avw{position:relative;display:inline-flex;flex-shrink:0}
  .avw .dot{position:absolute;right:-3px;bottom:-3px;width:14px;height:14px;border-radius:50%;background:#2e9e47;border:2.5px solid var(--hc-bg)}
  .ctitle .s.on{color:var(--success-color,#2e7d32)}
  .tap{display:flex;align-items:center;gap:10px;flex:1;min-width:0;border:none;background:transparent;padding:2px 4px;margin-left:-4px;text-align:left;border-radius:10px}
  .tap:hover{background:var(--hc-hover)}
  .gi .desc{white-space:pre-wrap;word-break:break-word;font-size:14px;line-height:1.45;text-align:left;width:100%;background:var(--hc-chat);border-radius:14px;padding:8px 12px}
  .gi .desc a{color:var(--hc-acc)}
  .gi .desc.none{color:var(--hc-sub);font-style:italic;text-align:center}
  .gi .st{font-size:13px;color:var(--hc-sub)}.gi .st.on{color:var(--success-color,#2e7d32)}
  textarea.inp{height:auto;min-height:110px;padding:10px 12px;resize:vertical;line-height:1.4}
  .cnt{font-size:11px;color:var(--hc-sub);text-align:right;margin-top:-6px}
  .sub2{font-size:13px;color:var(--hc-sub);line-height:1.45;margin-top:-4px}
  .tog{display:flex;align-items:flex-start;gap:12px;padding:8px;min-height:44px;cursor:pointer;border-radius:12px;font-size:15px}
  .tog:hover{background:var(--hc-hover)}
  .tog input{width:20px;height:20px;margin-top:2px;flex-shrink:0;accent-color:var(--hc-acc)}
  .tog small{display:block;color:var(--hc-sub);font-size:12px;line-height:1.4;margin-top:2px}
  .mst{font-size:12px;color:var(--hc-sub)}.mst.on{color:var(--success-color,#2e7d32)}
  .adm .res{padding-bottom:16px}
  .adm .tot{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;padding:12px 14px}
  .adm .tile{background:var(--hc-chat);border-radius:16px;padding:10px 12px;display:flex;flex-direction:column;gap:2px}
  .adm .tile b{font-size:18px;font-weight:500}.adm .tile span{font-size:12px;color:var(--hc-sub)}
  .adm .sec{padding:8px 14px;font-size:13px;color:var(--hc-sub);display:flex;align-items:center;gap:8px;flex-wrap:wrap;line-height:1.45}
  .adm h4{margin:12px 14px 4px;font-size:14px;font-weight:500}
  .adm .crow{display:flex;gap:12px;padding:10px 14px;border-top:1px solid var(--hc-div);align-items:flex-start}
  .adm .crow .txt{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}
  .adm .crow .snip{font-size:13px;color:var(--hc-sub);line-height:1.4}
  .adm .acts{display:flex;gap:6px;flex-wrap:wrap;margin-top:4px}
  .chipb.danger{color:var(--error-color,#c62828);border-color:color-mix(in srgb,var(--error-color,#c62828) 45%,transparent)}
  .adm select{height:32px;border-radius:16px;border:1px solid var(--hc-div);background:var(--hc-bg);color:var(--hc-text);padding:0 10px;font:inherit;font-size:13px}
  .dev{display:flex;align-items:center;gap:6px;font-size:13px;flex-wrap:wrap}
  .ok{color:var(--success-color,#2e7d32)}.bad{color:var(--error-color,#c62828)}
  .tips{font-size:13px;line-height:1.5;padding-left:20px;margin:4px 0 8px}
  .tips li{margin-bottom:3px}
  details.tipbox{background:var(--hc-chat);border-radius:14px;padding:8px 12px;font-size:14px}
  details.tipbox summary{cursor:pointer;font-weight:500;min-height:28px;display:flex;align-items:center}
  .pinbar{flex-shrink:0}
  .t.cmd{display:flex;gap:5px;align-items:baseline;font-weight:600;color:var(--hc-acc)}
  .t.cmd svg{flex-shrink:0;align-self:center}
  .mlist .cmdi{width:28px;height:28px;border-radius:8px;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--hc-acc) 14%,transparent);color:var(--hc-acc);flex-shrink:0}
  .mlist .cmdt{display:flex;flex-direction:column;align-items:flex-start;min-width:0;text-align:left}
  .mlist .cmdt small{font-size:12px;color:var(--hc-sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
  a.btn{text-decoration:none;display:inline-flex;align-items:center;justify-content:center}
  .pinb{display:flex;align-items:center;gap:10px;width:100%;border:none;background:var(--hc-panel);border-radius:18px;padding:6px 12px;text-align:left;min-height:46px;color:var(--hc-text)}
  .pinb:hover{background:color-mix(in srgb,var(--hc-text) 7%,var(--hc-bg))}
  .pinb svg{color:var(--hc-acc);flex-shrink:0}
  .pinb .pt{display:flex;flex-direction:column;min-width:0;flex:1}
  .pinb .pt b{font-size:12px;color:var(--hc-acc);font-weight:600}
  .pinb .pt span{font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .pdots{display:flex;flex-direction:column;gap:3px}.pdots i{width:4px;height:10px;border-radius:2px;background:var(--hc-div)}.pdots i.on{background:var(--hc-acc)}
  .mutei{display:inline-flex;color:var(--hc-sub);flex-shrink:0}
  .badge.muted{background:color-mix(in srgb,var(--hc-sub) 70%,var(--hc-bg))}
  .pollh,.reml{display:flex;align-items:center;gap:4px;font-size:12px;font-weight:600;color:var(--hc-bmeta);margin-bottom:2px}
  .reml{color:#e65100}
  .pq{font-weight:600}
  .polls{display:flex;flex-direction:column;gap:6px;margin-top:6px;min-width:min(250px,62vw)}
  .po{display:flex;align-items:flex-start;gap:9px;border:1px solid color-mix(in srgb,var(--hc-btext) 15%,transparent);background:transparent;border-radius:12px;padding:7px 10px;text-align:left;width:100%;color:inherit;font-size:14px}
  .po:not(:disabled):hover{background:color-mix(in srgb,var(--hc-btext) 5%,transparent)}
  .po:disabled{cursor:default}
  .po.mine{border-color:var(--hc-acc)}
  .po .pc{width:18px;height:18px;border-radius:50%;border:2px solid var(--hc-bmeta);flex-shrink:0;display:flex;align-items:center;justify-content:center;margin-top:1px}
  .po.multi .pc{border-radius:5px}
  .po.mine .pc{background:var(--hc-acc);border-color:var(--hc-acc);color:var(--hc-on-acc)}
  .po .pl{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}
  .po .pr{display:flex;gap:8px}.po .pr span{flex:1;word-break:break-word}.po .pr b{font-size:12.5px;color:var(--hc-bmeta);font-weight:600}
  .pbar{display:block;height:5px;border-radius:3px;background:color-mix(in srgb,var(--hc-btext) 10%,transparent);overflow:hidden}
  .pbar i{display:block;height:100%;border-radius:3px;background:color-mix(in srgb,var(--hc-acc) 45%,var(--hc-bmeta))}
  .pbar i.top{background:var(--hc-acc)}
  .po small{font-size:11.5px;color:var(--hc-bmeta)}
  .pf{font-size:12px;color:var(--hc-bmeta);margin-top:6px}
  .whens{display:flex;flex-wrap:wrap;gap:6px}
  .frow{display:flex;gap:8px;align-items:center}
  .frow .inp{flex:1;min-width:0}
  .frow .chk{flex-shrink:0}
  .people{display:flex;flex-wrap:wrap;gap:6px}
  .pchip{display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:0 12px;border-radius:18px;border:1px solid var(--hc-div);cursor:pointer;font-size:14px}
  .pchip input{accent-color:var(--c,var(--hc-acc));width:18px;height:18px;margin:0}
  .pchip:has(input:checked){background:color-mix(in srgb,var(--c,var(--hc-acc)) 16%,transparent);border-color:var(--c,var(--hc-acc))}
  .opts{display:flex;flex-direction:column;gap:6px}
  .sch{display:flex;gap:10px;padding:10px 4px 6px;border-top:1px solid var(--hc-div);align-items:flex-start}
  .sch>svg{color:var(--hc-acc);flex-shrink:0;margin-top:2px}
  .sch .txt{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
  .sch b{font-size:14px;font-weight:500}
  .sch .snip{font-size:13.5px;color:var(--hc-sub);word-break:break-word;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
  .sch .acts{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}
  .dlg h4{margin:4px 0 -4px;font-size:14px;font-weight:500}
  .dlg .q{cursor:default}
  @media (pointer:coarse){.composer textarea,.search input,.sp .bar2 input,.inp,.qr input,.adm select{font-size:16px}}
  `;

  class HaChatCard extends HTMLElement {
    static getStubConfig() {
      return { height: "600px" };
    }

    static getConfigForm() {
      return {
        schema: [
          { name: "language", selector: { select: { mode: "dropdown", options: LANG_OPTIONS() } } },
          { name: "height", selector: { text: {} } },
          { name: "fit_screen", default: true, selector: { boolean: {} } },
        ],
        computeLabel: (s) => FORM_LABELS()[s.name],
        computeHelper: (s) => FORM_HELPERS()[s.name],
      };
    }

    setConfig(config) {
      this.config = { height: "600px", ...(config || {}) };
      this._syncLang(this._hass);
      if (this._wrap) { this._wrap.style.height = this.config.height; this._fit(); }
    }

    getCardSize() {
      return 10;
    }

    _syncLang(hass) {
      setLang(hass, this.config?.language);
      const prev = this._lang;
      this._lang = I18N.lang;
      if (prev && prev !== I18N.lang && this._wrap) this._relabel();
    }

    _relabel() {
      const root = this.shadowRoot;
      if (!root || !this._wrap) return;
      const set = (sel, attrs) => { const el = root.querySelector(sel); if (el) for (const [k, v] of Object.entries(attrs)) k === "text" ? (el.textContent = v) : el.setAttribute(k, v); };
      set(".list .head h2", { text: T("Chat") });
      set('[data-a="search-all"]', { "aria-label": T("Nachrichten durchsuchen"), title: T("Nachrichten durchsuchen") });
      set('[data-a="new"]', { "aria-label": T("Neuer Chat"), title: T("Neuer Chat") });
      set(".search input", { placeholder: T("Chats durchsuchen"), "aria-label": T("Chats durchsuchen") });
      set('[data-a="latest"]', { "aria-label": T("Zu den neuesten Nachrichten"), title: T("Zu den neuesten Nachrichten") });
      set('[data-a="attachmenu"]', { "aria-label": T("Anhängen: Kamera, Fotos, Datei oder Standort"), title: T("Anhängen") });
      set('[data-a="emoji"]', { "aria-label": T("Emoji einfügen"), title: T("Emoji") });
      set("section.chat", { "data-drop": T("Dateien hier ablegen") });
      this._setImportant(this._important);
      for (const el of root.querySelectorAll("[data-sig]")) delete el.dataset.sig;
      if (this.$msgs && this._openId) { this.$msgs.innerHTML = ""; this._forceBottom = true; this._stick = true; }
      if (this._ready) this._client.reportLanguage(I18N.lang);
      this._schedule();
    }

    getGridOptions() {
      return { columns: 12, rows: 10, min_columns: 6, min_rows: 6 };
    }

    set hass(hass) {
      this._hass = hass;
      this._applyTheme(hass);
      this._syncLang(hass);
      if (!this._client) {
        this._client = ChatClient.get(hass);
        this._build();
        this._listener = () => this._schedule();
        this._client.attach(this._listener);
        this._client.ready
          .then(() => {
            this._ready = true;
            this._client.reportLanguage(I18N.lang);
            const want = this.config?.open_conversation;
            if (want && this._client.convs.has(Number(want))) this._open(Number(want));
            else this._checkDeepLink();
            this._reportView();
            this._schedule();
          })
          .catch((e) => {
            this._fatal = e?.code === "unknown_command"
              ? T("Die Integration „HA Chat“ ist noch nicht eingerichtet (Einstellungen → Geräte & Dienste).")
              : e?.message || String(e);
            this._schedule();
          });
      } else {
        this._client.hass = hass;
      }
    }

    connectedCallback() {
      LIVE.add(this);
      if (this._client && this._listener) this._client.attach(this._listener);
      this._ro?.observe(this);
      if (this.$msgs) this._msgsRo?.observe(this.$msgs);
      if (this._openId) this._client?.setFocus(this._openId);
      if (!this._navHandler) {
        this._navHandler = () => setTimeout(() => this._checkDeepLink(), 60);
      }
      if (!this._fitHandler) {
        this._fitHandler = () => { this._insets = null; cancelAnimationFrame(this._fitRaf); this._fitRaf = requestAnimationFrame(() => this._wrap && this._fit()); };
      }
      window.addEventListener("resize", this._fitHandler);
      window.addEventListener("orientationchange", this._fitHandler);
      window.visualViewport?.addEventListener("resize", this._fitHandler);
      window.visualViewport?.addEventListener("scroll", this._fitHandler);
      setTimeout(this._fitHandler, 300);
      window.addEventListener("location-changed", this._navHandler);
      window.addEventListener("popstate", this._navHandler);
      document.addEventListener("visibilitychange", this._navHandler);
      if (this._ready) { this._checkDeepLink(); this._reportView(); }
    }

    disconnectedCallback() {
      LIVE.delete(this);
      this._client?.detach(this._listener);
      window.removeEventListener("location-changed", this._navHandler);
      window.removeEventListener("popstate", this._navHandler);
      document.removeEventListener("visibilitychange", this._navHandler);
      window.removeEventListener("resize", this._fitHandler);
      window.removeEventListener("orientationchange", this._fitHandler);
      window.visualViewport?.removeEventListener("resize", this._fitHandler);
      window.visualViewport?.removeEventListener("scroll", this._fitHandler);
      this._kb(false);
      this._ro?.disconnect();
      this._msgsRo?.disconnect();
      if (this._client && this._client.focus === this._openId) this._client.setFocus(null);
    }

    _build() {
      const root = this.attachShadow({ mode: "open" });
      root.innerHTML = `<style>${STYLE}</style>
      <ha-card><div class="wrap" style="height:${esc(this.config?.height || "600px")}">
        <section class="list">
          <div class="head"><span class="mebox"></span><h2>${T("Chat")}</h2>
            <button class="ib card" data-a="search-all" aria-label="${T("Nachrichten durchsuchen")}" title="${T("Nachrichten durchsuchen")}">${icon("search")}</button>
            <button class="ib pri" data-a="new" aria-label="${T("Neuer Chat")}" title="${T("Neuer Chat")}">${icon("plus")}</button></div>
          <div class="infochips" hidden></div>
          <div class="search"><label>${icon("search", 18)}<input type="search" placeholder="${T("Chats durchsuchen")}" aria-label="${T("Chats durchsuchen")}"></label></div>
          <div class="items" role="list"></div>
          <div class="ver"></div>
        </section>
        <section class="chat" data-drop="${T("Dateien hier ablegen")}">
          <div class="head chead"></div>
          <div class="pinbar" hidden></div>
          <div class="msgs" aria-live="polite"></div>
          <button class="tolatest" data-a="latest" aria-label="${T("Zu den neuesten Nachrichten")}" title="${T("Zu den neuesten Nachrichten")}" hidden>${icon("down")}</button>
          <div class="bar replybar" hidden></div>
          <div class="tray" hidden></div>
          <div class="bar prio" hidden></div>
          <div class="pop emo" hidden></div>
          <div class="pop mlist" hidden></div>
          <div class="pop mlist att" role="menu" hidden></div>
          <div class="composer">
            <div class="crow">
              <textarea rows="1" placeholder="${T("Nachricht schreiben")}" aria-label="${T("Nachricht schreiben")}"></textarea>
              <button class="ib sendb" data-a="primary" aria-label="${T("Senden")}" disabled>${icon("sendf", 26)}</button>
            </div>
            <div class="tools" role="toolbar"></div>
          </div>
          <input type="file" class="fin" multiple hidden>
          <input type="file" class="cin" accept="image/*" capture="environment" hidden>
          <input type="file" class="gin" accept="image/*,video/*" multiple hidden>
        </section>
        <div class="layer"></div>
      </div></ha-card>`;
      const $ = (s) => root.querySelector(s);
      this._wrap = $(".wrap");
      this.$items = $(".items");
      this.$mebox = $(".mebox");
      this.$ver = $(".ver");
      this.$ver.addEventListener("click", () => {
        const now = Date.now();
        this._verTaps = (this._verTaps || []).filter((t) => now - t < 2500).concat(now);
        if (this._verTaps.length >= 5) { this._verTaps = []; this._kbDebug = !this._kbDebug; this._kbDiag(); }
      });
      this.$chips = $(".infochips");
      this.$search = $(".search input");
      this.$chead = $(".chead");
      this.$pinbar = $(".pinbar");
      this.$msgs = $(".msgs");
      this.$reply = $(".replybar");
      this.$latest = $(".tolatest");
      this.$composer = $(".composer");
      this.$ta = $("textarea");
      this.$primary = $('[data-a="primary"]');
      this.$fin = $(".fin");
      this.$cin = $(".cin");
      this.$gin = $(".gin");
      this.$tray = $(".tray");
      this.$prio = $(".prio");
      this.$emo = $(".emo");
      this.$mlist = $(".mlist:not(.att)");
      this.$att = $(".att");
      this.$chatSec = $(".chat");
      this._staged = [];
      this.$layer = $(".layer");

      root.addEventListener("click", (e) => this._onClick(e));
      root.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && this.$layer.firstElementChild) { e.stopPropagation(); this._closeLayer(); }
      });
      root.addEventListener("contextmenu", (e) => {
        const b = e.target.closest(".b");
        if (b) {
          e.preventDefault();
          this._messageMenu(Number(b.closest(".m").dataset.id));
        }
      });
      this.$search.addEventListener("input", () => this._renderList());
      this.$ta.addEventListener("input", () => this._onType());
      this.$ta.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !e.shiftKey && !e.isComposing && !this._isTouch()) {
          e.preventDefault();
          this._send();
        }
        if (e.key === "Escape") this._clearMode();
      });
      this.$msgs.addEventListener("scroll", () => this._onMsgsScroll(), { passive: true });
      this._msgsRo = new ResizeObserver(() => this._keepPosition());
      this._msgsRo.observe(this.$msgs);
      for (const inp of [this.$fin, this.$cin, this.$gin]) {
        inp.addEventListener("change", () => { const files = [...(inp.files || [])]; inp.value = ""; this._stageFiles(files); });
      }
      this.$chatSec.addEventListener("dragover", (e) => {
        if (!this._openId || ![...(e.dataTransfer?.types || [])].includes("Files")) return;
        e.preventDefault();
        this.$chatSec.classList.add("dropping");
      });
      this.$chatSec.addEventListener("dragleave", (e) => { if (e.target === this.$chatSec || !this.$chatSec.contains(e.relatedTarget)) this.$chatSec.classList.remove("dropping"); });
      this.$chatSec.addEventListener("drop", (e) => {
        this.$chatSec.classList.remove("dropping");
        const files = [...(e.dataTransfer?.files || [])];
        if (!files.length || !this._openId) return;
        e.preventDefault();
        this._stageFiles(files);
      });
      this.$ta.addEventListener("paste", (e) => {
        const files = [...(e.clipboardData?.files || [])];
        if (files.length) { e.preventDefault(); this._stageFiles(files); }
      });
      this.$ta.addEventListener("focus", () => {
        if (!this._wrap.classList.contains("narrow")) return;
        setTimeout(() => {
          const st = this._openId && this._client.msgs.get(this._openId);
          if (st?.newest) { this.$msgs.scrollTop = this.$msgs.scrollHeight; this._stick = true; }
        }, 350);
      });
      this.$ta.addEventListener("blur", () => {
        if (!this._wrap.classList.contains("narrow") || !this._isTouch()) return;
        setTimeout(() => { if (!this.shadowRoot.activeElement) this._revealCard(); }, 400);
      });
      this.$ta.addEventListener("keyup", () => this._checkMention());
      this.$ta.addEventListener("focus", () => { this._hideAttach(); setTimeout(this._fitHandler, 60); setTimeout(this._fitHandler, 400); });
      this.$ta.addEventListener("blur", () => setTimeout(this._fitHandler, 60));
      this.$chatSec.addEventListener("mousedown", (e) => {
        if (this.shadowRoot.activeElement !== this.$ta) return;
        if (e.target.closest('.sendb, .tools [data-t="emoji"], .tools [data-t="at"], .tools [data-t="cmd"], .tools [data-t="prio"], .tools [data-t="att"], .tools [data-t="quick"], .emo button, .mlist button')) e.preventDefault();
      });
      this.$ta.addEventListener("click", () => this._checkMention());
      this.$tray.addEventListener("change", (e) => { if (e.target.matches(".origchk")) this._original = e.target.checked; });
      this._ro = new ResizeObserver(() => this._layout());
      this._ro.observe(this);
      this._taRo = new ResizeObserver(() => this._fitPlaceholder());
      this._taRo.observe(this.$ta);
      this._layout();
    }

    _isTouch() {
      return window.matchMedia?.("(pointer: coarse)").matches;
    }

    _applyTheme(hass) {
      if (!this._wrap) return void setTimeout(() => this._wrap && this._applyTheme(hass), 0);
      this._wrap.classList.toggle("dark", this._forceDark ?? !!hass?.themes?.darkMode);
    }

    _reportView() {
      if (this.isConnected) this._client?.reportView(this.config?._popup ? "compact" : "card");
    }

    async _checkDeepLink() {
      if (!this._ready || !this.isConnected || this.config?._popup || this._client.pendingDeepLink() === null) return;
      const id = this._client.consumeDeepLink();
      if (!this._client.convs.has(id)) await this._client.loadConversations().catch(() => {});
      if (!this._client.convs.has(id)) return;
      this._closeLayer();
      this._open(id);
      if (this._wrap?.classList.contains("narrow")) this._revealCard();
      else this.scrollIntoView?.({ block: "nearest" });
    }

    _layout() {
      const w = this.getBoundingClientRect().width || this.offsetWidth;
      const narrow = w > 0 && w < 640;
      this._wrap.classList.toggle("narrow", narrow);
      this._wrap.classList.toggle("open", !!this._openId);
      this._fit();
    }

    _fit() {
      if (!this._wrap) return;
      const narrow = this._wrap.classList.contains("narrow");
      if (this._kbDebug) requestAnimationFrame(() => this._kbDiag());
      if (this._kbActive()) return this._kb(true);
      if (this._kbOn) this._kb(false);
      {
        const t = this.getBoundingClientRect().top;
        const vh0 = window.innerHeight || 0;
        const header = parseFloat(getComputedStyle(this).getPropertyValue("--header-height")) || 56;
        if (!(window.scrollY > 4)) this._restTop = t >= 0 && t < vh0 * 0.45 ? t : header + this._safeInsets().top;
      }
      if (!narrow || this.config?.fit_screen === false || this.config?._popup || this.config?._overlay) {
        const want = this.config?.height || "600px";
        if (this._wrap.style.height !== want) this._wrap.style.height = want;
        return;
      }
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const top = this.getBoundingClientRect().top + (window.scrollY || 0);
      const ins = this._safeInsets();
      const gap = Math.max(8, Math.round(ins.bottom) + 6);
      let h;
      if (top >= 0 && top < vh * 0.45) {
        h = vh - top - gap;
      } else {
        const header = parseFloat(getComputedStyle(this).getPropertyValue("--header-height")) || 56;
        h = vh - header - ins.top - 8 - gap;
      }
      h = Math.max(380, Math.round(h));
      if (this._wrap.style.height !== h + "px") {
        const box = this.$msgs;
        const atBottom = box && box.scrollHeight - box.scrollTop - box.clientHeight < 80;
        this._wrap.style.height = h + "px";
        if (atBottom) box.scrollTop = box.scrollHeight;
      }
    }

    _kbActive() {
      const vv = window.visualViewport;
      if (!vv || !this._isTouch() || this.config?._popup || this.config?._overlay) return false;
      if (this.shadowRoot?.activeElement !== this.$ta) {
        this._vvFull = vv.height;
        return false;
      }
      const full = Math.max(window.innerHeight || 0, this._vvFull || 0);
      return full - vv.height > 120;
    }

    _kb(on) {
      const w = this._wrap;
      if (!w) return;
      const box = this.$msgs;
      const atBottom = box && box.scrollHeight - box.scrollTop - box.clientHeight < 80;
      if (!on) {
        if (!this._kbOn) return;
        this._kbOn = false;
        document.removeEventListener("scroll", this._kbScroll, true);
        w.classList.remove("kb", "kb-s", "kb-xs");
        this._taMax = 0;
        this._autosize();
        w.style.paddingTop = "";
        w.style.height = "";
        this._fit();
        if (atBottom && box) box.scrollTop = box.scrollHeight;
        return;
      }
      const vv = window.visualViewport;
      if (!this._kbOn) {
        this._kbOn = true;
        this._kbScroll ||= (e) => { if (!e.composedPath?.().includes(this)) this._fitHandler?.(); };
        document.addEventListener("scroll", this._kbScroll, { capture: true, passive: true });
      }
      w.classList.add("kb");
      const ins = this._safeInsets();
      const off = Math.max(0, Math.min(this._restTop ?? 0, vv.height / 3));
      const padTop = off < ins.top ? Math.round(ins.top - off) : 0;
      const pt = padTop ? padTop + 4 + "px" : "";
      if (w.style.paddingTop !== pt) w.style.paddingTop = pt;
      const h = Math.max(120, Math.round(vv.height - off));
      if (w.style.height !== h + "px") w.style.height = h + "px";
      const avail = h - padTop;
      w.classList.toggle("kb-s", avail < 420);
      w.classList.toggle("kb-xs", avail < 220);
      const taMax = avail < 330 ? 66 : avail < 480 ? 88 : 140;
      if (this._taMax !== taMax) { this._taMax = taMax; this._autosize(); }
      this._kbAlign(vv.offsetTop + off);
      if (atBottom && box) box.scrollTop = box.scrollHeight;
    }

    _kbAlign(want) {
      const delta = Math.round(this.getBoundingClientRect().top - want);
      if (Math.abs(delta) < 2) return;
      const sc = this._scrollParent();
      if (sc) sc.scrollTop += delta;
      else window.scrollBy(0, delta);
      const rest = Math.round(this.getBoundingClientRect().top - want);
      if (sc && Math.abs(rest) >= 2) window.scrollBy(0, rest);
    }

    _kbDiag() {
      let el = this.shadowRoot.querySelector(".kbdiag");
      if (!this._kbDebug) { el?.remove(); return; }
      if (!el) { el = document.createElement("div"); el.className = "kbdiag"; this._wrap.appendChild(el); }
      const vv = window.visualViewport || {};
      const r = this._wrap.getBoundingClientRect(), c = this.$composer.getBoundingClientRect();
      const sc = this._scrollParent();
      el.textContent = `${VERSION} · ih ${window.innerHeight} · vv ${Math.round(vv.height)}/${Math.round(vv.offsetTop)} · full ${Math.round(this._vvFull || 0)}`
        + ` · sy ${Math.round(window.scrollY)} · sc ${sc ? sc.tagName.toLowerCase() + " " + Math.round(sc.scrollTop) : "-"}`
        + ` · card ${Math.round(r.top)}–${Math.round(r.bottom)} · in ${Math.round(c.bottom)} · rest ${Math.round(this._restTop ?? -1)}`
        + ` · kb ${this._kbOn ? 1 : 0} · ins ${Math.round(this._safeInsets().top)}/${Math.round(this._safeInsets().bottom)} · touch ${this._isTouch() ? 1 : 0}`;
    }

    _scrollParent() {
      let el = this;
      for (let i = 0; i < 40 && el; i++) {
        el = el.assignedSlot || el.parentElement || el.getRootNode?.().host;
        if (!el || el === document.body || el === document.documentElement) return null;
        const cs = getComputedStyle(el);
        if (/(auto|scroll)/.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 1) return el;
      }
      return null;
    }

    _safeInsets() {
      if (this._insets) return this._insets;
      const probe = document.createElement("div");
      probe.style.cssText = "position:fixed;top:0;left:0;width:0;height:0;padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px) 0;visibility:hidden;pointer-events:none";
      document.body.appendChild(probe);
      const cs = getComputedStyle(probe);
      let top = parseFloat(cs.paddingTop) || 0;
      let bottom = parseFloat(cs.paddingBottom) || 0;
      probe.remove();
      const rs = getComputedStyle(document.documentElement);
      top = Math.max(top, parseFloat(rs.getPropertyValue("--safe-area-inset-top")) || 0);
      bottom = Math.max(bottom, parseFloat(rs.getPropertyValue("--safe-area-inset-bottom")) || 0);
      return (this._insets = { top, bottom });
    }
    _schedule() {
      if (this._raf) return;
      this._raf = requestAnimationFrame(() => {
        this._raf = null;
        this._render();
      });
    }

    _render() {
      if (this._fatal || (this._client?.info && !this._client.info.allowed)) {
        const text = this._fatal || T("Du bist für den Chat nicht freigeschaltet. Ein Administrator kann dich unter Einstellungen → Geräte & Dienste → HA Chat → Konfigurieren hinzufügen.");
        this._wrap.innerHTML = `<div class="info" style="width:100%">${esc(text)}</div>`;
        return;
      }
      if (!this._ready) return;
      if (this._openId && !this._client.convs.has(this._openId)) this._open(null);
      this._renderMe();
      this._renderVersion();
      this._renderChips();
      this._renderList();
      this._renderChat();
    }

    _renderVersion() {
      const server = this._client.info?.version;
      const mismatch = !!server && server !== VERSION;
      const sig = `${VERSION}|${server}`;
      if (this.$ver.dataset.sig === sig) return;
      this.$ver.dataset.sig = sig;
      this.$ver.classList.toggle("warn", mismatch);
      this.$ver.innerHTML = mismatch
        ? `<button data-a="reload" title="${T("Seite bzw. App neu laden")}">${esc(T("Karte {card} ≠ Integration {server} · neu laden", { card: VERSION, server }))}</button>`
        : `<span title="${T("Version der Chat-Karte")}">HA Chat ${esc(VERSION)}</span>`;
      this.$ver.insertAdjacentHTML("beforeend", `<span class="cpy"> · © U. Hartung</span>`);
    }

    _renderMe() {
      const me = this._client.me();
      const sig = JSON.stringify([me.name, me.picture]);
      if (this.$mebox.dataset.sig === sig) return;
      this.$mebox.dataset.sig = sig;
      this.$mebox.innerHTML = `<button class="me" data-a="profile" aria-label="${T("Mein Profil")}: ${esc(me.name)}" title="${T("Mein Profil")}">${avatar(me.name, me.picture, me.id, 36)}</button>`;
    }

    _renderChips() {
      const unread = this._client.totalUnread();
      const online = Object.values(this._client.info?.presence || {}).filter((p) => p?.online).length;
      const html = (unread ? `<span class="ichip"><i></i>${T("{n} ungelesen", { n: unread })}</span>` : "")
        + (online ? `<span class="ichip"><i class="on"></i>${T("{n} online", { n: online })}</span>` : "");
      if (this.$chips.dataset.sig === html) return;
      this.$chips.dataset.sig = html;
      this.$chips.innerHTML = html;
      this.$chips.hidden = !html;
    }

    _renderList() {
      const q = this.$search.value.trim().toLowerCase();
      const items = this._client.sortedConversations().filter((c) => !q || c.name.toLowerCase().includes(q));
      const raw = this.$search.value.trim();
      const msgSearch = raw.length >= 2
        ? `<button class="msearch" data-a="search-from-list">${icon("search", 18)}<span>${T("In allen Nachrichten nach „{q}“ suchen", { q: esc(raw) })}</span></button>`
        : "";
      if (!items.length) {
        this.$items.innerHTML = `<div class="info">${q ? T("Keine Chats mit diesem Namen") : T("Noch keine Chats – starte mit +")}</div>${msgSearch}`;
        return;
      }
      this.$items.innerHTML = items
        .map((c) => {
          const lm = c.last_message;
          const typing = this._typingFor(c.id);
          let pv = typing ? T("{name} schreibt …", { name: typing }) : preview(lm);
          if (!typing && lm && c.is_group && lm.sender_id !== this._me()) pv = `${senderName(lm)}: ${pv}`;
          if (!typing && lm && lm.sender_id === this._me()) pv = `${T("Du")}: ${pv}`;
          return `<button class="item ${c.id === this._openId ? "sel" : ""}" data-a="open" data-id="${c.id}" role="listitem">
            ${withDot(avatar(c.name, c.picture, "c" + c.id, 44, c.is_system), this._isOnline(c))}
            <span class="txt"><span class="row"><span class="name">${esc(c.name)}</span>
            <span class="time ${c.unread && c.muted_until == null ? "new" : ""}">${fmtListTime(lm?.created_at || c.updated_at)}</span></span>
            <span class="row"><span class="prev">${esc(pv || (c.is_group ? T("{n} Mitglieder", { n: c.members.length }) : ""))}</span>
            ${c.muted_until != null ? `<span class="mutei" title="${esc(muteText(c.muted_until))}">${icon("mute", 16)}</span>` : ""}
            ${c.pins?.length ? `<span class="mutei" title="${T("Angeheftet")}">${icon("tack", 15)}</span>` : ""}
            ${c.unread ? `<span class="badge ${c.muted_until != null ? "muted" : ""}">${c.unread}</span>` : ""}</span></span></button>`;
        })
        .join("") + msgSearch;
    }

    _me() {
      return this._client.info?.me;
    }

    _isOnline(c) {
      return !c.is_group && !!c.other_id && c.other_id !== this._me() && !!this._client.presence(c.other_id)?.online;
    }

    _statusText(uid) {
      const p = this._client.presence(uid);
      if (!p) return null;
      if (p.online) return { text: T("online"), on: true };
      if (p.last_seen) return { text: fmtLastSeen(p.last_seen), on: false };
      return null;
    }

    _typingFor(convId) {
      const t = this._client.typing.get(convId);
      return t && t.until > Date.now() ? t.name : null;
    }

    _swapDraft(nextId) {
      this._drafts = this._drafts || {};
      if (this._openId && this._mode?.type !== "edit") this._drafts[this._openId] = this.$ta.value;
      this.$ta.value = (nextId && this._drafts[nextId]) || "";
      this._autosize();
    }

    _open(id) {
      if (this._openId !== id) {
        this._swapDraft(id);
        this._clearMode();
        this._clearStaged();
        this._setImportant(false);
        this._hidePops();
        this._forceBottom = true;
        this._stick = true;
        this._anchor = null;
        this._jumpTo = null;
        this.$msgs.innerHTML = "";
        delete this.$chead.dataset.sig;
        this._pinIdx = 0;
      }
      this._openId = id;
      this._layout();
      this._client.setFocus(id);
      if (id) {
        const st = this._client.msgs.get(id);
        this._client.loadMessages(id, !!st && !st.newest).catch((e) => this._error(e));
      }
      this._schedule();
    }

    _renderChat() {
      const c = this._openId ? this._client.convs.get(this._openId) : null;
      const showComposer = !!c;
      this.$composer.hidden = !showComposer;
      this.$composer.style.display = this.$composer.hidden ? "none" : "";
      if (c) this._renderTools(c);
      if (!c) {
        this.$chead.innerHTML = "";
        delete this.$chead.dataset.sig;
        this.$chead.style.display = "none";
        this._renderPins(null);
        this.$msgs.innerHTML = `<div class="empty">${icon("chat", 48)}<div>${T("Wähle links einen Chat aus oder starte einen neuen.")}</div></div>`;
        this.$reply.hidden = true;
        return;
      }
      this.$chead.style.display = "";
      const typing = this._typingFor(c.id);
      const others = c.members.filter((m) => m.user_id !== this._me());
      let sub;
      if (typing) sub = `<span class="s typing">${esc(T("{name} schreibt …", { name: typing }))}</span>`;
      else if (c.is_group) sub = `<span class="s">${esc(c.members.map((m) => (m.user_id === this._me() ? T("Du") : m.name)).join(", "))}</span>`;
      else {
        const stt = c.other_id && c.other_id !== this._me() ? this._statusText(c.other_id) : null;
        sub = stt ? `<span class="s ${stt.on ? "on" : ""}">${esc(stt.text)}</span>` : `<span class="s">${T("Direktnachricht")}</span>`;
      }
      const menu = `<button class="ib" data-a="convmenu" aria-label="${T("Weitere Optionen")}">${icon("more")}</button>`;
      const online = this._isOnline(c);
      const muted = c.muted_until != null ? ` <span class="mutei" title="${esc(muteText(c.muted_until))}">${icon("mute", 16)}</span>` : "";
      const headSig = JSON.stringify([c.name, c.picture, sub, menu, others.length, online, muted]);
      if (this.$chead.dataset.sig !== headSig) {
        this.$chead.dataset.sig = headSig;
        this.$chead.innerHTML = `<button class="ib backbtn" data-a="back" aria-label="${T("Zurück")}">${icon("back")}</button>
          <button class="tap" data-a="convinfo" aria-label="${c.is_group && !c.is_system ? T("Gruppeninfo") : T("Info")}: ${esc(c.name)}">${withDot(avatar(c.name, c.picture, "c" + c.id, 44, c.is_system), online)}
          <span class="ctitle"><span class="n">${esc(c.name)}${muted}</span>${sub}</span></button>
          <button class="ib" data-a="search-conv" aria-label="${T("In diesem Chat suchen")}" title="${T("In diesem Chat suchen")}">${icon("search")}</button>${menu}`;
      }
      this._renderPins(c);
      this._renderMessages(c);
      this._renderReplyBar();
      this._updatePrimary();
      this._client.markRead(c.id).catch(() => {});
    }

    _renderMessages(c) {
      const st = this._client.msgs.get(c.id);
      const box = this.$msgs;
      if (!st) {
        if (!box.querySelector(".empty")) box.innerHTML = `<div class="empty">${T("Lade Nachrichten …")}</div>`;
        return;
      }
      box.querySelector(".empty")?.remove();
      if (this._jumpTo && !this._jumpLoading && this._openId === c.id && !st.list.some((m) => m.id === this._jumpTo)) {
        this._jumpTo = null;
        this._forceBottom = true;
      }
      const prevH = box.scrollHeight, prevTop = box.scrollTop;
      const atBottom = box.clientHeight > 0 ? prevH - prevTop - box.clientHeight < 80 : this._stick !== false;
      if (!this._jumpTo && !((this._forceBottom || atBottom) && st.newest)) this._saveAnchor();
      const me = this._me();
      const others = c.members.filter((m) => m.user_id !== me);
      const items = [];
      if (st.all && !st.list.length) items.push({ key: "none", sig: "", html: `<div class="day">${T("Noch keine Nachrichten")}</div>` });
      if (!st.all) items.push({ key: "more", sig: "", html: `<div class="day">${T("Ältere Nachrichten werden geladen …")}</div>` });
      const tailInfo = !st.newest;
      let lastDay = null;
      for (const m of st.list) {
        const d = dayKey(m.created_at);
        if (d !== lastDay) {
          lastDay = d;
          items.push({ key: "d" + d, sig: fmtDay(m.created_at), html: `<div class="day">${esc(fmtDay(m.created_at))}</div>` });
        }
        const out = m.sender_id === me;
        const read = out && others.length > 0 && others.every((o) => o.last_read >= m.id);
        const sig = JSON.stringify([m.text, m.deleted, m.edited_at, m.reactions, m.attachment?.id, read, m.reply?.text, m.reply?.deleted, m.answer?.index, m.location?.ts, m.forwarded, m.important, c.members.length, m.poll, m.ref, I18N.lang]);
        items.push({ key: "m" + m.id, sig, html: this._messageHtml(m, c, out, read) });
      }
      if (tailInfo) items.push({ key: "newer", sig: "", html: `<div class="day">${T("Neuere Nachrichten werden geladen …")}</div>` });
      const typing = this._typingFor(c.id);
      if (typing && st.newest) items.push({ key: "typing", sig: "", html: `<div class="typing-dots" role="img" aria-label="${esc(T("{name} schreibt", { name: typing }))}"><i></i><i></i><i></i></div>` });

      const existing = new Map([...box.children].map((el) => [el.dataset.key, el]));
      const keep = new Set();
      items.forEach((it, idx) => {
        let el = existing.get(it.key);
        if (!el || el.dataset.sig !== it.sig) {
          const t = document.createElement("template");
          t.innerHTML = it.html.trim();
          const n = t.content.firstElementChild;
          n.dataset.key = it.key;
          n.dataset.sig = it.sig;
          if (el) el.replaceWith(n);
          el = n;
        }
        keep.add(it.key);
        if (box.children[idx] !== el) box.insertBefore(el, box.children[idx] || null);
      });
      for (const [k, el] of existing) if (!keep.has(k)) el.remove();

      this.$latest.hidden = !!st.newest;
      if (this._jumpTo) {
        const target = box.querySelector(`.m[data-id="${this._jumpTo}"]`);
        if (target && box.clientHeight > 0) {
          this._centerMsg(target);
          target.classList.remove("flash");
          void target.offsetWidth;
          target.classList.add("flash");
          this._jumpTo = null;
          this._forceBottom = false;
          this._stick = false;
        }
      } else if ((this._forceBottom || atBottom) && st.newest) {
        box.scrollTop = box.scrollHeight;
        this._stick = true;
        if (st.list.length && box.clientHeight > 0) this._forceBottom = false;
      } else {
        this._restoreAnchor();
      }
      box.querySelectorAll("img.media").forEach((img) => {
        if (!img._hc) {
          img._hc = true;
          img._h0 = img.offsetHeight;
          img.addEventListener("load", () => this._imgLoaded(img), { once: true });
        }
      });
      if (!st.all && !st.loading && !this._jumpTo && box.clientHeight > 0 && (box.scrollTop < 300 || box.scrollHeight <= box.clientHeight + 300)) {
        this._client.loadOlder(c.id).catch(() => {});
      }
    }

    _imgLoaded(img) {
      const box = this.$msgs;
      if (!box.clientHeight || !this._openId || !img.isConnected) return;
      const st = this._client.msgs.get(this._openId);
      if ((this._forceBottom || this._stick) && st?.newest) { box.scrollTop = box.scrollHeight; return; }
      const grow = img.offsetHeight - (img._h0 || 0);
      if (grow && img.getBoundingClientRect().top < box.getBoundingClientRect().top) box.scrollTop += grow;
      this._saveAnchor();
    }

    _onMsgsScroll() {
      const box = this.$msgs;
      if (!this._openId || box.clientHeight === 0) return;
      this._stick = box.scrollHeight - box.scrollTop - box.clientHeight < 80;
      this._saveAnchor();
      const st = this._client.msgs.get(this._openId);
      if (!st || st.loading) return;
      if (!st.all && box.scrollTop < 300) this._client.loadOlder(this._openId).catch(() => {});
      else if (!st.newest && box.scrollHeight - box.scrollTop - box.clientHeight < 300) this._client.loadNewer(this._openId).catch(() => {});
    }

    _saveAnchor() {
      const box = this.$msgs;
      if (!box.clientHeight) return;
      const top = box.getBoundingClientRect().top;
      const kids = box.children;
      let lo = 0, hi = kids.length;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (kids[mid].getBoundingClientRect().bottom > top + 1) hi = mid; else lo = mid + 1;
      }
      for (let i = lo; i < kids.length; i++) {
        const k = kids[i].dataset.key || "";
        if (!/^m\d+$/.test(k)) continue;
        this._anchor = { key: k, off: kids[i].getBoundingClientRect().top - top };
        return;
      }
      this._anchor = null;
    }

    _restoreAnchor() {
      const a = this._anchor, box = this.$msgs;
      if (!a || !box.clientHeight) return;
      const el = [...box.children].find((x) => x.dataset.key === a.key);
      if (!el) return;
      const d = el.getBoundingClientRect().top - box.getBoundingClientRect().top - a.off;
      if (Math.abs(d) >= 1) box.scrollTop += d;
    }

    _keepPosition() {
      const box = this.$msgs;
      if (!box || !box.clientHeight || !this._openId) return;
      if (this._jumpTo) return this._schedule();
      const st = this._client.msgs.get(this._openId);
      if ((this._forceBottom || this._stick) && st?.newest) {
        box.scrollTop = box.scrollHeight;
        if (st.list.length) this._forceBottom = false;
      } else this._restoreAnchor();
    }

    _centerMsg(target, smooth = false) {
      const box = this.$msgs;
      const top = box.scrollTop + (target.getBoundingClientRect().top - box.getBoundingClientRect().top) - (box.clientHeight - target.offsetHeight) / 2;
      const y = Math.max(0, Math.min(top, box.scrollHeight - box.clientHeight));
      if (smooth && box.scrollTo) box.scrollTo({ top: y, behavior: "smooth" });
      else box.scrollTop = y;
    }

    _revealCard() {
      if (!this.isConnected) return;
      const header = parseFloat(getComputedStyle(this).getPropertyValue("--header-height")) || 56;
      const minTop = header + this._safeInsets().top;
      const r = this.getBoundingClientRect();
      if (r.top >= minTop - 2 && r.bottom <= window.innerHeight + 2) return;
      this.style.scrollMarginTop = minTop + 4 + "px";
      this.scrollIntoView?.({ block: "start" });
    }

    _messageHtml(m, c, out, read) {
      const sys = m.sender_id === SYSTEM;
      const me = this._me();
      const myName = this._client.me().name || "";
      const mentionsMe = !out && c.is_group && !m.deleted && myName && (m.text || "").toLowerCase().includes("@" + myName.toLowerCase());
      const cls = `m ${out ? "out" : "in"} ${sys ? "sys" : ""} ${m.reactions?.length ? "react" : ""} ${mentionsMe ? "mentioned" : ""} ${m.important && !m.deleted ? "imp" : ""}`;
      let inner = "";
      if (!out && (c.is_group || sys)) inner += `<div class="sn" style="--c:${sys ? "#e65100" : colorFor(m.sender_id)}">${m.ref?.kind === "assist" ? icon("house", 13) + " " : ""}${esc(senderName(m))}</div>`;
      if (m.deleted) {
        inner += `<div class="del">${T("Diese Nachricht wurde gelöscht")}</div>`;
      } else {
        if (m.important) inner += `<div class="impl">${icon("alert", 14)}${T("Wichtig")}</div>`;
        const remind = m.ref?.kind === "reminder" ? m.ref : null;
        if (remind) inner += `<div class="reml">${icon("alarm", 14)}${T("Erinnerung")}</div>`;
        if (m.forwarded) inner += `<div class="fwd">${icon("forward", 14)}${T("Weitergeleitet")}</div>`;
        if (m.reply) {
          const rt = m.reply.deleted ? T("Gelöschte Nachricht") : m.reply.text || (m.reply.has_attachment ? T("Anhang") : "");
          inner += `<div class="q" data-a="jump" data-id="${m.reply.id}" style="--c:${m.reply.sender_id === SYSTEM ? "#e65100" : colorFor(m.reply.sender_id || m.reply.sender_name)}"><b>${esc(m.reply.sender_name)}</b><span>${esc(rt)}</span></div>`;
        }
        const a = m.attachment;
        if (a) {
          const kind = mediaKind(a.mime);
          if (kind === "image") inner += `<img class="media" src="${esc(a.url)}" alt="${esc(a.filename)}" loading="lazy" data-a="view" data-src="${esc(a.url)}">`;
          else if (kind === "video") inner += `<video class="media" src="${esc(a.url)}" controls preload="metadata" playsinline></video>`;
          else inner += `<a class="fileatt" href="${esc(a.url)}" target="_blank" rel="noopener" download="${esc(a.filename)}">${icon("file", 28)}<span>${esc(a.filename)}<small>${fmtSize(a.size)}</small></span></a>`;
        }
        if (m.location) {
          const l = m.location;
          inner += `<a class="loc" href="${esc(mapsLink(l))}" target="_blank" rel="noopener" aria-label="${T("Standort in Karten-App öffnen")}">${mapHtml(l, 240, 130)}<span class="lt"><b>📍 ${T("Standort")}</b><small>${l.acc ? `±${l.acc} m · ` : ""}${esc(fmtDateTime(l.ts))} · ${T("in Karten öffnen")}</small></span></a>`;
        }
        const remindLink = remind && this._client.convs.has(remind.conversation_id) && remind.message_id;
        if (m.poll) inner += this._pollHtml(m);
        else if (m.text && remindLink) inner += `<div class="t">${linkify(m.text)}</div><div class="qbtns"><button class="qb" data-a="goto" data-c="${remind.conversation_id}" data-id="${remind.message_id}">${T("Zur Nachricht")}</button></div>`;
        else if (m.text && matchCommand(m.text, this._client.info?.commands)) inner += `<div class="t cmd">${icon("bolt", 14)}${esc(m.text)}${m.buttons?.length ? "" : "\u0000META\u0000"}</div>`;
        else if (m.text) inner += `<div class="t">${c.is_group ? this._markMentions(linkify(sysText(m)), c) : linkify(sysText(m))}${m.buttons?.length ? "" : "\u0000META\u0000"}</div>`;
        if (m.buttons?.length) {
          const ans = m.answer;
          inner += `<div class="qbtns">${m.buttons.map((t, i) => `<button class="qb ${ans && ans.index === i ? "on" : ""}" data-a="press" data-id="${m.id}" data-i="${i}"${m.confirms?.[i] ? ` data-c="${esc(m.confirms[i])}"` : ""} ${ans ? "disabled" : ""}>${esc(t)}</button>`).join("")}</div>`;
          if (ans) inner += `<div class="ans">${T("Antwort")}: ${esc(ans.title)} · ${esc(ans.user_id === me ? T("Du") : ans.user_name)}, ${esc(fmtDateTime(ans.at))}</div>`;
        }
      }
      const tick = out && !m.deleted ? (read ? `<span class="rd" title="${T("Gelesen")}">${icon("dcheck", 16)}</span>` : `<span title="${T("Gesendet")}">${icon("check", 14)}</span>`) : "";
      const metaInner = `${m.edited_at && !m.deleted ? T("bearbeitet") + " · " : ""}${fmtTime(m.created_at)}${tick}`;
      if (inner.includes("\u0000META\u0000")) inner = inner.replace("\u0000META\u0000", `<span class="meta fl">${metaInner}</span>`);
      else inner += `<div class="meta">${metaInner}</div>`;
      let rx = "";
      if (m.reactions?.length) {
        const counts = {};
        m.reactions.forEach((r) => (counts[r.emoji] = (counts[r.emoji] || 0) + 1));
        rx = `<button class="rx" data-a="rxinfo" data-id="${m.id}" aria-label="${T("Reaktionen anzeigen")}">${Object.keys(counts).map((e) => esc(e)).join("")}${m.reactions.length > 1 ? `<span class="c">${m.reactions.length}</span>` : ""}</button>`;
      }
      return `<div class="${cls}" data-id="${m.id}"><div class="b" data-a="msg">${inner}</div>${rx}</div>`;
    }

    _markMentions(html, c) {
      const names = c.members.map((m) => m.name).filter(Boolean).sort((a, b) => b.length - a.length);
      if (!names.length) return html;
      const re = new RegExp("@(" + names.map((n) => reEsc(esc(n))).join("|") + ")", "gi");
      return html.replace(re, (t) => `<span class="mention">${t}</span>`);
    }

    _findMsg(id) {
      return this._client.msgs.get(this._openId)?.list.find((m) => m.id === id);
    }

    _onClick(e) {
      const el = e.target.closest("[data-a]");
      if (!el) return;
      const a = el.dataset.a;
      if (a !== "emoji" && !(a === "tool" && el.dataset.t === "emoji") && !e.target.closest(".emo")) this.$emo.hidden = true;
      if (a !== "mention") this.$mlist.hidden = true;
      if (!["attx", "quickx", "quickedit"].includes(a) && !(a === "tool" && (el.dataset.t === "att" || el.dataset.t === "quick"))) this._hideAttach();
      if (a === "msg") {
        if (e.target.closest("a,video,img,.q,button")) return;
        if (window.getSelection && String(window.getSelection()).length) return;
        this._messageMenu(Number(el.closest(".m").dataset.id));
        return;
      }
      const id = el.dataset.id ? Number(el.dataset.id) : null;
      switch (a) {
        case "open": return this._open(id);
        case "back": return this._open(null);
        case "new": return this._newChatDialog();
        case "profile": return this._profileDialog();
        case "search-all": return this._searchPanel(null, "");
        case "search-conv": return this._searchPanel(this._openId, "");
        case "search-from-list": return this._searchPanel(null, this.$search.value.trim());
        case "latest":
          this._forceBottom = true;
          return this._client.loadMessages(this._openId, true).catch((e) => this._error(e));
        case "attachmenu": return this._attachMenu();
        case "tool": return this._tool(el.dataset.t);
        case "emoji": return this._toggleEmoji();
        case "emo": return this._insertText(el.dataset.e);
        case "attx": { this._hideAttach(); return this._tool(el.dataset.x); }
        case "quickx": { const t = this._quickTexts()[Number(el.dataset.i)]; this._hideAttach(); return this._sendQuick(t); }
        case "quickedit": { this._hideAttach(); return this._quickDialog(); }
        case "mention": return this._insertMention(el.dataset.name);
        case "cmd": return this._insertCommand(el.dataset.name);
        case "unstage": return this._unstage(Number(el.dataset.i));
        case "press": {
          const press = () => this._ws({ type: "ha_chat/press", message_id: id, index: Number(el.dataset.i) });
          if (el.dataset.c) return this._confirm(el.dataset.c, el.textContent.trim() || "OK", press);
          return press().catch(() => {});
        }
        case "primary": return this._primary();
        case "convmenu": return this._convMenu();
        case "convinfo": return this._convInfo(this._openId);
        case "cancel-mode": return this._clearMode();
        case "prio-off": return this._setImportant(false);
        case "reload": return location.reload();
        case "jump": {
          const t = this.$msgs.querySelector(`.m[data-id="${id}"]`);
          if (t) { this._centerMsg(t, true); t.animate([{ opacity: 0.4 }, { opacity: 1 }], 900); }
          return;
        }
        case "view": return this._viewer(el.dataset.src);
        case "vote": return this._vote(id, Number(el.dataset.i));
        case "pollclose": return this._confirm(T("Umfrage beenden?"), T("Beenden"), () => this._ws({ type: "ha_chat/poll_close", message_id: id }), T("Danach kann niemand mehr abstimmen."));
        case "goto": return this._jumpToMsg(Number(el.dataset.c), id);
        case "pinbar": {
          const c = this._client.convs.get(this._openId);
          const n = c?.pins?.length || 0;
          this._pinIdx = n ? ((this._pinIdx || 0) + 1) % n : 0;
          this._jumpToMsg(this._openId, id);
          return this._schedule();
        }
        case "rxinfo": return this._reactionInfo(id);
        case "close": return this._closeLayer();
      }
    }

    _closeLayer() {
      this.$layer.innerHTML = "";
    }

    _dialog(html, onMount) {
      this.$layer.innerHTML = `<div class="ov" data-ov><div class="dlg" role="dialog" aria-modal="true">${html}</div></div>`;
      const ov = this.$layer.firstElementChild;
      ov.addEventListener("click", (e) => { if (e.target === ov) this._closeLayer(); });
      onMount?.(ov.querySelector(".dlg"));
      ov.querySelector("input:not([type=checkbox]),button")?.focus();
    }

    _error(e) {
      const msg = e?.message || e?.error?.message || String(e);
      const el = document.createElement("div");
      el.className = "err";
      el.textContent = msg;
      this._wrap.appendChild(el);
      setTimeout(() => el.remove(), 4000);
    }

    async _ws(msg) {
      try {
        return await this._client.ws(msg);
      } catch (e) {
        this._error(e);
        throw e;
      }
    }

    _hideMessage(id) {
      this._confirm(T("Nur für dich löschen?"), T("Löschen"), () => this._ws({ type: "ha_chat/hide", message_id: id }),
        T("Die Nachricht verschwindet nur bei dir. Alle anderen sehen sie weiterhin."));
    }

    _messageMenu(id) {
      const m = this._findMsg(id);
      if (!m) return;
      if (m.deleted) {
        this._dialog(`<h3>${T("Gelöschte Nachricht")}</h3><button class="act" data-x="hide">${icon("eyeoff")}${T("Für mich löschen")}</button><div class="btns"><button class="btn" data-a="close">${T("Schließen")}</button></div>`,
          (dlg) => dlg.querySelector('[data-x="hide"]').addEventListener("click", () => { this._closeLayer(); this._ws({ type: "ha_chat/hide", message_id: id }).catch(() => {}); }));
        return;
      }
      const me = this._me();
      const mine = m.reactions?.find((r) => r.user_id === me)?.emoji;
      const own = m.sender_id === me;
      const rx = (this._client.info.reactions || []).map((e) => `<button class="${e === mine ? "on" : ""}" data-r="${esc(e)}" aria-label="${T("Reaktion")} ${esc(e)}">${esc(e)}</button>`).join("");
      const conv = this._client.convs.get(this._openId);
      const pinned = (conv?.pins || []).some((p) => p.id === id);
      this._dialog(
        `<div class="rxrow">${rx}</div>
         <button class="act" data-x="reply">${icon("reply")}${T("Antworten")}</button>
         <button class="act" data-x="forward">${icon("forward")}${T("Weiterleiten")}</button>
         ${m.text ? `<button class="act" data-x="copy">${icon("copy")}${T("Text kopieren")}</button>` : ""}
         ${this._feat("pins") ? `<button class="act" data-x="pin">${icon("tack")}${pinned ? T("Nicht mehr anheften") : T("Anheften")}</button>` : ""}
         ${this._feat("reminders") ? `<button class="act" data-x="remind">${icon("alarm")}${T("Erinnere mich")}</button>` : ""}
         ${this._feat("fk_create") && m.text && !m.poll ? `<button class="act" data-x="cal">${icon("cal")}${T("Als Termin übernehmen")}</button>` : ""}
         ${own ? `<button class="act" data-x="info">${icon("info")}${T("Info: gelesen von …")}</button>` : ""}
         ${own && m.text ? `<button class="act" data-x="edit">${icon("edit")}${T("Bearbeiten")}</button>` : ""}
         <button class="act danger" data-x="hide">${icon("eyeoff")}${T("Für mich löschen")}</button>
         ${own ? `<button class="act danger" data-x="delete">${icon("trash")}${T("Für alle löschen")}</button>` : ""}`,
        (dlg) => {
          dlg.addEventListener("click", async (e) => {
            const r = e.target.closest("[data-r]");
            const x = e.target.closest("[data-x]")?.dataset.x;
            if (r) { this._closeLayer(); this._ws({ type: "ha_chat/react", message_id: id, emoji: r.dataset.r }).catch(() => {}); return; }
            if (!x) return;
            this._closeLayer();
            if (x === "reply") { this._mode = { type: "reply", msg: m }; this._renderReplyBar(); this.$ta.focus(); }
            if (x === "edit") { this._mode = { type: "edit", msg: m }; this.$ta.value = m.text; this._autosize(); this._renderReplyBar(); this._updatePrimary(); this.$ta.focus(); }
            if (x === "copy") navigator.clipboard?.writeText(m.text).catch(() => {});
            if (x === "forward") this._forwardDialog(m);
            if (x === "info") this._readInfo(m);
            if (x === "pin") this._ws({ type: "ha_chat/pin", message_id: id, pinned: !pinned }).then(() => this._toast(pinned ? T("Nicht mehr angeheftet") : T("Angeheftet"))).catch(() => {});
            if (x === "remind") this._remindDialog(m);
            if (x === "cal") this._calendarDialog(m);
            if (x === "hide") this._hideMessage(id);
            if (x === "delete") this._confirm(T("Nachricht für alle löschen?"), T("Löschen"), () => this._ws({ type: "ha_chat/delete", message_id: id }));
          });
        }
      );
    }

    _reactionInfo(id) {
      const m = this._findMsg(id);
      if (!m) return;
      const c = this._client.convs.get(this._openId);
      const name = (uid) => (uid === this._me() ? T("Du") : c.members.find((x) => x.user_id === uid)?.name || T("Unbekannt"));
      this._dialog(
        `<h3>${T("Reaktionen")}</h3>${m.reactions.map((r) => `<div class="row" style="min-height:36px"><span style="font-size:22px">${esc(r.emoji)}</span><span>${esc(name(r.user_id))}</span></div>`).join("")}
         <div class="btns"><button class="btn" data-a="close">${T("Schließen")}</button></div>`
      );
    }

    _confirm(text, okLabel, action, hint) {
      this._dialog(`<h3>${esc(text)}</h3>${hint ? `<div class="sub2">${esc(hint)}</div>` : ""}<div class="btns"><button class="btn" data-a="close">${T("Abbrechen")}</button><button class="btn p" data-ok>${esc(okLabel)}</button></div>`, (dlg) => {
        dlg.querySelector("[data-ok]").addEventListener("click", () => { this._closeLayer(); action().catch(() => {}); });
      });
    }

    _prompt(title, value, okLabel, action) {
      this._dialog(`<h3>${esc(title)}</h3><input class="inp" maxlength="60" value="${esc(value)}"><div class="btns"><button class="btn" data-a="close">${T("Abbrechen")}</button><button class="btn p" data-ok>${esc(okLabel)}</button></div>`, (dlg) => {
        const inp = dlg.querySelector("input");
        const go = () => { const v = inp.value.trim(); if (!v) return; this._closeLayer(); action(v).catch(() => {}); };
        dlg.querySelector("[data-ok]").addEventListener("click", go);
        inp.addEventListener("keydown", (e) => { if (e.key === "Enter") go(); });
        setTimeout(() => inp.select(), 0);
      });
    }

    _userPicker(title, users, okLabel, withName, action) {
      if (!users.length) {
        this._dialog(`<h3>${esc(title)}</h3><div>${T("Keine weiteren berechtigten Personen vorhanden.")}</div><div class="btns"><button class="btn" data-a="close">OK</button></div>`);
        return;
      }
      this._dialog(
        `<h3>${esc(title)}</h3>
         <div>${users.map((u) => `<label class="chk"><input type="checkbox" value="${esc(u.id)}">${avatar(u.name, u.picture, u.id, 36)}<span>${esc(u.name)}</span></label>`).join("")}</div>
         ${withName ? `<input class="inp gname" placeholder="${T("Gruppenname (bei mehreren Personen)")}" maxlength="60" hidden>` : ""}
         <div class="btns"><button class="btn" data-a="close">${T("Abbrechen")}</button><button class="btn p" data-ok disabled>${esc(okLabel)}</button></div>`,
        (dlg) => {
          const ok = dlg.querySelector("[data-ok]");
          const gname = dlg.querySelector(".gname");
          const sel = () => [...dlg.querySelectorAll("input[type=checkbox]:checked")].map((i) => i.value);
          dlg.addEventListener("change", () => {
            const n = sel().length;
            ok.disabled = n === 0;
            if (gname) gname.hidden = n < 2;
          });
          ok.addEventListener("click", () => {
            const ids = sel();
            if (!ids.length) return;
            if (gname && ids.length > 1 && !gname.value.trim()) { gname.focus(); gname.placeholder = T("Bitte Gruppennamen eingeben"); return; }
            this._closeLayer();
            action(ids, gname?.value.trim() || null).catch(() => {});
          });
        }
      );
    }

    _newChatDialog() {
      const users = (this._client.info.users || []).filter((u) => u.id !== this._me());
      this._userPicker(T("Neuer Chat"), users, T("Chat starten"), true, async (ids, name) => {
        const r = await this._ws({ type: "ha_chat/create", members: ids, name: ids.length > 1 ? name : null });
        await this._client.loadConversations();
        this._open(r.conversation_id);
      });
    }

    _convMenu() {
      const c = this._client.convs.get(this._openId);
      if (!c) return;
      const creator = c.created_by === this._me();
      const mediaBtn = `<button class="act" data-x="media">${icon("grid")}${T("Medien, Dateien & Links")}</button>`;
      const clearBtn = `<button class="act" data-x="clear">${icon("eraser")}${T("Verlauf leeren")}</button>`;
      const muted = c.muted_until != null;
      const muteBtn = `<button class="act" data-x="mute">${icon(muted ? "bell" : "mute")}<span>${muted ? T("Stummschaltung ändern") : T("Stummschalten")}${muted ? `<small>${esc(muteText(c.muted_until))}</small>` : ""}</span></button>`;
      const nSched = (this._client.scheduled || []).filter((s) => s.conversation_id === c.id && s.kind === "message").length;
      const schedBtn = nSched ? `<button class="act" data-x="sched">${icon("clock")}${T("Geplante Nachrichten ({n})", { n: nSched })}</button>` : "";
      const exportBtn = this._feat("export") ? `<button class="act" data-x="export">${icon("export")}${T("Chat exportieren")}</button>` : "";
      if (!c.is_group || c.is_system) {
        this._dialog(`<h3>${esc(c.name)}</h3>${c.is_system ? "" : `<button class="act" data-x="info">${icon("info")}${T("Kontaktinfo")}</button>`}${mediaBtn}${muteBtn}${schedBtn}${exportBtn}${clearBtn}${c.is_system ? "" : `<button class="act danger" data-x="delete">${icon("trash")}${T("Chat für beide löschen")}</button>`}<div class="btns"><button class="btn" data-a="close">${T("Schließen")}</button></div>`, (dlg) => {
          dlg.addEventListener("click", (e) => {
            const x = e.target.closest("[data-x]")?.dataset.x;
            if (x === "info") this._convInfo(c.id);
            if (x === "media") this._mediaPanel(c.id);
            if (x === "mute") this._muteDialog(c);
            if (x === "sched") this._scheduledPanel(c.id);
            if (x === "export") this._exportChat(c);
            if (x === "clear") this._clearHistory(c);
            if (x === "delete") this._confirm(T("Chat und alle Nachrichten löschen?"), T("Löschen"), () => this._ws({ type: "ha_chat/delete_conversation", conversation_id: c.id }), T("Der Chat wird für euch beide gelöscht."));
          });
        });
        return;
      }
      this._dialog(
        `<h3>${esc(c.name)}</h3>
         <button class="act" data-x="ginfo">${icon("info")}${T("Gruppeninfo: Bild, Name & Beschreibung")}</button>
         ${mediaBtn}
         <button class="act" data-x="members">${icon("people")}${T("Mitglieder ({n})", { n: c.members.length })}</button>
         <button class="act" data-x="add">${icon("plus")}${T("Mitglieder hinzufügen")}</button>
         ${muteBtn}${schedBtn}${exportBtn}
         ${clearBtn}
         <button class="act danger" data-x="leave">${icon("leave")}${T("Gruppe verlassen")}</button>
         ${creator ? `<button class="act danger" data-x="delete">${icon("trash")}${T("Gruppe löschen")}</button>` : ""}`,
        (dlg) => dlg.addEventListener("click", (e) => {
          const x = e.target.closest("[data-x]")?.dataset.x;
          if (!x) return;
          if (x === "ginfo") this._groupInfo(c.id);
          if (x === "mute") this._muteDialog(c);
          if (x === "sched") this._scheduledPanel(c.id);
          if (x === "export") this._exportChat(c);
          if (x === "clear") this._clearHistory(c);
          if (x === "add") {
            const ids = c.members.map((m) => m.user_id);
            const users = (this._client.info.users || []).filter((u) => !ids.includes(u.id));
            this._userPicker(T("Mitglieder hinzufügen"), users, T("Hinzufügen"), false, (sel) => this._ws({ type: "ha_chat/update_group", conversation_id: c.id, add: sel }));
          }
          if (x === "members") this._membersDialog(c, creator);
          if (x === "media") this._mediaPanel(c.id);
          if (x === "leave") this._confirm(T("Gruppe verlassen?"), T("Verlassen"), () => this._ws({ type: "ha_chat/leave", conversation_id: c.id }));
          if (x === "delete") this._confirm(T("Gruppe für alle löschen?"), T("Löschen"), () => this._ws({ type: "ha_chat/delete_conversation", conversation_id: c.id }));
        })
      );
    }

    _membersDialog(c, creator) {
      const me = this._me();
      this._dialog(
        `<h3>${T("Mitglieder")}</h3>${c.members.map((m) => {
          const stt = m.user_id === me ? null : this._statusText(m.user_id);
          return `<div class="row" style="min-height:48px">${withDot(avatar(m.name, m.picture, m.user_id, 36), stt?.on)}<span style="flex:1;display:flex;flex-direction:column"><span>${esc(m.user_id === me ? T("Du") : m.name)}${m.user_id === c.created_by ? " · " + T("Ersteller") : ""}</span>${stt ? `<span class="mst ${stt.on ? "on" : ""}">${esc(stt.text)}</span>` : ""}</span>
          ${creator && m.user_id !== me ? `<button class="ib" data-rm="${esc(m.user_id)}" aria-label="${esc(T("{name} entfernen", { name: m.name }))}">${icon("close", 18)}</button>` : ""}</div>`;
        }).join("")}
         <div class="btns"><button class="btn" data-a="close">${T("Schließen")}</button></div>`,
        (dlg) => dlg.addEventListener("click", (e) => {
          const rm = e.target.closest("[data-rm]")?.dataset.rm;
          if (rm) { this._closeLayer(); this._ws({ type: "ha_chat/update_group", conversation_id: c.id, remove: [rm] }).catch(() => {}); }
        })
      );
    }

    _clearHistory(c) {
      this._confirm(T("Verlauf von „{name}“ leeren?", { name: c.name }), T("Leeren"),
        () => this._ws({ type: "ha_chat/clear_history", conversation_id: c.id }),
        T("Alle bisherigen Nachrichten verschwinden nur bei dir. Die anderen sehen sie weiterhin, neue Nachrichten kommen ganz normal an."));
    }

    _convInfo(convId) {
      const c = this._client.convs.get(convId);
      if (!c) return;
      if (c.is_group && !c.is_system) return this._groupInfo(c.id);
      if (c.is_system) {
        this._dialog(`<div class="prof gi">${avatar(c.name, null, "c" + c.id, 96, true)}<h3>${esc(c.name)}</h3>
            <div class="hint">${c.personal
              ? T("Dein persönlicher Kanal: Hier schickt Home Assistant Meldungen aus Automationen, die nur für dich bestimmt sind. Niemand sonst sieht diesen Chat.")
              : T("Gemeinsamer Kanal aller {n} Chat-Benutzer. Hier schreibt auch Home Assistant selbst (z. B. Meldungen aus Automationen).", { n: c.members.length })}</div></div>
          <button class="act" data-x="media">${icon("grid")}${T("Medien, Dateien & Links")}</button>
          <div class="btns"><button class="btn" data-a="close">${T("Schließen")}</button></div>`,
          (dlg) => dlg.querySelector('[data-x="media"]').addEventListener("click", () => this._mediaPanel(c.id)));
        return;
      }
      const stt = c.other_id && c.other_id !== this._me() ? this._statusText(c.other_id) : null;
      this._dialog(`<div class="prof gi">${withDot(avatar(c.name, c.picture, "c" + c.id, 112), stt?.on)}<h3>${esc(c.name)}</h3>
          <div class="st ${stt?.on ? "on" : ""}">${esc(stt ? stt.text : T("Direktnachricht"))}</div></div>
        <button class="act" data-x="media">${icon("grid")}${T("Medien, Dateien & Links")}</button>
        <button class="act" data-x="search">${icon("search")}${T("In diesem Chat suchen")}</button>
        <div class="btns"><button class="btn" data-a="close">${T("Schließen")}</button></div>`,
        (dlg) => dlg.addEventListener("click", (e) => {
          const x = e.target.closest("[data-x]")?.dataset.x;
          if (x === "media") this._mediaPanel(c.id);
          if (x === "search") this._searchPanel(c.id, "");
        }));
    }

    _groupInfo(convId) {
      const c = this._client.convs.get(convId);
      if (!c) return;
      this._dialog(
        `<div class="prof gi">
           ${avatar(c.name, c.picture, "c" + c.id, 112)}
           <h3>${esc(c.name)}</h3>
           <div class="hint">${T("Gruppe · {n} Mitglieder", { n: c.members.length })}</div>
           <div class="desc ${c.description ? "" : "none"}">${c.description ? linkify(c.description) : T("Noch keine Gruppenbeschreibung")}</div>
         </div>
         <button class="act" data-x="pic">${icon("camera")}${c.has_picture ? T("Gruppenbild ändern") : T("Gruppenbild festlegen")}</button>
         ${c.has_picture ? `<button class="act danger" data-x="rmpic">${icon("trash")}${T("Gruppenbild entfernen")}</button>` : ""}
         <button class="act" data-x="desc">${icon("edit")}${c.description ? T("Beschreibung bearbeiten") : T("Beschreibung hinzufügen")}</button>
         <button class="act" data-x="rename">${icon("rename")}${T("Gruppe umbenennen")}</button>
         <button class="act" data-x="members">${icon("people")}${T("Mitglieder ({n})", { n: c.members.length })}</button>
         <input type="file" accept="image/*" hidden>
         <div class="btns"><button class="btn" data-a="close">${T("Schließen")}</button></div>`,
        (dlg) => {
          const inp = dlg.querySelector("input[type=file]");
          dlg.addEventListener("click", (e) => {
            const x = e.target.closest("[data-x]")?.dataset.x;
            if (x === "pic") inp.click();
            if (x === "rmpic") { this._closeLayer(); this._ws({ type: "ha_chat/remove_group_avatar", conversation_id: c.id }).catch(() => {}); }
            if (x === "desc") this._descDialog(c);
            if (x === "rename") this._prompt(T("Gruppe umbenennen"), c.name, T("Speichern"), (v) => this._ws({ type: "ha_chat/update_group", conversation_id: c.id, name: v }));
            if (x === "members") this._membersDialog(c, c.created_by === this._me());
          });
          inp.addEventListener("change", async () => {
            const file = inp.files?.[0];
            if (!file) return;
            try {
              const image = await this._squareJpeg(file, 256);
              this._closeLayer();
              await this._ws({ type: "ha_chat/set_group_avatar", conversation_id: c.id, image });
              this._toast(T("Gruppenbild gespeichert"));
            } catch (err) {
              this._error(err);
            }
          });
        }
      );
    }

    _descDialog(c) {
      const max = 500;
      this._dialog(
        `<h3>${T("Gruppenbeschreibung")}</h3>
         <textarea class="inp" maxlength="${max}" placeholder="${T("Worum geht es in dieser Gruppe? (für alle Mitglieder sichtbar)")}">${esc(c.description || "")}</textarea>
         <div class="cnt"></div>
         <div class="btns"><button class="btn" data-a="close">${T("Abbrechen")}</button><button class="btn p" data-ok>${T("Speichern")}</button></div>`,
        (dlg) => {
          const ta = dlg.querySelector("textarea");
          const cnt = dlg.querySelector(".cnt");
          const upd = () => (cnt.textContent = `${ta.value.length} / ${max}`);
          ta.addEventListener("input", upd);
          upd();
          setTimeout(() => { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }, 0);
          dlg.querySelector("[data-ok]").addEventListener("click", () => {
            const v = ta.value.trim();
            this._closeLayer();
            this._ws({ type: "ha_chat/update_group", conversation_id: c.id, description: v })
              .then(() => this._toast(v ? T("Beschreibung gespeichert") : T("Beschreibung entfernt"))).catch(() => {});
          });
        }
      );
    }

    _searchPanel(convId, initial) {
      const conv = convId ? this._client.convs.get(convId) : null;
      this.$layer.innerHTML = `<div class="sp" role="dialog" aria-modal="true" aria-label="${T("Nachrichten durchsuchen")}">
        <div class="bar2">
          <button class="ib" data-a="close" aria-label="${T("Suche schließen")}">${icon("back")}</button>
          <label>${icon("search", 18)}<input type="search" placeholder="${T("Nachrichten durchsuchen")}" aria-label="${T("Suchbegriff")}" maxlength="100"></label>
        </div>
        ${conv ? `<div class="scope"><button class="chipb on" data-scope="${conv.id}">${T("In „{name}“", { name: esc(conv.name) })}</button><button class="chipb" data-scope="">${T("In allen Chats")}</button></div>` : ""}
        <div class="res" role="list"><div class="note">${T("Mindestens 2 Zeichen eingeben. Gesucht wird in Texten und Dateinamen.")}</div></div>
      </div>`;
      const sp = this.$layer.firstElementChild;
      const inp = sp.querySelector("input");
      const res = sp.querySelector(".res");
      let scope = conv ? conv.id : null;
      let timer = null;
      let seq = 0;
      const run = async () => {
        const q = inp.value.trim();
        const my = ++seq;
        if (q.length < 2) {
          res.innerHTML = `<div class="note">${T("Mindestens 2 Zeichen eingeben. Gesucht wird in Texten und Dateinamen.")}</div>`;
          return;
        }
        res.innerHTML = `<div class="note">${T("Suche …")}</div>`;
        try {
          const hits = await this._client.ws({ type: "ha_chat/search", query: q, conversation_id: scope, limit: 80 });
          if (my !== seq) return;
          if (!hits.length) {
            res.innerHTML = `<div class="note">${T("Keine Nachrichten mit „{q}“ gefunden.", { q: esc(q) })}</div>`;
            return;
          }
          const me = this._me();
          res.innerHTML = hits.map((h) => {
            const who = h.sender_id === me ? T("Du") : h.sender_name;
            const body = h.text || (h.attachment ? `${attLabel(h.attachment.mime)}: ${h.attachment.filename}` : "");
            const d = new Date(h.created_at * 1000);
            const when = d.toDateString() === new Date().toDateString() ? fmtTime(h.created_at) : d.toLocaleDateString(I18N.locale, { day: "2-digit", month: "2-digit", year: "2-digit" });
            return `<button class="hit" data-conv="${h.conversation_id}" data-msg="${h.id}" role="listitem">
              ${avatar(h.conversation_name, h.conversation_picture, "c" + h.conversation_id, 40, h.conversation_is_system)}
              <span class="txt"><span class="row"><span class="name">${esc(h.conversation_name)}</span><span class="time">${esc(when)}</span></span>
              <span class="snip">${esc(who)}: ${highlight(body, q)}</span></span></button>`;
          }).join("") + (hits.length >= 80 ? `<div class="note">${T("Es werden die 80 neuesten Treffer angezeigt – Suchbegriff genauer fassen.")}</div>` : "");
        } catch (e) {
          if (my === seq) res.innerHTML = `<div class="note">${esc(e?.message || T("Suche fehlgeschlagen"))}</div>`;
        }
      };
      inp.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(run, 250); });
      sp.addEventListener("click", (e) => {
        const chip = e.target.closest("[data-scope]");
        if (chip) {
          scope = chip.dataset.scope ? Number(chip.dataset.scope) : null;
          sp.querySelectorAll("[data-scope]").forEach((b) => b.classList.toggle("on", b === chip));
          run();
          return;
        }
        const hit = e.target.closest(".hit");
        if (hit) {
          this._closeLayer();
          this._openAt(Number(hit.dataset.conv), Number(hit.dataset.msg));
        }
      });
      inp.value = initial || "";
      setTimeout(() => inp.focus(), 0);
      if (inp.value) run();
    }

    async _openAt(convId, msgId) {
      if (this._openId !== convId) {
        this._swapDraft(convId);
        this._clearMode();
        this._clearStaged();
        this._setImportant(false);
        this._hidePops();
        this.$msgs.innerHTML = "";
        delete this.$chead.dataset.sig;
      }
      this._openId = convId;
      this._layout();
      this._client.setFocus(convId);
      this._forceBottom = false;
      this._stick = false;
      this._anchor = null;
      this._jumpTo = msgId;
      const st = this._client.msgs.get(convId);
      if (!st || !st.list.some((m) => m.id === msgId)) {
        this._jumpLoading = true;
        await this._client.loadAround(convId, msgId).catch((e) => this._error(e));
        this._jumpLoading = false;
      }
      this._schedule();
    }

    _profileDialog() {
      const me = this._client.me();
      this._dialog(
        `<div class="prof">
           ${avatar(me.name, me.picture, me.id, 112)}
           <h3>${esc(me.name)}</h3>
           <div class="hint">${T("Der Name ist dein Anzeigename aus deinem Home-Assistant-Profil (unten links auf deinen Namen tippen).")}</div>
         </div>
         <button class="act" data-x="pick">${icon("camera")}${me.has_avatar ? T("Profilbild ändern") : T("Profilbild festlegen")}</button>
         ${me.has_avatar ? `<button class="act danger" data-x="remove">${icon("trash")}${T("Profilbild entfernen")}</button>` : ""}
         <label class="tog"><input type="checkbox" data-pres ${this._client.info.show_presence !== false ? "checked" : ""}><span>${T("Online-Status zeigen")}<small>${T("Andere sehen, ob du gerade online bist und wann du zuletzt online warst. Schaltest du das aus, siehst du auch den Status der anderen nicht.")}</small></span></label>
         <button class="act" data-x="quiet">${icon("moon")}<span>${T("Ruhezeiten")}<small>${esc(quietText(this._client.info.quiet))}</small></span></button>
         ${this._feat("agenda_personal") ? `<button class="act" data-x="agenda">${icon("cal")}<span>${T("Tagesübersicht")}<small>${esc(agendaText(this._client.info.agenda))}</small></span></button>` : ""}
         ${this._feat("schedule") || this._feat("reminders") ? `<button class="act" data-x="sched">${icon("clock")}<span>${T("Geplant & Erinnerungen")}<small>${this._client.scheduled.length ? T("{n} ausstehend", { n: this._client.scheduled.length }) : T("Nichts geplant")}</small></span></button>` : ""}
         <button class="act" data-x="test">${icon("bell")}${T("Erreichbarkeit testen")}</button>
         ${this._client.info.is_admin ? `<button class="act" data-x="admin">${icon("db")}${T("Speicher & Geräte (Admin)")}</button>` : ""}
         <input type="file" accept="image/*" hidden>
         <div class="btns"><button class="btn" data-a="close">${T("Schließen")}</button></div>`,
        (dlg) => {
          const inp = dlg.querySelector("input[type=file]");
          dlg.addEventListener("click", (e) => {
            const x = e.target.closest("[data-x]")?.dataset.x;
            if (x === "pick") inp.click();
            if (x === "remove") { this._closeLayer(); this._ws({ type: "ha_chat/remove_avatar" }).catch(() => {}); }
            if (x === "test") this._testPush();
            if (x === "admin") this._adminPanel("storage");
            if (x === "quiet") this._quietDialog();
            if (x === "agenda") this._agendaDialog();
            if (x === "sched") this._scheduledPanel(null);
          });
          dlg.querySelector("[data-pres]").addEventListener("change", (e) => {
            const show = e.target.checked;
            this._ws({ type: "ha_chat/set_presence", show })
              .then(() => this._toast(show ? T("Online-Status wird angezeigt") : T("Online-Status ist verborgen")))
              .catch(() => { e.target.checked = !show; });
          });
          inp.addEventListener("change", async () => {
            const file = inp.files?.[0];
            if (!file) return;
            try {
              const image = await this._squareJpeg(file, 256);
              this._closeLayer();
              await this._ws({ type: "ha_chat/set_avatar", image });
            } catch (err) {
              this._error(err);
            }
          });
        }
      );
    }

    _tipsHtml(open) {
      const li = (list) => list.map((s) => `<li>${T(s)}</li>`).join("");
      const ios = `<b>iPhone / iPad</b><ul class="tips">${li([
        "Einstellungen → Mitteilungen → Home Assistant: „Mitteilungen erlauben“, Sperrbildschirm, Banner und Töne einschalten.",
        "Dort „Zeitkritische Mitteilungen“ erlauben – nötig, damit Nachrichten mit <b>höchster Priorität</b> auch im Fokus- bzw. „Nicht stören“-Modus durchkommen.",
        "Fokus-Modi (Einstellungen → Fokus): bei Home Assistant „Zeitkritische Mitteilungen“ zulassen. Normale Chat-Nachrichten halten sich an den Fokus.",
        "Die App darf im Hintergrund bleiben; Wegwischen schadet nicht – die Push kommt von Apple.",
      ])}</ul>`;
      const android = `<b>Android</b><ul class="tips">${li([
        "Einstellungen → Apps → Home Assistant → Benachrichtigungen: erlauben; Kategorie „Chat“ auf „Ton und Pop-up“.",
        "Kategorie „Chat – Wichtig“ (erscheint nach der ersten Nachricht mit höchster Priorität): „Nicht stören ignorieren“ erlauben.",
        "Akku: „Nicht eingeschränkt“ bzw. Akku-Optimierung für Home Assistant ausschalten.",
        "„App-Aktivität pausieren, wenn nicht verwendet“ ausschalten.",
        "Die App nie mit „Beenden erzwingen“ stoppen – danach kommen keine Pushs, bis sie wieder geöffnet wurde.",
        "Xiaomi, Huawei, Honor, Oppo, teils Samsung: „Autostart“ erlauben und die App von „Schlafende Apps“ ausnehmen.",
        "Version ohne Google-Dienste (F-Droid): Companion App → Server → „Dauerhafte Verbindung“ auf „Immer“.",
      ])}</ul>`;
      const order = devicePlatform() === "android" ? android + ios : ios + android;
      return `<details class="tipbox" ${open ? "open" : ""}><summary>${T("Tipps, falls keine Benachrichtigung ankommt")}</summary>${order}
        <div class="sub2" style="margin-top:4px">${T("Zum Empfangen braucht das Handy keine Verbindung nach Hause – Home Assistant selbst muss aber Internet haben. Zum Antworten aus der Benachrichtigung unterwegs ist Fernzugriff nötig (z. B. Home Assistant Cloud).")}</div></details>`;
    }

    async _testPush() {
      let r;
      try { r = await this._ws({ type: "ha_chat/test_push" }); } catch (e) { return; }
      const ready = r.devices.filter((d) => d.service);
      const rows = r.devices.map((d) => `<div class="dev">${icon("phone", 16)}<b style="font-weight:500">${esc(d.name)}</b>${d.os ? `<span class="time">${esc(d.os)}</span>` : ""}
        ${d.service ? `<span class="ok">· ${T("Push bereit")}</span>` : `<span class="bad">· ${d.push ? T("Benachrichtigungsdienst fehlt (Home Assistant neu starten)") : T("Push nicht eingerichtet")}</span>`}</div>`).join("");
      let head;
      if (!r.devices.length) head = `<div class="warn">${T("Für deinen Benutzer ist kein Smartphone mit der <b>Home Assistant Companion App</b> angemeldet. Installiere die App und melde dich mit deinem Benutzer an – dann bekommst du Chat-Nachrichten als Push.")}</div>`;
      else if (!ready.length) head = `<div class="warn">${T("Deine Geräte können zurzeit keine Push empfangen. Öffne die Companion App einmal, erlaube Benachrichtigungen und starte Home Assistant ggf. neu.")}</div>`;
      else head = `<div class="warn" style="background:color-mix(in srgb,#43a047 14%,var(--hc-bg))">${ready.length === 1 ? T("<b>In {s} Sekunden</b> kommt eine Test-Benachrichtigung auf dein Gerät.", { s: r.delay }) : T("<b>In {s} Sekunden</b> kommt eine Test-Benachrichtigung auf {n} Geräte.", { s: r.delay, n: ready.length })} ${T("Sperre jetzt das Display oder wechsle in eine andere App – so prüfst du, ob Nachrichten auch bei geschlossener App ankommen.")}</div>`;
      const target = ready.length && r.link ? `<div class="sub2">${T("Tippst du die Benachrichtigung an, öffnet sich <b>{link}</b> – dort, wo du die Chat-Karte benutzt.", { link: esc(r.link) })}</div>` : "";
      this._dialog(`<h3>${T("Erreichbarkeit testen")}</h3>${head}${rows}${target}${this._tipsHtml(!ready.length)}
        <div class="btns"><button class="btn" data-a="close">${T("Schließen")}</button></div>`);
    }

    _innerConfirm(host, text, hint, okLabel) {
      return new Promise((resolve) => {
        const ov = document.createElement("div");
        ov.className = "ov";
        ov.innerHTML = `<div class="dlg" role="alertdialog" aria-modal="true"><h3>${esc(text)}</h3>${hint ? `<div class="sub2">${esc(hint)}</div>` : ""}
          <div class="btns"><button class="btn" data-no>${T("Abbrechen")}</button><button class="btn p" data-yes>${esc(okLabel)}</button></div></div>`;
        const done = (v) => { ov.remove(); resolve(v); };
        ov.addEventListener("click", (e) => {
          if (e.target === ov || e.target.closest("[data-no]")) done(false);
          else if (e.target.closest("[data-yes]")) done(true);
        });
        ov.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.stopPropagation(); done(false); } });
        host.appendChild(ov);
        ov.querySelector("[data-yes]").focus();
      });
    }

    _adminPanel(tab) {
      this.$layer.innerHTML = `<div class="sp adm" role="dialog" aria-modal="true" aria-label="${T("Speicher & Geräte")}">
        <div class="bar2"><button class="ib" data-a="close" aria-label="${T("Schließen")}">${icon("back")}</button>
          <span class="ctitle"><span class="n">${T("Speicher & Geräte")}</span><span class="s">${T("Nur für Administratoren")}</span></span></div>
        <div class="scope"><button class="chipb" data-tab="storage">${T("Speicher")}</button><button class="chipb" data-tab="devices">${T("Erreichbarkeit")}</button></div>
        <div class="res"><div class="note">${T("Lade …")}</div></div></div>`;
      const sp = this.$layer.firstElementChild;
      const res = sp.querySelector(".res");
      sp.querySelector('[data-a="close"]').focus();
      let data = null;
      const KIND = { home: T("Kanal"), group: T("Gruppe"), direct: T("Direktchat") };
      const drawStorage = () => {
        const t = data.totals;
        const files = Math.max(0, t.media_bytes - t.avatar_bytes);
        let html = `<div class="tot">
            <div class="tile"><b>${fmtBytes(t.total_bytes)}</b><span>${T("Gesamt")}</span></div>
            <div class="tile"><b>${fmtBytes(files)}</b><span>${T("Bilder, Videos & Dateien")}</span></div>
            <div class="tile"><b>${fmtBytes(t.db_bytes)}</b><span>${T("Nachrichten (Datenbank)")}</span></div>
            <div class="tile"><b>${fmtBytes(t.avatar_bytes)}</b><span>${T("Profil- & Gruppenbilder")}</span></div></div>
          <div class="sec">${T("Nachrichten werden automatisch nach {n} Tagen gelöscht (änderbar unter Einstellungen → Geräte & Dienste → HA Chat → Konfigurieren).", { n: data.retention_days })}</div>`;
        if (t.orphan_files) html += `<div class="sec"><span class="bad">${t.orphan_files === 1 ? T("1 verwaiste Datei") : T("{n} verwaiste Dateien", { n: t.orphan_files })} (${fmtBytes(t.orphan_bytes)})</span> – ${T("gehören zu keiner Nachricht mehr.")} <button class="chipb" data-act="orphans">${T("Entfernen")}</button></div>`;
        html += `<div class="sec">${T("Ältere Nachrichten in allen Chats löschen: älter als")}
            <select data-days aria-label="${T("Alter in Tagen")}">${[7, 14, 30, 60, 90, 180, 365].map((d) => `<option value="${d}" ${d === 30 ? "selected" : ""}>${T("{n} Tage", { n: d })}</option>`).join("")}</select>
            <button class="chipb danger" data-act="older_than">${T("Löschen")}</button></div>
          <h4>${T("Platzbedarf je Chat")}</h4>`;
        html += data.conversations.map((c) => `<div class="crow">${avatar(c.name, null, "c" + c.id, 40, c.kind === "home")}
            <span class="txt"><span class="row"><span class="name">${esc(c.name)}</span><span class="time">${esc(KIND[c.kind])}</span></span>
              <span class="snip">${c.messages === 1 ? T("1 Nachricht") : T("{n} Nachrichten", { n: c.messages })} · ${c.attachments === 1 ? T("1 Anhang") : T("{n} Anhänge", { n: c.attachments })} · <b style="font-weight:500;color:var(--hc-text)">${fmtBytes(c.attachment_bytes)}</b>${c.oldest ? ` · ${T("seit {date}", { date: esc(new Date(c.oldest * 1000).toLocaleDateString(I18N.locale)) })}` : ""}</span>
              ${c.kind !== "home" ? `<span class="snip">${esc(c.member_names.join(", "))}</span>` : ""}
              <span class="acts">
                ${c.attachments ? `<button class="chipb" data-act="purge_media" data-id="${c.id}">${T("Medien löschen")}</button>` : ""}
                ${c.messages ? `<button class="chipb danger" data-act="clear_messages" data-id="${c.id}">${T("Leeren")}</button>` : ""}
                ${c.kind !== "home" ? `<button class="chipb danger" data-act="delete_conversation" data-id="${c.id}">${T("Chat löschen")}</button>` : ""}
              </span></span></div>`).join("");
        res.innerHTML = html;
      };
      const drawDevices = (list) => {
        res.innerHTML = list.map((u) => `<div class="crow">${avatar(u.name, null, u.user_id, 40)}<span class="txt"><span class="name">${esc(u.name)}</span>
            ${u.devices.length ? u.devices.map((d) => `<span class="dev">${icon("phone", 16)}<span>${esc(d.name)}${d.os ? ` (${esc(d.os)})` : ""}</span>
              ${d.service ? `<span class="ok">· ${T("Push bereit")}</span>` : `<span class="bad">· ${d.push ? T("Dienst fehlt – Home Assistant neu starten") : T("Push nicht eingerichtet")}</span>`}
              ${d.sent_today ? `<span class="time">· ${d.sent_today === 1 ? T("heute 1 Chat-Push") : T("heute {n} Chat-Pushs", { n: d.sent_today })}</span>` : ""}</span>`).join("")
              : `<span class="dev bad">${T("Kein Smartphone mit der Companion App – bekommt keine Push-Nachrichten")}</span>`}</span></div>`).join("")
          + `<div class="sec">${T("Die kostenlose Push-Zustellung von Home Assistant erlaubt 500 Benachrichtigungen pro Gerät und Tag – für alle Automationen zusammen. Kurz hintereinander geschriebene Nachrichten fasst HA Chat zu einer Push zusammen. Ab 350 Chat-Pushs an einem Tag wird gedrosselt (höchstens eine je Chat alle 10 Minuten, Nachrichten mit höchster Priorität ausgenommen), damit z. B. Alarm-Meldungen nicht ausfallen.")}</div>
          <div class="sec">${T("Jeder kann seine Erreichbarkeit unter Profil → „Erreichbarkeit testen“ selbst prüfen.")}</div>`;
      };
      const load = async () => {
        res.innerHTML = `<div class="note">${T("Lade …")}</div>`;
        sp.querySelectorAll("[data-tab]").forEach((b) => b.classList.toggle("on", b.dataset.tab === tab));
        try {
          if (tab === "storage") { data = await this._client.ws({ type: "ha_chat/storage" }); drawStorage(); }
          else drawDevices(await this._client.ws({ type: "ha_chat/devices" }));
        } catch (e) {
          res.innerHTML = `<div class="note">${esc(e?.message || T("Laden fehlgeschlagen"))}</div>`;
        }
      };
      const QUESTIONS = {
        purge_media: (c) => [T("Alle Bilder, Videos und Dateien in „{name}“ löschen?", { name: c.name }), T("Für alle Mitglieder. Textnachrichten bleiben erhalten. Das lässt sich nicht rückgängig machen."), T("Medien löschen")],
        clear_messages: (c) => [T("Alle Nachrichten in „{name}“ löschen?", { name: c.name }), T("Für alle Mitglieder, mitsamt Anhängen. Der Chat selbst bleibt bestehen."), T("Leeren")],
        delete_conversation: (c) => [T("Chat „{name}“ komplett löschen?", { name: c.name }), T("Für alle Mitglieder, mit allen Nachrichten und Dateien."), T("Löschen")],
        older_than: (_c, days) => [T("Alle Nachrichten löschen, die älter als {n} Tage sind?", { n: days }), T("In allen Chats und für alle Benutzer, mitsamt Anhängen."), T("Löschen")],
        orphans: () => [T("Verwaiste Dateien entfernen?"), T("Diese Dateien gehören zu keiner Nachricht mehr (z. B. abgebrochene Uploads)."), T("Entfernen")],
      };
      sp.addEventListener("click", async (e) => {
        const tb = e.target.closest("[data-tab]");
        if (tb) { tab = tb.dataset.tab; load(); return; }
        const btn = e.target.closest("[data-act]");
        if (!btn || btn.disabled) return;
        const action = btn.dataset.act;
        const id = btn.dataset.id ? Number(btn.dataset.id) : null;
        const conv = id ? data?.conversations.find((c) => c.id === id) : null;
        const days = action === "older_than" ? Number(sp.querySelector("[data-days]").value) : null;
        const [q, hint, ok] = QUESTIONS[action](conv || {}, days);
        if (!(await this._innerConfirm(sp, q, hint, ok))) return;
        btn.disabled = true;
        try {
          data = await this._client.ws({ type: "ha_chat/storage_action", action, conversation_id: id, days });
          drawStorage();
          const d = data.done;
          const parts = [];
          if (d.messages) parts.push(d.messages === 1 ? T("1 Nachricht") : T("{n} Nachrichten", { n: d.messages }));
          if (d.files) parts.push(d.files === 1 ? T("1 Datei") : T("{n} Dateien", { n: d.files }));
          this._toast(parts.length ? T("Erledigt – {what} entfernt", { what: parts.join(T(" und ")) }) : T("Erledigt"));
        } catch (err) {
          btn.disabled = false;
          this._error(err);
        }
      });
      load();
    }

    _squareJpeg(file, size) {
      return new Promise((resolve, reject) => {
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
          try {
            const side = Math.min(img.naturalWidth, img.naturalHeight);
            const c = document.createElement("canvas");
            c.width = size;
            c.height = size;
            const ctx = c.getContext("2d");
            ctx.fillStyle = "#fff";
            ctx.fillRect(0, 0, size, size);
            ctx.drawImage(img, (img.naturalWidth - side) / 2, (img.naturalHeight - side) / 2, side, side, 0, 0, size, size);
            resolve(c.toDataURL("image/jpeg", 0.86).split(",")[1]);
          } catch (e) {
            reject(e);
          } finally {
            URL.revokeObjectURL(url);
          }
        };
        img.onerror = () => {
          URL.revokeObjectURL(url);
          reject(new Error(T("Dieses Bildformat kann hier nicht gelesen werden. Bitte ein JPEG- oder PNG-Bild wählen.")));
        };
        img.src = url;
      });
    }

    _viewer(src) {
      this.$layer.innerHTML = `<div class="viewer" role="dialog" aria-modal="true"><div class="vb">
        <a class="ib" href="${esc(src)}" download target="_blank" rel="noopener" aria-label="${T("Herunterladen")}">${icon("file")}</a>
        <button class="ib" data-a="close" aria-label="${T("Schließen")}">${icon("close")}</button></div><img src="${esc(src)}" alt="${T("Bild")}"></div>`;
      this.$layer.querySelector('.viewer [data-a="close"]').focus();
    }

    _renderReplyBar() {
      const m = this._mode?.msg;
      if (!this._mode) {
        this.$reply.hidden = true;
        this.$reply.style.display = "none";
        return;
      }
      let html = "";
      if (this._mode) {
        const label = this._mode.type === "edit" ? T("Nachricht bearbeiten") : m.sender_name;
        html = `<div class="q"><b>${esc(label)}</b><span>${esc(m.text || preview(m))}</span></div>`;
      }
      this.$reply.innerHTML = `${html}<button class="ib" data-a="cancel-mode" aria-label="${T("Abbrechen")}">${icon("close", 18)}</button>`;
      this.$reply.hidden = false;
      this.$reply.style.display = "";
    }

    _clearMode() {
      const wasEdit = this._mode?.type === "edit";
      this._mode = null;
      if (wasEdit) { this.$ta.value = ""; this._autosize(); }
      this._renderReplyBar();
      this._updatePrimary();
    }

    _autosize() {
      const ta = this.$ta;
      if (!ta) return;
      let m = this._taMirror;
      if (!m || !m.isConnected) {
        m = this._taMirror = document.createElement("textarea");
        m.setAttribute("aria-hidden", "true");
        m.tabIndex = -1;
        m.rows = 1;
        m.style.cssText = "position:absolute;left:-9999px;top:0;visibility:hidden;pointer-events:none;height:0;min-height:0;overflow:hidden";
        document.body.appendChild(m);
      }
      const w = ta.getBoundingClientRect().width;
      if (!w) return;
      const cs = getComputedStyle(ta);
      for (const k of ["fontFamily", "fontSize", "fontWeight", "fontStyle", "letterSpacing", "lineHeight", "paddingTop", "paddingBottom", "paddingLeft", "paddingRight", "borderTopWidth", "borderBottomWidth", "borderLeftWidth", "borderRightWidth", "boxSizing", "wordBreak", "whiteSpace", "tabSize"]) m.style[k] = cs[k];
      m.style.width = w + "px";
      m.value = ta.value || " ";
      const want = Math.min(this._taMax || 140, m.scrollHeight + 2);
      const cur = parseFloat(ta.style.height) || 0;
      if (Math.abs(want - cur) >= 1) ta.style.height = want + "px";
    }

    _onType() {
      this._autosize();
      this._updatePrimary();
      const now = Date.now();
      if (this._openId && this.$ta.value && now - (this._lastTyping || 0) > 3000) {
        this._lastTyping = now;
        this._client.ws({ type: "ha_chat/typing", conversation_id: this._openId }).catch(() => {});
      }
    }

    _updatePrimary() {
      const canSend = !!this.$ta.value.trim() || (this._staged?.length > 0 && !this._sending) || this._mode?.type === "edit";
      this.$primary.disabled = !canSend;
    }

    _primary() {
      if (!this.$primary.disabled) this._send();
    }

    async _send(opts = {}) {
      const text = this.$ta.value.trim();
      const conv = this._openId;
      if (!conv) return;
      if (this._mode?.type === "edit") {
        const id = this._mode.msg.id;
        if (!text) return;
        this.$ta.value = "";
        this._clearMode();
        this._autosize();
        await this._ws({ type: "ha_chat/edit", message_id: id, text }).catch(() => {});
        return;
      }
      if (this._sending) return;
      if (!text && !this._staged.length) return;
      if (!this._client.msgs.get(conv)?.newest) {
        await this._client.loadMessages(conv, true).catch(() => {});
      }
      this._hidePops();
      if (this._staged.length) return this._sendStaged(conv, text);
      const cmd = matchCommand(text, this._client.info?.commands);
      if (cmd && cmd[0].confirm && !opts?.confirmed) {
        return this._confirm(T("„/{name}“ ausführen?", { name: cmd[0].name }), T("Ausführen"),
          () => this._send({ confirmed: true }), cmd[0].description || T("Dieser Befehl löst eine Aktion in Home Assistant aus."));
      }
      const msg = { type: "ha_chat/send", conversation_id: conv, text };
      if (cmd && opts?.confirmed) msg.confirmed = true;
      if (this._mode?.type === "reply") msg.reply_to = this._mode.msg.id;
      if (this._important) msg.important = true;
      this.$ta.value = "";
      this._autosize();
      this._mode = null;
      this._renderReplyBar();
      this._updatePrimary();
      this._forceBottom = true;
      try {
        await this._ws(msg);
        if (msg.important) this._setImportant(false);
      } catch (e) {
        this.$ta.value = text;
        this._updatePrimary();
      }
    }

    _setImportant(on) {
      this._important = !!on;
      if (!this.$prio) return;
      this.$prio.hidden = !on;
      this.$prio.innerHTML = on
        ? `${icon("alert")}<span><b>${T("Höchste Priorität")}</b><small>${T("Kommt bei den Empfängern auch durch „Nicht stören“ bzw. den Fokus-Modus (wenn erlaubt). Gilt für die nächste Nachricht.")}</small></span><button class="ib" data-a="prio-off" aria-label="${T("Höchste Priorität ausschalten")}">${icon("close", 18)}</button>`
        : "";
      this.$primary?.classList.toggle("imp", !!on);
      const conv = this._openId && this._client?.convs.get(this._openId);
      if (conv) this._renderTools(conv);
      this.$primary?.setAttribute("aria-label", on ? T("Mit höchster Priorität senden") : T("Senden"));
      this._placeholders = on
        ? [T("Wichtige Nachricht schreiben"), T("Wichtige Nachricht"), T("Wichtig")]
        : [T("Nachricht schreiben"), T("Nachricht")];
      this._fitPlaceholder();
    }

    _fitPlaceholder() {
      const ta = this.$ta;
      if (!ta) return;
      const list = this._placeholders || [T("Nachricht schreiben"), T("Nachricht")];
      ta.setAttribute("aria-label", list[0]);
      const cs = getComputedStyle(ta);
      const avail = ta.clientWidth - parseFloat(cs.paddingLeft || 0) - parseFloat(cs.paddingRight || 0) - 6;
      if (!(avail > 0)) { ta.placeholder = list[0]; return; }
      const cv = (this._measure ||= document.createElement("canvas").getContext("2d"));
      cv.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      let pick = list.find((t) => cv.measureText(t).width <= avail);
      if (!pick) {
        pick = list[list.length - 1];
        while (pick.length > 1 && cv.measureText(pick + "…").width > avail) pick = pick.slice(0, -1);
        pick += "…";
      }
      if (ta.placeholder !== pick) ta.placeholder = pick;
    }

    _stageFiles(files) {
      if (!this._openId || !files.length) return;
      for (const f of files) {
        if (this._staged.length >= 10) { this._toast(T("Höchstens 10 Dateien auf einmal")); break; }
        if (f.size > 100 * 1024 * 1024) { this._error(new Error(`${f.name}: ${T("zu groß (max. 100 MB)")}`)); continue; }
        const kind = f.type.startsWith("image/") ? "image" : f.type.startsWith("video/") ? "video" : "file";
        this._staged.push({ file: f, kind, url: kind === "file" ? null : URL.createObjectURL(f) });
      }
      this._renderTray();
      this._updatePrimary();
      this.$ta.focus();
    }

    _unstage(i) {
      const it = this._staged[i];
      if (it?.url) URL.revokeObjectURL(it.url);
      this._staged.splice(i, 1);
      this._renderTray();
      this._updatePrimary();
    }

    _clearStaged() {
      for (const it of this._staged || []) if (it.url) URL.revokeObjectURL(it.url);
      this._staged = [];
      this._sending = false;
      this._renderTray();
    }

    _renderTray(status) {
      if (!this.$tray) return;
      if (!this._staged?.length) { this.$tray.hidden = true; this.$tray.innerHTML = ""; return; }
      const hasImg = this._staged.some((s) => s.kind === "image");
      this.$tray.hidden = false;
      this.$tray.innerHTML = `<div class="thumbs">${this._staged.map((s, i) => `<div class="th">
          <span class="pv">${s.kind === "image" ? `<img src="${esc(s.url)}" alt="" onerror="this.replaceWith(document.createTextNode('${T("Bild")}'))">` : s.kind === "video" ? `<video src="${esc(s.url)}" muted playsinline preload="metadata"></video>` : icon("file", 28)}</span>
          <span class="nm" title="${esc(s.file.name || T("Datei"))}">${esc(s.file.name || T("Datei"))}</span>
          <span class="nm">${fmtSize(s.file.size)}</span>
          ${this._sending ? "" : `<button class="x" data-a="unstage" data-i="${i}" aria-label="${esc(T("{name} entfernen", { name: s.file.name }))}">${icon("close", 14)}</button>`}
        </div>`).join("")}</div>
        <div class="trow">${hasImg ? `<label><input type="checkbox" class="origchk" ${this._original ? "checked" : ""} ${this._sending ? "disabled" : ""}>${T("Originalqualität (nicht verkleinern)")}</label>` : ""}
          <span style="flex:1"></span><span>${esc(status || (this._staged.length > 1 ? T("{n} Dateien – der Text wird mit der ersten gesendet", { n: this._staged.length }) : T("Optional: Text dazu schreiben")))}</span></div>`;
    }

    async _sendStaged(conv, text) {
      this._sending = true;
      const important = this._important;
      const replyTo = this._mode?.type === "reply" ? this._mode.msg.id : null;
      this._mode = null;
      this._renderReplyBar();
      this._updatePrimary();
      this._forceBottom = true;
      let sentText = false;
      try {
        while (this._staged.length) {
          const it = this._staged[0];
          const total = this._staged.length;
          this._renderTray(T("Sende … (noch {n})", { n: total }));
          const file = it.kind === "image" && !this._original ? await shrinkImage(it.file) : it.file;
          const att = await this._client.upload(conv, file);
          const msg = { type: "ha_chat/send", conversation_id: conv, text: sentText ? "" : text, attachment_id: att.id };
          if (!sentText && replyTo) msg.reply_to = replyTo;
          if (important) msg.important = true;
          await this._ws(msg);
          if (!sentText) { sentText = true; if (this.$ta.value.trim() === text) { this.$ta.value = ""; this._autosize(); } }
          if (it.url) URL.revokeObjectURL(it.url);
          this._staged.shift();
        }
        if (important) this._setImportant(false);
      } catch (e) {
        this._error(e);
      } finally {
        this._sending = false;
        this._renderTray();
        this._updatePrimary();
      }
    }

    _renderTools(c) {
      const box = this.$composer?.querySelector(".tools");
      if (!box) return;
      const t = [];
      const b = (key, ic, label, extra = "") => t.push(`<button class="ib ${extra}" data-a="tool" data-t="${key}" aria-label="${label}" title="${label}">${icon(ic, 24)}</button>`);
      if (c.is_group || this._feat("assist")) b("at", "at", T("Erwähnen"));
      b("emoji", "smile", T("Emoji einfügen"));
      b("att", "clip", T("Anhängen"), this._menuKind === "att" ? "act" : "");
      b("loc", "pin", T("Standort senden"));
      if (this._feat("quick")) b("quick", "quick", T("Schnellantworten"), this._menuKind === "quick" ? "act" : "");
      if ((this._client.info?.commands || []).length) b("cmd", "bolt", T("Befehl"));
      if (this._feat("polls")) b("poll", "poll", T("Umfrage"));
      if (this._feat("schedule")) b("later", "clock", T("Später senden"));
      b("prio", "alert", this._important ? T("Höchste Priorität ausschalten") : T("Mit höchster Priorität senden"), this._important ? "on" : "");
      const sig = t.join("");
      if (box.dataset.sig !== sig) { box.innerHTML = sig; box.dataset.sig = sig; }
    }

    _tool(x) {
      const startWith = (ch) => {
        const ta = this.$ta;
        if (ch === "/") {
          if (!ta.value.startsWith("/")) ta.value = "/" + ta.value;
          ta.setSelectionRange(1, 1);
        } else {
          const pos = ta.selectionStart ?? ta.value.length;
          const before = ta.value.slice(0, pos);
          ta.setRangeText((before && !/\s$/.test(before) ? " " : "") + ch, pos, ta.selectionEnd ?? pos, "end");
        }
        ta.focus();
        this._onType();
        this._checkMention();
      };
      if (x === "at") return startWith("@");
      if (x === "cmd") return startWith("/");
      if (x === "emoji") return this._toggleEmoji();
      if (x === "att" || x === "quick") return this._toggleMenu(x);
      if (x === "cam") return this.$cin.click();
      if (x === "gal") return this.$gin.click();
      if (x === "file") return this.$fin.click();
      if (x === "loc") return this._locationFlow();
      if (x === "poll") return this._pollDialog();
      if (x === "later") return this._scheduleDialog();
      if (x === "prio") { this._setImportant(!this._important); if (this._important && !this._isTouch()) this.$ta.focus(); }
    }

    _attachMenu() {
      if (!this._openId) return;
      this._dialog(
        `<h3>${T("Anhängen")}</h3>
         <button class="act" data-x="cam">${icon("camera")}${T("Foto aufnehmen")}</button>
         <button class="act" data-x="gal">${icon("image")}${T("Fotos & Videos aus der Galerie")}</button>
         <button class="act" data-x="file">${icon("file")}${T("Datei")}</button>
         <button class="act" data-x="loc">${icon("pin")}${T("Standort senden")}</button>
         ${this._feat("polls") ? `<button class="act" data-x="poll">${icon("poll")}${T("Umfrage")}</button>` : ""}
         ${this._feat("schedule") ? `<button class="act" data-x="later">${icon("clock")}<span>${T("Später senden")}<small>${T("Text jetzt schreiben, zu einer gewählten Zeit senden")}</small></span></button>` : ""}
         <button class="act ${this._important ? "on" : ""}" data-x="prio">${icon("alert")}<span>${this._important ? T("Höchste Priorität ausschalten") : T("Mit höchster Priorität senden")}<small>${T("Für Dringendes: kommt auch bei „Nicht stören“ an")}</small></span></button>
         <div class="btns"><button class="btn" data-a="close">${T("Abbrechen")}</button></div>`,
        (dlg) => dlg.addEventListener("click", (e) => {
          const x = e.target.closest("[data-x]")?.dataset.x;
          if (!x) return;
          this._closeLayer();
          if (x === "cam") this.$cin.click();
          if (x === "gal") this.$gin.click();
          if (x === "file") this.$fin.click();
          if (x === "loc") this._locationFlow();
          if (x === "poll") this._pollDialog();
          if (x === "later") this._scheduleDialog();
          if (x === "prio") { this._setImportant(!this._important); if (this._important) this.$ta.focus(); }
        })
      );
    }

    _hidePops() {
      if (this.$emo) this.$emo.hidden = true;
      if (this.$mlist) this.$mlist.hidden = true;
      this._hideAttach();
    }

    _hideAttach() {
      if (!this.$att || this.$att.hidden) return;
      this.$att.hidden = true;
      this.$composer?.querySelector(`.tools [data-t="${this._menuKind}"]`)?.classList.remove("act");
      this._menuKind = null;
    }

    _quickTexts() {
      const q = this._client.info?.quick;
      return Array.isArray(q) ? q : QUICK_DEFAULTS.map((t) => T(t));
    }

    _toggleMenu(kind) {
      const was = this._menuKind;
      this._hideAttach();
      if (was === kind) return;
      this.$emo.hidden = true;
      this.$mlist.hidden = true;
      const it = (x, ic, label) => `<button role="menuitem" data-a="attx" data-x="${x}"><span class="cmdi">${icon(ic, 18)}</span><span class="cmdt">${label}</span></button>`;
      if (kind === "att") {
        this.$att.innerHTML = it("cam", "camera", T("Foto aufnehmen")) + it("gal", "image", T("Fotos & Videos aus der Galerie")) + it("file", "file", T("Datei"));
      } else {
        const list = this._quickTexts();
        this.$att.innerHTML = (list.length
          ? list.map((t, i) => `<button role="menuitem" class="qt" data-a="quickx" data-i="${i}"><span class="cmdt">${esc(t)}</span></button>`).join("")
          : `<div class="qempty">${T("Noch keine Vorlagen")}</div>`)
          + `<button role="menuitem" class="qedit" data-a="quickedit"><span class="cmdi">${icon("edit", 18)}</span><span class="cmdt">${T("Vorlagen bearbeiten …")}</span></button>`;
      }
      this._menuKind = kind;
      this.$att.classList.toggle("quick", kind === "quick");
      this.$att.hidden = false;
      this.$att.scrollTop = 0;
      this.$composer?.querySelector(`.tools [data-t="${kind}"]`)?.classList.add("act");
    }

    async _sendQuick(text) {
      const conv = this._openId;
      if (!conv || !text || this._sending) return;
      const msg = { type: "ha_chat/send", conversation_id: conv, text };
      if (this._mode?.type === "reply") msg.reply_to = this._mode.msg.id;
      if (this._important) msg.important = true;
      if (this._mode?.type === "reply") { this._mode = null; this._renderReplyBar(); }
      this._forceBottom = true;
      try {
        await this._ws(msg);
        if (msg.important) this._setImportant(false);
      } catch (e) {
      }
    }

    _quickDialog() {
      const row = (v = "") => `<div class="qrow"><input class="inp qinp" maxlength="200" placeholder="${T("Vorlage")}" value="${esc(v)}"><button class="ib" data-del aria-label="${T("Entfernen")}" title="${T("Entfernen")}">${icon("trash", 18)}</button></div>`;
      const fill = (list) => list.map((t) => row(t)).join("");
      this._dialog(
        `<h3>${T("Schnellantworten")}</h3>
         <div class="qlist">${fill(this._quickTexts())}</div>
         <button class="btn qadd" data-add>${icon("plus", 18)}${T("Vorlage hinzufügen")}</button>
         <button class="btn qreset" data-reset>${T("Standard wiederherstellen")}</button>
         <div class="btns"><button class="btn" data-a="close">${T("Abbrechen")}</button><button class="btn p" data-ok>${T("Speichern")}</button></div>`,
        (dlg) => {
          const list = dlg.querySelector(".qlist");
          const sync = () => { dlg.querySelector("[data-add]").hidden = list.children.length >= 20; };
          sync();
          list.addEventListener("click", (e) => {
            const d = e.target.closest("[data-del]");
            if (d) { d.closest(".qrow").remove(); sync(); }
          });
          dlg.querySelector("[data-add]").addEventListener("click", () => {
            list.insertAdjacentHTML("beforeend", row());
            sync();
            list.lastElementChild.querySelector("input").focus();
          });
          let reset = false;
          dlg.querySelector("[data-reset]").addEventListener("click", () => {
            list.innerHTML = fill(QUICK_DEFAULTS.map((t) => T(t)));
            reset = true;
            sync();
          });
          list.addEventListener("input", () => { reset = false; });
          dlg.querySelector("[data-ok]").addEventListener("click", async () => {
            const texts = [...list.querySelectorAll(".qinp")].map((i) => i.value.trim()).filter(Boolean);
            try {
              const r = await this._ws(reset ? { type: "ha_chat/set_quick", texts: null } : { type: "ha_chat/set_quick", texts });
              if (this._client.info) this._client.info.quick = r ? r.quick : texts;
              this._closeLayer();
            } catch (e) {
            }
          });
        }
      );
    }

    _recentEmojis() {
      try { return JSON.parse(localStorage.getItem("ha_chat_recent_emojis") || "[]"); } catch (e) { return []; }
    }

    _toggleEmoji() {
      if (!this.$emo.hidden) { this.$emo.hidden = true; return; }
      const recent = this._recentEmojis();
      const groups = recent.length ? { "Zuletzt verwendet": recent.join(" "), ...EMOJIS } : EMOJIS;
      this.$emo.innerHTML = Object.entries(groups).map(([t, list]) => `<h4>${esc(T(t))}</h4><div class="g">${list.split(" ").filter(Boolean).map((e) => `<button data-a="emo" data-e="${esc(e)}" aria-label="${esc(e)}">${esc(e)}</button>`).join("")}</div>`).join("");
      this.$mlist.hidden = true;
      this.$emo.hidden = false;
    }

    _insertText(t) {
      const ta = this.$ta;
      const start = ta.selectionStart ?? ta.value.length, end = ta.selectionEnd ?? ta.value.length;
      ta.setRangeText(t, start, end, "end");
      this._onType();
      if (!this._isTouch()) ta.focus();
      try {
        const r = [t, ...this._recentEmojis().filter((x) => x !== t)].slice(0, 16);
        localStorage.setItem("ha_chat_recent_emojis", JSON.stringify(r));
      } catch (e) {  }
    }

    _checkMention() {
      const c = this._openId ? this._client.convs.get(this._openId) : null;
      const hide = () => { this.$mlist.hidden = true; };
      if (!c || this._mode?.type === "edit") return hide();
      const before = this.$ta.value.slice(0, this.$ta.selectionStart ?? 0);
      const cm = before.match(/^\/([^\n/]{0,40})$/);
      const commands = this._client.info?.commands || [];
      if (cm && commands.length) {
        const q = cm[1].toLowerCase().trimStart();
        const list = commands.filter((x) => x.name.startsWith(q) || x.name.includes(q) || (q.startsWith(x.name + " "))).slice(0, 8);
        if (!list.length) return hide();
        this.$mlist.innerHTML = list.map((x) => `<button data-a="cmd" data-name="${esc(x.name)}"><span class="cmdi">${icon("bolt", 18)}</span><span class="cmdt"><b>/${esc(x.name)}</b>${x.description ? `<small>${esc(x.description)}</small>` : ""}</span></button>`).join("");
        this.$emo.hidden = true;
        this.$mlist.hidden = false;
        return;
      }
      const m = before.match(/(^|\s)@([^\s@]{0,30})$/);
      if (!m) return hide();
      const q = m[2].toLowerCase();
      const items = [];
      const house = T("Haus");
      if (this._feat("assist") && before.length === m[2].length + 1 && house.toLowerCase().startsWith(q)) {
        items.push(`<button data-a="mention" data-name="${esc(house)}"><span class="cmdi">${icon("house", 18)}</span><span class="cmdt"><b>${esc(house)}</b><small>${T("Assist fragen, z. B. „Ist die Haustür zu?“")}</small></span></button>`);
      }
      if (c.is_group) {
        const me = this._me();
        for (const x of c.members.filter((x) => x.user_id !== me && x.name && x.name.toLowerCase().includes(q)).slice(0, 8)) {
          items.push(`<button data-a="mention" data-name="${esc(x.name)}">${avatar(x.name, x.picture, x.user_id, 28)}<span>${esc(x.name)}</span></button>`);
        }
      }
      if (!items.length) return hide();
      this.$mlist.innerHTML = items.join("");
      this.$emo.hidden = true;
      this.$mlist.hidden = false;
    }

    _insertCommand(name) {
      const ta = this.$ta;
      const rest = ta.value.replace(/^\/[^\n/]*/, "");
      ta.value = `/${name} ` + rest.replace(/^\s+/, "");
      ta.selectionStart = ta.selectionEnd = name.length + 2;
      this.$mlist.hidden = true;
      this._onType();
      ta.focus();
    }

    _insertMention(name) {
      const ta = this.$ta;
      const pos = ta.selectionStart ?? ta.value.length;
      const before = ta.value.slice(0, pos).replace(/@([^\s@]{0,30})$/, "@" + name + " ");
      ta.value = before + ta.value.slice(pos);
      ta.selectionStart = ta.selectionEnd = before.length;
      this.$mlist.hidden = true;
      this._onType();
      ta.focus();
    }

    _toast(text) {
      const el = document.createElement("div");
      el.className = "toast";
      el.textContent = text;
      this._wrap.appendChild(el);
      setTimeout(() => el.remove(), 2500);
    }

    _feat(k) {
      return !!this._client.info?.features?.[k];
    }

    _muteDialog(c) {
      const muted = c.muted_until != null;
      const opt = (d, label) => `<button class="act" data-d="${d}">${icon(d === "off" ? "bell" : "mute")}<span>${label}</span></button>`;
      this._dialog(
        `<h3>${esc(T("„{name}“ stummschalten", { name: c.name }))}</h3>
         <div class="sub2">${T("Keine Push-Benachrichtigungen für diesen Chat. Nachrichten kommen weiter an und zählen als ungelesen. Nachrichten mit höchster Priorität kommen trotzdem durch.")}</div>
         ${muted ? `<div class="sub2"><b>${esc(muteText(c.muted_until))}</b></div>` : ""}
         ${opt("8h", T("8 Stunden"))}${opt("1w", T("1 Woche"))}${opt("always", T("Immer"))}
         ${muted ? opt("off", T("Stummschaltung aufheben")) : ""}
         <div class="btns"><button class="btn" data-a="close">${T("Abbrechen")}</button></div>`,
        (dlg) => dlg.addEventListener("click", (e) => {
          const d = e.target.closest("[data-d]")?.dataset.d;
          if (!d) return;
          this._closeLayer();
          this._ws({ type: "ha_chat/mute", conversation_id: c.id, duration: d })
            .then(() => this._toast(d === "off" ? T("Stummschaltung aufgehoben") : T("Chat stummgeschaltet")))
            .catch(() => {});
        })
      );
    }

    _renderPins(c) {
      const bar = this.$pinbar;
      const pins = (c && this._feat("pins") && c.pins) || [];
      if (!pins.length) {
        bar.hidden = true;
        bar.innerHTML = "";
        delete bar.dataset.sig;
        delete bar.dataset.key;
        return;
      }
      const key = pins.map((x) => x.id).join(",");
      if (bar.dataset.key !== key) { bar.dataset.key = key; this._pinIdx = 0; }
      const idx = Math.min(this._pinIdx || 0, pins.length - 1);
      const p = pins[pins.length - 1 - idx];
      const sig = JSON.stringify([pins, idx]);
      bar.hidden = false;
      if (bar.dataset.sig === sig) return;
      bar.dataset.sig = sig;
      const label = pins.length > 1 ? T("Angeheftet ({i}/{n})", { i: idx + 1, n: pins.length }) : T("Angeheftet");
      bar.innerHTML = `<button class="pinb" data-a="pinbar" data-id="${p.id}" aria-label="${esc(label)}: ${esc(pinText(p))}">${icon("tack", 18)}<span class="pt"><b>${esc(label)}</b><span>${esc(pinText(p))}</span></span>${pins.length > 1 ? `<span class="pdots">${pins.map((_, i) => `<i class="${i === idx ? "on" : ""}"></i>`).join("")}</span>` : ""}</button>`;
    }

    _jumpToMsg(convId, msgId) {
      const t = this.$msgs.querySelector(`.m[data-id="${msgId}"]`);
      if (t && this._openId === convId) {
        this._centerMsg(t, true);
        t.classList.remove("flash");
        void t.offsetWidth;
        t.classList.add("flash");
        return;
      }
      this._openAt(convId, msgId);
    }

    _pollHtml(m) {
      const p = m.poll;
      const max = Math.max(0, ...p.options.map((o) => o.count));
      const base = Math.max(1, p.voters);
      let h = `<div class="pollh">${icon("poll", 14)}${T("Umfrage")}${p.multiple ? " · " + T("Mehrfachauswahl") : ""}${p.anonymous ? " · " + T("anonym") : ""}</div>`;
      h += `<div class="t pq">${linkify(m.text)}</div><div class="polls">`;
      h += p.options.map((o, i) => `<button class="po ${o.mine ? "mine" : ""} ${p.multiple ? "multi" : ""}" data-a="vote" data-id="${m.id}" data-i="${i}" ${p.closed ? "disabled" : ""} aria-pressed="${o.mine ? "true" : "false"}">
          <span class="pc">${o.mine ? icon("check", 12) : ""}</span>
          <span class="pl"><span class="pr"><span>${esc(o.title)}</span><b>${o.count}</b></span>
          <span class="pbar"><i class="${o.count && o.count === max ? "top" : ""}" style="width:${Math.round((o.count * 100) / base)}%"></i></span>
          ${!p.anonymous && o.voters.length ? `<small>${esc(o.voters.join(", "))}</small>` : ""}</span></button>`).join("");
      h += `</div><div class="pf">${p.voters ? (p.voters === 1 ? T("1 Person hat abgestimmt") : T("{n} Personen haben abgestimmt", { n: p.voters })) : T("Noch keine Stimmen")}${p.closed ? " · <b>" + T("beendet") + "</b>" : p.closes_at ? " · " + esc(T("endet {when}", { when: fmtWhen(p.closes_at) })) : ""}</div>`;
      if (p.can_close) h += `<div class="qbtns"><button class="qb" data-a="pollclose" data-id="${m.id}">${T("Umfrage beenden")}</button></div>`;
      return h;
    }

    _vote(id, i) {
      const m = this._findMsg(id);
      if (!m?.poll || m.poll.closed) return;
      let sel = m.poll.options.map((o, k) => (o.mine ? k : -1)).filter((k) => k >= 0);
      if (m.poll.multiple) sel = sel.includes(i) ? sel.filter((k) => k !== i) : [...sel, i];
      else sel = sel.includes(i) ? [] : [i];
      this._ws({ type: "ha_chat/poll_vote", message_id: id, options: sel }).catch(() => {});
    }

    _pollDialog() {
      const c = this._client.convs.get(this._openId);
      if (!c) return;
      const optHtml = (v = "") => `<input class="inp popt" maxlength="100" placeholder="${T("Antwort")}" value="${esc(v)}">`;
      this._dialog(
        `<h3>${T("Umfrage erstellen")}</h3>
         <input class="inp pqst" maxlength="300" placeholder="${T("Frage")}">
         <div class="opts">${optHtml()}${optHtml()}</div>
         <label class="tog"><input type="checkbox" data-multi><span>${T("Mehrere Antworten erlauben")}</span></label>
         <label class="tog"><input type="checkbox" data-anon><span>${T("Anonym")}<small>${T("Man sieht nur die Anzahl der Stimmen, nicht wer wofür gestimmt hat.")}</small></span></label>
         <label class="tog"><input type="checkbox" data-end><span>${T("Automatisch beenden")}</span></label>
         <div class="endbox" hidden>${whenHtml(Date.now() / 1000 + 86400)}</div>
         <div class="btns"><button class="btn" data-a="close">${T("Abbrechen")}</button><button class="btn p" data-ok>${T("Erstellen")}</button></div>`,
        (dlg) => {
          const opts = dlg.querySelector(".opts");
          bindWhen(dlg);
          opts.addEventListener("input", () => {
            const all = [...opts.querySelectorAll(".popt")];
            if (all[all.length - 1].value.trim() && all.length < 10) opts.insertAdjacentHTML("beforeend", optHtml());
          });
          dlg.querySelector("[data-end]").addEventListener("change", (e) => (dlg.querySelector(".endbox").hidden = !e.target.checked));
          dlg.querySelector("[data-ok]").addEventListener("click", async () => {
            const q = dlg.querySelector(".pqst");
            const options = [...opts.querySelectorAll(".popt")].map((i) => i.value.trim()).filter(Boolean);
            if (!q.value.trim()) { q.focus(); return; }
            if (options.length < 2) { this._error(new Error(T("Bitte mindestens 2 Antworten angeben"))); return; }
            const msg = {
              type: "ha_chat/poll_create", conversation_id: c.id, question: q.value.trim(), options,
              multiple: dlg.querySelector("[data-multi]").checked, anonymous: dlg.querySelector("[data-anon]").checked,
            };
            if (dlg.querySelector("[data-end]").checked) {
              const due = this._whenValue(dlg);
              if (!due) return;
              msg.closes_at = due;
            }
            this._forceBottom = true;
            try { await this._ws(msg); this._closeLayer(); } catch (e) {  }
          });
        }
      );
    }

    _whenValue(dlg) {
      const v = dlg.querySelector(".wdt")?.value;
      const t = v ? new Date(v).getTime() / 1000 : NaN;
      if (!Number.isFinite(t)) { this._error(new Error(T("Bitte Datum und Uhrzeit wählen"))); return null; }
      if (t <= Date.now() / 1000) { this._error(new Error(T("Der Zeitpunkt liegt in der Vergangenheit"))); return null; }
      return t;
    }

    _scheduleDialog() {
      const c = this._client.convs.get(this._openId);
      if (!c) return;
      const text = this.$ta.value.trim();
      const important = !!this._important;
      this._dialog(
        `<h3>${T("Später senden")}</h3>
         <div class="sub2">${esc(T("An „{name}“", { name: c.name }))}${important ? " · " + T("Höchste Priorität") : ""}</div>
         <textarea class="inp stext" maxlength="4000" placeholder="${T("Nachricht schreiben")}">${esc(text)}</textarea>
         ${whenHtml()}
         <div class="btns"><button class="btn" data-a="close">${T("Abbrechen")}</button><button class="btn p" data-ok>${T("Planen")}</button></div>`,
        (dlg) => {
          bindWhen(dlg);
          const ta = dlg.querySelector(".stext");
          if (!text) setTimeout(() => ta.focus(), 0);
          dlg.querySelector("[data-ok]").addEventListener("click", async () => {
            const t = ta.value.trim();
            if (!t) { ta.focus(); return; }
            const due = this._whenValue(dlg);
            if (!due) return;
            try {
              await this._ws({ type: "ha_chat/schedule", conversation_id: c.id, text: t, due, important });
            } catch (e) { return; }
            this._closeLayer();
            if (this.$ta.value.trim() === text) { this.$ta.value = ""; this._autosize(); this._updatePrimary(); }
            if (important) this._setImportant(false);
            this._toast(T("Geplant: {when}", { when: fmtWhen(due) }));
          });
        }
      );
    }

    _remindDialog(m) {
      this._dialog(
        `<h3>${T("Erinnere mich")}</h3>
         <div class="sub2">${T("Zur gewählten Zeit kommt eine Erinnerung in deinen Kanal „Home – Messages“ – auch während deiner Ruhezeit.")}</div>
         <div class="q"><b>${esc(m.sender_name)}</b><span>${esc(preview(m))}</span></div>
         ${whenHtml()}
         <div class="btns"><button class="btn" data-a="close">${T("Abbrechen")}</button><button class="btn p" data-ok>${T("Erinnern")}</button></div>`,
        (dlg) => {
          bindWhen(dlg);
          dlg.querySelector("[data-ok]").addEventListener("click", async () => {
            const due = this._whenValue(dlg);
            if (!due) return;
            try { await this._ws({ type: "ha_chat/remind", message_id: m.id, due }); } catch (e) { return; }
            this._closeLayer();
            this._toast(T("Erinnerung: {when}", { when: fmtWhen(due) }));
          });
        }
      );
    }

    async _exportChat(c) {
      let r;
      try { r = await this._ws({ type: "ha_chat/export_link", conversation_id: c.id }); } catch (e) { return; }
      let url = r.url;
      try { if (this._hass?.hassUrl) url = this._hass.hassUrl(r.url); } catch (e) {  }
      this._dialog(
        `<h3>${esc(T("„{name}“ exportieren", { name: c.name }))}</h3>
         <div class="sub2">${T("Die Seite enthält alle Nachrichten, die du in diesem Chat siehst – mit verkleinerten Fotos. Über „Teilen“ oder „Drucken“ kannst du sie als PDF sichern.")}</div>
         <div class="sub2">${T("Bei langen Chats mit vielen Fotos dauert das Öffnen etwas. Der Link gilt 10 Minuten.")}</div>
         <div class="btns"><button class="btn" data-a="close">${T("Schließen")}</button><a class="btn p" href="${esc(url)}" target="_blank" rel="noopener noreferrer" data-open>${T("Export öffnen")}</a></div>`,
        (dlg) => dlg.querySelector("[data-open]").addEventListener("click", () => setTimeout(() => this._closeLayer(), 300))
      );
    }

    _scheduledPanel(convId = null) {
      const items = (this._client.scheduled || []).filter((s) => !convId || (s.conversation_id === convId && s.kind === "message"));
      const row = (s) => `<div class="sch">${icon(s.kind === "reminder" ? "alarm" : "clock")}
          <span class="txt"><b>${esc(s.kind === "reminder" ? T("Erinnerung · {name}", { name: s.conversation_name }) : T("An {name}", { name: s.conversation_name }))}${s.important ? " ❗" : ""}</b>
          <span class="mst">${esc(fmtWhen(s.due))}</span><span class="snip">${esc(s.text)}</span>
          <span class="acts">${s.kind === "message" ? `<button class="chipb" data-send="${s.id}">${T("Jetzt senden")}</button>` : `<button class="chipb" data-goto="${s.id}">${T("Zur Nachricht")}</button>`}<button class="chipb danger" data-del="${s.id}">${s.kind === "message" ? T("Nicht senden") : T("Löschen")}</button></span></span></div>`;
      this._dialog(
        `<h3>${convId ? T("Geplante Nachrichten") : T("Geplant & Erinnerungen")}</h3>
         ${items.length ? items.map(row).join("") : `<div class="sub2">${T("Nichts geplant. Eine Nachricht planst du über das Uhr-Symbol unter dem Eingabefeld, eine Erinnerung über eine Nachricht → „Erinnere mich“.")}</div>`}
         <div class="btns"><button class="btn" data-a="close">${T("Schließen")}</button></div>`,
        (dlg) => dlg.addEventListener("click", async (e) => {
          const b = e.target.closest("[data-send],[data-del],[data-goto]");
          if (!b) return;
          const id = Number(b.dataset.send || b.dataset.del || b.dataset.goto);
          const s = items.find((x) => x.id === id);
          if (b.dataset.goto) {
            this._closeLayer();
            if (s?.conversation_id && s.message_id) this._openAt(s.conversation_id, s.message_id);
            return;
          }
          b.disabled = true;
          try {
            await this._ws(b.dataset.send ? { type: "ha_chat/scheduled_send", schedule_id: id } : { type: "ha_chat/scheduled_delete", schedule_id: id });
            await this._client.loadScheduled();
            this._toast(b.dataset.send ? T("Gesendet") : T("Entfernt"));
            this._scheduledPanel(convId);
          } catch (err) { b.disabled = false; }
        })
      );
    }

    _quietDialog() {
      const q = this._client.info.quiet || { mode: "default", start: "22:00", end: "07:00", default: { enabled: false } };
      const def = q.default?.enabled ? T("{start}–{end} Uhr", { start: q.default.start, end: q.default.end }) : T("ausgeschaltet");
      const radio = (v, label, sub) => `<label class="tog"><input type="radio" name="qm" value="${v}" ${q.mode === v ? "checked" : ""}><span>${label}${sub ? `<small>${sub}</small>` : ""}</span></label>`;
      this._dialog(
        `<h3>${T("Ruhezeiten")}</h3>
         <div class="sub2">${T("In der Ruhezeit bekommst du keine Push-Benachrichtigungen, danach eine Zusammenfassung. Nachrichten mit höchster Priorität und deine Erinnerungen kommen immer durch.")}</div>
         ${radio("default", T("Vorgabe des Administrators"), esc(def))}
         ${radio("on", T("Eigene Ruhezeit"))}
         <div class="frow"><input type="time" class="inp" data-s value="${esc(q.start)}" aria-label="${T("Beginn")}"><span>–</span><input type="time" class="inp" data-e value="${esc(q.end)}" aria-label="${T("Ende")}"></div>
         ${radio("off", T("Keine Ruhezeit"))}
         <div class="btns"><button class="btn" data-a="close">${T("Abbrechen")}</button><button class="btn p" data-ok>${T("Speichern")}</button></div>`,
        (dlg) => {
          const s = dlg.querySelector("[data-s]"), e = dlg.querySelector("[data-e]");
          const sync = () => { const on = dlg.querySelector("input[name=qm]:checked")?.value === "on"; s.disabled = e.disabled = !on; };
          dlg.addEventListener("change", sync);
          sync();
          dlg.querySelector("[data-ok]").addEventListener("click", async () => {
            const mode = dlg.querySelector("input[name=qm]:checked")?.value || "default";
            const msg = { type: "ha_chat/set_quiet", mode };
            if (mode === "on") { msg.start = s.value; msg.end = e.value; }
            try { this._client.info.quiet = await this._ws(msg); } catch (err) { return; }
            this._closeLayer();
            this._toast(T("Ruhezeiten gespeichert"));
          });
        }
      );
    }

    async _agendaDialog() {
      const a = this._client.info.agenda || { enabled: false, time: "07:00", calendars: [] };
      let cals = [];
      try { cals = await this._client.ws({ type: "ha_chat/calendars" }); } catch (e) {  }
      this._dialog(
        `<h3>${T("Tagesübersicht")}</h3>
         <div class="sub2">${T("Jeden Morgen deine Termine des Tages als Nachricht in „Home – Messages“. An Tagen ohne Termine kommt je nach Einstellung des Administrators nichts.")}</div>
         <label class="tog"><input type="checkbox" data-en ${a.enabled ? "checked" : ""}><span>${T("Tagesübersicht senden")}</span></label>
         <div class="frow"><span>${T("Uhrzeit")}</span><input type="time" class="inp" data-t value="${esc(a.time)}"></div>
         <h4>${T("Kalender")}</h4>
         ${cals.length ? cals.map((c) => `<label class="chk"><input type="checkbox" value="${esc(c.entity_id)}" ${a.calendars.includes(c.entity_id) ? "checked" : ""}><span>${esc(c.name)}</span></label>`).join("") : `<div class="sub2">${T("Keine Kalender gefunden.")}</div>`}
         <div class="btns"><button class="btn" data-a="close">${T("Abbrechen")}</button><button class="btn p" data-ok>${T("Speichern")}</button></div>`,
        (dlg) => dlg.querySelector("[data-ok]").addEventListener("click", async () => {
          const calendars = [...dlg.querySelectorAll(".chk input:checked")].map((i) => i.value);
          const enabled = dlg.querySelector("[data-en]").checked;
          if (enabled && !calendars.length) { this._error(new Error(T("Bitte mindestens einen Kalender wählen"))); return; }
          try {
            this._client.info.agenda = await this._ws({ type: "ha_chat/set_agenda", enabled, time: dlg.querySelector("[data-t]").value || "07:00", calendars });
          } catch (e) { return; }
          this._closeLayer();
          this._toast(T("Tagesübersicht gespeichert"));
        })
      );
    }

    async _calendarDialog(m) {
      let cfg;
      try { cfg = await this._client.ws({ type: "familienkalender/config" }); } catch (e) {
        this._error(new Error(T("Der Familienplaner ist nicht erreichbar.")));
        return;
      }
      if (!cfg?.permissions?.write) {
        this._dialog(`<h3>${T("Als Termin übernehmen")}</h3><div class="sub2">${T("Du darfst im Familienplaner keine Termine anlegen. Bitte wende dich an den Administrator.")}</div><div class="btns"><button class="btn" data-a="close">OK</button></div>`);
        return;
      }
      const g = parseWhen(m.text);
      const people = (cfg.users || []).filter((u) => u.active !== false);
      const myName = (this._client.me().name || "").trim().toLowerCase();
      const pre = people.filter((u) => { const n = (u.name || "").trim().toLowerCase(); return n && (n === myName || n.split(" ")[0] === myName.split(" ")[0]); }).map((u) => u.id);
      const start = g.time || "09:00";
      const end = addHour(start);
      this._dialog(
        `<h3>${T("Als Termin übernehmen")}</h3>
         <input class="inp" data-title maxlength="200" value="${esc(g.title)}" placeholder="${T("Titel")}" aria-label="${T("Titel")}">
         <div class="frow"><input type="date" class="inp" data-date value="${esc(isoDate(g.date))}" aria-label="${T("Datum")}"><label class="chk"><input type="checkbox" data-allday ${g.time ? "" : "checked"}>${T("Ganztägig")}</label></div>
         <div class="frow" data-times><input type="time" class="inp" data-start value="${esc(start)}" aria-label="${T("Beginn")}"><span>–</span><input type="time" class="inp" data-end value="${esc(end)}" aria-label="${T("Ende")}"></div>
         <h4>${T("Für wen?")}</h4>
         <div class="people">${people.map((u) => `<label class="pchip" style="--c:${esc(u.color || colorFor(u.id))}"><input type="checkbox" value="${esc(u.id)}" ${pre.includes(u.id) ? "checked" : ""}><span>${esc(u.name)}</span></label>`).join("") || `<span class="sub2">${T("Im Familienplaner sind keine Personen angelegt.")}</span>`}</div>
         <div class="sub2">${T("Die Nachricht wird als Notiz zum Termin übernommen.")}</div>
         <div class="btns"><button class="btn" data-a="close">${T("Abbrechen")}</button><button class="btn p" data-ok>${T("Eintragen")}</button></div>`,
        (dlg) => {
          const allday = dlg.querySelector("[data-allday]");
          const times = dlg.querySelector("[data-times]");
          const sync = () => (times.hidden = allday.checked);
          allday.addEventListener("change", sync);
          sync();
          const st = dlg.querySelector("[data-start]"), en = dlg.querySelector("[data-end]");
          st.addEventListener("change", () => { if (st.value && (!en.value || en.value <= st.value)) en.value = addHour(st.value); });
          dlg.querySelector("[data-ok]").addEventListener("click", async () => {
            const title = dlg.querySelector("[data-title]").value.trim();
            const date = dlg.querySelector("[data-date]").value;
            const users = [...dlg.querySelectorAll(".pchip input:checked")].map((i) => i.value);
            if (!title) { dlg.querySelector("[data-title]").focus(); return; }
            if (!date) { this._error(new Error(T("Bitte ein Datum wählen"))); return; }
            if (!users.length) { this._error(new Error(T("Bitte mindestens eine Person auswählen"))); return; }
            const ev = { title, users, all_day: allday.checked, reminders: cfg.defaults?.reminders || [], location: "", description: m.text };
            if (allday.checked) {
              ev.start = date;
              ev.end = isoDate(new Date(new Date(date + "T12:00").getTime() + 86400000));
            } else {
              const s = st.value || "09:00";
              const e = en.value && en.value > s ? en.value : addHour(s);
              ev.start = `${date}T${s}:00`;
              ev.end = `${date}T${e}:00`;
            }
            try { await this._ws({ type: "familienkalender/create", event: ev }); } catch (e) { return; }
            this._closeLayer();
            this._toast(T("Termin im Familienplaner eingetragen"));
          });
        }
      );
    }

    _forwardDialog(m) {
      const convs = this._client.sortedConversations();
      this._dialog(
        `<h3>${T("Weiterleiten an …")}</h3>
         <div>${convs.map((c) => `<label class="chk"><input type="checkbox" value="${c.id}">${avatar(c.name, c.picture, "c" + c.id, 36, c.is_system)}<span>${esc(c.name)}</span></label>`).join("")}</div>
         <div class="btns"><button class="btn" data-a="close">${T("Abbrechen")}</button><button class="btn p" data-ok disabled>${T("Weiterleiten")}</button></div>`,
        (dlg) => {
          const ok = dlg.querySelector("[data-ok]");
          const sel = () => [...dlg.querySelectorAll("input:checked")].map((i) => Number(i.value));
          dlg.addEventListener("change", () => {
            const n = sel().length;
            ok.disabled = n === 0 || n > 10;
            ok.textContent = n > 10 ? T("Höchstens 10 Chats") : T("Weiterleiten");
          });
          ok.addEventListener("click", async () => {
            const ids = sel();
            this._closeLayer();
            try {
              const r = await this._ws({ type: "ha_chat/forward", message_id: m.id, conversation_ids: ids });
              this._toast(r.count === 1 ? T("Weitergeleitet") : T("An {n} Chats weitergeleitet", { n: r.count }));
            } catch (e) {  }
          });
        }
      );
    }

    async _readInfo(m) {
      let list;
      try { list = await this._ws({ type: "ha_chat/read_info", message_id: m.id }); } catch (e) { return; }
      const c = this._client.convs.get(this._openId);
      const pic = (uid) => c?.members.find((x) => x.user_id === uid)?.picture;
      const read = list.filter((x) => x.read_at !== null).sort((a, b) => (a.read_at || 0) - (b.read_at || 0));
      const unread = list.filter((x) => x.read_at === null);
      const row = (x, right) => `<div class="row" style="min-height:44px">${avatar(x.name, pic(x.user_id), x.user_id, 32)}<span style="flex:1">${esc(x.name)}</span><span class="time">${esc(right)}</span></div>`;
      this._dialog(
        `<h3>${T("Nachrichteninfo")}</h3>
         <div style="font-size:13px;color:var(--hc-sub)">${T("Gesendet")} ${esc(fmtDateTime(m.created_at))}</div>
         <b style="font-weight:500">${T("Gelesen ({n})", { n: read.length })}</b>
         ${read.map((x) => row(x, x.read_at ? fmtDateTime(x.read_at) : T("gelesen"))).join("") || `<div class="time">${T("Noch von niemandem")}</div>`}
         ${unread.length ? `<b style="font-weight:500">${T("Noch nicht gelesen ({n})", { n: unread.length })}</b>${unread.map((x) => row(x, "")).join("")}` : ""}
         <div class="btns"><button class="btn" data-a="close">${T("Schließen")}</button></div>`
      );
    }

    _mediaPanel(convId) {
      const c = this._client.convs.get(convId);
      if (!c) return;
      this.$layer.innerHTML = `<div class="sp" role="dialog" aria-modal="true" aria-label="${T("Medien, Dateien & Links")}">
        <div class="bar2"><button class="ib" data-a="close" aria-label="${T("Schließen")}">${icon("back")}</button>
          <span class="ctitle"><span class="n">${esc(c.name)}</span><span class="s">${T("Medien, Dateien & Links")}</span></span></div>
        <div class="scope"><button class="chipb on" data-kind="media">${T("Medien")}</button><button class="chipb" data-kind="files">${T("Dateien")}</button><button class="chipb" data-kind="links">${T("Links")}</button></div>
        <div class="res"></div></div>`;
      const sp = this.$layer.firstElementChild;
      const res = sp.querySelector(".res");
      sp.querySelector('[data-a="close"]').focus();
      let kind = "media", items = [], done = false, loading = false;
      const draw = () => {
        if (!items.length) {
          res.innerHTML = `<div class="note">${loading ? T("Lade …") : T({ media: "Noch keine Fotos oder Videos", files: "Noch keine Dateien", links: "Noch keine Links" }[kind])}</div>`;
          return;
        }
        let html;
        if (kind === "media") {
          html = `<div class="grid">${items.map((m) => m.attachment.mime.startsWith("image/") && mediaKind(m.attachment.mime) === "image"
            ? `<button data-src="${esc(m.attachment.url)}" aria-label="${esc(m.attachment.filename)}"><img src="${esc(m.attachment.url)}" alt="" loading="lazy"></button>`
            : `<button data-jump="${m.id}" aria-label="${T("Video")} ${esc(m.attachment.filename)}">${icon("play", 32)}</button>`).join("")}</div>`;
        } else if (kind === "files") {
          html = items.map((m) => `<button class="hit" data-jump="${m.id}">${icon("file", 28)}<span class="txt"><span class="row"><span class="name">${esc(m.attachment.filename)}</span><span class="time">${esc(fmtDateTime(m.created_at))}</span></span><span class="snip">${esc(m.sender_name)} · ${fmtSize(m.attachment.size)}</span></span></button>`).join("");
        } else {
          html = items.map((m) => {
            const url = (m.text.match(/https?:\/\/[^\s<]+/) || [""])[0];
            return `<div class="hit"><span style="color:var(--hc-acc)">${icon("link", 24)}</span><span class="txt"><a href="${esc(url)}" target="_blank" rel="noopener noreferrer" style="color:var(--hc-acc);word-break:break-all">${esc(url)}</a><span class="snip">${esc(m.sender_name)} · ${esc(fmtDateTime(m.created_at))} · <button class="chipb" data-jump="${m.id}" style="height:26px">${T("Im Chat zeigen")}</button></span></span></div>`;
          }).join("");
        }
        res.innerHTML = html + (done ? "" : `<div class="note"><button class="btn" data-more>${T("Mehr laden")}</button></div>`);
      };
      const load = async () => {
        if (loading || done) return;
        loading = true;
        draw();
        try {
          const before = items.length ? items[items.length - 1].id : null;
          const got = await this._client.ws({ type: "ha_chat/media", conversation_id: convId, kind, before, limit: 60 });
          items = items.concat(got);
          done = got.length < 60;
        } catch (e) {
          res.innerHTML = `<div class="note">${esc(e?.message || T("Laden fehlgeschlagen"))}</div>`;
          loading = false;
          return;
        }
        loading = false;
        draw();
      };
      sp.addEventListener("click", (e) => {
        const chip = e.target.closest("[data-kind]");
        if (chip) {
          kind = chip.dataset.kind; items = []; done = false;
          sp.querySelectorAll("[data-kind]").forEach((b) => b.classList.toggle("on", b === chip));
          load();
          return;
        }
        if (e.target.closest("[data-more]")) return load();
        const src = e.target.closest("[data-src]")?.dataset.src;
        if (src) return this._viewer(src);
        const jump = e.target.closest("[data-jump]")?.dataset.jump;
        if (jump) { this._closeLayer(); this._openAt(convId, Number(jump)); }
      });
      load();
    }

    _locationFlow() {
      const conv = this._openId;
      if (!conv) return;
      const canGps = window.isSecureContext && !!navigator.geolocation;
      const st = { gps: null, gpsMsg: canGps ? T("wird ermittelt …") : T("nur über HTTPS möglich"), gpsDone: !canGps, app: null, appMsg: T("Standort wird bei der Companion App angefragt …"), appDone: false, started: Date.now() / 1000 };
      this._dialog(
        `<h3>${T("Standort senden")}</h3><div class="locbox"></div>
         <div class="btns"><button class="btn" data-a="close">${T("Abbrechen")}</button><button class="btn p" data-ok disabled>${T("Senden")}</button></div>`,
        (dlg) => {
          dlg.querySelector("[data-ok]").addEventListener("click", async () => {
            const best = pick();
            if (!best) return;
            this._closeLayer();
            this._forceBottom = true;
            try {
              if (!this._client.msgs.get(conv)?.newest) await this._client.loadMessages(conv, true);
              const important = this._important && this._openId === conv;
              await this._ws({ type: "ha_chat/send", conversation_id: conv, text: "", important, location: { lat: best.lat, lon: best.lon, acc: best.acc ?? null, ts: best.ts, source: best.source } });
              if (important) this._setImportant(false);
            } catch (e) {  }
          });
        }
      );
      const dlg = this.$layer.querySelector(".dlg");
      const box = dlg.querySelector(".locbox");
      const ok = dlg.querySelector("[data-ok]");
      const pick = () => {
        if (st.gps && (st.gps.acc ?? 9999) <= 500) return st.gps;
        if (st.app && !st.app.old) return st.app;
        if (st.gps) return st.gps;
        if (st.app && st.gpsDone && st.appDone) return st.app;
        return null;
      };
      const render = () => {
        if (!box.isConnected) return;
        const best = pick();
        const pending = !st.gpsDone || !st.appDone;
        const src = (label, msg, fix) => `<div class="locsrc">${icon("pin", 18)}<span><b>${label}:</b> ${fix ? `±${fix.acc ?? "?"} m, ${T("Stand vor {age}", { age: fmtAge(Date.now() / 1000 - fix.ts) })}` : esc(msg)}</span></div>`;
        let html = src(T("GPS dieses Geräts"), st.gpsMsg, st.gps) + src("Companion App", st.appMsg, st.app);
        if (best) {
          html += `<div>${mapHtml(best, 300, 150)}</div>`;
          if (best.old) html += `<div class="warn">${T("Achtung: Ein aktueller Standort war nicht verfügbar. Das ist der <b>letzte bekannte Standort von vor {age}</b>.", { age: fmtAge(Date.now() / 1000 - best.ts) })}</div>`;
          else if ((best.acc ?? 0) > 500) html += `<div class="warn">${T("Der Standort ist ungenau (±{acc} m).", { acc: best.acc })}</div>`;
          if (pending) html += `<div class="locsrc">${T("Ein genauerer Standort kann noch kommen …")}</div>`;
        } else if (pending) {
          html += `<div class="locsrc">${T("Bitte warten, das kann bis zu 25 Sekunden dauern …")}</div>`;
        } else {
          html += `<div class="warn">${T("<b>Kein Standort verfügbar.</b> Bitte prüfen:<br>• Ist auf dem Handy die Standortermittlung (GPS) eingeschaltet?<br>• Darf die Companion App den Standort verwenden – auch im Hintergrund? (In der App: Einstellungen → Companion App → Sensoren bzw. Standort)<br>• Ist dein Home-Assistant-Benutzer einer Person mit diesem Handy zugeordnet? (Einstellungen → Personen)")}</div>`;
        }
        box.innerHTML = html;
        ok.disabled = !best;
        ok.textContent = best?.old ? T("Trotzdem senden") : T("Senden");
      };
      if (canGps) {
        navigator.geolocation.getCurrentPosition(
          (pos) => { st.gps = { lat: pos.coords.latitude, lon: pos.coords.longitude, acc: Math.round(pos.coords.accuracy), ts: pos.timestamp / 1000, source: "gps" }; st.gpsDone = true; render(); },
          (err) => { st.gpsMsg = err.code === 1 ? T("Zugriff verweigert") : T("nicht verfügbar"); st.gpsDone = true; render(); },
          { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 }
        );
      }
      this._client.ws({ type: "ha_chat/locate", refresh: true }).then((r) => {
        if (r.status === "no_person") st.appMsg = T("Dein Benutzer ist keiner Person zugeordnet");
        else if (r.status === "no_tracker") st.appMsg = T("keine Standortdaten von der App");
        else {
          const f = r.fixes[0];
          const age = r.now - f.ts;
          const fresh = r.fresh && age < 180;
          st.app = { lat: f.lat, lon: f.lon, acc: f.acc != null ? Math.round(f.acc) : null, ts: Date.now() / 1000 - age, source: fresh ? "app" : "app_old", old: !fresh };
          if (!fresh) st.appMsg = r.requested ? T("kein aktueller Standort erhalten") : T("App nicht erreichbar");
        }
      }).catch((e) => { st.appMsg = e?.message || T("Abfrage fehlgeschlagen"); })
        .finally(() => { st.appDone = true; render(); });
      render();
    }
  }

  const THEME_VARS = ["--primary-color", "--accent-color", "--primary-background-color", "--secondary-background-color",
    "--card-background-color", "--ha-card-background", "--primary-text-color", "--secondary-text-color", "--text-primary-color",
    "--divider-color", "--error-color", "--success-color", "--warning-color", "--rgb-primary-color", "--state-icon-color",
    "--ha-card-border-radius", "--paper-font-body1_-_font-family", "--mdc-theme-primary", "--header-height"];

  function copyTheme(from, to) {
    if (!from?.isConnected || !to) return null;
    const cs = getComputedStyle(from);
    for (const v of THEME_VARS) {
      const val = cs.getPropertyValue(v).trim();
      if (val) to.style.setProperty(v, val); else to.style.removeProperty(v);
    }
    to.style.fontFamily = cs.fontFamily;
    const probe = document.createElement("span");
    probe.style.cssText = "position:absolute;visibility:hidden;color:var(--card-background-color,var(--ha-card-background,var(--primary-background-color,#fff)))";
    from.shadowRoot ? from.shadowRoot.appendChild(probe) : from.appendChild(probe);
    const m = getComputedStyle(probe).color.match(/[\d.]+/g);
    probe.remove();
    if (!m) return null;
    const [r, g, b] = m.map(Number);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b < 110;
  }

  function isPhone() {
    const sw = screen.width || 9999, sh = screen.height || 9999;
    return Math.min(sw, sh) < 640 || (window.innerWidth || 9999) < 500 && matchMedia?.("(pointer:coarse)").matches;
  }

  function kbCompact(card, kb, avail) {
    const w = card?._wrap;
    if (!w) return;
    w.classList.toggle("kb", kb);
    w.classList.toggle("kb-s", kb && avail < 420);
    w.classList.toggle("kb-xs", kb && avail < 220);
    const taMax = !kb ? 0 : avail < 330 ? 66 : avail < 480 ? 88 : 140;
    if ((card._taMax || 0) !== taMax) { card._taMax = taMax; card._autosize?.(); }
  }

  function kbOpen(card, state) {
    const vv = window.visualViewport;
    if (!vv) return false;
    const focused = card?.shadowRoot?.activeElement === card?.$ta;
    if (!focused) { state.full = vv.height; return false; }
    const full = Math.max(window.innerHeight || 0, state.full || 0);
    return full - vv.height > 120;
  }

  class HaChatCompactCard extends HTMLElement {
    static getStubConfig() {
      return {};
    }

    static getConfigForm() {
      return {
        schema: [
          { name: "language", selector: { select: { mode: "dropdown", options: LANG_OPTIONS() } } },
          { name: "title", selector: { text: {} } },
          { name: "messages", default: 3, selector: { number: { min: 1, max: 10, mode: "box" } } },
          { name: "navigation_path", selector: { text: {} } },
        ],
        computeLabel: (s) => FORM_LABELS()[s.name],
        computeHelper: (s) => FORM_HELPERS()[s.name],
      };
    }

    setConfig(config) {
      this.config = { messages: 3, ...(config || {}) };
      this._syncLang(this._hass);
    }

    getCardSize() {
      return 6;
    }

    _syncLang(hass) {
      setLang(hass, this.config?.language);
      const prev = this._lang;
      this._lang = I18N.lang;
      if (prev && prev !== I18N.lang && this.$w && this._client) {
        this._sig = null;
        this._render();
        if (this._ready) this._client.reportLanguage(I18N.lang);
      }
    }

    getGridOptions() {
      return { columns: 6, rows: 6, min_columns: 4, min_rows: 4 };
    }

    set hass(hass) {
      this._hass = hass;
      this._syncLang(hass);
      if (this._popupCard) {
        const dark = copyTheme(this, this._popEl);
        if (dark !== null) { this._popupCard._forceDark = dark; }
        this._popupCard.hass = hass;
      }
      if (this.$w) this.$w.classList.toggle("dark", !!hass?.themes?.darkMode);
      if (!this._client) {
        this._client = ChatClient.get(hass);
        this._listener = () => this._render();
        this._client.attach(this._listener);
        this._build();
        this._client.ready.then(() => { this._render(); this._afterReady(); }).catch((e) => {
          this._fatal = e?.code === "unknown_command" ? T("HA Chat ist noch nicht eingerichtet.") : e?.message || String(e);
          this._render();
        });
      } else this._client.hass = hass;
    }

    _afterReady() {
      this._ready = true;
      if (!this.isConnected || !this._client.info?.allowed) return;
      this._client.reportLanguage(I18N.lang);
      if (!this.config.navigation_path) this._client.reportView("compact");
      this._checkDeepLink();
    }

    _checkDeepLink() {
      if (!this._ready || !this.isConnected || this._client.pendingDeepLink() === null) return;
      clearTimeout(this._dlTimer);
      this._dlTimer = setTimeout(async () => {
        if (!this.isConnected || this._client.pendingDeepLink() === null) return;
        const id = this._client.consumeDeepLink();
        if (!this._client.convs.has(id)) await this._client.loadConversations().catch(() => {});
        if (this._client.convs.has(id)) this._openChat(id, true);
      }, 600);
    }

    connectedCallback() {
      LIVE.add(this);
      if (this._client && this._listener) this._client.attach(this._listener);
      if (!this._navHandler) this._navHandler = () => setTimeout(() => this._checkDeepLink(), 60);
      window.addEventListener("location-changed", this._navHandler);
      window.addEventListener("popstate", this._navHandler);
      document.addEventListener("visibilitychange", this._navHandler);
      if (this._ready) this._afterReady();
    }

    disconnectedCallback() {
      LIVE.delete(this);
      this._client?.detach(this._listener);
      window.removeEventListener("location-changed", this._navHandler);
      window.removeEventListener("popstate", this._navHandler);
      document.removeEventListener("visibilitychange", this._navHandler);
      clearTimeout(this._dlTimer);
      this._closePopup();
    }

    _build() {
      const root = this.attachShadow({ mode: "open" });
      root.innerHTML = `<style>${STYLE}
        .cw{display:flex;flex-direction:column;min-height:0;gap:12px;padding:14px}
        .top{display:flex;align-items:center;gap:12px}
        .ic{position:relative;width:44px;height:44px;border-radius:22px;background:var(--hc-soft);color:var(--hc-acc);display:flex;align-items:center;justify-content:center;flex-shrink:0}
        .ic .badge{position:absolute;top:-3px;right:-5px;background:var(--error-color,#c62828);color:#fff}
        .ttl{display:flex;flex-direction:column;flex:1;min-width:0}.ttl b{font-weight:700;font-size:15px}
        .ttl span{font-size:13px;color:var(--hc-sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .obtn{height:36px;padding:0 14px;border:none;border-radius:18px;background:var(--hc-panel);font-size:13px;font-weight:500;flex-shrink:0}
        .box{border-radius:24px;background-color:var(--hc-pat);background-image:radial-gradient(var(--hc-dot) 1.2px,transparent 1.3px);background-size:18px 18px;
          padding:10px 12px;display:flex;flex-direction:column;gap:7px;color:var(--hc-btext)}
        .cname{align-self:center;display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 10px 0 4px;border:none;border-radius:14px;background:var(--hc-day);color:var(--hc-dayt);box-shadow:var(--hc-bsh);font-size:12px;font-weight:600;max-width:100%}
        .cname span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cname em{font-style:normal;color:var(--hc-acc)}
        .lines{display:flex;flex-direction:column;gap:7px}
        .lines .m{max-width:88%}.lines .b{cursor:default;font-size:13px;line-height:1.38;padding:5px 9px}
        .lines .b .tx{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
        .lines .meta{display:inline;margin-left:6px}
        .lines .none{align-self:center;font-size:12.5px;color:var(--hc-bmeta)}
        .qr{display:flex;gap:8px;margin-top:2px}
        .qr input{flex:1;min-width:0;height:40px;border-radius:20px;border:none;padding:0 12px;font:inherit;font-size:14px;background:var(--hc-bin);color:var(--hc-btext);outline:none;box-shadow:var(--hc-bsh)}
        .qr .ib.acc{width:40px;height:40px;border-radius:20px}
        .chips{display:flex;gap:8px;flex-wrap:wrap}
        .chip{height:36px;display:inline-flex;align-items:center;gap:6px;padding:0 12px 0 6px;border:none;border-radius:18px;background:var(--hc-panel);font-size:13px;max-width:100%}
        .chip span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.chip b{color:var(--hc-acc)}
        .chip.all{padding:0 14px}
        @media (pointer:coarse){.qr input{font-size:16px}}
      </style><ha-card><div class="wrap cw"></div></ha-card>`;
      this.$w = root.querySelector(".cw");
      this.$w.classList.toggle("dark", !!this._hass?.themes?.darkMode);
      root.addEventListener("click", (e) => this._onClick(e));
      root.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && e.target.matches(".qr input")) { e.preventDefault(); this._quickSend(); }
      });
    }

    _focusConv() {
      const list = this._client.sortedConversations();
      return list.find((c) => c.unread) || list[0] || null;
    }

    _render() {
      if (!this.$w) return;
      if (this._fatal || (this._client.info && !this._client.info.allowed)) {
        this.$w.innerHTML = `<div class="info">${esc(this._fatal || T("Du bist für den Chat nicht freigeschaltet."))}</div>`;
        return;
      }
      if (!this._client.info) return;
      const list = this._client.sortedConversations();
      const unread = this._client.totalUnread();
      const unreadChats = list.filter((c) => c.unread).length;
      const fc = this._focusConv();
      if (fc && !this._client.msgs.has(fc.id) && this._loading !== fc.id) {
        this._loading = fc.id;
        this._client.loadMessages(fc.id).catch(() => {}).finally(() => (this._loading = null));
      }
      const fst = fc ? this._client.msgs.get(fc.id) : null;
      const msgs = !fc ? [] : fst?.newest
        ? fst.list.filter((m) => !m.deleted).slice(-this.config.messages)
        : (fc.last_message && !fc.last_message.deleted ? [fc.last_message] : []);
      const me = this._client.info.me;
      const keepVal = this.$w.querySelector(".qr input")?.value || "";
      const hadFocus = this.shadowRoot.activeElement?.matches?.(".qr input");
      const chips = list.filter((c) => c !== fc).slice(0, 2);
      const sig = JSON.stringify([unread, fc && [fc.id, fc.name, fc.unread, fc.picture], msgs.map((m) => [m.id, m.text, m.edited_at]), chips.map((c) => [c.id, c.name, c.unread, c.picture]), this.config.title, list.filter((c) => c.unread).map((c) => c.name)]);
      if (sig === this._sig) return;
      this._sig = sig;
      const unreadNames = list.filter((c) => c.unread).map((c) => c.name).slice(0, 3).join(", ");
      const line = (m) => {
        const out = m.sender_id === me;
        const who = out ? "" : `<b class="sn" style="--c:${m.sender_id === SYSTEM ? "#e65100" : colorFor(m.sender_id)};display:inline">${esc(senderName(m))}</b> `;
        return `<div class="m ${out ? "out" : "in"}"><div class="b"><span class="tx">${who}${esc(preview(m))}<span class="meta">${fmtTime(m.created_at)}</span></span></div></div>`;
      };
      this.$w.innerHTML = `
        <div class="top"><span class="ic">${icon("chat", 22)}${unread ? `<span class="badge">${unread}</span>` : ""}</span>
          <span class="ttl"><b>${esc(this.config.title || T("Chat"))}</b><span>${unread ? `${T("{n} ungelesen", { n: unread })} · ${esc(unreadNames)}` : T("Keine neuen Nachrichten")}</span></span>
          <button class="obtn" data-a="openall">${T("Öffnen")}</button></div>
        ${fc ? `<div class="box">
          <button class="cname" data-a="openc" data-id="${fc.id}" aria-label="${esc(T("Chat {name} öffnen", { name: fc.name }))}">${avatar(fc.name, fc.picture, "c" + fc.id, 22, fc.is_system, true)}<span>${esc(fc.name)}</span>${fc.unread ? `<em>${T("{n} neu", { n: fc.unread })}</em>` : ""}</button>
          <div class="lines">${msgs.length ? msgs.map(line).join("") : `<div class="none">${T("Noch keine Nachrichten")}</div>`}</div>
          <div class="qr"><input type="text" placeholder="${esc(T("Antwort an {name} …", { name: fc.name }))}" aria-label="${esc(T("Schnell antworten an {name}", { name: fc.name }))}"><button class="ib acc" data-a="qsend" aria-label="${T("Senden")}">${icon("send", 18)}</button></div>
        </div>` : `<div class="info">${T("Noch keine Chats.")}</div>`}
        <div class="chips">${chips.map((c) => `<button class="chip" data-a="openc" data-id="${c.id}">${avatar(c.name, c.picture, "c" + c.id, 24, c.is_system, true)}<span>${esc(c.name)}</span>${c.unread ? `<b>${c.unread}</b>` : ""}</button>`).join("")}<button class="chip all" data-a="openall">${T("Alle")}</button></div>`;
      const inp = this.$w.querySelector(".qr input");
      if (inp) {
        inp.value = keepVal;
        if (hadFocus) inp.focus();
      }
      this._fcId = fc?.id;
    }

    async _quickSend() {
      const inp = this.$w.querySelector(".qr input");
      const text = inp?.value.trim();
      if (!text || !this._fcId) return;
      inp.value = "";
      try {
        await this._client.ws({ type: "ha_chat/send", conversation_id: this._fcId, text });
        await this._client.ws({ type: "ha_chat/read", conversation_id: this._fcId }).catch(() => {});
      } catch (e) {
        inp.value = text;
      }
    }

    _onClick(e) {
      const el = e.target.closest("[data-a]");
      if (!el) return;
      const a = el.dataset.a;
      if (a === "qsend") return this._quickSend();
      if (a === "openall") return this._openChat(null);
      if (a === "openc") return this._openChat(Number(el.dataset.id));
    }

    _openChat(convId, popup = false) {
      if (this.config.navigation_path && !popup) {
        const p = this.config.navigation_path;
        navigate(convId ? `${p}${p.includes("?") ? "&" : "?"}ha_chat=${convId}` : p);
        return;
      }
      this._closePopup();
      const phone = isPhone() || Math.min(window.innerWidth, screen.width || window.innerWidth) < 640;
      const pop = document.createElement("div");
      pop.style.cssText = phone
        ? "position:fixed;inset:0;z-index:9999;background:var(--card-background-color,#fff);display:flex;flex-direction:column;box-sizing:border-box;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)"
        : "position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;padding:12px;box-sizing:border-box";
      const pw = document.createElement("div");
      pw.style.cssText = phone
        ? "flex:1;min-height:0;width:100%;display:flex;flex-direction:column;background:var(--card-background-color,#fff);color:var(--primary-text-color,#212121)"
        : "width:min(1000px,100%);height:min(88vh,900px);display:flex;flex-direction:column;border-radius:26px;overflow:hidden;background:var(--card-background-color,#fff);color:var(--primary-text-color,#212121)";
      const bar = document.createElement("div");
      bar.style.cssText = "display:flex;align-items:center;justify-content:flex-end;padding:2px 6px;flex-shrink:0" + (phone ? "" : ";border-bottom:1px solid var(--divider-color,#e0e0e0)");
      if (phone) {
        this._bodyOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
      }
      const x = document.createElement("button");
      x.setAttribute("aria-label", T("Chat schließen"));
      x.innerHTML = icon("close");
      x.style.cssText = "width:44px;height:44px;border-radius:22px;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;background:transparent;color:inherit";
      x.addEventListener("click", () => this._closePopup());
      bar.appendChild(x);
      this._popBar = bar;
      const card = document.createElement("ha-chat-card");
      card.setConfig({ height: "100%", open_conversation: convId, _popup: true, ...(this.config.language ? { language: this.config.language } : {}) });
      const dark = copyTheme(this, pop);
      if (dark !== null) card._forceDark = dark;
      card.style.cssText = "flex:1;min-height:0";
      card.hass = this._hass;
      pw.append(bar, card);
      pop.appendChild(pw);
      pop.addEventListener("click", (ev) => { if (ev.target === pop) this._closePopup(); });
      this._escHandler = (ev) => { if (ev.key === "Escape") this._closePopup(); };
      document.addEventListener("keydown", this._escHandler);
      document.body.appendChild(pop);
      this._popEl = pop;
      this._popupCard = card;
      if (phone) {
        this._popVV = () => this._fitPopup();
        window.visualViewport?.addEventListener("resize", this._popVV);
        window.visualViewport?.addEventListener("scroll", this._popVV);
        window.addEventListener("resize", this._popVV);
        card.addEventListener("focusin", () => setTimeout(this._popVV, 50));
        card.addEventListener("focusout", () => setTimeout(this._popVV, 80));
        try { history.pushState({ ...(history.state || {}), haChatPopup: true }, ""); this._popHist = true; } catch (e) { this._popHist = false; }
        this._popState = () => { if (this._popEl) { this._popHist = false; this._closePopup(); } };
        window.addEventListener("popstate", this._popState);
        this._fitPopup();
      }
    }

    _fitPopup() {
      const pop = this._popEl, card = this._popupCard, vv = window.visualViewport;
      if (!pop || !card || !vv) return;
      this._popKb ||= {};
      const kb = kbOpen(card, this._popKb);
      const box = card.$msgs;
      const atBottom = box && box.scrollHeight - box.scrollTop - box.clientHeight < 80;
      if (kb) {
        pop.style.inset = "auto";
        Object.assign(pop.style, { left: vv.offsetLeft + "px", top: vv.offsetTop + "px", width: vv.width + "px", height: vv.height + "px" });
        pop.style.padding = "env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) 0px env(safe-area-inset-left,0px)";
      } else {
        Object.assign(pop.style, { width: "", height: "" });
        pop.style.padding = "env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)";
        pop.style.inset = "0";
      }
      if (this._popBar) this._popBar.style.display = kb ? "none" : "flex";
      kbCompact(card, kb, kb ? vv.height : 9999);
      if (atBottom && box) requestAnimationFrame(() => { box.scrollTop = box.scrollHeight; });
    }

    _closePopup() {
      if (this._popVV) {
        window.visualViewport?.removeEventListener("resize", this._popVV);
        window.visualViewport?.removeEventListener("scroll", this._popVV);
        window.removeEventListener("resize", this._popVV);
        this._popVV = null;
      }
      if (this._popState) { window.removeEventListener("popstate", this._popState); this._popState = null; }
      if (this._popHist) { this._popHist = false; if (history.state?.haChatPopup) history.back(); }
      if (this._popEl && this._bodyOverflow !== undefined) {
        document.body.style.overflow = this._bodyOverflow;
        this._bodyOverflow = undefined;
      }
      this._popEl?.remove();
      this._popEl = null;
      this._popupCard = null;
      if (this._escHandler) document.removeEventListener("keydown", this._escHandler);
      this._escHandler = null;
    }
  }

  class HaChatFullCard extends HTMLElement {
    static getStubConfig() {
      return {};
    }

    static getConfigForm() {
      return {
        schema: [
          { name: "language", selector: { select: { mode: "dropdown", options: LANG_OPTIONS() } } },
          { name: "height", selector: { text: {} } },
        ],
        computeLabel: (s) => FORM_LABELS()[s.name],
        computeHelper: (s) => FORM_HELPERS()[s.name],
      };
    }

    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this._kbState = {};
      this._tick = () => this._check();
      this._fitH = () => this._fitOverlay();
    }

    setConfig(config) {
      this.config = { ...(config || {}) };
      if (this._card) this._card.setConfig(this._innerConfig());
    }

    getCardSize() {
      return 12;
    }

    getGridOptions() {
      return { columns: 12, rows: 12, min_columns: 6, min_rows: 6 };
    }

    set hass(hass) {
      this._hass = hass;
      if (this._card) { if (this._ov) this._theme(); this._card.hass = hass; }
      else if (this.isConnected) this._check();
    }

    connectedCallback() {
      LIVE.add(this);
      this._path = location.pathname;
      this._check();
      clearInterval(this._timer);
      this._timer = setInterval(this._tick, 400);
      window.addEventListener("resize", this._tick);
      window.addEventListener("location-changed", this._tick);
      window.addEventListener("popstate", this._tick);
      window.visualViewport?.addEventListener("resize", this._fitH);
      window.visualViewport?.addEventListener("scroll", this._fitH);
    }

    disconnectedCallback() {
      LIVE.delete(this);
      clearInterval(this._timer);
      this._timer = null;
      window.removeEventListener("resize", this._tick);
      window.removeEventListener("location-changed", this._tick);
      window.removeEventListener("popstate", this._tick);
      window.visualViewport?.removeEventListener("resize", this._fitH);
      window.visualViewport?.removeEventListener("scroll", this._fitH);
      this._removeOverlay();
    }

    _innerConfig() {
      const c = { ...(this.config?.language ? { language: this.config.language } : {}) };
      if (this._ov) return { ...c, height: "100%", _overlay: true };
      return { ...c, height: this.config?.height || "600px" };
    }

    _inEditor() {
      if (this.preview === true || this.editMode === true) return true;
      if (/[?&]edit=1(&|$)/.test(location.search)) return true;
      let el = this;
      for (let i = 0; i < 60 && el; i++) {
        const tag = el.tagName || "";
        if (/^HUI-(CARD-PREVIEW|CARD-PICKER|DIALOG|CARD-ELEMENT-EDITOR|SECTION-EDIT)/.test(tag) || el.hasAttribute?.("preview")) return true;
        el = el.assignedSlot || el.parentElement || el.getRootNode?.().host;
      }
      return false;
    }

    _wantOverlay() {
      if (!this.isConnected) return false;
      if (!isPhone() || this._inEditor()) return false;
      if (location.pathname !== this._path) return false;
      if (document.visibilityState === "hidden") return !!this._ov;
      return this.getClientRects().length > 0;
    }

    _check() {
      if (!this._hass) return;
      const want = this._wantOverlay();
      if (want !== this._ov || !this._card) this._mount(want);
      else if (want) this._fitOverlay();
    }

    _mount(want) {
      this._ov = want;
      if (!this._card) this._card = document.createElement("ha-chat-card");
      const card = this._card;
      card.setConfig(this._innerConfig());
      if (want) this._theme();
      card.hass = this._hass;
      if (want) {
        if (!this._pop) {
          const pop = document.createElement("div");
          pop.className = "ha-chat-fullscreen";
          pop.style.cssText = "position:fixed;left:0;right:0;bottom:0;top:0;z-index:3;display:flex;flex-direction:column;box-sizing:border-box;"
            + "background:var(--primary-background-color,#fafafa);padding:0 env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)";
          pop.addEventListener("focusin", () => { setTimeout(this._fitH, 50); setTimeout(this._fitH, 350); });
          pop.addEventListener("focusout", () => setTimeout(this._fitH, 80));
          this._pop = pop;
          this._theme();
        }
        card.style.cssText = "flex:1;min-height:0;display:block";
        this._pop.appendChild(card);
        if (!this._pop.isConnected) document.body.appendChild(this._pop);
        this.shadowRoot.innerHTML = "";
        this.style.display = "block";
        this.style.minHeight = "1px";
        this._fitOverlay();
      } else {
        this._removeOverlay();
        card.style.cssText = "";
        this.style.minHeight = "";
        if (this.isConnected && card.parentNode !== this.shadowRoot) this.shadowRoot.appendChild(card);
      }
    }

    _theme() {
      if (!this._pop) return;
      const dark = copyTheme(this, this._pop);
      if (this._card) {
        this._card._forceDark = dark ?? undefined;
        this._card._wrap?.classList.toggle("dark", dark ?? !!this._hass?.themes?.darkMode);
      }
    }

    _removeOverlay() {
      if (this._pop) {
        this._pop.remove();
        this._pop = null;
        if (this._card?.parentNode && !this.shadowRoot.contains(this._card)) this._card.remove();
        this._ov = false;
      }
    }

    _fitOverlay() {
      const pop = this._pop, card = this._card, vv = window.visualViewport;
      if (!pop || !card || !this._ov) return;
      const kb = vv ? kbOpen(card, this._kbState) : false;
      const box = card.$msgs;
      const atBottom = box && box.scrollHeight - box.scrollTop - box.clientHeight < 80;
      if (kb) {
        pop.style.bottom = "auto";
        Object.assign(pop.style, { top: vv.offsetTop + "px", left: vv.offsetLeft + "px", width: vv.width + "px", height: vv.height + "px", zIndex: "6" });
        pop.style.padding = "env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) 0px env(safe-area-inset-left,0px)";
      } else {
        if (!(window.scrollY > 4)) {
          const t = this.getBoundingClientRect().top;
          const header = parseFloat(getComputedStyle(this).getPropertyValue("--header-height")) || 56;
          this._top = t >= 0 && t < (window.innerHeight || 800) * 0.5 ? Math.round(t) : header;
        }
        const top = this._top ?? 0;
        Object.assign(pop.style, { top: top + "px", left: "0px", width: "", height: "", bottom: "0px", zIndex: "3" });
        pop.style.padding = (top < 1 ? "env(safe-area-inset-top,0px)" : "0px") + " env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)";
      }
      kbCompact(card, kb, kb ? vv.height : 9999);
      if (atBottom && box) requestAnimationFrame(() => { box.scrollTop = box.scrollHeight; });
    }
  }

  customElements.define("ha-chat-card", HaChatCard);
  customElements.define("ha-chat-compact-card", HaChatCompactCard);
  customElements.define("ha-chat-full-card", HaChatFullCard);
  routeDeepLink();
  window.customCards = window.customCards || [];
  window.customCards.push(
    { type: "ha-chat-card", name: "HA Chat", description: T("Privater Chat für berechtigte Benutzer (WhatsApp-ähnlich)."), preview: false },
    { type: "ha-chat-compact-card", name: "HA Chat – " + T("Kompakt"), description: T("Ungelesene Nachrichten, letzte Nachrichten und Schnellantwort."), preview: false },
    { type: "ha-chat-full-card", name: "HA Chat – " + T("Vollbild"), description: T("Chat im Vollbild auf dem Handy – die Leiste von Home Assistant bleibt bedienbar. Am besten allein auf einem eigenen Tab."), preview: false }
  );
  console.info(`%c HA-CHAT %c ${VERSION} `, "background:#0277bd;color:#fff;padding:2px 4px;border-radius:3px 0 0 3px", "background:#e1f5fe;color:#01579b;padding:2px 4px;border-radius:0 3px 3px 0");
})();
