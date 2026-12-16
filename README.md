# FixMate Frontend V2 (0.2.0)

Assignment 9 — Category 006. This is a complete updated copy of the V1 frontend, not a patch. Keep V1 as a backup. No file-by-file copying is necessary.

## Run on Windows (Node 22)

Extract the ZIP. Open the extracted `fixmate-client-v2` folder in VS Code.

```cmd
npm ci
copy .env.example .env.local
npm run dev
```

For PowerShell use `Copy-Item .env.example .env.local` instead of `copy`.
Open http://localhost:3000. If V1 is running, stop it using Ctrl+C first.
Keep any previous Git history by copying the V2 source into the existing client repository, excluding its .git directory; review changes before committing. Do not copy node_modules or .next.

To test a production build:
```sh
npm run typecheck
npm run build
npm start -- --port 3100
```
In another terminal, run `node tests/smoke.mjs`.

## Demo accounts (not real authentication)

| Role | Email |
|---|---|
| Customer | customer@fixmate.demo |
| Technician | technician@fixmate.demo |
| Technician 2 | nadia@fixmate.demo |
| Admin | admin@fixmate.demo |

Shared demo password: `Demo123`. Use quick demo access at /sign-in if preferred. Demo signup validates the password but does not store it. Use fictional information only. This release uses its own browser storage namespace so older V1 sample data will not override the V2 visuals and records. Clearing site data resets demo state.

## What changed in V2

- Original AI-generated photography: hero and 7 repair category service photos. All images are bundled locally, no external image links required. They are illustrative stock-style imagery, not photographs of actual registered FixMate providers.
- Polished responsive layout, shared public navbar/footer on auth pages, consistent buttons/status badges, reduced motion support.
- Native accessible confirmation dialogs replacing window.confirm for cancellation, rejection and deletion; native dialogs for request/edit/complete flows.
- Booking service thumbnails, user avatar/fallback initials in admin and technician summaries.
- Improved date/phone/address/price/profile validation, safer redirect handling, pagination bounds, storage failure handling.
- Paid demo bookings can be rated once; service cards and details display reviews and average ratings.
- Technician plan preview and demo Pro badges (no Stripe subscription charge or plan change; pricing remains unspecified).
- Payment preview, cancel, and receipt screens; customer-only demo route guards. Payment receipt is displayed only for a matching stored sample paid session. Checkout remains disconnected.
- Print / Save as PDF invoice for existing demo payments; this uses the browser's print dialog, not direct generated PDF download.
- Dark mode, existing timeline progress display, role-based dashboard stats, all original 21 page URLs plus two optional preview URLs.
- Lockfile, typecheck, production build and HTTP route/asset smoke test.

## Test results and limitations

- Dependencies installed successfully; TypeScript typecheck PASS.
- Next.js 15.5.31 production build PASS (Node 24 environment; user has Node 22).
- HTTP checks for all 23 page URLs, unknown-route HTTP 404, and 8 WebP assets PASS.
- Validation and connected demo fixture smoke tests PASS.
- Interactive browser test could not run because the local Chromium executable is missing. Visual layout, client interaction, and accessibility need further browser verification on the user's PC.
- Invalid service IDs show a client-side service-not-found state; a true HTTP 404 for unavailable service documents needs backend lookup.
- Contact information and social accounts are placeholders; replace with project contact information before deployment.
- UI uses custom Tailwind/CSS and a small shadcn-style component foundation, not a complete shadcn CLI-generated library.

## Not production-ready: Backend phase

BetterAuth is installed but not integrated. All user sessions, bookings, CRUD, role changes, approval, ratings, and searching are local demo data, not secure or server-authorized. Stripe and ImgBB are not connected. The API helper and BACKEND-CONTRACT.md are scaffolding only. Set `NEXT_PUBLIC_DEMO_MODE=false` to display an integration-required screen; do not deploy fake authentication or demo transactions as real functionality.

Next phase: separate Express MVC backend with MongoDB Native Driver, BetterAuth, JWT role/ownership middleware, server filtering/sorting/pagination, atomic lifecycle rules, prevention of simultaneous active requests, Stripe Checkout/verification/webhook/idempotency, and ImgBB uploads. Exactly four business collections, plus BetterAuth-owned auth collections. Implement persistent timeline history, real Pro subscription and free-listing limit, and server-backed ratings/invoices. Configure CORS/trusted origins and deploy only after real integration tests.

No live URL or repository link exists in this package. Assignment requires 20 meaningful client commits and 12 server commits; commit genuine milestones to your own repositories. Demo credentials above are not production credentials.

## Packages

Next.js, React, React DOM, TypeScript, Tailwind CSS, Tailwind PostCSS, Lucide React, Sonner, BetterAuth (dependency only), clsx, tailwind-merge, Radix Slot, class-variance-authority, PostCSS, Node/React types.
