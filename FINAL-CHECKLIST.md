# FixMate final acceptance and deployment checklist
- Run npm ci, npm test, npm run typecheck, npm run build.
- Check all 3 roles, private route reload, service creation/moderation, duplicate active request, cancellation and repair completion.
- Test Stripe checkout with a test card only. Confirm one payment per booking even after refreshing the success page; test the webhook separately with the actual Stripe signing secret.
- Deploy API first. For frontend on a separate domain use NEXT_PUBLIC_API_URL=/api-proxy, BACKEND_URL=<deployed API origin>, CLIENT_ORIGIN=<frontend origin>. Set exact matching CLIENT_ORIGIN and BETTER_AUTH_URL on API. Rebuild frontend after changing env.
- Set actual test credentials and live URL in README. Never commit .env, .env.local, private database or payment credentials.
- Check mobile, tablet and desktop, compare every assignment PDF requirement, and verify GitHub Actions checks.
- Optional: paid reviews, repair timeline, server pagination and light/dark with browser Print/Save PDF. Subscription excluded.
