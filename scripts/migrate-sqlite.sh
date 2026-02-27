#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DB_PATH="${1:-$ROOT_DIR/data/normalmeals.db}"
MIGRATIONS_DIR="$ROOT_DIR/db/migrations"

if ! command -v sqlite3 >/dev/null 2>&1; then
  echo "sqlite3 command is required but not found."
  exit 1
fi

mkdir -p "$(dirname "$DB_PATH")"

sqlite3 "$DB_PATH" <<'SQL'
PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS schema_migrations (
  filename TEXT PRIMARY KEY,
  applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
SQL

for migration_file in "$MIGRATIONS_DIR"/*.sql; do
  migration_name="$(basename "$migration_file")"
  already_applied="$(sqlite3 "$DB_PATH" "SELECT COUNT(*) FROM schema_migrations WHERE filename = '$migration_name';")"

  if [[ "$already_applied" == "0" ]]; then
    echo "Applying $migration_name"
    sqlite3 "$DB_PATH" < "$migration_file"
    sqlite3 "$DB_PATH" "INSERT INTO schema_migrations (filename) VALUES ('$migration_name');"
  else
    echo "Skipping $migration_name (already applied)"
  fi
done

echo "Migrations complete: $DB_PATH"
