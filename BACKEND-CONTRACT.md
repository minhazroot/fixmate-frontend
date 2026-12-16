# FixMate — Express API contract (V1/V1.1)

## API contract
Auth: POST /api/auth/sign-up/email with name,email,password,role; POST /api/auth/sign-in/email; GET /api/auth/get-session; GET /api/auth/token (credentials included); POST /api/auth/sign-out.
Use cookies for BetterAuth session requests; send Authorization: Bearer ACCESS_TOKEN for all protected business APIs. On 401 refresh JWT from cookie session once; if session unavailable return to Sign In. Keep JWT in memory rather than localStorage.
Public: GET /api/services?search=laptop&category=Laptop%20%26%20PC&serviceMode=Home%20Visit&sort=newest&page=1&limit=9 (omit empty enum filters). Returns {data,total,page,limit,totalPages}. GET /api/services/:id returns full record, technician summary, reviews and average rating.
Technician: POST /api/services, GET /api/services/my, PATCH /api/services/:id, PATCH /api/services/:id/availability, DELETE /api/services/:id. Service body: title,category,description,image (HTTPS URL),basePrice,estimatedDuration,serviceMode,serviceArea. Updates reset approval to pending.
Customer: POST /api/bookings {serviceId,customerPhone,address,preferredDate,problemDescription}; GET /api/bookings/my; PATCH /api/bookings/:id/cancel; PATCH /api/bookings/:id/review {rating,review}.
Technician: GET /api/bookings/technician; PATCH /api/bookings/:id/status {status,finalAmount (only at completion)}. Valid transitions requested -> accepted/rejected, accepted -> in-progress, in-progress -> completed. Cancel only requested, by customer owner.
Shared: GET /api/users/me; PATCH /api/users/profile {name,phone,area,bio,image}; GET /api/dashboard/stats; POST /api/uploads/image as multipart file field image (JPEG, PNG, WebP <=5MB).
Admin: GET /api/admin/users, PATCH /api/admin/users/:id/role {role}; GET /api/admin/services, PATCH /api/admin/services/:id/approval {approvalStatus}; GET /api/admin/bookings; GET /api/admin/payments.
Customer Stripe: POST /api/payments/create-checkout-session {bookingId}; GET /api/payments/verify?session_id=...; GET /api/payments/my. The verify and signed webhook call the same idempotent transaction logic. MongoDB replica set/Atlas required for transactions. Stripe success page integration must pass session_id, never accept a client amount. Stripe webhook is POST /api/payments/webhook, raw body and signature verified. Configure checkout.session.completed and checkout.session.async_payment_succeeded for test mode only. Cancel does not mark payment paid.


V1.1 adds public averageRating and reviewCount in service list results.
