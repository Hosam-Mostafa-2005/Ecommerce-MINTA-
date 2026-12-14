# MINTA — Backend Phase 6: Complete Orders API Report

## 1. Executive Summary
Implemented the complete authenticated Orders API in the MINTA Express + TypeScript + MongoDB backend (`POST /api/orders`, `GET /api/orders`, `GET /api/orders/:orderId`), aligned with the existing frontend checkout schema, cart item structure, and shipping/total calculation rules. Static checks (`npm run typecheck` and `npm run build`) passed with exit code `0`. Per Phase 6 rules, no frontend files were modified, no browser E2E tests were performed, and no Git commits were created.

## 2. Initial Architecture Findings
- Backend auth (`backend/src/features/auth/`) provides `authenticateMiddleware`, which verifies the `minta_token` `HttpOnly` cookie and sets `req.user = { id: userId }`.
- `backend/src/app.ts` provides centralized JSON error handling for malformed JSON (`400`), Mongoose `ValidationError` (`400`), duplicate key `11000` (`409`), and unexpected errors (`500`).

## 3. Frontend Checkout Contract Findings
Inspected `naqla-ecommerce/src/features/checkout/schemas/checkoutSchema.ts`, `src/features/cart/utils/cartCalculations.ts`, `src/features/cart/store/useCartStore.ts`, and `src/features/orders/types/order.ts`:
- **Cart items**: `{ id, title, price, discountPercentage?, thumbnail, category, stock, quantity }`.
- **Customer & Shipping**: `fullName`, `email`, `phone`, `street`, `apartment?`, `city`, `state`, `postalCode`, `orderNotes?`.
- **Payment**: `"cod" | "card"`, with only `cardLast4` (optional 4-digit suffix) ever persisted—never full card numbers, CVV, or expiry.
- **Financial rules**: `FREE_SHIPPING_THRESHOLD = 100`, `STANDARD_SHIPPING_COST = 8`, `subtotal = sum(price * quantity)`, `shipping = subtotal >= 100 ? 0 : 8`, `total = subtotal + shipping`.

## 4. Order Model Design (`backend/src/models/order.model.ts`)
- `user`: `ObjectId` ref `User`, required, indexed.
- `items`: non-empty array of snapshot subdocuments (`productId`, `title`, `price`, `quantity`, `thumbnail`, `category`).
- `customer`: nested subdocument (`fullName`, `email`, `phone`).
- `shippingAddress`: nested subdocument (`street`, `apartment?`, `city`, `state`, `postalCode`).
- `paymentMethod`: `"cod" | "card"`, plus optional `cardLast4` and `orderNotes`.
- `subtotal`, `shipping`, `discount`, `total`: non-negative numbers.
- `status`: `"pending"` (enforced server-side).
- `timestamps: true` (`createdAt`, `updatedAt`) and compound index `{ user: 1, createdAt: -1 }`.

## 5. Order Validation Rules (`backend/src/features/orders/schemas/order.schema.ts`)
- `createOrderSchema.strict()` validates non-empty `items` (`productId` positive int, `title` non-empty, `price` finite >= 0, `quantity` int >= 1, `thumbnail`, `category`), `customer`, `shippingAddress`, `paymentMethod`, optional 4-digit `cardLast4`, and optional `orderNotes` (max 500 chars).
- Rejects unexpected fields (`user`, `userId`, `status`, `total`, `subtotal`, `shipping`, `cardNumber`, `cardCvv`, `cardExpiry`, etc.).
- `getOrdersQuerySchema` validates `page` (int >= 1, default `1`) and `limit` (int 1–50, default `10`).

## 6. Create Order API (`POST /api/orders`)
- Protected by `authenticateMiddleware`.
- Validates payload (`400`), verifies `req.user.id` exists in `User` (`404` if missing), recalculates financials server-side, forces `status: "pending"`, saves order in MongoDB, and returns `201`:
  `{ success: true, message: "Order created successfully", data: { order } }`.

## 7. Get My Orders API (`GET /api/orders`)
- Protected by `authenticateMiddleware`.
- Queries `{ user: req.user.id }` sorted by `{ createdAt: -1 }` with `page` and `limit` pagination, returning `200`:
  `{ success: true, data: { orders, pagination: { page, limit, total, totalPages } } }`.

## 8. Get Order Details API (`GET /api/orders/:orderId`)
- Protected by `authenticateMiddleware`.
- Validates `mongoose.isValidObjectId(orderId)` (`400` if invalid).
- Queries `Order.findOne({ _id: orderId, user: req.user.id })` and returns `404` if not found or owned by another user, or `200` with `{ success: true, data: { order } }`.

## 9. Authentication and Ownership Security
- `orderRouter.use(authenticateMiddleware)` protects all 3 endpoints.
- Order ownership always derives exclusively from `req.user.id` (never from request body/query).
- Single-query ownership check (`_id` + `user`) returns a uniform `404` without leaking whether another user's order exists.

## 10. Financial Calculation Rules
- `calculateOrderFinancials()` computes in integer cents (`Math.round(price * 100) * quantity`) to avoid floating-point drift:
  - `subtotal` = sum of `price * quantity`
  - `shipping` = `$0` if `subtotal >= $100`, else `$8`
  - `discount` = `0` (DummyJSON `price` is already net selling price)
  - `total` = `subtotal + shipping - discount`

## 11. Files Created
- `backend/src/models/order.model.ts`
- `backend/src/features/orders/schemas/order.schema.ts`
- `backend/src/features/orders/services/order.service.ts`
- `backend/src/features/orders/controllers/createOrder.controller.ts`
- `backend/src/features/orders/controllers/getMyOrders.controller.ts`
- `backend/src/features/orders/controllers/getOrderById.controller.ts`
- `backend/src/features/orders/routes/order.routes.ts`
- `Docs/reports/backend-phase-6-orders-api.md`

## 12. Files Modified
- `backend/src/app.ts` (mounted `orderRouter` at `/api/orders`)

## 13. Verification Results
- `npm run typecheck` (`tsc --noEmit`): **Passed** (exit code `0`).
- `npm run build` (`tsc`): **Passed** (exit code `0`).
- Schema, validation, auth middleware, ownership filtering, financial calculations, and response contracts: **Reviewed Statically**.
- Live HTTP / MongoDB runtime tests & browser E2E tests: **Not Run** (per Phase 6 scope).

## 14. Known Limitations
- **Untrusted Item Prices**: Because product catalog data lives on DummyJSON without a backend product database, submitted item `price` values cannot be independently verified server-side.
- **Simulated Payment**: Only `paymentMethod` (`"cod" | "card"`) and optional `cardLast4` are stored; no payment gateway or charge verification exists.
- **No Fulfillment Workflow**: Orders start at `"pending"` with no admin updates, cancellation, tracking, or refunds.

## 15. API Contract for the Next Frontend Integration Phase
- `POST /api/orders` (`credentials: "include"`): expects `{ items: [{ productId, title, price, quantity, thumbnail, category }], customer: { fullName, email, phone }, shippingAddress: { street, apartment?, city, state, postalCode }, paymentMethod: "cod" | "card", cardLast4?, orderNotes? }`; returns `201` with `data.order` (where `order.id` is the MongoDB ObjectId string for `/order-confirmation/:orderId`).
- `GET /api/orders?page=1&limit=10` (`credentials: "include"`): returns `200` with `data.orders` and `data.pagination`.
- `GET /api/orders/:orderId` (`credentials: "include"`): returns `200` with `data.order` (or `400`/`401`/`404`).
