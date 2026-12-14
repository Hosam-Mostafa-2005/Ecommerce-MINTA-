# Technical Architecture
## Naqla Se7ya — E-commerce Assessment

**Project Type:** Frontend E-commerce Application  
**Architecture:** React Feature-based Architecture  
**Status:** Approved

---

## 1. Technology Stack

| Technology | Responsibility |
|---|---|
| React | UI Development |
| TypeScript | Type Safety |
| Vite | Build Tool |
| Tailwind CSS | Styling |
| React Router | Application Routing |
| TanStack Query | Server State Management |
| Zustand | Global Client State |
| React Hook Form | Form Management |
| Zod | Schema Validation |
| Phosphor Icons | Iconography |
| Framer Motion | Animations (Optional) |

### Additional Tools
- Fetch API for HTTP Requests.
- ESLint for Code Quality.
- Git & GitHub for Version Control.
- Vercel for Deployment.

---

## 2. Folder Structure

We will use a Hybrid Feature-based Architecture.

```text
src/
├── app/
│   ├── router.tsx
│   ├── providers.tsx
│   └── query-client.ts
│
├── assets/
│   ├── images/
│   └── fonts/
│
├── components/
│   ├── ui/
│   ├── layout/
│   └── shared/
│
├── features/
│   ├── products/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── types/
│   │   ├── utils/
│   │   └── constants/
│   │
│   ├── cart/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── store/
│   │   └── types/
│   │
│   ├── checkout/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── schemas/
│   │   └── types/
│   │
│   └── orders/
│       ├── components/
│       ├── services/
│       └── types/
│
├── hooks/
├── lib/
│   ├── api/
│   └── utils/
│
├── types/
├── constants/
└── styles/
```

### Folder Responsibilities

- `app/`: Application configuration, routing and providers.
- `assets/`: Static assets and fonts.
- `components/ui/`: Reusable primitive UI components.
- `components/layout/`: Shared layout components.
- `components/shared/`: Reusable application-level components.
- `features/`: Feature-specific functionality.
- `hooks/`: Application-wide reusable hooks.
- `lib/`: Shared infrastructure and utilities.
- `types/`: Global TypeScript types.
- `constants/`: Global constants.
- `styles/`: Global styles and design tokens.

---

## 3. Application Routing

Library: React Router.

| Page | Route |
|---|---|
| Home | `/` |
| Products | `/products` |
| Product Details | `/products/:productId` |
| Cart | `/cart` |
| Checkout | `/checkout` |
| Order Confirmation | `/order-confirmation/:orderId` |

### Routing Rules

- Use a shared application layout.
- Keep navigation consistent across pages.
- Use URL parameters for dynamic routes.
- Handle invalid product IDs and unknown routes.
- Search, filtering and sorting must be represented in URL Search Parameters.

Example:

```text
/products?search=phone&category=smartphones&sort=price-asc
```

URL parameters must survive page refreshes and support sharing.

---

## 4. API Service Layer

API Provider: DummyJSON.

Base URL:

```text
https://dummyjson.com
```

HTTP Client: Native Fetch API.

### Architecture Flow

```text
UI Component
     ↓
Custom Hook
     ↓
TanStack Query
     ↓
Service Function
     ↓
Fetch API
     ↓
DummyJSON
```

### Rules

- Never place API requests directly inside UI components.
- Keep HTTP logic inside service functions.
- Use TanStack Query for fetching and caching.
- Handle HTTP errors explicitly.
- Use TypeScript types for API responses.
- Keep service functions independent of UI logic.

### Required Endpoints

| Feature | Endpoint |
|---|---|
| All Products | `/products` |
| Single Product | `/products/{id}` |
| Search | `/products/search?q={query}` |
| Categories | `/products/categories` |
| Category Products | `/products/category/{category}` |

Use supported pagination and sorting parameters.

Price filtering can be handled on the client side based on the available product data.

---

## 5. TypeScript Organization

Use feature-level types whenever possible.

### Rules

