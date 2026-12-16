# Frontend V2 requirement handoff
## Implemented / improved in frontend demo
- 21 original assignment routes retained; added /payment/preview and /dashboard/technician/plan.
- Home: 6 approved/available demo listings, 7 categories, search CTA, process, trust points.
- Browse: URL filters, search/sort and pagination UI (browser-side demo).
- Detail: technician profile, reviews, validated request dialog and duplicate-active demo check.
- Auth: both pages, required/password/role validation, public layout and demo redirects.
- Dashboards: stats, charts, all role menus, own-data demo views, image/avatar cells, actions, confirmation dialogs, profile.
- Payment: eligible Pay Now opens preview; success/cancel routes, stored sample receipt, printable invoice. No real payment.
- Optional: review UI, plan preview, timeline/status progress, pagination UI, dark mode, print-to-PDF.
- 12 demo services, 2 demo technicians, 5 demo bookings, 1 sample payment.
- Local responsive styles, loading, error and unknown 404; 8 new generated photos.
## Pending
- Real BetterAuth, JWT, Express backend, MongoDB four business collections, server ownership/authorization and durable sessions.
- True MongoDB search/filter/pagination; precise server Not Found behavior.
- ImgBB upload and Stripe test-mode checkout, verification, signed webhook, idempotent payment guard.
- Actual paid subscription, free service limit enforcement, true provider verification, persisted timeline and server-backed reviews.
- Contact/social account details, direct invoice PDF download if required instead of print-to-PDF, comprehensive shadcn library if desired.
- Browser visual, interaction, accessibility and mobile/tablet/desktop tests; production CORS/deployment, live test accounts and repository commit requirements.
