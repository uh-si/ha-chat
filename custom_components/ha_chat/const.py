
DOMAIN = "ha_chat"
VERSION = "2.5.0"

CONF_USERS = "users"
CONF_RETENTION_DAYS = "retention_days"
CONF_PUSH = "push_enabled"
CONF_DASHBOARD_PATH = "dashboard_path"
CONF_EVENTS = "fire_events"

CONF_PINS = "pins_enabled"
CONF_POLLS = "polls_enabled"
CONF_SCHEDULE = "schedule_enabled"
CONF_REMINDERS = "reminders_enabled"
CONF_FK_CREATE = "calendar_from_message"
CONF_QUIET_ENABLED = "quiet_enabled"
CONF_QUIET_START = "quiet_start"
CONF_QUIET_END = "quiet_end"
CONF_SENSORS = "sensors_enabled"
CONF_SENSOR_TEXT = "sensors_show_text"
CONF_AGENDA_HOME = "agenda_home"
CONF_AGENDA_TIME = "agenda_time"
CONF_AGENDA_CALENDARS = "agenda_calendars"
CONF_AGENDA_PERSONAL = "agenda_personal"
CONF_AGENDA_SKIP_EMPTY = "agenda_skip_empty"
CONF_COMMANDS = "commands"
CONF_ASSIST = "assist_enabled"
CONF_ASSIST_AGENT = "assist_agent"
CONF_QUICK = "quick_replies_enabled"
CONF_BADGE = "app_badge"
MAX_QUICK = 20
MAX_QUICK_LENGTH = 200

DEFAULTS = {
    CONF_PINS: True,
    CONF_POLLS: True,
    CONF_SCHEDULE: True,
    CONF_REMINDERS: True,
    CONF_FK_CREATE: True,
    CONF_QUICK: True,
    CONF_BADGE: True,
    CONF_QUIET_ENABLED: False,
    CONF_QUIET_START: "22:00",
    CONF_QUIET_END: "07:00",
    CONF_SENSORS: True,
    CONF_SENSOR_TEXT: False,
    CONF_AGENDA_HOME: False,
    CONF_AGENDA_TIME: "07:00",
    CONF_AGENDA_CALENDARS: [],
    CONF_AGENDA_PERSONAL: True,
    CONF_AGENDA_SKIP_EMPTY: True,
    CONF_COMMANDS: "",
    CONF_ASSIST: True,
    CONF_ASSIST_AGENT: None,
}

MAX_PINS = 3
MAX_POLL_OPTIONS = 10
MAX_SCHEDULED_PER_USER = 50
FK_DOMAIN = "familienkalender"
SIGNAL_UNREAD = "ha_chat_unread_changed"
SIGNAL_USERS = "ha_chat_users_changed"
EVENT_POLL_VOTE = "ha_chat_poll_vote"
EVENT_POLL_CLOSED = "ha_chat_poll_closed"
EVENT_COMMAND = "ha_chat_command"

EVENT_MESSAGE = "ha_chat_message"
EVENT_BUTTON = "ha_chat_button"
MAX_BUTTONS = 6

DEFAULT_RETENTION_DAYS = 90
DEFAULT_DASHBOARD_PATH = "/lovelace"

STORAGE_DIR = "ha_chat"
DB_FILE = "chat.db"
MEDIA_DIR = "media"

MAX_UPLOAD_BYTES = 100 * 1024 * 1024
MAX_TEXT_LENGTH = 4000
MAX_AVATAR_BYTES = 512 * 1024
MAX_DESCRIPTION = 500

SYSTEM_SENDER = "__system__"
SYSTEM_SENDER_NAME = "Home"
HOUSE_CONVERSATION_NAME = "Home"
PERSONAL_HOME_NAME = "Home – Messages"

CARD_URL = "/ha_chat_static/ha-chat-card.js"
STATIC_URL = "/ha_chat_static"

ACTION_REPLY = "HACHAT_REPLY_"
ACTION_READ = "HACHAT_READ_"
ACTION_BUTTON = "HACHAT_BTN_"

REACTIONS = ["👍", "❤️", "😂", "😮", "😢", "🙏"]
