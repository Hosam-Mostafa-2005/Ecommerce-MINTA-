# MINTA — Comprehensive Full Project Technical Audit

**Audit Mode:** Read-Only Inspection (Findings Only — Zero Code/Config Modifications)  
**Audit Date:** 2026-12-14  
**Scope:** Full repository (`naqla-ecommerce/` frontend + `backend/` Express/MongoDB API + integration + deployment readiness + testing/quality)

---

## 1. Executive Summary
A comprehensive read-only audit of the MINTA E-Commerce Marketplace confirms a **clean, well-structured full-stack foundation** with strong TypeScript discipline, clear separation of concerns, consistent MINTA design tokens, and passing static checks across both frontend (`eslint`, `tsc -b`, `vite build`) and backend (`tsc --noEmit`, `tsc`).

However, the audit identified **14 findings** across security, state synchronization, performance, deployment readiness, and testing—most notably:
1. **Unverified client-submitted order item prices** (`MINTA-SEC-001`, High — structural consequence of DummyJSON-only products without a backend catalog).
2. **Missing rate limiting** on authentication and order creation endpoints (`MINTA-SEC-002`, High).
3. **Absence of automated unit/integration tests** in both `naqla-ecommerce` and `backend` (`MINTA-TEST-001`, High).
4. **Medium-severity operational & UX gaps**: weak `JWT_SECRET` length validation, stateless logout without token revocation, missing graceful shutdown / security headers (`helmet`), `401` auth-store sync on order pages, eager single-chunk `764.95 kB` frontend bundle, and missing frontend `.env.example`.

---

## 2. Overall Project Health
**Assessment: Good (Development / Assessment Ready) — Needs Hardening Before Public Production**

- **Strengths**: Clean feature-based modular architecture, strict Zod validation on both sides, `HttpOnly` cookie JWT auth, ownership-scoped MongoDB order queries, integer-cent financial math matching frontend cart calculations, and zero raw card credential storage.
- **Primary Gaps**: Automated test coverage, API rate limiting, production security/lifecycle hardening (`helmet`, graceful shutdown, stronger `JWT_SECRET` enforcement), and route-level code splitting.

---

## 3. Audit Scope and Methodology
- **Static Checks Executed**:
  - Frontend (`naqla-ecommerce/`): `npm run lint` (`eslint .`) and `npm run build` (`tsc -b && vite build`).
  - Backend (`backend/`): `npm run typecheck` (`tsc --noEmit`) and `npm run build` (`tsc`).
- **Source Inspection**:
  - Frontend: `src/app/`, `src/lib/api/`, `src/components/layout/`, `src/components/shared/`, `src/features/{auth,cart,categories,checkout,home,orders,products,wishlist}/`, `index.html`, `package.json`.
  - Backend: `src/config/`, `src/models/`, `src/features/{auth,orders}/`, `src/routes/`, `src/types/`, `src/app.ts`, `src/server.ts`, `.env.example`, `package.json`, `tsconfig.json`.
- **No modifications** were made to source code, configs, dependencies, or databases.

### Summary Findings Table

