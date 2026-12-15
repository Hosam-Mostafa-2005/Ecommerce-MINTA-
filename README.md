# MINTA — E-commerce Marketplace

MINTA is a modern, multi-category e-commerce marketplace designed to provide users with a smooth and intuitive online shopping experience.

The platform allows users to explore products, browse categories, search and filter products, manage their shopping cart and wishlist, and complete the checkout process.

---

## Features

- **Homepage:** Promotional banners, featured products, categories, customer reviews, and newsletter section.
- **Product Listing:** Browse products with search, filtering, sorting, and pagination.
- **Categories:** Explore available product categories.
- **Product Details:** View product information, images, pricing, and availability.
- **Shopping Cart:** Add, remove, and update product quantities.
- **Wishlist:** Save favorite products and manage them separately from the cart.
- **Checkout:** Complete the checkout form with Cash on Delivery or simulated card payment.
- **Order Management:** Place orders, view order details, and track order status.
- **Authentication:** User registration, login, and logout.

---

## Tech Stack

### Frontend

| Technology            | Purpose                                       |
| --------------------- | --------------------------------------------- |
| React 19              | Building the user interface                   |
| TypeScript            | Static typing and improved code reliability   |
| Vite                  | Development server and build tool             |
| Tailwind CSS v4       | Styling and responsive layouts                |
| React Router DOM v7   | Client-side routing                           |
| TanStack Query        | Server state management and API data fetching |
| Zustand               | Client-side state management                  |
| React Hook Form       | Form handling                                 |
| Zod                   | Schema validation                             |
| Phosphor Icons        | Icon library                                  |
| Vitest                | Unit and component testing                    |
| React Testing Library | Testing React components                      |

### Backend

| Technology | Purpose                 |
| ---------- | ----------------------- |
| Node.js    | JavaScript runtime      |
| Express.js | Backend API framework   |
| TypeScript | Backend type safety     |
| MongoDB    | Database                |
| Mongoose   | MongoDB object modeling |
| JWT        | Authentication tokens   |
| bcrypt     | Password hashing        |

### External Services

- **DummyJSON API:** Provides mock product and category data.
- **MongoDB:** Stores application data, including users and orders.

---

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js (LTS recommended)
- npm
- Git

### 1. Clone the Repository

```bash
git clone <repository-url>
cd <repository-folder>
```

### 2. Frontend Setup

Navigate to the frontend directory:

```bash
cd naqla-ecommerce
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Vite will provide a local development URL, usually:

```text
http://localhost:5173
```

### 3. Backend Setup

Open a separate terminal and navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Configure the environment variables using the provided `.env.example` file.

Make sure the required database connection and authentication settings are configured before starting the backend.

Run the development command defined in the backend's `package.json` scripts.

---

## Available Frontend Scripts

Run these commands from the `naqla-ecommerce` directory.

| Command              | Description                           |
| -------------------- | ------------------------------------- |
| `npm run dev`        | Starts the Vite development server    |
| `npm run build`      | Creates an optimized production build |
| `npm run preview`    | Previews the production build locally |
| `npm run lint`       | Runs ESLint                           |
| `npm run test`       | Runs unit and component tests         |
| `npm run test:watch` | Runs tests in watch mode              |

---

## Project Architecture

The frontend follows a feature-based architecture, grouping related components, hooks, services, types, and state management together.

```text
src/
├── app/
│   ├── providers.tsx
│   ├── query-client.ts
│   └── router.tsx
│
├── components/
│   ├── layout/
│   ├── shared/
│   └── ui/
│
├── features/
│   ├── cart/
│   ├── categories/
│   ├── checkout/
│   ├── home/
│   ├── orders/
│   ├── products/
│   └── wishlist/
│
├── hooks/
├── lib/
│   └── api/
├── styles/
└── types/
```

### Architecture Notes

- **Feature-based organization:** Each feature manages its own components, hooks, services, and types.
- **Shared components:** Reusable UI components are placed in the shared components directory.
- **TanStack Query:** Handles API requests, caching, and server-state synchronization.
- **Zustand:** Manages client-side states such as the shopping cart and wishlist.
- **React Router:** Handles application navigation and route-level code splitting.
- **React Hook Form + Zod:** Provides form management and validation.

---

## Design Notes

### Design Direction

MINTA follows a **Modern Organic** design direction, combining a clean shopping experience with soft, natural colors and rounded visual elements.

The interface focuses on simplicity, readability, and intuitive navigation.

### Color Palette

| Color           | Hex Code  | Usage                          |
| --------------- | --------- | ------------------------------ |
| Deep Teal       | `#155E63` | Primary brand color            |
| Muted Teal      | `#5F9994` | Secondary elements             |
| Soft Sage Green | `#D5DFD0` | Backgrounds and visual accents |
| White           | `#FFFFFF` | Cards and surfaces             |
| Warm White      | `#FAF7F0` | Warm background surfaces       |
| Deep Charcoal   | `#252C2B` | Main text                      |
| Soft Gold       | `#D5B98C` | Decorative accents             |

