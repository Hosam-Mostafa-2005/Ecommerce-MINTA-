# MINTA — Frontend Authentication Integration Audit

## 1. Executive Summary
A read-only audit of `naqla-ecommerce/` confirms that the MINTA React + TypeScript frontend currently has **zero authentication implementation**: no Login/Register pages, no auth store, no route guards, and no backend HTTP client. Product data comes exclusively from DummyJSON (`https://dummyjson.com`), Cart and Wishlist are persisted locally via Zustand (`localStorage`), and Checkout/Orders are simulated locally in `localStorage`. Integrating the new Express + MongoDB cookie-based authentication (`minta_token` `HttpOnly` cookie) requires adding a dedicated backend API client with `credentials: "include"`, a minimal Zustand auth store hydrated on app boot via `GET /api/auth/me`, Login and Register pages using the existing `react-hook-form` + `zod` + `@hookform/resolvers` stack, and protected route wrappers for Checkout and Order Confirmation.

### Implementation Status Legend
- **Already implemented**: Exists and works in the codebase today.
- **Partially implemented**: Supporting infrastructure or UI patterns exist, but backend/auth wiring is missing.
- **Not implemented**: Absent from the codebase.
- **Recommended changes**: Minimal changes required for integration.

---

## 2. Existing Authentication Implementation
- **Authentication feature folder (`src/features/auth/`)**: **Not implemented** (no `*auth*` files exist anywhere in `naqla-ecommerce/src/`).
- **Header & Navigation (`naqla-ecommerce/src/components/layout/Header.tsx`)**: **Partially implemented** for utility navigation — contains `Home`, `Shop`, `Categories`, search bar, Wishlist link (`/wishlist`), and Cart link (`/cart`), but has **no** Login, Register, Account, or Logout controls.
- **Footer (`naqla-ecommerce/src/components/layout/Footer.tsx`)**: **Partially implemented** — contains `Explore` and `Your Account & Shopping` (`/wishlist`, `/cart`, `/checkout`), with **no** Login/Register links.
- **Form Validation Stack (`naqla-ecommerce/package.json`)**: **Already implemented** — `react-hook-form` (`^7.93.0`), `zod` (`^4.6.7`), and `@hookform/resolvers` (`^7.0.16`) are installed and used in `CheckoutPage.tsx`.

---

## 3. Login and Register Page Analysis
- **Login Page**: **Not implemented**.
- **Register Page**: **Not implemented**.
- **Auth Forms & Zod Schemas**: **Not implemented**.
- **Login / Register Navigation Links**: **Not implemented** in `Header.tsx`, `Footer.tsx`, or `router.tsx`.

### Recommended Additions
- Create `src/features/auth/pages/LoginPage.tsx` (`email`, `password`) and `src/features/auth/pages/RegisterPage.tsx` (`firstName`, `lastName`, `email`, `password`), matching MINTA's surface/input tokens observed in `CheckoutFormSections.tsx` and validated with `react-hook-form` + `zodResolver`.
- Add `/login` and `/register` routes in `src/app/router.tsx` and subtle Sign In / Account links in `Header.tsx` (and optionally `Footer.tsx`).

---

## 4. API Infrastructure Analysis
Inspected:
- `naqla-ecommerce/src/lib/api/config.ts`:
  - **Already implemented (DummyJSON only)**: Exports `API_BASE_URL = "https://dummyjson.com"` and `API_ENDPOINTS` for `/products`, `/products/:id`, `/products/search`, `/products/categories`, and `/products/category/:category`.
  - **Not implemented**: No backend API base URL (`VITE_API_URL` or `http://localhost:5000`) or `/api/auth/*` / `/api/orders/*` endpoint definitions.
- `naqla-ecommerce/src/lib/api/client.ts`:
  - **Already implemented (DummyJSON client)**: Exports `ApiError` and `fetchJson<T>(path, options)` using native `fetch`.
  - **Gap — `credentials: "include"`**: **Not implemented**. `fetchJson` does **not** pass `credentials: "include"` in `fetch(url, ...)`, nor does it automatically set `"Content-Type": "application/json"` for JSON request bodies or parse JSON error messages returned by the Express backend (`{ success: false, message, errors }`).
  - **Important**: Do **not** add `credentials: "include"` to the DummyJSON client (`fetchJson`), as DummyJSON does not need cookies and cross-origin wildcard CORS can conflict with credentialed requests.

### Recommended Changes
- Keep `config.ts` / `fetchJson` dedicated to DummyJSON.
- Create a separate backend client (`src/lib/api/backendClient.ts` + `BACKEND_BASE_URL` using `import.meta.env.VITE_API_URL || "http://localhost:5000"` in `config.ts` or `backendConfig.ts`) that:
  - Always sends `credentials: "include"` so `minta_token` `HttpOnly` cookies are stored and sent automatically.
  - Sets `Content-Type: application/json` when a body is provided.
  - Parses backend `{ success, message, errors }` JSON error payloads into `ApiError` (with `status` and optional field `errors`).

