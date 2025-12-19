
CREATE TABLE user_preferences (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_name TEXT,
  daily_pulse_time TEXT DEFAULT '09:00',
  notifications_enabled BOOLEAN DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO user_preferences (user_name, daily_pulse_time, notifications_enabled) 
VALUES (NULL, '09:00', 1);