| ID | Severity | Category | Finding | Affected Area | Confidence |
|---|---|---|---|---|---|
| MINTA-SEC-001 | **HIGH** | Financial / Security | Client-submitted item prices trusted without backend catalog verification | `backend/src/features/orders/` | High |
| MINTA-SEC-002 | **HIGH** | Security | Missing rate limiting on auth and order endpoints | `backend/src/app.ts`, `routes/` | High |
| MINTA-TEST-001 | **HIGH** | Testing & Quality | Zero automated unit or integration test suites configured | `naqla-ecommerce/`, `backend/` | High |
| MINTA-SEC-003 | **MEDIUM** | Security / Env | `JWT_SECRET` allows 1-char strings; `MONGODB_URI` optional in Zod schema | `backend/src/config/env.ts` | High |
| MINTA-SEC-004 | **MEDIUM** | Security / Auth | Stateless JWT logout does not revoke active tokens server-side | `backend/src/features/auth/` | High |
| MINTA-SEC-005 | **MEDIUM** | Security / CSRF | Cross-origin `sameSite: "none"` cookie auth lacks explicit CSRF token | `authCookie.ts`, `app.ts` | High |
| MINTA-BE-001 | **MEDIUM** | Backend / Ops | No graceful shutdown (`SIGTERM`/`SIGINT`) or HTTP security headers | `backend/src/server.ts`, `app.ts` | High |
| MINTA-FE-001 | **MEDIUM** | Frontend / State | `401` on Order pages shows error UI without clearing `useAuthStore` | `OrderConfirmationPage`, `MyOrdersPage`, `OrderDetailsPage` | High |
| MINTA-FE-002 | **MEDIUM** | Frontend / UX | `OrderDetailsPage` fallback condition can flash "Order Not Found" | `OrderDetailsPage.tsx` | High |
| MINTA-PERF-001 | **MEDIUM** | Performance | Single eager JS bundle (`764.95 kB` / `206.60 kB` gzip) with no lazy routes | `naqla-ecommerce/src/app/router.tsx` | High |
| MINTA-OPS-001 | **MEDIUM** | Deployment | No frontend `.env.example`; backend CORS assumes single `FRONTEND_URL` | `naqla-ecommerce/`, `backend/src/app.ts` | High |
| MINTA-FE-003 | **LOW** | Frontend / React | Uncleaned `window.setTimeout` feedback timers on rapid clicks / unmount | `ProductCard`, `ProductListRow`, `OrderInfoCards` | High |
| MINTA-PERF-002 | **LOW** | Performance | `CategoriesPage` dispatches N+1 DummyJSON preview requests on first visit | `CategoriesPage.tsx`, `useProducts.ts` | High |
| MINTA-INFO-001 | **INFO** | Architecture | Simulated payment & two `Docs/reports/` directories in repo | Repo-wide / `Docs/reports/` | High |

---

## 4. Project Architecture Findings
- **Frontend (`naqla-ecommerce/`)**: Feature-sliced structure (`features/{auth,cart,categories,checkout,home,orders,products,wishlist}`) with clean separation between API clients (`src/lib/api/`), Zustand stores, TanStack Query hooks, Zod schemas, and UI components.
- **Backend (`backend/`)**: Clean separation (`config/`, `models/`, `features/{auth,orders}/{controllers,services,schemas,routes,middleware}`), ESM + TypeScript `NodeNext`.
- **Observation (`MINTA-INFO-001`)**: Reports exist in both `<root>/Docs/reports/` and `<root>/naqla-ecommerce/Docs/reports/`, which is non-breaking but slightly splits documentation history.

---

## 5. Frontend Findings

### `MINTA-FE-001` (MEDIUM — State Synchronization)
- **Affected Files**: `naqla-ecommerce/src/features/orders/pages/OrderConfirmationPage.tsx`, `MyOrdersPage.tsx`, `OrderDetailsPage.tsx`.
- **Description**: Unlike `CheckoutPage.tsx` (which calls `setUser(null)` on `401`), the three order-viewing pages display a `"Session Expired"` UI on `401` without resetting `useAuthStore`.
- **Impact**: Header remains in authenticated state (`user.firstName` + `My Orders`) until page reload or manual logout.
- **Recommended Solution**: Clear `useAuthStore.getState().setUser(null)` (or expose a centralized `401` handler in `backendClient.ts` / query error handler) when a protected backend call returns `401`.

### `MINTA-FE-002` (MEDIUM — Conditional Rendering)
- **Affected File**: `naqla-ecommerce/src/features/orders/pages/OrderDetailsPage.tsx` (`OrderDetailsPage`).
- **Description**: The Not Found block uses `{!isLoading && (!isError || isNotFound) && !order && (...)}`. If `useOrder` is temporarily disabled (`isAuthenticated === false`), `isLoading` and `isError` are both `false` and `order` is `undefined`, briefly rendering `"Order Not Found"`.
- **Recommended Solution**: Gate the Not Found state on `isNotFound || (!isLoading && !isError && isFetched && !order)`.

