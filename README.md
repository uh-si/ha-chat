# HA Chat

[![Downloads](https://img.shields.io/github/downloads/uh-si/ha-chat/total?label=Downloads&color=0288d1)](https://github.com/uh-si/ha-chat/releases) [![Version](https://img.shields.io/github/v/release/uh-si/ha-chat?label=Version&color=43a047)](https://github.com/uh-si/ha-chat/releases/latest)

[![Buy me a coffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-FFDD00?style=for-the-badge&logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/uhsi)

**Ein privater Messenger für Home Assistant – für die Familie auf Handy, Tablet und PC. Komplett lokal, ohne Cloud.**

**[➜ In deinem Home Assistant Marketplace öffnen](https://my.home-assistant.io/redirect/marketplace_repository/?owner=uh-si&repository=ha-chat&category=integration)**

![HA Chat am PC und auf dem Handy – mit angehefteten Nachrichten, Umfragen und der kompakten Kachel](https://raw.githubusercontent.com/uh-si/ha-chat/main/images/overview.png)

*[English](#english) · [Español](#español) · [Français](#français) · [Italiano](#italiano) · [Magyar](#magyar)*

## Funktionen

- **Chats wie im Messenger:** Einzel- und Gruppenchats (mit Bild und Beschreibung) zwischen den Home-Assistant-Benutzern. Anzeigenamen und Profilbilder kommen aus Home Assistant; jeder kann ein eigenes Bild festlegen.
- **Fotos, Dateien und Standort:** über die Büroklammer Kamera, Galerie (mehrere auf einmal, mit Vorschau und automatischem Verkleinern), Ziehen & Ablegen und Einfügen, Dateien und der eigene Standort mit Genauigkeit und Alter.
- **Reaktionen, Antworten, Bearbeiten, Weiterleiten, @Erwähnungen, Emojis, Suche** und eine Medien-Übersicht je Chat.
- **„Gelesen von“**, Online-Status (für jeden abschaltbar) und Entwürfe je Chat.
- **Push-Mitteilungen** über die Companion App (iOS und Android); Tippen öffnet direkt den richtigen Chat. Nachrichten lassen sich **mit höchster Priorität** senden (kommt durch Fokus/„Nicht stören“). Schnelle Folgen werden gebündelt, damit das tägliche Push-Limit nicht erreicht wird. Auf iPhone und iPad zeigt das App-Symbol die Zahl ungelesener Nachrichten.
- **Kanal „Home“ für Automationen:** Home Assistant schreibt in den gemeinsamen Kanal oder in den persönlichen Kanal **„Home – Messages“** eines Benutzers – mit **Antwortknöpfen** (auf Wunsch mit Rückfrage „Sicher?“), die ein Ereignis für Automationen auslösen.
- **Das Haus fragen:** Eine Nachricht mit **@Haus** beantwortet der Sprachassistent von Home Assistant (Assist) direkt im Chat.
- **Eigene Befehle** wie **/licht aus** lösen Automationen aus – sichtbar für alle im Chat, auf Wunsch mit Rückfrage.
- **Chat exportieren** als Seite mit Fotos – zum Aufheben, Drucken oder als PDF.
- **„Für mich löschen“, Verlauf leeren** und automatisches Aufräumen nach einstellbarer Zeit.
- **Speicher-Übersicht für Administratoren** (Datenbank, Medien, Geräte und Push-Erreichbarkeit).
- **Eingabefeld wie in Messenger-Apps:** flaches Eingabefeld mit Papierflieger, darunter eine Symbolleiste für Erwähnen, Emojis, Anhängen (Kamera, Galerie, Datei), Standort, Schnellantworten, Umfrage, „Später senden“ und höchste Priorität.
- **Fürs Handy gemacht:** Der Chat füllt den Bildschirm und berücksichtigt Notch und Wischleiste; beim Tippen bleibt das Eingabefeld direkt über der Tastatur; kein Hineinzoomen in Eingabefelder auf iOS.
- **Sechs Sprachen:** Deutsch, Englisch, Spanisch, Französisch, Italienisch und Ungarisch – jeder sieht die Karte in der Sprache seines Home-Assistant-Profils.
- **Hell- und Dunkelmodus** passend zum Home-Assistant-Design und seiner Akzentfarbe.
- **Kompakte Kachel** mit Zahl der ungelesenen Nachrichten, den neuesten Nachrichten und Schnellantwort.

### Neu in 2.5

- **Büroklammer statt drei Knöpfen:** Kamera, Galerie und Datei liegen jetzt zusammen hinter der Büroklammer – ein Tipp öffnet ein kleines Menü direkt über der Symbolleiste. Die Symbolleiste hat dadurch mehr Platz.
- **Schnellantworten:** Eigene Kurztexte wie „Bin unterwegs“ oder „Essen ist fertig!“ mit einem Tipp senden. Jeder hat eigene Vorlagen (bis zu 20), sie sind auf allen eigenen Geräten gleich. In den Optionen abschaltbar.
- **Zahl am App-Symbol (iPhone/iPad):** Das Symbol der Companion App zeigt die Anzahl ungelesener Nachrichten wie bei einem Messenger; nach dem Lesen wird sie im Hintergrund still angepasst. Stummgeschaltete Chats zählen nicht mit. Android zeigt einen Punkt, solange Mitteilungen anliegen. Damit die Zahl beim Öffnen der App stehen bleibt, in der Companion App unter *Einstellungen → Companion App → Benachrichtigungen* bei *Badge zurücksetzen* den Schalter *Automatisch* ausschalten. In den Optionen abschaltbar.
- **Übersetzungen überarbeitet:** Rechtschreibung und Grammatik in allen sechs Sprachen geprüft und verbessert.

### Neu in 2.4

- **Karte „HA Chat – Vollbild“ für das Handy:** Der Chat liegt über der ganzen Seite, die Leiste von Home Assistant oben bleibt bedienbar (Menü, Tabs, Dialoge) – ganz ohne Zusatzprogramme. Beim Tippen sitzt das Eingabefeld direkt über der Tastatur, der Kopf des Chats oben (iPhone und Android). Beim Tabwechsel verschwindet der Chat sofort; auf Tablet/PC und im Bearbeitungsmodus erscheint die normale Karte.
- Einrichtung: eigene Ansicht (am besten **Panel**) mit nur dieser Karte.
- **Push-Mitteilung öffnet zuverlässig den Chat (2.4.3):** Ein Tipp auf die Mitteilung führt in der Companion App direkt in den passenden Chat – auch wenn du den Chat zuletzt am PC auf einem anderen Dashboard benutzt hast. Die App merkt sich ihre eigene Chat-Seite; landet sie trotzdem auf einer Seite ohne Chat, springt HA Chat selbst zur richtigen Seite.
- **Scrollen korrigiert (2.4.4):** Nach einem Sprung zu einer Nachricht, die es nicht mehr gibt (z. B. „Zur Nachricht“ an einer Erinnerung, deren Nachricht gelöscht wurde), scrollen die Chats wieder richtig – ältere Nachrichten laden an Ort und Stelle, neue Nachrichten halten dich unten.

### Neu in 2.3

- **Neues Eingabefeld:** flach wie in Messenger-Apps, rechts der Papierflieger, darunter eine Symbolleiste – Erwähnen, Emojis, Fotos & Videos, Kamera, Datei, Standort, Umfrage, Später senden und höchste Priorität sind mit einem Tipp erreichbar (statt über die Büroklammer).
- **Tastatur auf dem Handy:** Beim Tippen bleibt das Eingabefeld direkt über der Tastatur, der Kopf des Chats oben. Nach dem Senden bleibt die Tastatur offen.

### Neu in 2.2

- **@Haus:** Beginnt eine Nachricht mit *@Haus*, antwortet Assist im selben Chat – *„@Haus ist die Haustür abgeschlossen?“*, *„@Haus Licht in der Küche aus“*. Assist handelt mit den Rechten der fragenden Person; die Benachrichtigung über die Antwort bekommt nur sie.
- **Eigene Befehle mit „/“:** Der Administrator legt Befehle fest (z. B. *licht aus*, *heizung*, *!garage zu* mit Rückfrage). Jeder Befehl löst das Ereignis `ha_chat_command` aus; eine Automation kann im selben Chat antworten.
- **Chat exportieren:** eine Seite mit allen Nachrichten, die man im Chat sieht – mit verkleinerten Fotos, Antworten und Umfrageergebnissen; über „Teilen“ bzw. „Drucken“ als PDF sichern.
- **Weitere Sprachen:** Spanisch, Französisch, Italienisch und Ungarisch – für Karten, Push-Mitteilungen, Export und die Einstellungen der Integration.
- Der Hinweistext im Eingabefeld ist auch auf schmalen Handys vollständig lesbar.

![Neu in HA Chat 2.2](https://raw.githubusercontent.com/uh-si/ha-chat/main/images/new-in-2.2.png)

### Neu in 2.1

- **Stummschalten** (8 Stunden, 1 Woche, immer) und **Ruhezeiten** (jeder selbst oder Vorgabe des Administrators) – danach kommt **eine Zusammenfassung**; höchste Priorität und eigene Erinnerungen kommen immer durch.
- **Nachrichten anheften** (bis zu drei je Chat, Leiste oben im Chat).
- **Umfragen** – Einzel- oder Mehrfachauswahl, auf Wunsch anonym, mit Ende und Live-Ergebnis; auch aus Automationen.
- **Später senden** und **Erinnere mich** (Erinnerung im eigenen Kanal „Home – Messages“).
- **[Familienplaner](https://github.com/uh-si/familienkalender):** Nachricht **als Termin übernehmen** (Datum und Uhrzeit werden erkannt) und **Tagesübersicht** am Morgen – für alle im Kanal „Home“ und/oder persönlich; die Tagesübersicht funktioniert mit jedem Kalender in Home Assistant.
- **Sensoren** für Dashboards und Automationen (ungelesene Nachrichten je Benutzer und Chat, neueste Nachricht).
- Jede neue Funktion lässt sich in den Optionen der Integration **abschalten**.

![Neu in HA Chat 2.1](https://raw.githubusercontent.com/uh-si/ha-chat/main/images/new-in-2.1.png)

![Dunkles Design, Erinnerungen und kompakte Kachel](https://raw.githubusercontent.com/uh-si/ha-chat/main/images/features.png)

![Auf dem Handy: Chatliste, angeheftete Nachricht und Umfrage](https://raw.githubusercontent.com/uh-si/ha-chat/main/images/phone.png)

## Installation

Voraussetzung ist Home Assistant 2026.3 oder neuer. Ab Home Assistant 2026.11 ist der Marketplace eingebaut.

1. Den Link oben verwenden oder **Einstellungen → Marketplace → Über Link hinzufügen** wählen und `https://github.com/uh-si/ha-chat` eingeben. Dann **Installieren** und Home Assistant neu starten.
2. **Einstellungen → Geräte & Dienste → Integration hinzufügen → HA Chat** und die Benutzer auswählen, die chatten dürfen.
3. Dashboard bearbeiten → **Karte hinzufügen** → **HA Chat** (ganzer Chat), **HA Chat – Kompakt** (Kachel) oder **HA Chat – Vollbild** (fürs Handy, auf einer eigenen Ansicht). Die Karte lädt sich selbst – eine Dashboard-Ressource ist nicht nötig.

Beide Karten lassen sich im grafischen Karten-Editor einstellen. Benutzer, Aufbewahrung, Push und Ereignisse lassen sich später unter **Einstellungen → Geräte & Dienste → HA Chat → Konfigurieren** ändern. Die eingeklappten Abschnitte dort schalten Funktionen ein oder aus und legen Ruhezeiten, Sensoren, Tagesübersicht sowie **Befehle & Assist** fest.

Für Push-Mitteilungen braucht jeder Benutzer die Home Assistant Companion App auf dem Handy, angemeldet mit seinem eigenen Home-Assistant-Benutzer.

Die ausführliche Bedienungsanleitung mit Bildern liegt unter [`docs/Anleitung-HA-Chat.pdf`](docs/Anleitung-HA-Chat.pdf).

### Kartenoptionen (YAML, alle optional)

```yaml
type: custom:ha-chat-card
height: 600px        # Höhe am PC/Tablet; auf dem Handy füllt der Chat den Bildschirm
fit_screen: true     # false = „height“ auch auf dem Handy verwenden
language: de         # optional: de, en, es, fr, it oder hu – sonst die Sprache des Profils
```

```yaml
type: custom:ha-chat-compact-card
title: Chat
messages: 3                     # Anzahl der neuesten Nachrichten
navigation_path: /ha-chat/chat  # dieses Dashboard öffnen statt eines Fensters
language: de                    # optional, wie oben
```

### Sprachen

Die Karten gibt es auf **Deutsch, Englisch, Spanisch, Französisch, Italienisch und Ungarisch**. Jeder Benutzer sieht sie in der Sprache seines Home-Assistant-Profils; andere Sprachen erscheinen auf Englisch. Mit `language:` lässt sich die Sprache festlegen, z. B. auf einem gemeinsamen Wandtablet. Push-Mitteilungen, Systemmeldungen, Fehlermeldungen und der Export folgen der Sprache des jeweiligen Benutzers; die Einstellungen der Integration erscheinen in der Sprache von Home Assistant. Die Nachrichten selbst werden nicht übersetzt.

## Automationen

Nachricht senden (in den Kanal „Home“, einen Chat nach Name oder ID oder in den persönlichen Kanal „Home – Messages“ eines Benutzers):

```yaml
action: ha_chat.send_message
data:
  message: "Die Waschmaschine ist fertig."
  # conversation: Familie   # Chat nach Name oder ID (Standard: „Home“)
  # user: person.anna       # oder: persönlicher Kanal dieses Benutzers (Name, Benutzer-ID oder Person)
  title: Wäsche             # Titel der Push-Mitteilung
  important: false          # true = höchste Priorität
  buttons:
    - title: Erledigt
      action: waesche_fertig
      confirm: Sicher?      # optionale Rückfrage, bevor der Knopf zählt
response_variable: sent     # sent.message_id, sent.conversation_id
```

Ein Knopfdruck löst das Ereignis `ha_chat_button` aus (`message_id`, `conversation_id`, `conversation_name`, `button`, `action`, `index`, `user_id`, `user_name`, `question`). Neue Chat-Nachrichten lösen `ha_chat_message` aus (in den Optionen abschaltbar).

Umfrage starten – die Nachricht ist die Frage:

```yaml
action: ha_chat.send_message
data:
  conversation: Familie
  message: "Was essen wir am Sonntag?"
  poll:
    options: [Pizza, Pasta, Grillen]
    multiple: false
    anonymous: false
    duration: 120           # Minuten bis zum Ende (optional)
```

Stimmen lösen `ha_chat_poll_vote` aus (`message_id`, `question`, `options`, `results`, `voters` und – außer bei anonymen Umfragen – `user_id`/`user_name`). Endet eine Umfrage, enthält `ha_chat_poll_closed` die `results` und die `winners`.

### Eigene Befehle

Unter **Konfigurieren → Befehle & Assist → Befehle** steht ein Befehl pro Zeile, `name = Beschreibung`. Ein `!` davor fragt vor dem Senden nach, Zeilen mit `#` sind Kommentare:

```text
licht aus = Alle Lichter im Haus ausschalten
heizung = Heizung auf Komfort stellen
!garage zu = Garagentor schließen
```

Ein Befehl löst `ha_chat_command` aus (`command`, `arguments` = Rest der Nachricht, `message_id`, `conversation_id`, `conversation_name`, `user_id`, `user_name`). Beispiel mit Antwort im selben Chat:

```yaml
triggers:
  - trigger: event
    event_type: ha_chat_command
    event_data:
      command: licht aus
actions:
  - action: light.turn_off
    target:
      entity_id: all
  - action: ha_chat.send_message
    data:
      conversation: "{{ trigger.event.data.conversation_id }}"
      message: "Alle Lichter sind aus, {{ trigger.event.data.user_name }}."
```

### @Haus (Assist)

Nachrichten, die mit `@Haus` beginnen (auch `@Home`, `@Casa`, `@Maison`, `@Ház`), beantwortet Assist mit den Rechten der fragenden Person. Unter **Befehle & Assist** lässt sich das abschalten oder ein bestimmter Sprachassistent wählen.

### Sensoren

Mit eingeschalteten Sensoren (Standard) bekommt jeder Chat-Benutzer `sensor.ha_chat_ungelesen_<name>` (englische Instanz: `sensor.ha_chat_unread_<name>`) mit der Zahl ungelesener Nachrichten. Attribute: `chats` (ungelesen je Chat), `muted_unread`, `quiet_hours`, `last_sender`, `last_chat`, `last_at` und – nur wenn in den Optionen eingeschaltet, weil Attribute für alle Benutzer sichtbar sind – `last_text`.

```yaml
# Beispiel: Eine Lampe zeigt, dass Anna ungelesene Nachrichten hat
triggers:
  - trigger: numeric_state
    entity_id: sensor.ha_chat_ungelesen_anna
    above: 0
actions:
  - action: light.turn_on
    target:
      entity_id: light.flur
```

## Updates und deine Daten

Updates erscheinen unter **Einstellungen → Updates**. Nach jedem Update **Home Assistant neu starten** (Home Assistant weist unter Einstellungen darauf hin) – erst dann laufen Integration und Karte in der neuen Version. Chats und Medien liegen in Home Assistant unter `/config/ha_chat/` (SQLite-Datenbank und Medienordner) und bleiben bei jedem Update erhalten. Nach einem Update die Companion App einmal ganz schließen, damit die neue Karte geladen wird – die Version steht unten in der Chatliste.

## Deinstallieren

1. **Einstellungen → Geräte & Dienste → HA Chat → Löschen.** Die Chats bleiben in `/config/ha_chat/`; diesen Ordner löschen, wenn sie ebenfalls weg sollen.
2. Im **Marketplace** HA Chat öffnen und **Entfernen** wählen.

## Support

Probleme und Ideen bitte im [Issue-Tracker](https://github.com/uh-si/ha-chat/issues) melden.

Dies ist ein Community-Projekt. Es wird nicht vom Home-Assistant-Projekt erstellt, getestet oder unterstützt.

---

## English

**A private messenger for Home Assistant – for the family on the phone, tablet and PC. Fully local, no cloud.**

**[➜ Open in your Home Assistant Marketplace](https://my.home-assistant.io/redirect/marketplace_repository/?owner=uh-si&repository=ha-chat&category=integration)**

![HA Chat on the PC and on the phone](https://raw.githubusercontent.com/uh-si/ha-chat/main/images/overview-en.png)

### Features

- **Chats like in a messenger app:** direct chats and groups (with picture and description) between Home Assistant users. Display names and profile pictures come from Home Assistant; everyone can set their own picture.
- **Photos, files and location:** via the paper clip: camera, gallery (several at once, with preview and automatic resizing), drag & drop and paste, files, and your current location with accuracy and age.
- **Reactions, replies, editing, forwarding, @mentions, emoji picker, search** and a media overview per chat.
- **Read receipts** ("read by"), online status (can be switched off by everyone) and per-chat drafts.
- **Push notifications** through the Home Assistant Companion app (iOS and Android). Tapping a notification opens the right chat directly. Messages can be sent *with highest priority* (breaks through Focus / Do Not Disturb). Bursts are bundled to stay well below the daily push limit. On iPhone and iPad the app icon shows the number of unread messages.
- **"Home" channel for automations:** Home Assistant writes into a shared channel or into a user's personal **"Home – Messages"** channel – with **answer buttons** (optionally with a confirmation such as "Sure?") that fire an event for your automations.
- **Ask your home:** a message starting with **@Home** is answered by the Home Assistant voice assistant (Assist) right in the chat.
- **Custom commands** such as **/lights off** trigger automations – visible to everyone in the chat, optionally with a confirmation.
- **Export a chat** as a page with photos – to keep, print or save as PDF.
- **"Delete for me", clear history** and automatic clean-up after a configurable number of days.
- **Storage overview for administrators** (database, media, devices and push reachability).
- **Message field like in messenger apps:** a flat input with a paper plane, and a toolbar below for mention, emoji, attach (camera, gallery, file), location, quick replies, poll, send later and highest priority.
- **Made for the phone:** the chat fills the screen, respects the notch and home indicator, keeps the message field right above the keyboard while typing, and does not zoom into input fields on iOS.
- **Six languages:** German, English, Spanish, French, Italian and Hungarian – each user sees the card in the language of their Home Assistant profile.
- **Light and dark mode** – follows your Home Assistant theme and accent colour.
- **Compact tile** with unread count, the latest messages and a quick reply.

### New in 2.5

- **Paper clip instead of three buttons:** camera, gallery and file now sit together behind the paper clip – one tap opens a small menu right above the toolbar, leaving more room in the toolbar.
- **Quick replies:** send your own short texts such as "On my way" or "Food's ready!" with one tap. Everyone has their own templates (up to 20), the same on all of their devices. Can be turned off in the options.
- **Badge on the app icon (iPhone/iPad):** the Companion app icon shows the number of unread messages like a messenger; after reading it is updated silently in the background. Muted chats don't count. Android shows a dot while notifications are present. To keep the number when opening the app, open *Settings → Companion App → Notifications* in the Companion app and turn off *Automatic* under *Reset badge*. Can be turned off in the options.
- **Translations reviewed:** spelling and grammar checked and improved in all six languages.

### New in 2.4

- **"HA Chat – Vollbild" (fullscreen) card for phones:** the chat covers the whole page while the Home Assistant header stays usable (menu, tabs, dialogs) – no add-ons needed. While typing, the message field sits right above the keyboard and the chat header at the top (iPhone and Android). Switching tabs hides the chat immediately; tablets/PCs and edit mode show the regular card.
- Setup: a view of its own (ideally **Panel**) containing only this card.
- **Tapping a notification reliably opens the chat (2.4.3):** in the Companion app a tap leads straight to the right chat – even if you last used the chat on a PC with a different dashboard. The app remembers its own chat page; if it still lands on a page without the chat, HA Chat jumps to the right page by itself.
- **Scrolling fixed (2.4.4):** after jumping to a message that no longer exists (e.g. "Go to message" on a reminder whose message was deleted), scrolling in the chats no longer misbehaves – older messages load in place and new messages keep you at the bottom.

### New in 2.3

- **New message field:** flat like in messenger apps, with the paper plane on the right and a toolbar below – mention, emoji, photos & videos, camera, file, location, poll, send later and highest priority are one tap away (instead of the paperclip menu).
- **Keyboard on the phone:** while typing, the message field stays right above the keyboard and the chat header stays at the top. The keyboard stays open after sending.

### New in 2.2

- **@Home:** start a message with *@Home* and Assist answers in the same chat – *"@Home is the front door locked?"*, *"@Home turn off the kitchen light"*. Assist acts with the rights of the person asking; only they get the notification about the answer.
- **Custom commands with "/":** the administrator defines commands (e.g. *lights off*, *heating*, *!garage close* with confirmation). Each command fires the event `ha_chat_command`; an automation can reply in the same chat.
- **Export a chat:** a page with every message you can see in the chat – with resized photos, replies and poll results; save it as PDF via "Share" or "Print".
- **More languages:** Spanish, French, Italian and Hungarian – for the cards, push notifications, the export and the integration settings.
- The placeholder in the message field is now fully readable on narrow phones too.

### New in 2.1

- **Mute chats** for 8 hours, a week or always – and **quiet hours** (each user's own, or a default set by the admin). After quiet hours you get **one summary**; highest-priority messages and your own reminders always come through.
- **Pin messages:** up to three per chat, shown in a bar at the top.
- **Polls:** single or multiple choice, anonymous if you like, with an optional end time and live results – also from automations.
- **Send later** and **Remind me**.
- **[Family planner](https://github.com/uh-si/familienkalender) integration:** turn a message into a calendar event (date and time are recognised from the text), and get a **daily agenda** every morning. The agenda works with any Home Assistant calendar.
- **Sensors** for dashboards and automations: unread messages per user, per chat, and the latest message.
- Every new feature can be **switched off** in the integration options.

### Installation

Requires Home Assistant 2026.3 or newer. On Home Assistant 2026.11 and newer the Marketplace is built in.

1. Use the link above, or open **Settings → Marketplace**, choose **Add from link** and enter `https://github.com/uh-si/ha-chat`. Then select **Install** and restart Home Assistant.
2. Go to **Settings → Devices & services → Add integration**, choose **HA Chat** and select the users who may use the chat.
3. Edit a dashboard, select **Add card** and search for **HA Chat** (full chat), **HA Chat – Kompakt** (tile) or **HA Chat – Vollbild** (fullscreen for phones, on a view of its own). The card loads itself – no dashboard resource needed.

Both cards can be configured in the visual card editor. Users, message retention, push notifications and events can be changed later under **Settings → Devices & services → HA Chat → Configure**. The collapsible sections there switch features on or off and set quiet hours, sensors, the daily agenda and **Commands & Assist**.

For push notifications each user needs the Home Assistant Companion app on their phone, logged in with their own Home Assistant user. A detailed user guide (German) is in [`docs/Anleitung-HA-Chat.pdf`](docs/Anleitung-HA-Chat.pdf).

#### Card options (YAML, all optional)

```yaml
type: custom:ha-chat-card
height: 600px        # height on PC/tablet; on phones the chat fills the screen
fit_screen: true     # false = keep "height" on phones too
language: en         # optional: de, en, es, fr, it or hu – default is the user's profile language
```

```yaml
type: custom:ha-chat-compact-card
title: Chat
messages: 3                     # number of latest messages shown
navigation_path: /ha-chat/chat  # open this dashboard instead of a pop-up
language: en                    # optional, as above
```

#### Languages

The cards are available in **German, English, Spanish, French, Italian and Hungarian**. Each user sees them in the language set in their Home Assistant profile; any other language is shown in English. Use `language:` to fix the language, e.g. on a shared wall tablet. Push notifications, system messages, errors and the export follow each user's language; the integration settings use the language of Home Assistant. Messages themselves are not translated.

### Automations

Send a message (into the shared "Home" channel, a chat by name or ID, or a user's personal "Home – Messages" channel):

```yaml
action: ha_chat.send_message
data:
  message: "The washing machine is done."
  # conversation: Family    # a chat by name or ID (default: "Home")
  # user: person.anna       # or: personal channel of this user (name, user ID or person)
  title: Laundry            # title of the push notification
  important: false          # true = highest priority
  buttons:
    - title: Done
      action: laundry_done
      confirm: Sure?        # optional confirmation before the press counts
response_variable: sent     # sent.message_id, sent.conversation_id
```

A button press fires `ha_chat_button` (`message_id`, `conversation_id`, `conversation_name`, `button`, `action`, `index`, `user_id`, `user_name`, `question`). New chat messages fire `ha_chat_message` (can be switched off in the options).

Start a poll – the message is the question:

```yaml
action: ha_chat.send_message
data:
  conversation: Family
  message: "What shall we eat on Sunday?"
  poll:
    options: [Pizza, Pasta, Barbecue]
    multiple: false
    anonymous: false
    duration: 120           # minutes until the poll closes (optional)
```

Votes fire `ha_chat_poll_vote` (`message_id`, `question`, `options`, `results`, `voters`, and `user_id`/`user_name` unless the poll is anonymous). When a poll ends, `ha_chat_poll_closed` carries the `results` and the `winners`.

#### Custom commands

Under **Configure → Commands & Assist → Commands**, enter one command per line as `name = description`. A leading `!` asks for confirmation before sending; lines starting with `#` are comments:

```text
lights off = Turn off all lights
heating = Set the heating to comfort
!garage close = Close the garage door
```

A command fires `ha_chat_command` (`command`, `arguments` = rest of the message, `message_id`, `conversation_id`, `conversation_name`, `user_id`, `user_name`). Example with a reply in the same chat:

```yaml
triggers:
  - trigger: event
    event_type: ha_chat_command
    event_data:
      command: lights off
actions:
  - action: light.turn_off
    target:
      entity_id: all
  - action: ha_chat.send_message
    data:
      conversation: "{{ trigger.event.data.conversation_id }}"
      message: "All lights are off, {{ trigger.event.data.user_name }}."
```

#### @Home (Assist)

Messages starting with `@Home` (also `@Haus`, `@Casa`, `@Maison`, `@Ház`) are answered by Assist with the rights of the person asking. Under **Commands & Assist** you can switch this off or pick a specific conversation agent.

#### Sensors

With sensors enabled (default), each chat user gets `sensor.ha_chat_unread_<name>` (on a German instance `sensor.ha_chat_ungelesen_<name>`) with the number of unread messages. Attributes: `chats` (unread per chat), `muted_unread`, `quiet_hours`, `last_sender`, `last_chat`, `last_at` and – only if enabled in the options, because attributes are visible to all users – `last_text`.

### Updates and your data

Updates are offered under **Settings → Updates**. After every update **restart Home Assistant** (Home Assistant shows a notice under Settings) – only then do the integration and the card run the new version. Chats and media are stored in Home Assistant under `/config/ha_chat/` (SQLite database and media folder) and are kept on every update. After an update, close the Companion app completely once so that the new card is loaded – the version is shown at the bottom of the chat list.

### Uninstall

1. **Settings → Devices & services → HA Chat → Delete.** Your chats stay in `/config/ha_chat/`; delete that folder if you want to remove them as well.
2. In the **Marketplace**, open HA Chat and select **Remove**.

### Support

Please report problems and ideas in the [issue tracker](https://github.com/uh-si/ha-chat/issues).

This is a community project. It is not made, tested or supported by the Home Assistant project.

---

## Español

**Un mensajero privado para Home Assistant: para la familia en el móvil, la tableta y el PC. Totalmente local, sin nube.**

- **Chats como en una app de mensajería:** chats individuales y grupos (con foto y descripción) entre los usuarios de Home Assistant.
- **Fotos, archivos y ubicación**, reacciones, respuestas, edición, reenvío, @menciones, emojis, búsqueda y «leído por».
- **Notificaciones push** con la app Companion (iOS y Android), también con **prioridad máxima**.
- **Canal «Home» para automatizaciones** con **botones de respuesta**, encuestas, mensajes fijados, enviar más tarde, recordatorios, silenciar y horas de silencio.
- **Pregunta a tu casa:** los mensajes que empiezan por **@Casa** los responde Assist directamente en el chat.
- **Comandos propios** como **/luces apagar** lanzan automatizaciones; **exportar un chat** como página con fotos (o PDF).
- **Respuestas rápidas** con tus propios textos y **contador de no leídos** en el icono de la app (iPhone/iPad).
- Disponible en **español**, alemán, inglés, francés, italiano y húngaro – según el idioma del perfil de Home Assistant.

Instalación: **Ajustes → Marketplace** (o el enlace de arriba) → *HA Chat* → **Instalar**; después **Ajustes → Dispositivos y servicios → Añadir integración → HA Chat**, y en el panel **Añadir tarjeta → HA Chat**.

---

## Français

**Une messagerie privée pour Home Assistant – pour la famille sur le téléphone, la tablette et le PC. Entièrement locale, sans cloud.**

- **Des discussions comme dans une messagerie :** discussions individuelles et groupes (avec photo et description) entre les utilisateurs de Home Assistant.
- **Photos, fichiers et position**, réactions, réponses, modification, transfert, @mentions, emojis, recherche et « lu par ».
- **Notifications push** via l'application Companion (iOS et Android), aussi en **priorité maximale**.
- **Canal « Home » pour les automatisations** avec **boutons de réponse**, sondages, messages épinglés, envoi différé, rappels, mode silencieux et heures calmes.
- **Interrogez votre maison :** Assist répond aux messages qui commencent par **@Maison** directement dans la discussion.
- **Commandes personnelles** comme **/lumière éteindre** pour déclencher des automatisations ; **exporter une discussion** sous forme de page avec photos (ou PDF).
- **Réponses rapides** avec vos propres textes et **pastille du nombre de messages non lus** sur l'icône de l'app (iPhone/iPad).
- Disponible en **français**, allemand, anglais, espagnol, italien et hongrois – selon la langue du profil Home Assistant.

Installation : **Paramètres → Marketplace** (ou le lien ci-dessus) → *HA Chat* → **Installer** ; ensuite **Paramètres → Appareils et services → Ajouter une intégration → HA Chat**, puis dans le tableau de bord **Ajouter une carte → HA Chat**.

---

## Italiano

**Un messenger privato per Home Assistant – per la famiglia su telefono, tablet e PC. Completamente locale, senza cloud.**

- **Chat come in un'app di messaggistica:** chat singole e gruppi (con immagine e descrizione) tra gli utenti di Home Assistant.
- **Foto, file e posizione**, reazioni, risposte, modifica, inoltro, @menzioni, emoji, ricerca e «letto da».
- **Notifiche push** tramite l'app Companion (iOS e Android), anche con **priorità massima**.
- **Canale «Home» per le automazioni** con **pulsanti di risposta**, sondaggi, messaggi fissati, invio posticipato, promemoria, silenziamento e ore di silenzio.
- **Chiedi alla tua casa:** ai messaggi che iniziano con **@Casa** risponde Assist direttamente nella chat.
- **Comandi personali** come **/luci spegni** avviano automazioni; **esporta una chat** come pagina con foto (o PDF).
- **Risposte rapide** con i tuoi testi e **contatore dei messaggi non letti** sull'icona dell'app (iPhone/iPad).
- Disponibile in **italiano**, tedesco, inglese, spagnolo, francese e ungherese – secondo la lingua del profilo di Home Assistant.

Installazione: **Impostazioni → Marketplace** (o il link in alto) → *HA Chat* → **Installa**; poi **Impostazioni → Dispositivi e servizi → Aggiungi integrazione → HA Chat** e nella dashboard **Aggiungi scheda → HA Chat**.

---

## Magyar

**Privát üzenetküldő a Home Assistanthez – a családnak telefonra, tabletre és PC-re. Teljesen helyi, felhő nélkül.**

- **Csevegés, mint egy üzenetküldő appban:** egyéni és csoportos csevegések (képpel és leírással) a Home Assistant-felhasználók között.
- **Fotók, fájlok és helyzet**, reakciók, válaszok, szerkesztés, továbbítás, @említések, emojik, keresés és „olvasta”.
- **Push-értesítések** a Companion appon keresztül (iOS és Android), **legmagasabb prioritással** is.
- **„Home” csatorna automatizálásokhoz** **válaszgombokkal**, szavazások, kitűzött üzenetek, késleltetett küldés, emlékeztetők, némítás és csendes időszak.
- **Kérdezd az otthonodat:** a **@Ház** kezdetű üzenetekre az Assist válaszol, közvetlenül a csevegésben.
- **Saját parancsok**, például **/lámpa ki**, automatizálásokat indítanak; **csevegés exportálása** fotókat tartalmazó oldalként (vagy PDF-ként).
- **Gyorsválaszok** saját szövegekkel, és az **olvasatlan üzenetek száma** az alkalmazás ikonján (iPhone/iPad).
- Elérhető **magyarul**, németül, angolul, spanyolul, franciául és olaszul – a Home Assistant-profil nyelve szerint.

Telepítés: **Beállítások → Marketplace** (vagy a fenti link) → *HA Chat* → **Telepítés**; utána **Beállítások → Eszközök és szolgáltatások → Integráció hozzáadása → HA Chat**, majd az irányítópulton **Kártya hozzáadása → HA Chat**.

---

## Lizenz / License

[MIT](LICENSE) – © 2026 U. Hartung
