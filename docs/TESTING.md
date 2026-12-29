# Tests and CI

## Commands

| Command | What it does |
| --- | --- |
| `npm run lint` | ESLint |
| `npm test` | Unit tests plus checks on the CMS content files (Vitest, `tests/`) |
| `npm run build` | Production build (also type-checks) |
| `npm run test:smoke` | Fetches key pages from a **running** site (`npm start` first; set `SMOKE_URL` to test another address) |

## What is tested

- **`tests/events.test.ts`**: event dates: one-off, weekly, several weekdays, monthly, skipped dates, end dates, UK-time handling, and bad CMS input. The logic lives in `app/lib/eventDates.ts`, which has no CMS dependency so it is easy to test.
- **`tests/content.test.ts`**: every file in `outstatic/content/` has a title, a slug matching its filename and a valid status. Events must also have a readable `eventDate` and a valid `recurrence`. This catches bad CMS saves before a deploy does.
- **`scripts/smoke.mjs`**: home, about, blog, contact, events, privacy and one real event page return 200, and unknown URLs return 404.

## CI

`.github/workflows/ci.yml` runs lint, tests, build and the smoke test on every pull request and on every push to `main`, including commits made by the CMS. In GitHub (Settings → Branches), require the `build` check on `main` so a failing check blocks merges.

If CI fails on content, open the failing file named in the test output and fix it in the CMS (or the `.mdx` file).