- API response types belong to their respective features.
- Feature-specific business types stay inside their features.
- Shared types belong in `src/types/`.
- Component props should have explicit types.
- Avoid `any`.
- Prefer interfaces for object contracts and type aliases for unions and compositions where appropriate.

Example:

```typescript
export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  stock: number;
  category: string;
  thumbnail: string;
  images: string[];
}
```

---

## 6. TanStack Query & Query Keys

Server State Management: TanStack Query.

Use a centralized Query Key Factory for each feature.

Example:

```typescript
export const productKeys = {
  all: ["products"] as const,

  lists: () => [...productKeys.all, "list"] as const,

  list: (filters: ProductFilters) =>
    [...productKeys.lists(), filters] as const,

  details: () => [...productKeys.all, "detail"] as const,

  detail: (id: number) =>
    [...productKeys.details(), id] as const,

  categories: () => [...productKeys.all, "categories"] as const,
};
```

### Rules

- Query keys must be consistent.
- Include relevant filters in query keys.
- Avoid duplicate queries with inconsistent keys.
- Use appropriate caching and stale-time configurations.
- Use query invalidation when necessary.

---

## 7. Zustand Store Structure

Zustand is responsible for global client state.

### State Ownership

| State | Owner |
|---|---|
| Products | TanStack Query |
| Categories | TanStack Query |
| Search & Filters | URL |
| Shopping Cart | Zustand |
| Checkout Form | React Hook Form |
| Modal State | Local React State |
| Product Quantity | Local React State |

### Cart Store Location

```text
features/cart/store/cart.store.ts
```

### Cart Responsibilities

- Add items.
- Remove items.
- Update quantities.
- Clear cart.
- Calculate item quantities and totals through derived selectors or utilities.

Keep business logic separate from UI components.

---

## 8. LocalStorage Persistence

Use Zustand Persist Middleware.

Persist only the shopping cart.

Storage key:

```text
naqla-cart
```

### Rules

- Cart must survive page refreshes.
- Clear cart after successful order creation.
- Do not persist checkout payment information.
- Do not persist sensitive personal information.
- Handle persisted state hydration correctly.
- Validate persisted data before relying on it.

---

## 9. Error Handling

Use consistent error handling across the application.

| Error | Expected Behavior |
|---|---|
| API Error | Error State + Retry |
| Network Error | Connection Error Message |
| Empty Results | Empty State + Reset Filters |
| Invalid Product ID | Not Found State |
| Form Validation | Inline Error Messages |
| Checkout Failure | Preserve Form Data |
| Cart Actions | Clear User Feedback |

### Required UI States

Every data-driven page must handle:

- Loading
- Success
- Empty
- Error

Use skeleton loading states instead of relying exclusively on spinners.

---

## 10. Environment Variables

Use Vite Environment Variables.

`.env`

```env
VITE_API_BASE_URL=https://dummyjson.com
```

Access through:

```typescript
import.meta.env.VITE_API_BASE_URL;
```

Never store secrets or private credentials in client-side environment variables.

---

## 11. Reusable Components Strategy

Two component categories:

### Shared UI Components

Located in:

```text
components/ui/
```

Examples:

- Button
- Input
- Badge
- Modal
- Drawer
- Skeleton
- Toast

### Feature Components

Located inside their respective feature folders.

Examples:

- ProductCard
- ProductGrid
- ProductFilters
- ProductGallery
- CartItem
- CheckoutForm

### Rules

- Components should have clear responsibilities.
- Avoid unnecessary abstraction.
- Reuse components when there is genuine shared behavior or presentation.
- Avoid putting business logic inside presentation components.
- Keep component props explicit and properly typed.

---

## 12. Architecture Principles

1. Separation of Concerns.
2. Feature-based Organization.
3. Reusable Components.
4. Strong Type Safety.
5. Server State / Client State Separation.
6. Maintainable Code.
7. Avoid Unnecessary Abstractions.
8. Keep Dependencies Between Features Minimal.

---

**Document Status: Approved**

This document is the primary technical architecture reference for the project.