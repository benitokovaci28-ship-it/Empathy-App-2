
CREATE TABLE activities (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  category TEXT NOT NULL,
  subcategory TEXT,
  activity_name TEXT NOT NULL,
  activity_details TEXT,
  mood_score INTEGER,
  is_favorited BOOLEAN DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_activities_category ON activities(category);
CREATE INDEX idx_activities_favorited ON activities(is_favorited);
