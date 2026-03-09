# Ecoyaan Checkout Flow

## Live Demo
https://ecoyaan-checkout-flow-tau.vercel.app/cart

A production-grade, multi-step checkout experience built with **Next.js 15**, **TypeScript**, **Tailwind CSS v4**, **Zustand**, **react-hook-form**, and **zod**. Demonstrates real server-side rendering, clean state management, form validation, route guards, and a polished responsive UI.

---

## Tech Stack

| Layer            | Technology                             |
|------------------| ---------------------------------------|
| Framework        | Next.js 15 (App Router)                |
| Language         | TypeScript                             |
| Styling          | Tailwind CSS v4                        |
| State Management | Zustand                                |
| Form Handling    | react-hook-form + @hookform/resolvers  |
| Validation       | zod                                    |
| Testing          | Jest + ts-jest                         |

## Why App Router?

The **Next.js App Router** was chosen over Pages Router because:

1. **Server Components by default** — The cart page (`app/cart/page.tsx`) is a Server Component that fetches data on the server with zero client-side JavaScript for the initial render. This is true SSR, not `useEffect` fetching.
2. **Granular client boundaries** — Only the interactive parts (forms, buttons, store hydration) use `"use client"`, keeping the JS bundle small.
3. **Colocation** — Layouts, pages, and API routes live in the same `app/` directory tree, making the routing structure self-documenting.
4. **Future-proof** — App Router is the recommended architecture from Next.js and will receive all future improvements.

## How SSR Works

```
Server (Node.js)                              Browser
┌────────────────────┐                        ┌───────────────┐
│ app/cart/page.tsx  │──── fetchCart() ------→│ cart-client   │
│ (Server Component) │     returns Cart       │ (Client)      │
│ Awaits data, then  │──── props ------------→│ Hydrates      │
│ renders HTML       │                        │ Zustand store │
└────────────────────┘                        └───────────────┘
```

1. `app/cart/page.tsx` is an `async` Server Component.
2. It calls `fetchCart()` which simulates a 300ms backend delay and returns the mock cart.
3. The resolved data is passed as props to `<CartClient cart={cart} />`, a client component.
4. The HTML is fully rendered on the server **with real data** before reaching the browser.
5. On the client, `CartClient` hydrates the Zustand store so all downstream checkout pages have access to the cart.

## State Management

**Zustand** was chosen for its simplicity and minimal boilerplate:

- **`cart`** — Set once from SSR data, read everywhere
- **`shippingAddress`** — Set when the address form is submitted
- **`checkoutStep`** — Tracks flow progression for route guards
- **`resetCheckout()`** — Clears transient state (address, step) but preserves the cart

Route guards on each checkout page redirect users to the correct step if they try to skip ahead.

## Validation

Shipping address validation uses a **zod schema** integrated with **react-hook-form** via `@hookform/resolvers`:

- Full name: required, max 100 chars
- Email: required, valid email format
- Phone: required, exactly 10 digits
- PIN code: required, exactly 6 digits (Indian standard)
- City / State: required, max 50 chars

Inline errors appear immediately on blur/submit and persist until corrected.

## Folder Structure

```
src/
├── app/
│   ├── api/cart/route.ts        # GET /api/cart — mock backend endpoint
│   ├── cart/
│   │   ├── page.tsx             # Server Component (SSR)
│   │   └── cart-client.tsx      # Client hydration + cart UI
│   ├── checkout/
│   │   ├── layout.tsx           # Shared checkout layout
│   │   ├── address/page.tsx     # Shipping form
│   │   ├── payment/page.tsx     # Payment confirmation
│   │   └── success/page.tsx     # Order success
│   ├── layout.tsx               # Root layout (header, footer)
│   ├── globals.css              # Tailwind imports + base styles
│   └── page.tsx                 # Redirects / → /cart
├── components/
│   ├── checkout/
│   │   ├── address-summary.tsx
│   │   ├── cart-item-card.tsx
│   │   ├── checkout-progress.tsx
│   │   ├── order-summary.tsx
│   │   └── shipping-form.tsx
│   └── ui/
│       ├── button.tsx
│       └── input.tsx
├── lib/
│   ├── api.ts                   # fetchCart() – async server utility
│   ├── format.ts                # INR currency formatter
│   ├── mock-data.ts             # Mock cart payload
│   ├── pricing.ts               # Subtotal / grand total helpers
│   └── validation.ts            # Zod shipping schema
├── store/
│   └── checkout-store.ts        # Zustand store
├── types/
│   └── index.ts                 # TypeScript interfaces
└── __tests__/
    ├── pricing.test.ts
    └── validation.test.ts
```

## Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Open in your browser
# http://localhost:3000
```

## Running Tests

```bash
npm test
```

## Deployment (Vercel)

This project is ready to deploy on Vercel with zero configuration:

```bash
# Option A: Push to GitHub and connect to Vercel dashboard

# Option B: Deploy via CLI
npx vercel
```

Vercel automatically detects Next.js, runs `next build`, and deploys. No environment variables are required for this MVP.

## Tradeoffs & Assumptions

- **Mock data only** — Cart data is hardcoded. In production, this would be a database or API call. The SSR pattern remains identical.
- **No authentication** — There is no user session. In a real app, the cart would be tied to an authenticated user.
- **Client-side route guards** — Guards use `useEffect` + `router.replace()`. In production, middleware-based guards would be more robust but add complexity beyond this MVP scope.
- **No persistent state** — Zustand state lives in memory. A page refresh loses checkout progress. In production, state would be persisted to `sessionStorage` or a server-side session.
- **Simulated payment** — The "Pay Securely" button simulates a 1.5s delay. No real payment gateway is integrated.
- **Placeholder images** — Product images use `via.placeholder.com`. In production, these would be real CDN-hosted product photos.

## Screenshots

Screenshots can be captured after running the application locally. The UI includes:
- Cart page with two-column layout (items + summary)
- Address form with inline validation errors
- Payment confirmation with address and order review
- Success page with order confirmation

All pages are fully responsive across mobile, tablet, and desktop viewports.
