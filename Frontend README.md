# FixMate – Smart Device & Home Appliance Repair Platform

**Assignment 9 | Category 006**

FixMate is a full-stack, role-based repair service booking platform connecting customers with technicians. Customers can request repairs, track job progress, and securely pay after service completion.

## Live Links

- Live Website: https://fixmate-frontend-pink.vercel.app
- Backend API: https://fixmate-backend-black.vercel.app
- Client Repository: https://github.com/minhazroot/fixmate-frontend
- Server Repository: https://github.com/minhazroot/fixmate-backend

## Demo Accounts

| Role | Email | Password |
|---|---|---|
| Admin | admin@fixmate.com | FixMateAdmin2026 |
| Customer | customer@fixmate.demo | FixMateDemo2026 |
| Technician | technician@fixmate.demo | FixMateDemo2026 |
| Technician | nadia@fixmate.demo | FixMateDemo2026 |

## Key Features

- Role-based customer, technician and admin dashboards.
- Authentication using BetterAuth and JWT-protected APIs.
- Service listing, editing, availability management and admin approval.
- Server-side search, filtering, sorting and pagination.
- Repair booking with controlled status transitions.
- Duplicate active booking prevention.
- Secure Stripe Checkout after repair completion.
- Stripe webhook signature verification and duplicate payment prevention.
- Payment history, transaction records and printable PDF receipts.
- Technician reviews and service ratings.
- Visual job status timeline.
- User profile management with ImgBB image uploads.
- Responsive interface, dashboard statistics and light/dark modes.
- Loading states, confirmation dialogs, toast notifications and custom error pages.

## Technology Stack

- Frontend: Next.js, React, TypeScript, Tailwind CSS
- Backend: Node.js, Express.js, TypeScript, MVC Architecture
- Database: MongoDB Atlas
- Authentication: BetterAuth, JWT
- Payment: Stripe Checkout and Webhooks (Sandbox)
- Media: ImgBB
- Deployment: Vercel

## NPM Packages

Next.js, React, React DOM, TypeScript, Tailwind CSS, Sonner, Lucide React, BetterAuth, Radix Slot, clsx, tailwind-merge, class-variance-authority, Express, MongoDB, JSON Web Token, Stripe, Zod, Helmet, CORS, Multer, express-rate-limit and dotenv.

## Test Payment

Use Stripe Sandbox only:

- Card number: 4242 4242 4242 4242
- Expiry: Any future date
- CVC: Any three digits

## Local Installation

Install the dependencies using `npm ci`.

Configure the required environment variables using `.env.example`.

Run `npm run dev` to start the development server.

Never commit private API keys or environment files.