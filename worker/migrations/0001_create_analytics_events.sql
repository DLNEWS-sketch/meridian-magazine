CREATE TABLE IF NOT EXISTS analytics_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  occurred_at INTEGER NOT NULL,
  event_date TEXT NOT NULL,
  session_hash TEXT NOT NULL,
  path TEXT NOT NULL,
  referrer TEXT NOT NULL,
  device TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS analytics_events_occurred_at_idx
  ON analytics_events (occurred_at);

CREATE INDEX IF NOT EXISTS analytics_events_date_session_idx
  ON analytics_events (event_date, session_hash);
