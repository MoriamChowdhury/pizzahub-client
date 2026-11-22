# 🍕 PizzaHub: Pizza Ordering & Delivery Platform (Client)

PizzaHub is a role-based pizza ordering platform. Customers browse menus and place orders, vendors (restaurants) publish menu items and manage orders, and admins moderate users and menu items.

- **Live Site:** https://pizzahub-client-theta.vercel.app
- **Client Repo:** https://github.com/MoriamChowdhury/pizzahub-client
- **Server Repo:** https://github.com/MoriamChowdhury/pizzahub-server

## Features

- Email/password and Google authentication (Better Auth), role selection at sign up
- Admin accounts are never created via public signup
- Role-based dashboards (Customer, Vendor, Admin) with server-side route protection
- Browse menu with advanced search, category/location filter, price sorting, pagination
- Item details with image gallery and order form (delivery date, address, message)
- Duplicate order prevention, vendors/admins cannot order
- Vendor: menu CRUD with ImgBB uploads, accept/reject orders, free plan limit (3 active items)
- Stripe Checkout subscription (Premium) activated only by a verified webhook
- Admin: block/unblock users, approve/reject menu items, read-only transactions
- Dashboard stats cards and charts (Recharts)
- Dark/light mode, order status timeline
- Framer Motion (Motion) animations, responsive UI, custom 404/error/loading pages

## Tech Stack

Next.js (App Router), TypeScript, Tailwind CSS, ShadCN UI, Better Auth, MongoDB, Motion, Recharts, Sonner, next-themes, lucide-react, @vercel/functions, zod

## Installation

```bash
git clone https://github.com/MoriamChowdhury/pizzahub-client.git
cd pizzahub-client
npm install
cp .env.example .env.local   # fill in values
npm run dev
```

Runs at http://localhost:3000 (the server must also be running).

## Environment Variables

```
NEXT_PUBLIC_API_URL=
NEXT_PUBLIC_IMGBB_API_KEY=
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=
MONGODB_URI=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

## Challenges

### 1. Advanced search and sorting
`GET /api/menu?search=&category=&location=&sort=price_asc|price_desc|newest&page=&limit=`
Filters live in the URL query, so they survive reload and sharing. Search uses a debounced, case-insensitive regex across item name, description, category, location and vendor name. Sorting by price is done in the MongoDB aggregation, with pagination via `$facet`.

### 2. JWT / token verification
Better Auth issues a JWT (jwt plugin). The client sends `Authorization: Bearer <token>`. The Express `verifyJWT` middleware verifies the signature against the client's JWKS endpoint using `jose`, then loads the user from the database and checks `isBlocked`. The role always comes from the database, never from the token. `verifyRole(...)` then enforces role access. Missing, invalid, or expired tokens return 401; wrong role or blocked user returns 403.

### 3. Professional appearance
Consistent pizza theme, reusable components, skeleton loaders, empty/error states, dark mode.

## Notes
- Dashboard layout reads the session from a signed cookie cache (up to 1 day) to avoid database calls on reload in serverless. Real authorization is enforced on the Express API on every request.
- After a Premium subscription expires, existing items remain but new items follow the Free limit.

## Test Credentials

> These are test accounts on the live site: https://pizzahub-client-theta.vercel.app

| Role | Email | Password |
|---|---|---|
| Admin | `admin@gmail.com` | `Admin123` |
| Vendor 1 | `alexa@gmail.com` | `Alexa123` |
| Vendor 2 | `john@gmail.com` | `John123` |
| Customer | `nova@gmail.com` | `Nova123` |

> Google login creates a **Customer** account by default.

## Stripe Test Payment (Vendor Premium Subscription)

Stripe runs in **test (sandbox) mode**, so no real money is charged.

1. Sign in as a **Vendor** and open **Dashboard → Subscription**
2. Click **Upgrade to Premium** (you are redirected to Stripe Checkout)
3. Choose **USD** and pay with the test card below:

| Field | Value |
|---|---|
| Card number | `4242 4242 4242 4242` |
| Expiry (MM/YY) | `12/34` (any future date) |
| Security code (CVC) | `123` (any 3 digits) |
| Name on card | Any name |
| Billing country | Any |

4. After payment you are sent to the Payment Success page. Premium is activated **only after Stripe's verified webhook** arrives (usually within a few seconds)
5. Verify: Subscription page shows **Premium**, and the Admin **Transactions** page shows the payment

Other test cards:
- Declined card: `4000 0000 0000 0002`

> Note: Customers do not pay through Stripe. Stripe is used only for vendor subscriptions.