---

## 5. State Management Analysis
Inspected:
- `naqla-ecommerce/src/features/cart/store/useCartStore.ts` (**Already implemented**): Zustand `persist` store (`minta-cart-storage` in `localStorage`) managing `items`, `savedForLater`, `itemCount`, `addItem`, `updateQuantity`, `removeItem`, `saveForLater`, `moveToCart`, `clearCart`.
- `naqla-ecommerce/src/features/wishlist/store/useWishlistStore.ts` (**Already implemented**): Zustand `persist` store (`minta-wishlist-storage` in `localStorage`) managing `items`, `addItem`, `removeItem`, `toggleItem`, `isInWishlist`, `clearWishlist`.
- **Auth Store**: **Not implemented**.

### Recommended Minimal Auth Store (`src/features/auth/store/useAuthStore.ts`)
Do **not** persist `user` or `isAuthenticated` in `localStorage` as the source of truth—the `HttpOnly` `minta_token` cookie is the source of truth.
```ts
export interface AuthUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isInitialized: boolean;
  setUser: (user: AuthUser | null) => void;
  initializeAuth: () => Promise<void>;
  logout: () => Promise<void>;
}
```
- **Session Restoration (`GET /api/auth/me`)**:
  - Call `initializeAuth()` once at app startup (inside `AppProviders` in `src/app/providers.tsx` or a root auth initializer).
  - `initializeAuth()` sets `isLoading: true`, calls `GET /api/auth/me` with `credentials: "include"`:
    - On `200`: sets `user`, `isAuthenticated: true`, `isLoading: false`, `isInitialized: true`.
    - On `401` / error: sets `user: null`, `isAuthenticated: false`, `isLoading: false`, `isInitialized: true`.

---

## 6. Routing Analysis
Inspected `naqla-ecommerce/src/app/router.tsx`:
- **Existing Public Routes (All 8 routes are currently public)**:
  - `/` (`HomePage`)
  - `/products` (`ProductsListingPage`)
  - `/products/:productId` (`ProductDetailsPage`)
  - `/categories` (`CategoriesPage`)
  - `/wishlist` (`WishlistPage`)
  - `/cart` (`ShoppingCartPage`)
  - `/checkout` (`CheckoutPage`)
  - `/order-confirmation/:orderId` (`OrderConfirmationPage`)
- **Existing Protected Routes**: **None** (**Not implemented**).
- **Login & Register Routes**: **Not implemented**.

### Recommended Route Classification
- **Public browsing & pre-checkout routes (keep public)**: `/`, `/products`, `/products/:productId`, `/categories`, `/wishlist`, `/cart`.
- **Guest-only (redirect to `/` or intended destination if already authenticated)**: `/login`, `/register`.
- **Protected routes (require authentication via a `ProtectedRoute` wrapper)**:
  - `/checkout` — Unauthenticated users clicking Checkout should be redirected to `/login?redirect=/checkout` (preserving cart items in `useCartStore`) and returned to `/checkout` immediately after login/registration.
  - `/order-confirmation/:orderId` — Once orders move to the backend, order details belong to the authenticated user.
  - (Future) `/orders` — User order history page.
- **Important**: `ProtectedRoute` must wait until `isInitialized === true` before redirecting, so refreshing `/checkout` or `/order-confirmation/:orderId` while logged in does not prematurely bounce the user to `/login`.

---

## 7. Checkout and Order Flow Analysis
Inspected:
- `naqla-ecommerce/src/features/checkout/pages/CheckoutPage.tsx`
- `naqla-ecommerce/src/features/checkout/components/CheckoutFormSections.tsx`
- `naqla-ecommerce/src/features/checkout/components/CheckoutSummarySidebar.tsx`
- `naqla-ecommerce/src/features/checkout/schemas/checkoutSchema.ts`
- `naqla-ecommerce/src/features/orders/services/orderService.ts`
- `naqla-ecommerce/src/features/orders/types/order.ts`
- `naqla-ecommerce/src/features/orders/pages/OrderConfirmationPage.tsx`

### Current Behavior (Already Implemented Locally)
1. `CheckoutPage.tsx` uses `useForm` + `zodResolver(checkoutSchema)` and reads `items`, `itemCount`, `clearCart` from `useCartStore` and `calculateCartTotals(items)`.
2. `onSubmit` calls `submitSimulatedOrder({ formValues, items, totals })` in `orderService.ts`.
3. `submitSimulatedOrder` waits `650ms`, generates a random `MNT-XXXX-XXXX` ID, writes `OrderRecord` to `window.localStorage` under `"minta-orders-storage"`, and returns it.
4. `CheckoutPage.tsx` calls `clearCart()` and navigates to `/order-confirmation/${order.orderId}`.
5. `OrderConfirmationPage.tsx` reads `orderId` from `useParams()` and synchronously calls `getOrderById(orderId)` from `localStorage`.

