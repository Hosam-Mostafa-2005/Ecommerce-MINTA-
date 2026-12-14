import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { GuestRoute } from "../features/auth/components/GuestRoute";
import { ProtectedRoute } from "../features/auth/components/ProtectedRoute";
import { LoginPage } from "../features/auth/pages/LoginPage";
import { RegisterPage } from "../features/auth/pages/RegisterPage";
import { ShoppingCartPage } from "../features/cart/pages/ShoppingCartPage";
import { CategoriesPage } from "../features/categories/pages/CategoriesPage";
import { CheckoutPage } from "../features/checkout/pages/CheckoutPage";
import { HomePage } from "../features/home/pages/HomePage";
import { MyOrdersPage } from "../features/orders/pages/MyOrdersPage";
import { OrderConfirmationPage } from "../features/orders/pages/OrderConfirmationPage";
import { OrderDetailsPage } from "../features/orders/pages/OrderDetailsPage";
import { ProductDetailsPage } from "../features/products/pages/ProductDetailsPage";
import { ProductsListingPage } from "../features/products/pages/ProductsListingPage";
import { WishlistPage } from "../features/wishlist/pages/WishlistPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/products",
    element: <ProductsListingPage />,
  },
  {
    path: "/products/:productId",
    element: <ProductDetailsPage />,
  },
  {
    path: "/categories",
    element: <CategoriesPage />,
  },
  {
    path: "/wishlist",
    element: <WishlistPage />,
  },
  {
    path: "/cart",
    element: <ShoppingCartPage />,
  },
  {
    element: <GuestRoute />,
    children: [
      {
        path: "/login",
        element: <LoginPage />,
      },
      {
        path: "/register",
        element: <RegisterPage />,
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/checkout",
        element: <CheckoutPage />,
      },
      {
        path: "/orders",
        element: <MyOrdersPage />,
      },
      {
        path: "/orders/:orderId",
        element: <OrderDetailsPage />,
      },
      {
        path: "/order-confirmation/:orderId",
        element: <OrderConfirmationPage />,
      },
    ],
  },
]);

export const AppRouter = () => {
  return <RouterProvider router={router} />;
};
