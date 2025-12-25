# Production Runbook

## Requirements

- Node.js 18+
- npm 9+

## Environment Variables

Set the following variables in your deployment environment:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

Notes:

- The app validates env at startup using `src/config/env.ts`.
- If these are missing/empty, the app will throw an error immediately (fail-fast).

## Local Setup

- Install dependencies:
  - `npm install`
- Start dev server:
  - `npm run dev`

## Production Build

- Build:
  - `npm run build`
- Preview build locally:
  - `npm run preview`

## Supabase

### Database migration (7-day trial)

This project expects `profiles` to have:

- `trial_expires_at` (timestamp/timestamptz, nullable)
- `trial_used` (boolean, nullable/false)

Migration file:

- `supabase/migrations/20251224183000_add_trial_to_profiles.sql`

Apply via your Supabase migration workflow (Supabase CLI, dashboard SQL editor, or your CI).

### Auth/Profile

- Auth state is managed by `src/contexts/AuthContext.tsx`.
- Trial activation is implemented by updating the user row in `profiles` and setting:
  - `trial_used = true`
  - `trial_expires_at = now + 7 days`

## Security / Dependency Auditing

- Check production dependency vulnerabilities:
  - `npm audit --omit=dev`

This repo pins the patched `glob` version using `package.json#overrides`.

## Deployment Notes

- Route-level code splitting is enabled in `src/App.tsx` using `React.lazy` + `Suspense`.
- Ensure your host serves `index.html` for all routes (SPA fallback) when deploying behind a static host.
