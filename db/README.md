# Database Schema

This folder contains the first database implementation for the approved Normal Meals schema.

## What is implemented

- Universal recipes model (`recipes`) supporting:
  - global/base recipes (`owner_user_id` is `NULL`)
  - user recipes/customized copies (`owner_user_id` set, optional `base_recipe_id`)
- User-specific meal library membership (`user_meal_library`)
- Normalized ingredients + units + optional conversion model
- Meal plans and meal plan slots
- Shopping lists and shopping list items
- Pantry transactions (dormant-ready for later feature rollout)
- Recommendation event tracking (dormant-ready)
- Phase 2 bridge state table (`app_user_state`) to move current browser `localStorage` data to DB without UI regressions.

## Migrations

- `001_initial_schema.sql`: core tables, constraints, indexes, pantry balance view
- `002_seed_reference_data.sql`: reference units + base categories from the app defaults
- `003_phase2_state_bridge.sql`: `recipe_seasons` plus `app_user_state` bridge persistence

## Run migrations (SQLite)

From project root:

```bash
./scripts/migrate-sqlite.sh
```

Or custom database path:

```bash
./scripts/migrate-sqlite.sh ./data/dev.db
```

## Run the app with DB-backed persistence

```bash
npm start
```

Then open `http://localhost:3000`.

The frontend now uses API-backed persistence for categories, user recipes, and hidden recipes. It performs a one-time local-to-DB migration if legacy local data exists.

## PostgreSQL perspective

This schema is intentionally close to PostgreSQL-compatible SQL:

- Tables/relations/enums/checks/indexing strategy directly map to Postgres.
- Migration logic can be moved to a Postgres migration tool (for example `node-pg-migrate`, `dbmate`, `knex`, `prisma`, `drizzle`).

You do not need PostgreSQL immediately for a single-user or early prototype stage. SQLite is enough to validate schema design and app workflows. Move to PostgreSQL when you need:

- multi-user concurrency at scale
- managed backups/high availability
- stronger operational controls and analytics workloads

## Suggested rollout order

1. Keep app behavior unchanged while writing new persistence adapters.
2. Migrate recipes/categories/shopping data writes from localStorage to DB.
3. Add pantry transaction writes behind a feature flag.
4. Add recommendation events and scoring pipelines.