### `MINTA-FE-003` (LOW — React Timer Lifecycle)
- **Affected Files**: `naqla-ecommerce/src/components/shared/ProductCard.tsx`, `src/features/products/components/ProductListRow.tsx`, `src/features/orders/components/OrderInfoCards.tsx`.
- **Description**: `window.setTimeout` calls for `"Added to Cart"` / `"Copied"` feedback are not stored in a `useRef` or cleared on unmount/re-click.
- **Impact**: Rapid clicks can reset the label prematurely from an earlier timer.
- **Recommended Solution**: Store the timer ID in a `useRef<number | null>(null)`, clear any existing timer before scheduling a new one, and clear on unmount.

---

## 6. Backend Findings

### `MINTA-BE-001` (MEDIUM — Process Lifecycle & Security Headers)
- **Affected Files**: `backend/src/server.ts`, `backend/src/app.ts`.
- **Description**: `server.ts` has no `SIGINT`/`SIGTERM` handler to close the HTTP server and disconnect Mongoose gracefully, and `app.ts` lacks `helmet` security headers.
- **Impact**: Unclean shutdowns during deployments/restarts; missing standard HTTP hardening headers.
- **Recommended Solution**: Capture the `http.Server` returned by `app.listen`, handle `SIGINT`/`SIGTERM` with `server.close` + `mongoose.disconnect()`, and add `helmet` middleware.

---

## 7. Security Findings

### `MINTA-SEC-001` (HIGH — Untrusted Client Prices)
- **Affected Files**: `backend/src/features/orders/services/order.service.ts` (`createOrderForUser`, `calculateOrderFinancials`), `backend/src/features/orders/schemas/order.schema.ts`.
- **Description**: Because products reside on DummyJSON and not in MongoDB, `POST /api/orders` accepts `items[].price` from the client.
- **Why it is a problem / Impact**: A logged-in user can tamper with the request payload (e.g., setting `price: 0.01`) and create a persisted order at an arbitrary price.
- **Recommended Solution**: Either maintain a backend product catalog/price cache or fetch/verify each `productId` against DummyJSON server-side during order creation.

### `MINTA-SEC-002` (HIGH — Missing Rate Limiting)
- **Affected Files**: `backend/src/app.ts`, `backend/src/features/auth/routes/auth.routes.ts`, `backend/src/features/orders/routes/order.routes.ts`.
- **Description**: No rate limiting middleware exists on `/api/auth/login`, `/api/auth/register`, or `/api/orders`.
- **Impact**: Susceptible to brute-force password guessing, automated registration spam, and order-creation flooding.
- **Recommended Solution**: Add `express-rate-limit` with strict limits on `/api/auth/*` and reasonable limits on `/api/*`.

### `MINTA-SEC-003` (MEDIUM — Weak `JWT_SECRET` Validation)
- **Affected File**: `backend/src/config/env.ts` (`envSchema`).
- **Description**: `JWT_SECRET` only requires `min(1)`, and `MONGODB_URI` is `optional()` in Zod.
- **Impact**: Weak secrets can be accepted in production; missing `MONGODB_URI` is only caught later in `connectDatabase()`.
- **Recommended Solution**: Enforce `JWT_SECRET: z.string().min(32)` in production and require `MONGODB_URI` in `envSchema`.

### `MINTA-SEC-004` (MEDIUM — Stateless JWT Logout)
- **Affected Files**: `backend/src/features/auth/controllers/logout.controller.ts`, `authenticate.middleware.ts`.
- **Description**: Logout clears the `minta_token` cookie without revoking the JWT server-side.
- **Impact**: A previously copied/intercepted JWT remains valid until its 7-day expiry.
- **Recommended Solution**: Documented as a stateless JWT trade-off; for production hardening, introduce short-lived access tokens with refresh rotation or a token blocklist.

