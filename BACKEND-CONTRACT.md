# Proposed Express MVC API contract

These endpoints are the assignment contract plus suggested supporting APIs. No Express server is included in this ZIP.

Public: GET /api/services?search=&category=&serviceMode=&sort=&page=&limit= ; GET /api/services/:id (approved and available only).
Customer: POST /api/bookings ; GET /api/bookings/my ; PATCH /api/bookings/:id/cancel ; POST /api/payments/create-checkout-session ; GET /api/payments/verify?session_id= ; GET /api/payments/my (suggested).
Technician: POST /api/services ; GET /api/services/my (suggested; register before /:id) ; PATCH /api/services/:id ; DELETE /api/services/:id ; GET /api/bookings/technician ; PATCH /api/bookings/:id/status ; PATCH /api/services/:id/availability (suggested separate toggle).
Admin: GET /api/admin/users ; PATCH /api/admin/users/:id/role ; GET /api/admin/services (suggested) ; PATCH /api/admin/services/:id/approval ; GET /api/admin/bookings ; GET /api/admin/payments.
All authenticated roles: PATCH /api/users/profile ; POST /api/uploads/image (suggested, keep ImgBB key on server).
Stripe: POST /api/payments/webhook — signature verification, raw body, idempotent processing; not a JWT route.

Suggested structure: src/config, src/models, src/routes, src/controllers, src/services, src/middlewares, src/validators, src/utils. Express returns JSON; Next.js renders views.

Role and ownership are always verified server-side. Do not accept owner email, final charge, approval status or role from untrusted payloads. Use atomic conditional job transitions, unique active-booking constraint, one payment per booking and checkout session reuse/locking to prevent duplicate charges. Verify Stripe amount, currency and metadata. Use a common payment finalization function for verify and webhook. Keep four business collections (BetterAuth auxiliary collections excluded).

## V2 optional feature API proposals
PATCH /api/bookings/:id/review (customer, owns paid booking, one review, integer 1–5 and short text); GET /api/services/:id/reviews (public, only paid reviews).
POST /api/subscriptions/create-checkout-session (technician); signed Stripe webhook applies plan only after verified subscription payment; enforce free listing cap on server. Subscription pricing and schema extensions need agreement before implementation.
GET /api/payments/:id/invoice (customer owner; return real verified invoice, never trust client amount).
Store statusHistory on booking; append paid event during verified payment finalization, keeping paymentStatus separate.
