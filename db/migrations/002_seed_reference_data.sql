PRAGMA foreign_keys = ON;

INSERT OR IGNORE INTO units (id, code, label, dimension) VALUES
  ("count", "count", "Count", "count"),
  ("cup", "cup", "Cup", "volume"),
  ("tbsp", "tbsp", "Tablespoon", "volume"),
  ("tsp", "tsp", "Teaspoon", "volume"),
  ("ml", "ml", "Milliliter", "volume"),
  ("l", "l", "Liter", "volume"),
  ("g", "g", "Gram", "mass"),
  ("kg", "kg", "Kilogram", "mass"),
  ("lb", "lb", "Pound", "mass"),
  ("oz", "oz", "Ounce", "mass"),
  ("tin", "tin", "Tin", "package"),
  ("can", "can", "Can", "package"),
  ("pack", "pack", "Pack", "package"),
  ("slice", "slice", "Slice", "count"),
  ("clove", "clove", "Clove", "count"),
  ("bunch", "bunch", "Bunch", "count"),
  ("head", "head", "Head", "count"),
  ("stalk", "stalk", "Stalk", "count"),
  ("loaf", "loaf", "Loaf", "count");

INSERT OR IGNORE INTO meal_categories (id, meal_type, label, owner_user_id) VALUES
  ("quick", "breakfast", "Quick Start", NULL),
  ("protein", "breakfast", "Protein-Packed", NULL),
  ("makeahead", "breakfast", "Make-Ahead", NULL),
  ("sweet", "breakfast", "Sweet", NULL),
  ("savory", "breakfast", "Savory", NULL),

  ("salad", "lunch", "Salads & Bowls", NULL),
  ("sandwich", "lunch", "Sandwiches & Wraps", NULL),
  ("soup", "lunch", "Soups", NULL),
  ("leftovers", "lunch", "Leftovers Remix", NULL),
  ("onepot", "lunch", "One-Pot", NULL),

  ("pasta", "dinner", "Pasta", NULL),
  ("stirfry", "dinner", "Stir Fry", NULL),
  ("curry", "dinner", "Curries", NULL),
  ("sheetpan", "dinner", "Sheet Pan", NULL),
  ("grill", "dinner", "Grill", NULL),
  ("stew", "dinner", "Stews", NULL),
  ("tacos", "dinner", "Tacos", NULL),
  ("ricebowl", "dinner", "Rice Bowls", NULL),
  ("seafood", "dinner", "Seafood", NULL),
  ("vegetarian", "dinner", "Vegetarian", NULL);