### `MINTA-SEC-005` (MEDIUM — CSRF Strategy in Cross-Origin Production)
- **Affected Files**: `backend/src/features/auth/utils/authCookie.ts`, `backend/src/app.ts`.
- **Description**: `sameSite: "none"` + `secure: true` in production relies on `cors({ origin: env.FRONTEND_URL, credentials: true })` and `application/json` preflights.
- **Recommended Solution**: Keep strict `application/json` enforcement (reject non-JSON `Content-Type` on mutations) or add double-submit CSRF tokens if cross-origin cookie auth is used in production.

---

## 8. Frontend–Backend Integration Findings
- **Contracts Verified**:
  - `authService.ts` (`register`, `login`, `logout`, `getMe`) and `orderService.ts` (`createOrder`, `getMyOrders`, `getOrderById`) match the exact backend endpoints, HTTP methods, request payloads, and response envelopes (`{ success, data }`).
  - `backendFetchJson` consistently sets `credentials: "include"` and parses backend `{ success: false, message, errors }` errors into `BackendApiError`.
  - DummyJSON `fetchJson` remains isolated without `credentials: "include"`.
  - Only gap found is `MINTA-FE-001` (`401` handling consistency on Order pages).

---

## 9. Orders and Financial Logic Findings
- **Consistency Verified**:
  - Frontend `cartCalculations.ts` and backend `order.service.ts` share identical rules: `FREE_SHIPPING_THRESHOLD = $100`, `STANDARD_SHIPPING_COST = $8`, `discount = 0`, `total = subtotal + shipping`.
  - Backend integer-cent arithmetic (`Math.round(item.price * 100) * item.quantity` → `/ 100`) prevents floating-point drift and avoids double conversion.
  - Payment safety: Raw card credentials (`cardNumber`, `cardCvv`, `cardExpiry`, `cardholderName`) are never sent to or stored by the backend; only `paymentMethod` (`"cod" | "card"`) and optional `cardLast4` are stored, and UI labels card payments as `(Simulated)`.
  - Client-supplied prices remain untrusted (`MINTA-SEC-001`).

---

## 10. Performance Findings

### `MINTA-PERF-001` (MEDIUM — Large Eager JS Bundle)
- **Affected File**: `naqla-ecommerce/src/app/router.tsx`.
- **Evidence**: `vite build` reports `dist/assets/index-DuxUmAov.js 764.95 kB | gzip: 206.60 kB` (warning > 500 kB) because all 12 route pages are imported statically.
- **Recommended Solution**: Use `React.lazy()` + `<Suspense>` for secondary routes (`/checkout`, `/orders`, `/orders/:orderId`, `/order-confirmation/:orderId`, `/login`, `/register`).

### `MINTA-PERF-002` (LOW — N+1 Category Previews)
- **Affected Files**: `naqla-ecommerce/src/features/categories/pages/CategoriesPage.tsx`, `src/features/products/hooks/useProducts.ts`.
- **Description**: `useCategoryPreviews` dispatches one DummyJSON request per category slug (~24 parallel requests) on first load.
- **Impact**: High initial burst of requests on `/categories` before TanStack Query caches them.

---

## 11. Testing and Quality Findings

### `MINTA-TEST-001` (HIGH — No Automated Test Suite)
- **Affected Areas**: `naqla-ecommerce/package.json`, `backend/package.json`.
- **Description**: No unit, integration, or E2E test runner (Vitest, Jest, Supertest, Playwright) is configured.
- **Untested Critical Logic**: Financial cent calculations, Zod schemas, `useCartStore` stock clamping & legacy `merge`, `authenticateMiddleware`, and order ownership checks (`_id` + `user`).
- **Recommended Solution**: Add Vitest (frontend + backend) and Supertest (backend API routes against a test MongoDB instance).

---

## 12. Deployment Readiness

