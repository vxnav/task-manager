# Task Manager

Full-stack task manager: Node/Express + PostgreSQL server in `server/`,
React client in `client/`. Auth is done; tasks, AI and the whole client are not.

## Read first
- `handoff.md`: current status, architecture, next steps. Start here.
- `instructions.md`: how I like to work (language, commits, code style).

Do not re-read the whole codebase; trust `handoff.md` and open only the files
you are changing.

## Commands
- Server dev: `cd server && npm run dev` (needs `server/.env`, copy from `.env.example`)
- Server start: `cd server && npm start`
- DB schema: `psql "$DATABASE_URL" -f server/db/schema.sql` (run once, empty DB)
- No test runner or client scripts exist yet.

## Rules
- Server layering: routes -> services -> repositories. SQL only in repositories.
- Only `config.js` reads `process.env`.
- Never commit `.env`.
- Small commits, simple language in replies and code comments.
- Update `handoff.md` when a step is finished.
