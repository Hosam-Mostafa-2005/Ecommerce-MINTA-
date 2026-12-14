export const API_BASE_URL = "https://dummyjson.com";

export const API_ENDPOINTS = {
  products: "/products",
  productById: (id: number | string) => `/products/${id}`,
  searchProducts: "/products/search",
  productCategories: "/products/categories",
  productsByCategory: (category: string) =>
    `/products/category/${encodeURIComponent(category)}`,
} as const;

export const BACKEND_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

export const BACKEND_ENDPOINTS = {
  auth: {
    register: "/api/auth/register",
    login: "/api/auth/login",
    logout: "/api/auth/logout",
    me: "/api/auth/me",
  },
  orders: {
    base: "/api/orders",
    byId: (orderId: string) => `/api/orders/${encodeURIComponent(orderId)}`,
  },
} as const;
