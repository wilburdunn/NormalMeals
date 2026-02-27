PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS ingredients (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  aisle TEXT NOT NULL DEFAULT "",
  shelf_life_days INTEGER,
  is_staple_default INTEGER NOT NULL DEFAULT 0 CHECK (is_staple_default IN (0, 1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS ingredient_aliases (
  id TEXT PRIMARY KEY,
  ingredient_id TEXT NOT NULL,
  alias TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (ingredient_id) REFERENCES ingredients(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS units (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  label TEXT NOT NULL,
  dimension TEXT NOT NULL CHECK (dimension IN ("count", "mass", "volume", "package", "length", "other")),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS unit_conversions (
  id TEXT PRIMARY KEY,
  from_unit_id TEXT NOT NULL,
  to_unit_id TEXT NOT NULL,
  ingredient_id TEXT,
  factor REAL NOT NULL CHECK (factor > 0),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CHECK (from_unit_id <> to_unit_id),
  FOREIGN KEY (from_unit_id) REFERENCES units(id) ON DELETE RESTRICT,
  FOREIGN KEY (to_unit_id) REFERENCES units(id) ON DELETE RESTRICT,
  FOREIGN KEY (ingredient_id) REFERENCES ingredients(id) ON DELETE CASCADE
);

CREATE UNIQUE INDEX IF NOT EXISTS ux_unit_conversions_global
  ON unit_conversions(from_unit_id, to_unit_id)
  WHERE ingredient_id IS NULL;

CREATE UNIQUE INDEX IF NOT EXISTS ux_unit_conversions_ingredient
  ON unit_conversions(from_unit_id, to_unit_id, ingredient_id)
  WHERE ingredient_id IS NOT NULL;

CREATE TABLE IF NOT EXISTS meal_categories (
  id TEXT PRIMARY KEY,
  meal_type TEXT NOT NULL CHECK (meal_type IN ("breakfast", "lunch", "dinner")),
  label TEXT NOT NULL,
  owner_user_id TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (owner_user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE UNIQUE INDEX IF NOT EXISTS ux_meal_categories_global
  ON meal_categories(meal_type, label)
  WHERE owner_user_id IS NULL;

CREATE UNIQUE INDEX IF NOT EXISTS ux_meal_categories_user
  ON meal_categories(owner_user_id, meal_type, label)
  WHERE owner_user_id IS NOT NULL;

CREATE TABLE IF NOT EXISTS recipes (
  id TEXT PRIMARY KEY,
  owner_user_id TEXT,
  source_type TEXT NOT NULL CHECK (source_type IN ("base", "user")),
  base_recipe_id TEXT,
  name TEXT NOT NULL,
  meal_type TEXT NOT NULL CHECK (meal_type IN ("breakfast", "lunch", "dinner")),
  category_id TEXT NOT NULL,
  is_active INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0, 1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CHECK (
    (source_type = "base" AND owner_user_id IS NULL AND base_recipe_id IS NULL)
    OR
    (source_type = "user" AND owner_user_id IS NOT NULL)
  ),
  FOREIGN KEY (owner_user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (base_recipe_id) REFERENCES recipes(id) ON DELETE SET NULL,
  FOREIGN KEY (category_id) REFERENCES meal_categories(id) ON DELETE RESTRICT
);

CREATE UNIQUE INDEX IF NOT EXISTS ux_recipes_global_name
  ON recipes(meal_type, name)
  WHERE owner_user_id IS NULL AND is_active = 1;

CREATE UNIQUE INDEX IF NOT EXISTS ux_recipes_user_name
  ON recipes(owner_user_id, meal_type, name)
  WHERE owner_user_id IS NOT NULL AND is_active = 1;

CREATE TABLE IF NOT EXISTS recipe_ingredients (
  id TEXT PRIMARY KEY,
  recipe_id TEXT NOT NULL,
  ingredient_id TEXT NOT NULL,
  qty REAL NOT NULL DEFAULT 0 CHECK (qty >= 0),
  unit_id TEXT,
  mode TEXT NOT NULL CHECK (mode IN ("exact", "to_taste", "as_needed", "optional")),
  is_staple INTEGER NOT NULL DEFAULT 0 CHECK (is_staple IN (0, 1)),
  position INTEGER NOT NULL DEFAULT 0 CHECK (position >= 0),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CHECK (
    (mode = "exact" AND qty > 0 AND unit_id IS NOT NULL)
    OR
    (mode <> "exact")
  ),
  FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
  FOREIGN KEY (ingredient_id) REFERENCES ingredients(id) ON DELETE RESTRICT,
  FOREIGN KEY (unit_id) REFERENCES units(id) ON DELETE RESTRICT
);

CREATE INDEX IF NOT EXISTS ix_recipe_ingredients_recipe
  ON recipe_ingredients(recipe_id, position);

CREATE TABLE IF NOT EXISTS user_meal_library (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  recipe_id TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ("included", "hidden", "archived")),
  pinned_rank INTEGER CHECK (pinned_rank IS NULL OR pinned_rank >= 0),
  last_used_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (user_id, recipe_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS ix_user_meal_library_status
  ON user_meal_library(user_id, status);

CREATE TABLE IF NOT EXISTS meal_plans (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  week_start_date TEXT NOT NULL,
  start_day TEXT NOT NULL CHECK (start_day IN ("Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday")),
  season TEXT NOT NULL CHECK (season IN ("summer", "fall", "winter", "spring")),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (user_id, week_start_date),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS meal_plan_slots (
  id TEXT PRIMARY KEY,
  meal_plan_id TEXT NOT NULL,
  day_index INTEGER NOT NULL CHECK (day_index BETWEEN 0 AND 6),
  meal_type TEXT NOT NULL CHECK (meal_type IN ("breakfast", "lunch", "dinner")),
  category_id TEXT NOT NULL,
  recipe_id TEXT,
  not_required INTEGER NOT NULL DEFAULT 0 CHECK (not_required IN (0, 1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (meal_plan_id, day_index, meal_type),
  FOREIGN KEY (meal_plan_id) REFERENCES meal_plans(id) ON DELETE CASCADE,
  FOREIGN KEY (category_id) REFERENCES meal_categories(id) ON DELETE RESTRICT,
  FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS shopping_lists (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  meal_plan_id TEXT,
  generated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  status TEXT NOT NULL DEFAULT "active" CHECK (status IN ("active", "archived")),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (meal_plan_id) REFERENCES meal_plans(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS ix_shopping_lists_user
  ON shopping_lists(user_id, generated_at DESC);

CREATE TABLE IF NOT EXISTS shopping_list_items (
  id TEXT PRIMARY KEY,
  shopping_list_id TEXT NOT NULL,
  source_slot_id TEXT,
  ingredient_id TEXT NOT NULL,
  qty REAL NOT NULL DEFAULT 0 CHECK (qty >= 0),
  unit_id TEXT,
  mode TEXT NOT NULL CHECK (mode IN ("exact", "to_taste", "as_needed", "optional")),
  is_staple INTEGER NOT NULL DEFAULT 0 CHECK (is_staple IN (0, 1)),
  included INTEGER NOT NULL DEFAULT 1 CHECK (included IN (0, 1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CHECK (
    (mode = "exact" AND qty > 0 AND unit_id IS NOT NULL)
    OR
    (mode <> "exact")
  ),
  FOREIGN KEY (shopping_list_id) REFERENCES shopping_lists(id) ON DELETE CASCADE,
  FOREIGN KEY (source_slot_id) REFERENCES meal_plan_slots(id) ON DELETE SET NULL,
  FOREIGN KEY (ingredient_id) REFERENCES ingredients(id) ON DELETE RESTRICT,
  FOREIGN KEY (unit_id) REFERENCES units(id) ON DELETE RESTRICT
);

CREATE INDEX IF NOT EXISTS ix_shopping_list_items_list
  ON shopping_list_items(shopping_list_id, included DESC, ingredient_id);

CREATE TABLE IF NOT EXISTS pantry_transactions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  ingredient_id TEXT NOT NULL,
  delta_qty REAL NOT NULL CHECK (delta_qty <> 0),
  unit_id TEXT NOT NULL,
  event_type TEXT NOT NULL CHECK (event_type IN ("purchase", "consume", "adjustment", "expiry", "import", "suggestion_inference")),
  source_type TEXT NOT NULL CHECK (source_type IN ("shopping_list", "meal_plan", "manual", "system")),
  source_id TEXT,
  event_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  confidence REAL NOT NULL DEFAULT 1 CHECK (confidence >= 0 AND confidence <= 1),
  expires_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (ingredient_id) REFERENCES ingredients(id) ON DELETE RESTRICT,
  FOREIGN KEY (unit_id) REFERENCES units(id) ON DELETE RESTRICT
);

CREATE INDEX IF NOT EXISTS ix_pantry_transactions_user_ingredient
  ON pantry_transactions(user_id, ingredient_id, event_at DESC);

CREATE TABLE IF NOT EXISTS recommendation_events (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  recipe_id TEXT,
  event_type TEXT NOT NULL CHECK (event_type IN ("suggested", "shown", "clicked", "accepted", "rejected", "cooked", "skipped")),
  context_json TEXT NOT NULL DEFAULT "{}",
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS ix_recommendation_events_user
  ON recommendation_events(user_id, created_at DESC);

CREATE VIEW IF NOT EXISTS v_user_pantry_balance AS
SELECT
  user_id,
  ingredient_id,
  unit_id,
  SUM(delta_qty) AS qty,
  MAX(event_at) AS last_event_at
FROM pantry_transactions
GROUP BY user_id, ingredient_id, unit_id;