### Typography

- **Manrope:** Primary English typeface.
- **IBM Plex Sans Arabic:** Arabic typography.
- **Editorial Font:** Used for selected editorial-style headings.

### UI Principles

- Clean layouts with clear visual hierarchy.
- Consistent spacing and reusable components.
- Rounded cards and subtle visual details.
- Responsive layouts for desktop, tablet, and mobile.
- Clear feedback for user interactions.
- Accessible labels and semantic HTML where appropriate.

### Icons

The project uses **Phosphor Icons** for a consistent and lightweight icon experience.

---

## Testing

The project uses Vitest and React Testing Library for unit and component testing.

Current test coverage includes:

- Cart calculation utilities.
- Product formatting utilities.
- CategoryCard component.
- ProductCard component.

Run the test suite:

```bash
npm run test
```

---

## Performance

The Homepage was optimized using Lighthouse audits.

Implemented optimizations include:

- Converting large PNG images into WebP.
- Responsive image delivery for mobile and desktop.
- Prioritizing the Hero image using `fetchPriority`.
- Preloading the main Hero image.
- Lazy-loading below-the-fold promotional images.
- Route-level code splitting using `React.lazy()`.

---

## What I Would Improve With More Time

Given more development time, I would focus on making MINTA a more complete, scalable, and manageable e-commerce platform.

1. **Admin Dashboard:** Build a dedicated dashboard to manage products, categories, inventory, orders, users, and promotional content, including full CRUD operations and image uploads.

2. **Advanced & Customizable Filters:** Expand the filtering system with product-specific attributes such as size, color, brand, and specifications. Allow administrators to create and manage custom filters directly from the dashboard.

3. **Custom Product API:** Replace DummyJSON with a dedicated backend API and database for managing products and categories. This would also allow better control over product images, data quality, filtering, sorting, and pagination.

4. **Order Tracking:** Implement a complete order-tracking system that allows customers to follow their orders through different stages, from confirmation to delivery, with real-time status updates.

5. **Real Payment Integration:** Integrate a secure payment gateway to support actual online transactions instead of simulated card payments.

6. **Inventory Management:** Implement reliable stock management, automatic stock updates, low-stock alerts, and protection against purchasing unavailable products.

7. **Product Reviews & Ratings:** Allow customers to review and rate purchased products, helping other users make better purchasing decisions.

8. **Enhanced Search:** Improve product discovery with search suggestions, better matching, and more advanced search capabilities.

9. **Personalized Recommendations:** Introduce product recommendations based on browsing history, previous purchases, and customer preferences.

10. **Notification System:** Notify customers about order updates, payment status, price changes, and product availability.

11. **SEO Optimization:** Improve search engine visibility by implementing dynamic meta titles and descriptions for product and category pages, adding Open Graph metadata, generating XML sitemaps, configuring robots.txt, and implementing structured data (Schema Markup) for products and reviews. I would also improve URL structure and ensure that important product and category pages are easily discoverable and indexable by search engines.

## Important Notes

- Product and category data are provided by DummyJSON.
- DummyJSON is used as a mock product API.
- Checkout card payments are simulated; no real payment gateway is integrated.
- Cart and wishlist data are managed on the client side.
- User authentication and order management use the custom backend.
- The project is intended as an e-commerce application demonstrating frontend architecture, API integration, state management, and user experience implementation.

---

## Author

Developed as part of a technical assessment for Naqla Se7ya.
