import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { GuestRoute } from "../features/auth/components/GuestRoute";
import { ProtectedRoute } from "../features/auth/components/ProtectedRoute";
import { HomePage } from "../features/home/pages/HomePage";

const LoginPage = lazy(() =>
  import("../features/auth/pages/LoginPage").then((m) => ({
    default: m.LoginPage,
  }))
);
const RegisterPage = lazy(() =>
  import("../features/auth/pages/RegisterPage").then((m) => ({
    default: m.RegisterPage,
  }))
);
const ShoppingCartPage = lazy(() =>
  import("../features/cart/pages/ShoppingCartPage").then((m) => ({
    default: m.ShoppingCartPage,
  }))
);
const CategoriesPage = lazy(() =>
  import("../features/categories/pages/CategoriesPage").then((m) => ({
    default: m.CategoriesPage,
  }))
);
const CheckoutPage = lazy(() =>
  import("../features/checkout/pages/CheckoutPage").then((m) => ({
    default: m.CheckoutPage,
  }))
);
const MyOrdersPage = lazy(() =>
  import("../features/orders/pages/MyOrdersPage").then((m) => ({
    default: m.MyOrdersPage,
  }))
);
const OrderConfirmationPage = lazy(() =>
  import("../features/orders/pages/OrderConfirmationPage").then((m) => ({
    default: m.OrderConfirmationPage,
  }))
);
const OrderDetailsPage = lazy(() =>
  import("../features/orders/pages/OrderDetailsPage").then((m) => ({
    default: m.OrderDetailsPage,
  }))
);
const ProductDetailsPage = lazy(() =>
  import("../features/products/pages/ProductDetailsPage").then((m) => ({
    default: m.ProductDetailsPage,
  }))
);
const ProductsListingPage = lazy(() =>
  import("../features/products/pages/ProductsListingPage").then((m) => ({
    default: m.ProductsListingPage,
  }))
);
const WishlistPage = lazy(() =>
  import("../features/wishlist/pages/WishlistPage").then((m) => ({
    default: m.WishlistPage,
  }))
);

function RouteFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background text-on-surface-variant text-body-sm">
      Loading...
    </div>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/products",
    element: (
      <Suspense fallback={<RouteFallback />}>
        <ProductsListingPage />
      </Suspense>
    ),
  },
  {
    path: "/products/:productId",
    element: (
      <Suspense fallback={<RouteFallback />}>
        <ProductDetailsPage />
      </Suspense>
    ),
  },
  {
    path: "/categories",
    element: (
      <Suspense fallback={<RouteFallback />}>
        <CategoriesPage />
      </Suspense>
    ),
  },
  {
    path: "/wishlist",
    element: (
      <Suspense fallback={<RouteFallback />}>
        <WishlistPage />
      </Suspense>
    ),
  },
  {
    path: "/cart",
    element: (
      <Suspense fallback={<RouteFallback />}>
        <ShoppingCartPage />
      </Suspense>
    ),
  },
  {
    element: <GuestRoute />,
    children: [
      {
        path: "/login",
        element: (
          <Suspense fallback={<RouteFallback />}>
            <LoginPage />
          </Suspense>
        ),
      },
      {
        path: "/register",
        element: (
          <Suspense fallback={<RouteFallback />}>
            <RegisterPage />
          </Suspense>
        ),
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/checkout",
        element: (
          <Suspense fallback={<RouteFallback />}>
            <CheckoutPage />
          </Suspense>
        ),
      },
      {
        path: "/orders",
        element: (
          <Suspense fallback={<RouteFallback />}>
            <MyOrdersPage />
          </Suspense>
        ),
      },
      {
        path: "/orders/:orderId",
        element: (
          <Suspense fallback={<RouteFallback />}>
            <OrderDetailsPage />
          </Suspense>
        ),
      },
      {
        path: "/order-confirmation/:orderId",
        element: (
          <Suspense fallback={<RouteFallback />}>
            <OrderConfirmationPage />
          </Suspense>
        ),
      },
    ],
  },
]);

export const AppRouter = () => {
  return <RouterProvider router={router} />;
};
