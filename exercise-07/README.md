# Exercise 07 — implementation workspace

This branch keeps the Exercise 6 blog intact and adds two isolated learning areas.

## Shared state (tasks 1–5)
```bash
cd exercise-07/shared-state
npm install
npm run dev
```
The demo has separate views for prop drilling, composition, React Context and Zustand. The Context provider is mounted at the app root; Zustand components subscribe to individual selectors.

## Forms (tasks 6–9)
The Next.js contact-form implementation is integrated into the repository root under `app/contact`, with a Route Handler endpoint at `app/api/contact/route.ts` and a Server Action implementation in `lib/contact-actions.ts`. The two submission approaches are available on separate routes so they can be compared.

Set `DB_URL=file:exercise-07/forms/data/forms.db` in the root `.env.local`. Create the database with:
```bash
node scripts/createContactDatabase.mjs
```
Then:
```bash
npm install
npm run dev
```
Open `/contact` for the Server Action form and `/contact/route-handler` for the Route Handler version. `/contact/native` demonstrates the native GET form and Thanks page navigation.

## Verification still required locally
Run `npm run build` and `npm run lint` at the repository root, and `npm run build` in `exercise-07/shared-state`. Test the database insertions and repeat the Server Action test with JavaScript disabled. GitHub-hosted edits cannot establish the result of those local runtime tests.