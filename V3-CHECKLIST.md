# Assignment 9 — Category 006 status (V3 + Backend V1.1)

| Requirement | Code status / verification |
|---|---|
| Navbar, footer, public and separate role dashboard layouts, mobile grid | Implemented; contact and social details placeholders |
| Sign-up/sign-in, customer/technician selection, profile | Connected to BetterAuth & JWT; real login and reload must be verified |
| Home six newest services | Server query sorted newest limit=6 |
| Browse search, filters, sort, pagination | MongoDB API and URL params; real browser interaction pending |
| Service details, role requester, technician profile, 404 | Server-rendered detail; HTTP smoke with isolated fixture passed |
| Booking create, duplicate active rule, cancellation | Connected; unique partial index and owner filters |
| Technician add/edit/delete/toggle, approval | Connected; upload via protected ImgBB endpoint; real upload pending |
| Technician strict status pipeline and final amount | Connected; backend transition/unit tests passed |
| Admin user/service/bookings/transactions | Connected; real multi-user test pending |
| Stripe pay-after-completion and verification | Connected to test checkout; no real payment executed during authoring |
| Stripe webhook and idempotency | Backend signature verification, shared transaction; signing secret and replay testing pending |
| Loading, errors, empty states, confirmation, toast, badges, charts | Implemented; visual/interactive verification pending |
| Seed minimum 2 technicians, 12 approved services, sample bookings | User reported seed success and service API data visible |
| Optional rating, timeline, pagination, light/dark/print PDF | Implemented, invoice uses browser Print / Save PDF; Pro subscription and Google login not included |
| Deployment, CORS, production origins, route reload | Config instructions/proxy provided; production not deployed/tested |
| 20 client / 12 server genuine commits, final README & credentials | User-managed existing Git repos; complete submission README with live URLs/contact and demo-only passwords |