### `MINTA-OPS-001` (MEDIUM — Frontend Env & CORS Origin Rigidity)
- **Affected Areas**: `naqla-ecommerce/` (missing `.env.example`), `backend/src/app.ts` (`cors`).
- **Description**: `naqla-ecommerce` has no `.env.example` documenting `VITE_API_URL`. Backend `cors` accepts a single `FRONTEND_URL` string, so `http://localhost:5173` vs `http://127.0.0.1:5173` or `www` vs apex domain mismatches fail CORS/cookies.
- **Recommended Solution**: Add `naqla-ecommerce/.env.example` with `VITE_API_URL=` and support a comma-separated `FRONTEND_URL` allowlist in `backend/src/app.ts`.

---

## 13. Findings by Severity
- **CRITICAL**: 0
- **HIGH**: 3 (`MINTA-SEC-001`, `MINTA-SEC-002`, `MINTA-TEST-001`)
- **MEDIUM**: 8 (`MINTA-SEC-003`, `MINTA-SEC-004`, `MINTA-SEC-005`, `MINTA-BE-001`, `MINTA-FE-001`, `MINTA-FE-002`, `MINTA-PERF-001`, `MINTA-OPS-001`)
- **LOW**: 2 (`MINTA-FE-003`, `MINTA-PERF-002`)
- **INFORMATIONAL**: 1 (`MINTA-INFO-001`)

---

## 14. Recommended Fix Priority (Roadmap Only — Not Executed)
- **Priority 0 (Critical)**: None identified.
- **Priority 1 (High-Risk)**:
  1. Add `express-rate-limit` to `/api/auth/*` and `/api/orders/*` (`MINTA-SEC-002`).
  2. Verify DummyJSON product prices server-side during `POST /api/orders` (`MINTA-SEC-001`).
  3. Introduce Vitest + Supertest unit/integration tests for financial math, auth middleware, and order ownership (`MINTA-TEST-001`).
- **Priority 2 (Medium)**:
  4. Enforce `JWT_SECRET` min length (`>= 32` in prod) and `MONGODB_URI` in `env.ts` (`MINTA-SEC-003`).
  5. Add `helmet`, graceful shutdown (`SIGINT`/`SIGTERM`), and explicit `FRONTEND_URL` allowlist (`MINTA-BE-001`, `MINTA-OPS-001`).
  6. Sync `useAuthStore` (`setUser(null)`) on `401` in Order pages and tighten `OrderDetailsPage` Not Found guard (`MINTA-FE-001`, `MINTA-FE-002`).
  7. Add `React.lazy()` route splitting in `router.tsx` and `naqla-ecommerce/.env.example` (`MINTA-PERF-001`, `MINTA-OPS-001`).
- **Priority 3 (Low-Priority)**:
  8. Clean up `setTimeout` refs on unmount (`MINTA-FE-003`) and consider batching/caching category previews (`MINTA-PERF-002`).

---

## 15. Areas That Passed Inspection
- **Static Builds & Linting**:
  - Backend `npm run typecheck`: **Passed** (exit code `0`).
  - Backend `npm run build`: **Passed** (exit code `0`).
  - Frontend `npm run lint`: **Passed** (exit code `0`).
  - Frontend `npm run build`: **Passed** (exit code `0`, built in `1.83s`).
- **Auth & Password Security**: `bcrypt` (12 rounds), `select: false` on `User.password`, generic `401` login error, `HttpOnly` cookie, `HS256` algorithm pinning, strict Zod schemas, `11000` duplicate-key handling.
- **Order Ownership & Cart Preservation**: MongoDB queries filter by `{ _id: orderId, user: req.user.id }`, `status: "pending"` is server-enforced, Cart clears only after `201` order creation, and Wishlist remains isolated and intact.

---

## 16. Checks Not Performed and Limitations
- **Not Run**: Live browser E2E tests (Checkout flow, Order Confirmation, My Orders pagination, Auth cookie roundtrip in browser) and live MongoDB runtime tests for Phase 6/7 were not executed during this read-only audit.
- **Static Review Only**: Financial calculations, `ProtectedRoute`/`GuestRoute` redirects, and `useOrder`/`useMyOrders` error handling were verified via static code inspection.
