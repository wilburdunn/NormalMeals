const fs = require("node:fs");
const path = require("node:path");
const http = require("node:http");
const { DatabaseSync } = require("node:sqlite");

const ROOT_DIR = __dirname;
const DATA_DIR = path.join(ROOT_DIR, "data");
const DB_PATH = process.env.DB_PATH || path.join(DATA_DIR, "normalmeals.db");
const MIGRATIONS_DIR = path.join(ROOT_DIR, "db", "migrations");
const PORT = Number(process.env.PORT || 3000);

const DEFAULT_USER_ID = "local-prototype-user";
const DEFAULT_USER_EMAIL = "local@normalmeals.app";
const MEAL_TYPES = ["breakfast", "lunch", "dinner"];

const STATIC_FILES = {
  "/": "index.html",
  "/index.html": "index.html",
  "/app.js": "app.js",
  "/styles.css": "styles.css",
};

const CONTENT_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
};

function cloneDefaultCategories() {
  return {
    breakfast: [],
    lunch: [],
    dinner: [],
  };
}

function parseJsonSafe(raw, fallback) {
  try {
    return JSON.parse(raw);
  } catch (error) {
    return fallback;
  }
}

function normalizeCategories(rawCategories, fallbackCategories) {
  const fallback = fallbackCategories || cloneDefaultCategories();
  if (!rawCategories || typeof rawCategories !== "object") {
    return fallback;
  }

  const normalized = {};
  MEAL_TYPES.forEach((type) => {
    const source = Array.isArray(rawCategories[type]) ? rawCategories[type] : [];
    const categories = source
      .map((entry) => {
        const id = String(entry?.id || "").trim();
        const label = String(entry?.label || "").trim();
        if (!id || !label) {
          return null;
        }
        return { id, label };
      })
      .filter(Boolean);
    normalized[type] = categories.length ? categories : fallback[type];
  });
  return normalized;
}

function normalizeHiddenRecipeIds(rawIds) {
  if (!Array.isArray(rawIds)) {
    return [];
  }
  return rawIds
    .map((id) => String(id || "").trim())
    .filter(Boolean)
    .filter((id, index, values) => values.indexOf(id) === index);
}

function normalizeUserRecipes(rawRecipes) {
  if (!Array.isArray(rawRecipes)) {
    return [];
  }
  return rawRecipes.filter((recipe) => recipe && typeof recipe === "object");
}

function ensureDbReady(db) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  db.exec("PRAGMA foreign_keys = ON;");
  db.exec(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      filename TEXT PRIMARY KEY,
      applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  const migrationFiles = fs.readdirSync(MIGRATIONS_DIR).filter((file) => file.endsWith(".sql")).sort();
  const getMigration = db.prepare("SELECT filename FROM schema_migrations WHERE filename = ?");
  const insertMigration = db.prepare("INSERT INTO schema_migrations (filename) VALUES (?)");

  migrationFiles.forEach((filename) => {
    const existing = getMigration.get(filename);
    if (existing) {
      return;
    }
    const sql = fs.readFileSync(path.join(MIGRATIONS_DIR, filename), "utf8");
    db.exec(sql);
    insertMigration.run(filename);
  });

  db.prepare(`
    INSERT INTO users (id, email)
    VALUES (?, ?)
    ON CONFLICT(id) DO UPDATE SET
      email = excluded.email,
      updated_at = CURRENT_TIMESTAMP
  `).run(DEFAULT_USER_ID, DEFAULT_USER_EMAIL);
}

function getBaseCategories(db) {
  const rows = db
    .prepare(`
      SELECT id, meal_type, label
      FROM meal_categories
      WHERE owner_user_id IS NULL
      ORDER BY meal_type, label
    `)
    .all();

  const grouped = cloneDefaultCategories();
  rows.forEach((row) => {
    if (!grouped[row.meal_type]) {
      return;
    }
    grouped[row.meal_type].push({ id: row.id, label: row.label });
  });
  return grouped;
}

function getUserState(db, userId) {
  const fallbackCategories = getBaseCategories(db);
  const row = db
    .prepare(`
      SELECT categories_json, user_recipes_json, hidden_recipe_ids_json
      FROM app_user_state
      WHERE user_id = ?
    `)
    .get(userId);

  if (!row) {
    return {
      categories: fallbackCategories,
      userRecipes: [],
      hiddenRecipeIds: [],
    };
  }

  const categories = normalizeCategories(parseJsonSafe(row.categories_json, {}), fallbackCategories);
  const userRecipes = normalizeUserRecipes(parseJsonSafe(row.user_recipes_json, []));
  const hiddenRecipeIds = normalizeHiddenRecipeIds(parseJsonSafe(row.hidden_recipe_ids_json, []));

  return {
    categories,
    userRecipes,
    hiddenRecipeIds,
  };
}

function ensureUserStateRow(db, userId) {
  db.prepare(`
    INSERT OR IGNORE INTO app_user_state (
      user_id,
      categories_json,
      user_recipes_json,
      hidden_recipe_ids_json
    )
    VALUES (?, '{}', '[]', '[]')
  `).run(userId);
}

function updateAllStateColumns(db, userId, snapshot) {
  ensureUserStateRow(db, userId);
  db.prepare(`
    UPDATE app_user_state
    SET
      categories_json = ?,
      user_recipes_json = ?,
      hidden_recipe_ids_json = ?,
      updated_at = CURRENT_TIMESTAMP
    WHERE user_id = ?
  `).run(
    JSON.stringify(snapshot.categories),
    JSON.stringify(snapshot.userRecipes),
    JSON.stringify(snapshot.hiddenRecipeIds),
    userId,
  );
}

