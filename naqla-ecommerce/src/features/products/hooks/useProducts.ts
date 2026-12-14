import { useQueries, useQuery } from "@tanstack/react-query";
import { productService } from "../services/productService";
import type { ProductsQueryParams } from "../types/product";

export const productKeys = {
  all: ["products"] as const,
  list: (params?: ProductsQueryParams) =>
    [...productKeys.all, "list", params] as const,
  detail: (id: number | string) =>
    [...productKeys.all, "detail", String(id)] as const,
  search: (query: string, params?: ProductsQueryParams) =>
    [...productKeys.all, "search", query, params] as const,
  categories: () => [...productKeys.all, "categories"] as const,
  byCategory: (category: string, params?: ProductsQueryParams) =>
    [...productKeys.all, "category", category, params] as const,
};

export function useProducts(params?: ProductsQueryParams) {
  return useQuery({
    queryKey: productKeys.list(params),
    queryFn: ({ signal }) => productService.getProducts(params, signal),
  });
}

export function useProductById(id: number | string | undefined) {
  return useQuery({
    queryKey: productKeys.detail(id ?? ""),
    queryFn: ({ signal }) => productService.getProductById(id!, signal),
    enabled: id !== undefined && id !== "",
  });
}

export function useSearchProducts(query: string, params?: ProductsQueryParams) {
  const trimmed = query.trim();
  return useQuery({
    queryKey: productKeys.search(trimmed, params),
    queryFn: ({ signal }) =>
      productService.searchProducts(trimmed, params, signal),
    enabled: trimmed.length > 0,
  });
}

export function useProductCategories() {
  return useQuery({
    queryKey: productKeys.categories(),
    queryFn: ({ signal }) => productService.getProductCategories(signal),
  });
}

export function useProductsByCategory(
  category: string | null | undefined,
  params?: ProductsQueryParams
) {
  return useQuery({
    queryKey: productKeys.byCategory(category ?? "", params),
    queryFn: ({ signal }) =>
      productService.getProductsByCategory(category!, params, signal),
    enabled: Boolean(category),
  });
}

export function useCategoryPreviews(slugs: readonly string[]) {
  return useQueries({
    queries: slugs.map((slug) => ({
      queryKey: productKeys.byCategory(slug, { limit: 1 }),
      queryFn: ({ signal }: { signal: AbortSignal }) =>
        productService.getProductsByCategory(slug, { limit: 1 }, signal),
      enabled: Boolean(slug),
    })),
  });
}
