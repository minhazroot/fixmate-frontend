# FixMate — Frontend starter / interactive prototype

Assignment 9, Category 006. An original, responsive device and appliance repair marketplace frontend.

## Run locally (Windows / Node 22)

1. Extract this ZIP and open `fixmate-client` in VS Code.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` (CMD: `copy .env.example .env.local`; PowerShell: `Copy-Item .env.example .env.local`).
4. Run `npm run dev`. Open http://localhost:3000.
5. Before deployment run `npm run typecheck` and `npm run build`.

**Important:** This is a frontend prototype, not a secure or submission-ready full-stack application. Dependencies could not be downloaded in the authoring environment; build and browser tests have not been performed. No real payments or accounts are created. Use only fake data in this demo.

## Demo accounts

Open `/sign-in` and use Quick demo access, or use one of the following email addresses with the shared demo password `Demo123`.

- Customer: customer@fixmate.demo
- Technician: technician@fixmate.demo
- Second technician: nadia@fixmate.demo
- Admin: admin@fixmate.demo

Demo signup validates the entered password but deliberately does not store it. All demo accounts use the shared demo password for subsequent sign-in. This is NOT BetterAuth authentication. Browser localStorage retains demo state. Clear site data to reset. The demo admin button is not suitable for production.

## Included

- Next.js App Router, TypeScript, Tailwind CSS 4, shadcn-style component foundation, Lucide icons, Sonner.
- Public home, service catalog, details, about, auth, payment placeholder pages.
- Responsive navigation, footer, 404, error and loading UI.
- All assignment dashboard routes, role-dependent sidebar, stats and status chart.
- Local demo booking creation, lifecycle actions, cancellation, service CRUD, admin moderation, role updates and profile editing.
- 12 sample services, 2 technicians, 5 sample bookings, 1 clearly marked sample payment.
- URL search/filter/sort/pagination UI, job timeline, dark mode.
- Original local SVG appliance illustrations (replace with original service photographs if desired).

## Not implemented / next phase

- Real BetterAuth session, JWT verification, server-side route protection and Express integration. Install dependency is included but not wired.
- Real MongoDB CRUD, ownership checks, atomic status transitions, and server-side search/filter/sort/pagination. Current filtering is DEMO ONLY and does not satisfy Challenge 1.
- Real ImgBB upload; local demo preview is capped at 400 KB. No credentials included.
- Stripe Checkout, payment verification and webhook. Pay Now shows an integration notice; success page never claims payment without verification.
- Rating/reviews, PDF invoice, Pro subscription. Timeline/pagination/dark mode have prototype UI only; timeline currently derives from current status rather than a full persisted server history.
- Custom confirmation modals for delete/cancel/reject (currently browser confirm), true HTTP 404 for invalid demo service IDs, production seed script, complete responsive/accessibility and security tests.
- Live site and repository links are not yet available. Git commits must be made as real development milestones.

Setting `NEXT_PUBLIC_DEMO_MODE=false` displays an integration-required notice instead of the insecure demo. Do not deploy demo mode as the final assignment.

## Proposed backend integration

Use Express MVC + service layer + MongoDB. See `BACKEND-CONTRACT.md`. The `src/lib/api.ts` helper is a starting point, not a connected backend. Replace local demo store actions with authenticated API queries and mutations. Never store credentials or JWT secrets in NEXT_PUBLIC variables. Production authentication should use BetterAuth sessions and server-verified JWTs; backend must derive ownership from verified identity.

## Project structure

`src/app` — actual Next.js routes with public/auth/dashboard route groups.
`src/components` — shared UI, catalog, auth, dashboard, demo provider.
`src/lib` — domain types, seed fixtures, API helper.
`public` — original appliance SVGs.