### Required Changes for Backend Integration
1. **Checkout Pre-fill & Auth**: Once authenticated, `CheckoutPage.tsx` can optionally pre-fill `fullName` (`${user.firstName} ${user.lastName}`) and `email` (`user.email`) from `useAuthStore` while keeping them editable.
2. **Replace `submitSimulatedOrder` (after Backend Orders Phase is built)**: Update `orderService.ts` to `POST /api/orders` via `backendClient` (`credentials: "include"`), sending cart items and shipping/payment metadata (never raw card numbers).
3. **Update `OrderConfirmationPage.tsx`**: Replace synchronous `getOrderById(orderId)` `localStorage` lookup with an async TanStack Query hook (`GET /api/orders/:orderId` with `credentials: "include"`), adding loading skeleton and 401/404 error states.

---

## 8. Files That Need Modification (Future Integration Scope)
- **New Files**:
  - `src/lib/api/backendClient.ts` (backend fetch wrapper with `credentials: "include"`)
  - `src/features/auth/types/auth.ts`
  - `src/features/auth/services/authService.ts`
  - `src/features/auth/schemas/authSchemas.ts` (`loginSchema`, `registerSchema`)
  - `src/features/auth/store/useAuthStore.ts`
  - `src/features/auth/components/ProtectedRoute.tsx`
  - `src/features/auth/pages/LoginPage.tsx`
  - `src/features/auth/pages/RegisterPage.tsx`
- **Existing Files to Modify**:
  - `src/lib/api/config.ts` (add `BACKEND_API_BASE_URL` and auth/order endpoint constants)
  - `src/app/providers.tsx` (trigger `initializeAuth()` on app mount)
  - `src/app/router.tsx` (add `/login`, `/register`, and wrap `/checkout` & `/order-confirmation/:orderId` with `ProtectedRoute`)
  - `src/components/layout/Header.tsx` (add Sign In / Account & Logout UI)
  - `src/features/checkout/pages/CheckoutPage.tsx` (optional user pre-fill; later wire to backend `POST /api/orders`)
  - `src/features/orders/services/orderService.ts` & `src/features/orders/pages/OrderConfirmationPage.tsx` (later wire to backend Orders API)

---

## 9. Proposed Implementation Architecture
- **Dual API Layer**: `fetchJson` (`https://dummyjson.com`) remains untouched for catalog/categories; `backendFetchJson` (`VITE_API_URL || http://localhost:5000`) handles `/api/auth/*` and `/api/orders/*` with `credentials: "include"`.
- **Auth State**: Single Zustand store `useAuthStore` (non-persisted, hydrated via `GET /api/auth/me` on mount).
- **Forms**: `react-hook-form` + `zod` + `@hookform/resolvers` matching `CheckoutPage.tsx`.
- **Route Guards**: `ProtectedRoute` waits for `isInitialized` before rendering or redirecting to `/login?redirect=<path>`.

---

## 10. Recommended Implementation Sequence
1. Add `BACKEND_API_BASE_URL` and `backendFetchJson` (`credentials: "include"`).
2. Add `auth.ts` types, `authService.ts` (`register`, `login`, `logout`, `getMe`), and `useAuthStore.ts`.
3. Wire `initializeAuth()` in `AppProviders`.
4. Build `LoginPage.tsx`, `RegisterPage.tsx`, `authSchemas.ts`, and `ProtectedRoute.tsx`.
5. Register `/login`, `/register`, and guard `/checkout` in `router.tsx`; add Header account/auth controls.
6. Verify full flow (`register` → `login` → refresh `/me` → `/checkout` redirect/return → `logout`) against the running Express + MongoDB backend.
7. Implement Backend Orders Phase and migrate `orderService.ts` / `OrderConfirmationPage.tsx` off `localStorage`.

---

## 11. Potential Risks and Compatibility Issues
- **Cross-Origin Cookies in Development**: Frontend runs on `http://localhost:5173` and backend on `http://localhost:5000`. Both use `localhost`, and the backend sets `sameSite: "lax"`, `secure: false` in `development`, which works over HTTP—**avoid mixing `127.0.0.1` and `localhost`** between `FRONTEND_URL` and the browser URL, as browsers treat them as different sites/origins for cookies and CORS.
- **Vite Environment Variables**: `naqla-ecommerce` currently has no `.env` file; `VITE_API_URL` should default cleanly to `http://localhost:5000` in development.
- **Refresh Race on Protected Routes**: Navigating directly to `/checkout` on page reload would wrongly redirect to `/login` if `ProtectedRoute` does not wait for `isInitialized === true`.
- **Cart Preservation**: `useCartStore` persists in `localStorage`, so redirecting an unauthenticated user from `/checkout` to `/login` and back will preserve their cart items without extra code.
- **Zod v4 Compatibility**: Frontend uses `zod@^4.6.7` with `@hookform/resolvers@^7.0.16` (already working in `CheckoutPage.tsx`); auth schemas should follow the exact same `zod` + `zodResolver` pattern.
