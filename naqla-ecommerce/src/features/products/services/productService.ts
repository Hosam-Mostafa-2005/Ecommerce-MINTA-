import { fetchJson } from "../../../lib/api/client";
import { API_ENDPOINTS } from "../../../lib/api/config";
import type {
  Product,
  ProductCategory,
  ProductsQueryParams,
  ProductsResponse,
} from "../types/product";

export const productService = {
  getProducts: (params?: ProductsQueryParams, signal?: AbortSignal) =>
    fetchJson<ProductsResponse>(API_ENDPOINTS.products, {
      params: {
        limit: params?.limit,
        skip: params?.skip,
        sortBy: params?.sortBy,
        order: params?.order,
      },
      signal,
    }),

  getProductById: (id: number | string, signal?: AbortSignal) =>
    fetchJson<Product>(API_ENDPOINTS.productById(id), { signal }),

  searchProducts: (
    query: string,
    params?: ProductsQueryParams,
    signal?: AbortSignal
  ) =>
    fetchJson<ProductsResponse>(API_ENDPOINTS.searchProducts, {
      params: {
        q: query,
        limit: params?.limit,
        skip: params?.skip,
        sortBy: params?.sortBy,
        order: params?.order,
      },
      signal,
    }),

  getProductCategories: (signal?: AbortSignal) =>
    fetchJson<ProductCategory[]>(API_ENDPOINTS.productCategories, { signal }),

  getProductsByCategory: (
    category: string,
    params?: ProductsQueryParams,
    signal?: AbortSignal
  ) =>
    fetchJson<ProductsResponse>(API_ENDPOINTS.productsByCategory(category), {
      params: {
        limit: params?.limit,
        skip: params?.skip,
        sortBy: params?.sortBy,
        order: params?.order,
      },
      signal,
    }),
};
