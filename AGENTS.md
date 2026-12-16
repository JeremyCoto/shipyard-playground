# AGENTS.md

Rules for any agent working in this repository, including the Shipyard factory.

## What this is

**Focus** is a small Next.js app: today's tasks, a pomodoro timer and simple stats for the day.
All data lives in the browser (`localStorage`); there is no backend, no account and no network
call. Keep it that way unless an issue explicitly asks otherwise.

## Commands

```bash
pnpm install --frozen-lockfile
pnpm dev            # http://localhost:3000
pnpm lint           # ESLint, zero warnings allowed
pnpm typecheck      # TypeScript strict
pnpm test           # Vitest (unit + component tests with Testing Library)
pnpm build          # production build
bash factory/checks.sh   # everything above, exactly as the gate runs it
```

## Layout

| Path                                          | What lives there                                                               |
| --------------------------------------------- | ------------------------------------------------------------------------------ |
| `src/lib/`                                    | Pure logic: tasks, timer, stats, storage. No React, no DOM except `Storage`.   |
| `src/hooks/`                                  | React hooks that connect the logic to the browser (persistence, clock, timer). |
| `src/components/`                             | UI. Client components only where state or events need them.                    |
| `src/app/`                                    | Next.js App Router entry: layout, page, global styles and design tokens.       |
| `factory/`, `.factory/`, `.github/workflows/` | **Protected.** The factory's own files. Never edit them.                       |

## Conventions

- TypeScript strict; no `any`, no `@ts-ignore`, no `eslint-disable`.
- Logic changes go in `src/lib/` as pure functions with tests next to them (`*.test.ts`).
- UI changes come with a component test (`*.test.tsx`) using roles and labels, not CSS selectors.
- State updates are immutable. Stored data is validated when read (`src/lib/storage.ts`).
- Styling uses the Tailwind tokens in `src/app/globals.css`; do not add raw hex colors.
- Accessibility: every control has a visible label or an `aria-label`, works with the keyboard,
  and keeps a visible focus ring. Touch targets are at least 44 px tall.
- Copy is short, plain and in English.
- No new dependencies without a clear reason stated in the pull request.

## Definition of done

`bash factory/checks.sh` passes locally, the change matches the issue's acceptance criteria and
nothing outside the change's scope moved.
