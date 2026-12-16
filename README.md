# FixMate — Frontend V3
Assignment 9 — Category 006. A role-based device and appliance repair marketplace. V3 preserves the V2 original design and replaces browser-only mock business data with real Express APIs, BetterAuth sessions, JWT authorization, Stripe test checkout, and ImgBB via the backend. Only the theme preference is stored locally.

## Install / update on Windows
1. Keep your existing client Git repository and its .git directory. Back it up. Extract this ZIP.
2. Copy the V3 files into the existing frontend repo (exclude .git, node_modules, .next, and keep your .env.local; remove the unused old src/components/plan.tsx and V2-CHECKLIST.md). Alternatively run the extracted folder independently, but preserve history when submitting.
3. Keep Express running on port 5000. Backend V1 is compatible; V1.1 is recommended for rating summaries and demo image URL refresh. In the frontend terminal:
```powershell
npm ci
Copy-Item .env.example .env.local
npm run dev
```
If .env.local already exists, edit it instead of overwriting. Set NEXT_PUBLIC_API_URL=http://localhost:5000. Open http://localhost:3000 (use the exact hostname localhost on both). Stop the old frontend so port 3000 is free. Backend CLIENT_ORIGIN must be http://localhost:3000.

## Accounts
Use **your own configured backend .env values**, not the old V2 Demo123 password. Seeded customer: customer@fixmate.demo. Technicians: technician@fixmate.demo and nadia@fixmate.demo. All three use your DEMO_PASSWORD. Admin uses your ADMIN_EMAIL / ADMIN_PASSWORD. Do not put database, Stripe, BetterAuth or JWT secrets into a frontend environment file. Add dedicated examiner demo credentials and the final live URL to this README before submission. Live URL: not deployed yet.
Client repo: https://github.com/minhazroot/fixmate-frontend
Server repo: https://github.com/minhazroot/fixmate-backend

## Features
- Home fetches six newest approved available services; category links and server search/filter/sort/pagination use URL query parameters.
- Server-rendered service details use actual technician profile and public paid reviews; unavailable IDs show the custom not-found UI.
- BetterAuth signup/sign-in/sign-out; session cookie restored on reload, 15-minute JWT in memory, refresh once on 401. Dashboard role guards and protected backend API.
- Customer request validation, cancellation confirmation, current status timeline, payment history, Stripe Checkout and success-page verified receipt, paid-only review.
- Technician service add/edit/delete/availability and ImgBB upload, pending approval after edit, requests status transition and completion amount.
- Admin user role changes, service approvals, job monitoring, transaction history and total revenue.
- Shared profile update and avatar, dark mode, reusable stats/chart, skeleton/empty/error screens, toasts, mobile sidebar.
- Optional: reviews (V1.1 adds card averages), timeline, server pagination, dark mode + browser Print / Save as PDF invoice. No Pro subscription; old plan URL redirects to dashboard. No Google login; optional.

## Local acceptance test (real API)
1. Open home and browse. Verify 12 seeded services, category selection, price sort and page reload.
2. Register new Customer and Technician separately. Verify role dashboards, sign out, sign in, refresh protected route. Try entering a different role's route.
3. As a technician add a service with image. As admin approve it. As customer request it, reject duplicate active request.
4. As technician accept -> start -> complete at a positive final amount. Check customer dashboard with Refresh data or reload.
5. As customer pay the completed unpaid job in Stripe sandbox. Use test card 4242 4242 4242 4242, future date and test CVC. Verify successful receipt, paid status, transaction history, no duplicated record on success refresh. Review one time and print the invoice.
6. Test profile photo upload, admin role update for a user with no active/unpaid bookings, availability toggles, filter and mobile layout. Never use actual card details.

## Deployment
Deploy Express and Next separately. Set server BETTER_AUTH_URL to its HTTPS URL and CLIENT_ORIGIN to exact frontend HTTPS origin (no trailing slash). Backend reads these for origin allowlists and Stripe redirect URLs. Run npm ci / npm run build / npm start on Express; use Node 22+. Add Stripe test-mode webhook URL on Express: /api/payments/webhook with checkout.session.completed and checkout.session.async_payment_succeeded; set production signing secret. Webhook remains a direct backend route.
For separate sites, deploy Next with NEXT_PUBLIC_API_URL=/api-proxy, BACKEND_URL=https://your-backend.example.com, CLIENT_ORIGIN=https://your-frontend.example.com. This same-origin Next route forwards browser API requests and cookies to Express; it is not a substitute for server role validation. Direct local URL is default. Rebuild Next after changing NEXT_PUBLIC variables. Production cookie and proxy behavior must be tested on real deployed URLs. Seeded images use frontend public assets; rerun V1.1 demo seed after changing CLIENT_ORIGIN to refresh original seed asset URLs.
Replace placeholder project contact info and social handles. Add real URLs and demo credentials to README. Do not publish .env or .env.local. Maintain 20 genuine client and 12 genuine server commits separately, no fabricated retroactive milestones.

## Verification
```sh
npm run typecheck
npm run build
npm start -- --port 3100
node tests/smoke.mjs
```
The route smoke script uses port 3100 by default. Optionally set FIXMATE_TEST_SERVICE_ID to an existing approved service. The supplied isolated mock-api.py/browser-fixture.py are optional developer test fixtures; **never** deploy them, and stop actual Express before running the fixture at port 5000. Mock fixture intentionally does not represent actual security or payments. Browser test requires Python Playwright and a working Chromium binary. Browser execution was blocked in authoring environment because Chromium binary is missing. Real MongoDB, Stripe, ImgBB and browser end-to-end flows require local acceptance testing; no actual production deployment performed.

## npm packages
Next.js, React/React DOM, TypeScript, Tailwind CSS/PostCSS, Sonner, Lucide React, BetterAuth dependency (server protocol used by frontend), Radix Slot, clsx, tailwind-merge, class-variance-authority, Node/React types. UI includes custom CSS and shadcn-style base components. Original illustrative photos included.
