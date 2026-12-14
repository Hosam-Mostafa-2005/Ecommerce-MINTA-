import type { Product, ProductsQueryParams } from "../types/product";

export type SortOption =
  | "featured"
  | "price_asc"
  | "price_desc"
  | "rating_desc";

export interface ListingFilters {
  q: string;
  category: string | null;
  minPrice: number | null;
  maxPrice: number | null;
  minRating: number | null;
  inStock: boolean;
  sort: SortOption;
  page: number;
}

export const PAGE_SIZE = 9;
export const MAX_PRICE_SLIDER = 2000;

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Sort: Featured" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "rating_desc", label: "Highest Rated" },
];

export function parsePositiveNumber(raw: string | null): number | null {
  if (!raw) return null;
  const num = Number(raw);
  return Number.isFinite(num) && num >= 0 ? num : null;
}

export function parseFiltersFromSearchParams(
  params: URLSearchParams
): ListingFilters {
  const sortRaw = params.get("sort");
  const validSorts: SortOption[] = [
    "featured",
    "price_asc",
    "price_desc",
    "rating_desc",
  ];
  const sort: SortOption = validSorts.includes(sortRaw as SortOption)
    ? (sortRaw as SortOption)
    : "featured";

  const pageRaw = Number(params.get("page"));
  const page = Number.isInteger(pageRaw) && pageRaw >= 1 ? pageRaw : 1;

  return {
    q: params.get("q") ?? "",
    category: params.get("category") || null,
    minPrice: parsePositiveNumber(params.get("minPrice")),
    maxPrice: parsePositiveNumber(params.get("maxPrice")),
    minRating: parsePositiveNumber(params.get("minRating")),
    inStock: params.get("inStock") === "true",
    sort,
    page,
  };
}

export function buildSearchParamsFromFilters(
  filters: ListingFilters
): URLSearchParams {
  const next = new URLSearchParams();
  if (filters.q.trim()) next.set("q", filters.q.trim());
  if (filters.category) next.set("category", filters.category);
  if (filters.minPrice !== null) next.set("minPrice", String(filters.minPrice));
  if (filters.maxPrice !== null) next.set("maxPrice", String(filters.maxPrice));
  if (filters.minRating !== null)
    next.set("minRating", String(filters.minRating));
  if (filters.inStock) next.set("inStock", "true");
  if (filters.sort !== "featured") next.set("sort", filters.sort);
  if (filters.page > 1) next.set("page", String(filters.page));
  return next;
}

export function getApiSortParams(
  sort: SortOption
): Pick<ProductsQueryParams, "sortBy" | "order"> {
  switch (sort) {
    case "price_asc":
      return { sortBy: "price", order: "asc" };
    case "price_desc":
      return { sortBy: "price", order: "desc" };
    case "rating_desc":
      return { sortBy: "rating", order: "desc" };
    case "featured":
    default:
      return {};
  }
}

export function hasClientSideFilters(filters: ListingFilters): boolean {
  return (
    filters.minPrice !== null ||
    filters.maxPrice !== null ||
    filters.minRating !== null ||
    filters.inStock ||
    (Boolean(filters.q.trim()) && Boolean(filters.category))
  );
}

export function applyClientFiltersAndSort(
  products: Product[],
  filters: ListingFilters
): Product[] {
  const filtered = products.filter((product) => {
    if (filters.category && product.category !== filters.category) {
      return false;
    }
    if (filters.minPrice !== null && product.price < filters.minPrice) {
      return false;
    }
    if (filters.maxPrice !== null && product.price > filters.maxPrice) {
      return false;
    }
    if (filters.minRating !== null && product.rating < filters.minRating) {
      return false;
    }
    if (filters.inStock && product.stock <= 0) {
      return false;
    }
    return true;
  });

  if (filters.sort === "featured") {
    return filtered;
  }

  return [...filtered].sort((a, b) => {
    switch (filters.sort) {
      case "price_asc":
        return a.price - b.price;
      case "price_desc":
        return b.price - a.price;
      case "rating_desc":
        return b.rating - a.rating;
      default:
        return 0;
    }
  });
}

export function countActiveFilters(filters: ListingFilters): number {
  let count = 0;
  if (filters.category) count += 1;
  if (filters.minPrice !== null || filters.maxPrice !== null) count += 1;
  if (filters.minRating !== null) count += 1;
  if (filters.inStock) count += 1;
  return count;
}
