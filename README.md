# Task Manager

A web app where people sign up, log in and manage their own tasks. Each task has a title, an optional description, a status (`todo`, `in_progress`, `done`), a priority (`low`, `medium`, `high`) and an optional due date. An AI feature that turns plain text into a task is planned.

## Status
Work in progress. Only the backend login and sign-up is finished.

| Part | State |
|---|---|
| Database schema | Done |
| Server setup, `/health` | Done |
| Register and login (`/auth`) | Done |
| Task API (`/tasks`) | Not started |
| AI task input | Not started |
| React client | Not started |
| Tests, Docker setup | Not started |

See [handoff.md](handoff.md) for details and next steps.

## Tech
- **Server:** Node.js, Express 5, PostgreSQL, zod, bcrypt, JWT
- **Client:** React (planned)
- **AI:** Groq (planned)

## Project layout
```
server/
  db/schema.sql      database tables (run once)
  src/
    routes/          URLs; thin, call services
    services/        business rules
    repositories/    all SQL lives here
    schemas/         input validation (zod)
    middleware/      auth, validation, error handling
client/              React app (empty for now)
```

## Run the server
You need Node.js and a PostgreSQL database.

1. Create a database, then create the tables (run this once, on an empty database):
   ```
   psql "postgres://postgres:password@localhost:5432/taskmanager" -f server/db/schema.sql
   ```
2. Set up the settings:
   ```
   cd server
   cp .env.example .env
   ```
   Edit `.env` and set `DATABASE_URL` and a long random `JWT_SECRET`.
3. Install and start:
   ```
   npm install
   npm run dev
   ```
4. Check it works: open http://localhost:4000/health. You should see `{"status":"ok"}`.

## API so far
| Method | URL | What it does |
|---|---|---|
| GET | `/health` | Is the server alive? |
| POST | `/auth/register` | Create an account. Body: `email`, `password` (8 to 72 characters), optional `name`. Returns `{ token, user }`. |
| POST | `/auth/login` | Log in. Body: `email`, `password`. Returns `{ token, user }`. |

Protected routes (coming with tasks) expect the header `Authorization: Bearer <token>`.

Errors look like `{ "error": "message" }`.

## Settings (`server/.env`)
| Name | Meaning |
|---|---|
| `DATABASE_URL` | Postgres connection string (required) |
| `JWT_SECRET` | Secret used to sign login tokens (required) |
| `JWT_EXPIRES_IN` | How long a login lasts, default `1h` |
| `PORT` | Server port, default `4000` |
| `CLIENT_ORIGIN` | Address of the React app, default `http://localhost:5173` |
| `GROQ_API_KEY` | For the AI feature later |

Never commit `.env`.
