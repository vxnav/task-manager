# Handoff

Last updated: 2026-12-22. Read this first; you should not need to re-read the whole project.

## What this project is
A task manager web app. Users register/log in and manage their own tasks
(title, description, status, priority, due date). A planned AI feature turns
plain-language text into a task. Practice/assessment project.

- **Server:** Node.js (ES modules), Express 5, PostgreSQL (`pg`), zod, bcrypt, JWT.
- **Client:** React (Vite assumed; dev origin `http://localhost:5173`).
- **AI provider:** Groq (`GROQ_API_KEY` is in `.env.example`; not wired up yet).
- **Repo:** https://github.com/vxnav/task-manager (public, branch `main`).

## Architecture (follow this for all new server code)
Request flow: `routes/` -> `services/` -> `repositories/` -> Postgres.
- **routes/** thin: validate input, call service, send response. No try/catch
  needed (Express 5 forwards async errors to the error handler).
- **services/** business rules. No SQL. Throw `HttpError(status, message)`.
- **repositories/** the only place with SQL. Parameterised queries (`$1`).
  Convert snake_case columns to camelCase objects.
- **schemas/** zod rules; `validate(schema)` middleware replaces `req.body`
  with the cleaned data.
- **middleware/** `requireAuth` sets `req.user = { id }`; `errorHandler` is
  registered last in `app.js`; `HttpError` is defined in `errorHandler.js`.
- `config.js` is the only file that reads `process.env`. `db.js` exports `pool`.
- `app.js` builds the app, `index.js` starts it (keeps testing easy).
- Auth responses look like `{ token, user: { id, email, name, createdAt } }`.
  Error responses look like `{ error: 'message' }` (validation adds `details`).

## Done
- Git repo created, 11 small commits, pushed to GitHub (public).
- `server/db/schema.sql`: `users`, `tasks`, enums `task_status`
  (`todo|in_progress|done`) and `task_priority` (`low|medium|high`), index on
  `tasks(user_id, status, priority)`. `tasks.updated_at` is NOT auto-updated:
  application code must set it to `now()` on edit.
- Server foundation: config, db pool, app, entrypoint, `/health` endpoint, CORS
  limited to `CLIENT_ORIGIN`.
- Auth, complete: `POST /auth/register` (201, 409 on duplicate email),
  `POST /auth/login` (401 with a generic message), `requireAuth` middleware,
  `authSchemas`, `userRepository` (`findByEmail`, `createUser`), `authService`.
- Shared middleware: `validate`, `errorHandler`, `HttpError`.

## Not done (these files exist but are EMPTY, 0 bytes)
Server: `routes/tasks.js`, `routes/ai.js`, `services/taskService.js`,
`services/aiService.js`, `repositories/taskRepository.js`, `schemas/task.js`.
Client: everything: `package.json`, `main.jsx`, `App.jsx`, `api/*`,
`context/AuthContext.jsx`, `components/*` (ProtectedRoute, TaskForm, TaskList,
TaskItem, TaskFilters, AiTaskInput), `pages/*` (Login, Register, Tasks).
Root: `README.md`, `docker-compose.yml`, `server/tests/` (only `.gitkeep`).

Note: `routes/tasks.js` and `routes/ai.js` are not mounted in `app.js` yet.

## Next steps (in order, one small commit each)
1. `schemas/task.js`: create/update/filter schemas (title required, status and
   priority enums, optional due date).
2. `repositories/taskRepository.js`: list (filter by status/priority), get one,
   create, update (set `updated_at = now()`), delete. Always scope by `user_id`.
3. `services/taskService.js`: ownership checks, 404 when a task is not found
   or belongs to someone else.
4. `routes/tasks.js` behind `requireAuth`; mount at `/tasks` in `app.js`.
5. Fill `docker-compose.yml` (Postgres, mount `schema.sql` as init script) and
   `README.md` (setup, env vars, how to run).
6. Server tests (`server/tests/`), at least for auth and tasks.
7. Client: Vite + React setup, `api/client.js` (attaches the Bearer token),
   `AuthContext`, Login/Register pages, `ProtectedRoute`, then the Tasks page
   with form, list, item, filters.
8. AI feature: `aiService` (Groq) + `routes/ai.js` + `AiTaskInput`. Make the AI
   output go through the same task schema validation before saving.

## Gotchas
- The server will not start without `DATABASE_URL` and `JWT_SECRET` in
  `server/.env` (copy `.env.example`). `schema.sql` must be run once on an
  empty DB; running it twice fails.
- Nothing has been run or tested yet. Dependencies were never installed
  (`npm install` not run) and there are no tests.
- Windows machine; git warns about LF/CRLF. Harmless.