function updateStateCategories(db, userId, categories) {
  ensureUserStateRow(db, userId);
  db.prepare(`
    UPDATE app_user_state
    SET
      categories_json = ?,
      updated_at = CURRENT_TIMESTAMP
    WHERE user_id = ?
  `).run(JSON.stringify(categories), userId);
}

function updateStateUserRecipes(db, userId, userRecipes) {
  ensureUserStateRow(db, userId);
  db.prepare(`
    UPDATE app_user_state
    SET
      user_recipes_json = ?,
      updated_at = CURRENT_TIMESTAMP
    WHERE user_id = ?
  `).run(JSON.stringify(userRecipes), userId);
}

function updateStateHiddenRecipeIds(db, userId, hiddenRecipeIds) {
  ensureUserStateRow(db, userId);
  db.prepare(`
    UPDATE app_user_state
    SET
      hidden_recipe_ids_json = ?,
      updated_at = CURRENT_TIMESTAMP
    WHERE user_id = ?
  `).run(JSON.stringify(hiddenRecipeIds), userId);
}

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(payload));
}

function sendText(response, statusCode, message) {
  response.writeHead(statusCode, { "Content-Type": "text/plain; charset=utf-8" });
  response.end(message);
}

function readJsonBody(request) {
  return new Promise((resolve, reject) => {
    let data = "";
    request.on("data", (chunk) => {
      data += chunk;
      if (data.length > 1_000_000) {
        reject(new Error("Request body too large."));
      }
    });
    request.on("end", () => {
      if (!data) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(data));
      } catch (error) {
        reject(new Error("Invalid JSON body."));
      }
    });
    request.on("error", reject);
  });
}

function handleStatic(requestPath, response) {
  const file = STATIC_FILES[requestPath];
  if (!file) {
    sendText(response, 404, "Not found");
    return;
  }

  const absolutePath = path.join(ROOT_DIR, file);
  fs.readFile(absolutePath, (error, buffer) => {
    if (error) {
      sendText(response, 500, "Failed to read file");
      return;
    }

    const extension = path.extname(file);
    response.writeHead(200, { "Content-Type": CONTENT_TYPES[extension] || "application/octet-stream" });
    response.end(buffer);
  });
}

function validateCategoryPayload(payload, fallbackCategories) {
  const raw = payload?.categories && typeof payload.categories === "object" ? payload.categories : payload;
  const normalized = normalizeCategories(raw, fallbackCategories);
  const missingType = MEAL_TYPES.find((type) => !normalized[type] || !normalized[type].length);
  if (missingType) {
    throw new Error(`Each meal type must include at least one category. Missing: ${missingType}`);
  }
  return normalized;
}

async function handleApiRequest(db, request, response, requestPath) {
  const userId = DEFAULT_USER_ID;

  if (request.method === "GET" && requestPath === "/api/state") {
    sendJson(response, 200, getUserState(db, userId));
    return;
  }

  if (request.method === "PUT" && requestPath === "/api/state") {
    const payload = await readJsonBody(request);
    const fallbackCategories = getBaseCategories(db);
    const nextState = {
      categories: validateCategoryPayload(payload.categories || {}, fallbackCategories),
      userRecipes: normalizeUserRecipes(payload.userRecipes),
      hiddenRecipeIds: normalizeHiddenRecipeIds(payload.hiddenRecipeIds),
    };
    updateAllStateColumns(db, userId, nextState);
    sendJson(response, 200, nextState);
    return;
  }

  if (request.method === "PUT" && requestPath === "/api/state/categories") {
    const payload = await readJsonBody(request);
    const fallbackCategories = getBaseCategories(db);
    const categories = validateCategoryPayload(payload, fallbackCategories);
    updateStateCategories(db, userId, categories);
    sendJson(response, 200, { categories });
    return;
  }

  if (request.method === "PUT" && requestPath === "/api/state/user-recipes") {
    const payload = await readJsonBody(request);
    const userRecipes = normalizeUserRecipes(payload?.userRecipes);
    updateStateUserRecipes(db, userId, userRecipes);
    sendJson(response, 200, { userRecipes });
    return;
  }

  if (request.method === "PUT" && requestPath === "/api/state/hidden-recipes") {
    const payload = await readJsonBody(request);
    const hiddenRecipeIds = normalizeHiddenRecipeIds(payload?.hiddenRecipeIds);
    updateStateHiddenRecipeIds(db, userId, hiddenRecipeIds);
    sendJson(response, 200, { hiddenRecipeIds });
    return;
  }

  sendJson(response, 404, { error: "Not found" });
}

const db = new DatabaseSync(DB_PATH);
ensureDbReady(db);

const server = http.createServer(async (request, response) => {
  if (!request.url) {
    sendJson(response, 400, { error: "Invalid request URL" });
    return;
  }

  const url = new URL(request.url, `http://${request.headers.host || "localhost"}`);
  const requestPath = url.pathname;

  try {
    if (requestPath.startsWith("/api/")) {
      await handleApiRequest(db, request, response, requestPath);
      return;
    }
    handleStatic(requestPath, response);
  } catch (error) {
    sendJson(response, 500, { error: error.message || "Unexpected server error" });
  }
});

server.listen(PORT, () => {
  process.stdout.write(`Normal Meals server running on http://localhost:${PORT}\n`);
});
