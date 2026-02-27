PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS recipe_seasons (
  recipe_id TEXT NOT NULL,
  season TEXT NOT NULL CHECK (season IN ("summer", "fall", "winter", "spring")),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (recipe_id, season),
  FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS app_user_state (
  user_id TEXT PRIMARY KEY,
  categories_json TEXT NOT NULL DEFAULT "{}",
  user_recipes_json TEXT NOT NULL DEFAULT "[]",
  hidden_recipe_ids_json TEXT NOT NULL DEFAULT "[]",
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
