-- =====================================================================
-- Task Manager database schema (PostgreSQL)
--
-- How to use: run this file ONCE against an empty database, e.g.
--   psql "$DATABASE_URL" -f server/db/schema.sql
-- Running it a second time will fail because the objects already exist.
-- =====================================================================


-- ---------------------------------------------------------------------
-- ENUM TYPES
-- An ENUM is a column type that only accepts one of a fixed list of
-- values. Postgres rejects anything else, so bad data can't sneak in.
-- ---------------------------------------------------------------------

-- The stages a task moves through.
CREATE TYPE task_status AS ENUM ('todo', 'in_progress', 'done');

-- How important a task is.
CREATE TYPE task_priority AS ENUM ('low', 'medium', 'high');


-- ---------------------------------------------------------------------
-- USERS TABLE
-- One row per registered person.
-- ---------------------------------------------------------------------
CREATE TABLE users (
    -- Auto-incrementing number: Postgres hands out 1, 2, 3, ... for us.
    -- PRIMARY KEY means every user has a unique id.
    id            INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    -- Login name. UNIQUE stops two accounts using the same email.
    -- (The app lowercases emails before saving so "A@x.com" and
    -- "a@x.com" count as the same address.)
    email         TEXT        NOT NULL UNIQUE,

    -- We NEVER store the real password, only the bcrypt hash of it.
    password_hash TEXT        NOT NULL,

    -- Optional display name (NULL means "not provided").
    name          TEXT,

    -- Filled in automatically with the current time when the row is created.
    created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);


-- ---------------------------------------------------------------------
-- TASKS TABLE
-- One row per task. Every task belongs to exactly one user.
-- ---------------------------------------------------------------------
CREATE TABLE tasks (
    id          INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    -- Which user owns this task. REFERENCES makes this a "foreign key":
    -- it must match an existing users.id.
    -- ON DELETE CASCADE: if a user is deleted, their tasks are deleted
    -- too, so we never leave orphaned tasks behind.
    user_id     INTEGER       NOT NULL REFERENCES users(id) ON DELETE CASCADE,

    -- The only field the user must provide. The CHECK rejects titles that
    -- are empty or just spaces.
    title       TEXT          NOT NULL CHECK (length(trim(title)) > 0),

    -- Optional longer notes about the task.
    description TEXT,

    -- Uses the enum types defined above. New tasks start as 'todo' with
    -- 'medium' priority unless told otherwise.
    status      task_status   NOT NULL DEFAULT 'todo',
    priority    task_priority NOT NULL DEFAULT 'medium',

    -- Deadline as a calendar day only (no time of day). NULL = no deadline.
    due_date    DATE,

    created_at  TIMESTAMPTZ   NOT NULL DEFAULT now(),

    -- Starts equal to created_at. The application code (the task data
    -- layer) sets this to now() whenever a task is edited; the database
    -- does not do it automatically.
    updated_at  TIMESTAMPTZ   NOT NULL DEFAULT now()
);

-- An index works like a book's index: it lets Postgres find a user's tasks
-- (optionally filtered by status and priority) without reading every row.
CREATE INDEX idx_tasks_user_status_priority
    ON tasks (user_id, status, priority);
