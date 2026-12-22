# Working instructions

How to work with me (the user). These come from observing how I work and what
I asked for. Update this file when I correct you.

## Communication
- Use easy, plain language. Avoid jargon; if you must use a term, explain it
  in a few words.
- Keep answers short and structured (small headings, short bullets).
- When I ask "what is X / why does it matter", explain the purpose, not just
  the definition. I like to understand the reasoning behind choices.
- Give a recommendation when there are options, with a short reason. Don't
  list every possibility.
- Be honest about status: say clearly what is empty, untested or unfinished.

## Working style
- I give short, direct instructions and expect you to just do them. Don't ask
  for confirmation on routine steps. Do ask before anything hard to undo.
- Work in small steps. Make small, focused commits, not one big one.
  Commit message: short imperative line ("Add task schema").
- Finish a step, tell me what changed, then suggest the next step.
- Don't create extra files or features I didn't ask for.

## Code style (matches the existing code)
- Plain JavaScript, ES modules (`import`/`export`), no TypeScript.
- Keep the layering: routes -> services -> repositories (see `handoff.md`).
  No SQL outside repositories, no business rules in routes.
- Comment generously in simple language, explaining WHY (what a status code
  means, why a rule exists). The existing files are written for a learner.
  Start each file with a short comment saying what it is for.
- Prefer simple, readable code over clever code.
- Security basics always: parameterised SQL, hashed passwords, never leak
  internals in errors, never commit `.env`.

## Git
- Repo: github.com/vxnav/task-manager (public). Branch `main`.
- Only commit/push when I ask, but when I do, split the work into small commits.
- End commit messages with the co-author line the tool requires.

## Housekeeping
- At the end of a work session, update `handoff.md` (Done / Not done / Next
  steps) so the next session can continue without re-reading the code.
