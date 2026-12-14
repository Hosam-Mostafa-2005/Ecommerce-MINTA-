# MINTA Backend — Phase 4: Login, Logout & JWT Authentication Report

## 1. Overview
Implemented JWT cookie-based authentication for the MINTA backend, adding `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`, and `authenticateMiddleware`, while preserving `POST /api/auth/register`. Per Phase 4 scope, no frontend files, Order models, roles, password reset, email verification, or refresh tokens were added, and no Git commit was created.

## 2. Login Flow
1. `loginSchema` (`src/features/auth/schemas/login.schema.ts`) strictly validates `email` (trimmed, lowercased, valid email) and `password` (non-empty string), returning `400` on invalid input.
2. `loginController` (`src/features/auth/controllers/login.controller.ts`) queries `User.findOne({ email }).select("+password")` and compares the submitted password with `bcrypt.compare`.
3. Both nonexistent email and incorrect password return the exact same `401` response (`"Invalid email or password"`) to prevent account enumeration.
4. On success, signs an `HS256` JWT with `sub: user._id.toString()` and `expiresIn: "7d"`, sets it in an `HttpOnly` cookie (`minta_token`), and returns `200` with safe user fields (`id`, `firstName`, `lastName`, `email`).

## 3. JWT Implementation
- Centralized in `src/features/auth/utils/authCookie.ts`:
  - Uses `jsonwebtoken` (`9.0.3`) with `env.JWT_SECRET` (validated as required in `src/config/env.ts`).
  - Signing: `jwt.sign({}, env.JWT_SECRET, { algorithm: "HS256", expiresIn: "7d", subject: userId })`.
  - Verification: `jwt.verify(token, env.JWT_SECRET, { algorithms: ["HS256"] })`, enforcing signature, algorithm, and expiration.

## 4. Cookie Configuration
- Cookie name: `minta_token`
- Options (`getAuthCookieOptions()`):
  - `httpOnly: true` (inaccessible to client-side JavaScript)
  - `secure: env.NODE_ENV === "production"` (`false` in local HTTP dev, `true` in HTTPS production)
  - `sameSite: env.NODE_ENV === "production" ? "none" : "lax"` (supports cross-origin frontend/backend deployment in production over HTTPS while working on local `http://localhost` development)
  - `path: "/"`
  - `maxAge: 7 * 24 * 60 * 60 * 1000` (7 days, matching JWT expiration)
- `logoutController` clears `minta_token` using `res.clearCookie(AUTH_COOKIE_NAME, getAuthCookieOptions())` with matching options/path.

## 5. Authentication Middleware
- `authenticateMiddleware` (`src/features/auth/middleware/authenticate.middleware.ts`):
  - Reads `req.cookies?.minta_token`.
  - Rejects missing, malformed, invalid-signature, or expired tokens with `401`.
  - Validates that `payload.sub` is a valid Mongoose ObjectId and attaches `req.user = { id: userId }` (typed via `src/types/express.d.ts`).
  - Never trusts user IDs from request bodies or query parameters.

## 6. API Endpoints
- `POST /api/auth/register` — Existing registration endpoint (preserved).
- `POST /api/auth/login` — Authenticates user and sets `minta_token` cookie (`200` / `400` / `401`).
- `POST /api/auth/logout` — Clears `minta_token` cookie (`200`). Note: stateless JWTs remain cryptographically valid until expiration; clearing the cookie removes client credentials.
- `GET /api/auth/me` — Protected by `authenticateMiddleware`; fetches safe user fields from MongoDB and returns `401` if the account no longer exists.

## 7. Files Created / Modified
- Modified: `backend/src/config/env.ts` (required `JWT_SECRET`)
- Created: `backend/src/types/express.d.ts`
- Created: `backend/src/features/auth/utils/authCookie.ts`
- Created: `backend/src/features/auth/schemas/login.schema.ts`
- Created: `backend/src/features/auth/middleware/authenticate.middleware.ts`
- Created: `backend/src/features/auth/controllers/login.controller.ts`
- Created: `backend/src/features/auth/controllers/me.controller.ts`
- Created: `backend/src/features/auth/controllers/logout.controller.ts`
- Modified: `backend/src/features/auth/routes/auth.routes.ts`
- Created: `Docs/reports/backend-phase-4-authentication.md`

## 8. Security Considerations & CSRF Strategy
- Password hashes are never returned or logged, and `JWT_SECRET` is never hardcoded or logged.
- Generic `401` login error prevents email enumeration.
- **CSRF Considerations**: Because `HttpOnly` cookies are sent automatically by browsers, cross-site requests could attach `minta_token` if unprotected. In development `sameSite: "lax"` blocks cross-site POSTs; in production where frontend and backend may be on separate origins (`sameSite: "none"` + `secure: true`), strict `cors({ origin: env.FRONTEND_URL, credentials: true })` and JSON `Content-Type` requirements trigger CORS preflight and block unauthorized origins from reading responses or submitting JSON mutations. If non-JSON form endpoints are ever added, explicit CSRF tokens should be introduced.

## 9. Test Results
- `npm run typecheck` (`tsc --noEmit`): **Passed** (exit code `0`).
- `npm run build` (`tsc`): **Passed** (exit code `0`).
- Live HTTP tests against `http://localhost:5000` + MongoDB (`minta`):
  1. Valid login (after registration, uppercase email normalized): `200`, `HttpOnly` `minta_token` cookie set, no `password` returned.
  2. Incorrect password: `401` (`"Invalid email or password"`).
  3. Nonexistent email: `401` (`"Invalid email or password"`).
  4. Missing credentials: `400` (`"Invalid login data"`).
  5. `GET /api/auth/me` with valid cookie: `200`, returns `{ id, firstName, lastName, email }`.
  6. `GET /api/auth/me` without cookie: `401` (`"Authentication required"`).
  7. `GET /api/auth/me` with invalid token: `401` (`"Invalid or expired authentication token"`).
  8. `GET /api/auth/me` with expired token (`expiresIn: "-1s"`): `401` (`"Invalid or expired authentication token"`).
  9. `POST /api/auth/logout`: `200`, `Set-Cookie` clears `minta_token`.
  10. Login after registration: `200` and `/me` succeeded with registered account.
  11. Existing `POST /api/auth/register`: `201`, no `password` returned (test record cleaned up from MongoDB after testing).

## 10. Remaining Limitations
- Stateless JWT logout clears the browser cookie only; there is no server-side token revocation blocklist or refresh-token rotation.
- Order Management endpoints and frontend auth integration are deferred to upcoming phases.
- No Git commit was created (per Phase 4 instructions).
