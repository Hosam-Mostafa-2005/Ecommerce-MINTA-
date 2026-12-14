# MINTA Backend — Phase 3: User Model & Registration API Report

## 1. Overview
Implemented the `User` Mongoose model, Zod registration validation, bcrypt password hashing, `POST /api/auth/register` endpoint, and centralized error handling (including MongoDB duplicate key `11000` protection). Per Phase 3 scope, no Login, Logout, JWT generation, Order models, or frontend changes were implemented, and no Git commit was created.

## 2. User Schema (`src/models/user.model.ts`)
- `firstName`: `String`, required, trimmed
- `lastName`: `String`, required, trimmed
- `email`: `String`, required, unique index, lowercase, trimmed
- `password`: `String`, required, `select: false`
- `timestamps: true` (`createdAt`, `updatedAt`)

## 3. Validation Rules (`src/features/auth/schemas/register.schema.ts`)
Validated with Zod (`registerSchema.strict()`):
- `firstName`: non-empty trimmed string
- `lastName`: non-empty trimmed string
- `email`: valid email, trimmed and lowercased
- `password`: minimum 8 characters
- Unexpected extra keys are rejected (`400 Bad Request`).

## 4. Registration Flow (`src/features/auth/controllers/register.controller.ts`)
1. Parse and validate `req.body` with `registerSchema.safeParse`.
2. Normalize email (`trim().toLowerCase()`).
3. Check for existing user by `email`; return `409 Conflict` if already registered.
4. Hash password with `bcrypt.hash(password, 12)`.
5. Persist user via `User.create(...)` (with MongoDB unique index + `11000` error handler protecting against concurrent duplicate inserts).
6. Return `201 Created` with safe user fields (`id`, `firstName`, `lastName`, `email`).

## 5. API Contract
- **Endpoint**: `POST /api/auth/register`
- **Success (`201 Created`)**:
  ```json
  {
    "success": true,
    "message": "Account created successfully",
    "data": {
      "user": {
        "id": "USER_ID",
        "firstName": "First",
        "lastName": "Last",
        "email": "user@example.com"
      }
    }
  }
  ```
- **Error Responses**:
  - `400 Bad Request`: Invalid/missing fields, unexpected properties, malformed JSON, or Mongoose validation error.
  - `409 Conflict`: Email already registered (pre-check or MongoDB `11000` duplicate key error).
  - `500 Internal Server Error`: Unexpected server errors (stack trace omitted outside `development`).

## 6. Files Created / Modified
- Created: `backend/src/models/user.model.ts`
- Created: `backend/src/features/auth/schemas/register.schema.ts`
- Created: `backend/src/features/auth/controllers/register.controller.ts`
- Created: `backend/src/features/auth/routes/auth.routes.ts`
- Modified: `backend/src/app.ts` (mounted `/api/auth`, added JSON parse, `11000`, and Mongoose `ValidationError` handling)
- Created: `Docs/reports/backend-phase-3-registration.md`

## 7. Security Considerations
- Plaintext passwords are never stored; passwords are hashed using `bcrypt` with 12 salt rounds.
- `password` has `select: false` on the schema and is never returned in registration responses.
- Email uniqueness is enforced both by pre-insert lookup and MongoDB's unique index (`11000` handled as `409`).
- Strict Zod schema rejects unexpected fields; production error responses omit stack traces and internal DB details.

## 8. Tests and Results
- `npm run typecheck` (`tsc --noEmit`): **Passed** (exit code `0`).
- `npm run build` (`tsc`): **Passed** (exit code `0`).
- Live HTTP + MongoDB verification against `http://localhost:5000`:
  1. `GET /api/health` → `200` (`{"success":true,"message":"MINTA API is running"}`).
  2. `POST /api/auth/register` (missing fields) → `400` (`Invalid registration data`).
  3. `POST /api/auth/register` (invalid email) → `400` (`Please provide a valid email address`).
  4. `POST /api/auth/register` (password `< 8` chars) → `400` (`Password must be at least 8 characters long`).
  5. `POST /api/auth/register` (unexpected `role` field) → `400` (`Invalid registration data`).
  6. `POST /api/auth/register` (valid input with whitespace & uppercase email) → `201` (`Account created successfully`, normalized email, no `password` field).
  7. `POST /api/auth/register` (duplicate email) → `409` (`An account with this email already exists`).
  8. MongoDB `users` collection check → Document found with bcrypt-hashed `password` (`$2...`) verified via `bcrypt.compare` (test record removed after verification).

## 9. Remaining Limitations
- Login, Logout, Current User (`/api/auth/me`), JWT cookie issuance, and Order Management endpoints are not implemented yet (deferred to subsequent phases).
- No Git commit was created (per Phase 3 instructions).
