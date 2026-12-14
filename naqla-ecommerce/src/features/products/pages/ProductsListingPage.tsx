import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  CaretLeftIcon,
  CaretRightIcon,
  ListBulletsIcon,
  MagnifyingGlassIcon,
  SlidersHorizontalIcon,
  SquaresFourIcon,
  XIcon,
} from "@phosphor-icons/react";
import { MainLayout } from "../../../components/layout/MainLayout";
import { ProductCard } from "../../../components/shared/ProductCard";
import { ProductCardSkeleton } from "../../../components/shared/ProductCardSkeleton";
import { useDebounce } from "../../../hooks/useDebounce";
import { MobileFilterDrawer } from "../components/MobileFilterDrawer";
import { ProductFiltersPanel } from "../components/ProductFiltersPanel";
import {
  ProductListRow,
  ProductListRowSkeleton,
} from "../components/ProductListRow";
import {
  useProductCategories,
  useProducts,
  useProductsByCategory,
  useSearchProducts,
} from "../hooks/useProducts";
import {
  applyClientFiltersAndSort,
  buildSearchParamsFromFilters,
  countActiveFilters,
  getApiSortParams,
  hasClientSideFilters,
  MAX_PRICE_SLIDER,
  PAGE_SIZE,
  parseFiltersFromSearchParams,
  SORT_OPTIONS,
  type ListingFilters,
  type SortOption,
} from "../utils/listingFilters";
import { formatCategoryLabel } from "../utils/productFormatters";

type ViewMode = "grid" | "list";

const VIEW_MODE_STORAGE_KEY = "minta_products_view_mode";

function getInitialViewMode(): ViewMode {
  try {
    const saved = window.localStorage.getItem(VIEW_MODE_STORAGE_KEY);
    return saved === "list" || saved === "grid" ? saved : "grid";
  } catch {
    return "grid";
  }
}

export const ProductsListingPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = useMemo(
    () => parseFiltersFromSearchParams(searchParams),
    [searchParams]
  );

  const [searchInput, setSearchInput] = useState(filters.q);
  const [prevUrlQ, setPrevUrlQ] = useState(filters.q);
  const [viewMode, setViewMode] = useState<ViewMode>(getInitialViewMode);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const handleViewModeChange = (nextMode: ViewMode) => {
    setViewMode(nextMode);
    try {
      window.localStorage.setItem(VIEW_MODE_STORAGE_KEY, nextMode);
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  };

  // Sync local search input when URL changes via navigation/back-forward
  if (filters.q !== prevUrlQ) {
    setPrevUrlQ(filters.q);
    setSearchInput(filters.q);
  }

  const debouncedSearch = useDebounce(searchInput, 350);

  const updateFilters = (patch: Partial<ListingFilters>) => {
    const next: ListingFilters = { ...filters, ...patch };
    setSearchParams(buildSearchParamsFromFilters(next), { replace: false });
  };

  useEffect(() => {
    if (debouncedSearch.trim() !== filters.q.trim()) {
      const next: ListingFilters = {
        ...filters,
        q: debouncedSearch,
        page: 1,
      };
      setSearchParams(buildSearchParamsFromFilters(next), { replace: true });
    }
  }, [debouncedSearch, filters, setSearchParams]);

  const clearAllFilters = () => {
    setSearchInput("");
    setSearchParams(new URLSearchParams(), { replace: false });
  };

  const clientFiltering = hasClientSideFilters(filters);
  const sortParams = getApiSortParams(filters.sort);
  const queryParams = clientFiltering
    ? { limit: 194, skip: 0, ...sortParams }
    : {
        limit: PAGE_SIZE,
        skip: (filters.page - 1) * PAGE_SIZE,
        ...sortParams,
      };

  const trimmedQuery = filters.q.trim();
  const isSearchMode = trimmedQuery.length > 0;
  const isCategoryMode = !isSearchMode && Boolean(filters.category);

  const categoriesQuery = useProductCategories();
  const allProductsQuery = useProducts(
    !isSearchMode && !isCategoryMode ? queryParams : undefined
  );
  const searchQuery = useSearchProducts(
    isSearchMode ? trimmedQuery : "",
    queryParams
  );
  const categoryQuery = useProductsByCategory(
    isCategoryMode ? filters.category : null,
    queryParams
  );

  const activeQuery = isSearchMode
    ? searchQuery
    : isCategoryMode
      ? categoryQuery
      : allProductsQuery;

  const rawProducts = useMemo(
    () => activeQuery.data?.products ?? [],
    [activeQuery.data]
  );

  const processedProducts = useMemo(() => {
    if (!clientFiltering) return rawProducts;
    return applyClientFiltersAndSort(rawProducts, filters);
  }, [rawProducts, filters, clientFiltering]);

  const totalItems = clientFiltering
    ? processedProducts.length
    : (activeQuery.data?.total ?? 0);
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
  const currentPage = Math.min(filters.page, totalPages);

  const displayedProducts = useMemo(() => {
    if (!clientFiltering) return rawProducts;
    const start = (currentPage - 1) * PAGE_SIZE;
    return processedProducts.slice(start, start + PAGE_SIZE);
  }, [clientFiltering, rawProducts, processedProducts, currentPage]);

  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1;
  const endItem = Math.min(currentPage * PAGE_SIZE, totalItems);
  const activeFilterCount = countActiveFilters(filters);
  const categories = categoriesQuery.data ?? [];

  const activeCategoryName = filters.category
    ? (categories.find((c) => c.slug === filters.category)?.name ??
      formatCategoryLabel(filters.category))
    : null;

  return (
    <MainLayout>
      <div className="w-full px-lg lg:px-2xl pt-lg flex flex-col gap-lg">
        {/* Compact Breadcrumb & Count Bar */}
        <div className="flex flex-wrap items-center justify-between gap-sm">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-sm text-body-sm text-on-surface-variant"
          >
            <Link to="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <CaretRightIcon size={12} weight="regular" aria-hidden="true" />
            <Link
              to="/products"
              className="hover:text-primary transition-colors"
            >
              Shop
            </Link>
            {activeCategoryName && (
              <>
                <CaretRightIcon size={12} weight="regular" aria-hidden="true" />
                <span className="text-on-surface font-medium">
                  {activeCategoryName}
                </span>
              </>
            )}
          </nav>

          <span className="text-caption text-on-surface-variant tabular-nums">
            {totalItems} products
          </span>
        </div>

        {/* Mobile Filter & Sort Controls */}
        <section className="lg:hidden flex flex-col gap-md">
          <div className="grid grid-cols-2 gap-sm">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="h-11 px-md rounded-sm border border-outline-variant bg-surface text-on-surface inline-flex items-center justify-center gap-sm text-label-md"
            >
              <SlidersHorizontalIcon
                size={18}
                weight="regular"
                className="text-primary"
                aria-hidden="true"
              />
              <span>
                Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
              </span>
            </button>

            <select
              aria-label="Sort products"
              value={filters.sort}
              onChange={(e) =>
                updateFilters({
                  sort: e.target.value as SortOption,
                  page: 1,
                })
              }
              className="h-11 px-md rounded-sm border border-outline-variant bg-surface text-label-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </section>

        {/* Search & Filtering Layout */}
        <section
          id="catalog"
          className="flex flex-col lg:flex-row items-start gap-2xl"
        >
          {/* Desktop Filter Sidebar */}
          <aside
            aria-label="Product filters"
            className="hidden lg:flex w-72 shrink-0 bg-surface rounded-lg border border-outline-variant p-xl flex-col"
          >
            <ProductFiltersPanel
              filters={filters}
              categories={categories}
              isCategoriesLoading={categoriesQuery.isLoading}
              activeFilterCount={activeFilterCount}
              onUpdateFilters={updateFilters}
              onClearAll={clearAllFilters}
            />
          </aside>

          {/* Right Main Product Area */}
          <div className="flex-1 w-full min-w-0 flex flex-col gap-xl">
            {/* Toolbar */}
            <div className="bg-surface rounded-lg border border-outline-variant p-lg flex flex-col gap-md">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-md">
                <label className="relative flex items-center flex-1 max-w-[28rem]">
                  <span className="sr-only">Search products</span>
                  <MagnifyingGlassIcon
                    size={18}
                    weight="regular"
                    className="absolute left-md text-on-surface-variant pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="Search within results..."
                    className="w-full h-11 pl-3xl pr-2xl rounded-sm border border-outline-variant bg-surface-muted text-body-sm text-on-surface placeholder:text-on-surface-variant/80 focus:bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                  />
                  {searchInput && (
                    <button
                      type="button"
                      aria-label="Clear search"
                      onClick={() => {
                        setSearchInput("");
                        updateFilters({ q: "", page: 1 });
                      }}
                      className="absolute right-sm w-7 h-7 rounded-full hover:bg-surface-variant flex items-center justify-center text-on-surface-variant"
                    >
                      <XIcon size={14} weight="regular" aria-hidden="true" />
                    </button>
                  )}
                </label>

                <div className="flex flex-wrap items-center gap-md">
                  <span className="text-body-sm text-on-surface-variant tabular-nums">
                    Showing {startItem}–{endItem} of {totalItems}
                  </span>

                  <select
                    aria-label="Sort products"
                    value={filters.sort}
                    onChange={(e) =>
                      updateFilters({
                        sort: e.target.value as SortOption,
                        page: 1,
                      })
                    }
                    className="hidden lg:block h-11 px-md rounded-sm border border-outline-variant bg-surface text-body-sm text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                  >
                    {SORT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>

                  <div
                    className="inline-flex items-center rounded-md border border-outline-variant bg-surface-muted p-1 gap-1 ml-auto sm:ml-0"
                    role="group"
                    aria-label="Product display mode"
                  >
                    <button
                      type="button"
                      aria-label="Grid view"
                      aria-pressed={viewMode === "grid"}
                      onClick={() => handleViewModeChange("grid")}
                      className={
                        viewMode === "grid"
                          ? "h-9 px-md rounded-sm bg-[#155E63] text-[#FAF7F0] shadow-xs inline-flex items-center gap-1.5 text-label-md font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#155E63] focus-visible:ring-offset-1 cursor-pointer"
                          : "h-9 px-md rounded-sm text-on-surface-variant hover:text-on-surface hover:bg-surface/70 inline-flex items-center gap-1.5 text-label-md font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#155E63] focus-visible:ring-offset-1 cursor-pointer"
                      }
                    >
                      <SquaresFourIcon
                        size={16}
                        weight={viewMode === "grid" ? "fill" : "regular"}
                        aria-hidden="true"
                      />
                      <span className="hidden sm:inline">Grid</span>
                    </button>
                    <button
                      type="button"
                      aria-label="List view"
                      aria-pressed={viewMode === "list"}
                      onClick={() => handleViewModeChange("list")}
                      className={
                        viewMode === "list"
                          ? "h-9 px-md rounded-sm bg-[#155E63] text-[#FAF7F0] shadow-xs inline-flex items-center gap-1.5 text-label-md font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#155E63] focus-visible:ring-offset-1 cursor-pointer"
                          : "h-9 px-md rounded-sm text-on-surface-variant hover:text-on-surface hover:bg-surface/70 inline-flex items-center gap-1.5 text-label-md font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#155E63] focus-visible:ring-offset-1 cursor-pointer"
                      }
                    >
                      <ListBulletsIcon
                        size={16}
                        weight={viewMode === "list" ? "fill" : "regular"}
                        aria-hidden="true"
                      />
                      <span className="hidden sm:inline">List</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Active Filter Chips */}
              {(activeFilterCount > 0 || trimmedQuery.length > 0) && (
                <div className="flex flex-wrap items-center gap-sm pt-sm border-t border-outline-variant">
                  <span className="text-caption text-on-surface-variant">
                    Active filters:
                  </span>

                  {trimmedQuery && (
                    <span className="inline-flex items-center gap-xs h-8 pl-md pr-sm rounded-full bg-secondary-container text-on-secondary-container border border-secondary/30">
                      <span className="text-label-md">
                        Search: &ldquo;{trimmedQuery}&rdquo;
                      </span>
                      <button
                        type="button"
                        aria-label="Remove search filter"
                        onClick={() => {
                          setSearchInput("");
                          updateFilters({ q: "", page: 1 });
                        }}
                        className="w-5 h-5 rounded-full hover:bg-secondary/20 flex items-center justify-center"
                      >
                        <XIcon size={12} weight="regular" aria-hidden="true" />
                      </button>
                    </span>
                  )}

                  {activeCategoryName && (
                    <span className="inline-flex items-center gap-xs h-8 pl-md pr-sm rounded-full bg-secondary-container text-on-secondary-container border border-secondary/30">
                      <span className="text-label-md">
                        Category: {activeCategoryName}
                      </span>
                      <button
                        type="button"
                        aria-label={`Remove ${activeCategoryName} category filter`}
                        onClick={() =>
                          updateFilters({ category: null, page: 1 })
                        }
                        className="w-5 h-5 rounded-full hover:bg-secondary/20 flex items-center justify-center"
                      >
                        <XIcon size={12} weight="regular" aria-hidden="true" />
                      </button>
                    </span>
                  )}

                  {(filters.minPrice !== null || filters.maxPrice !== null) && (
                    <span className="inline-flex items-center gap-xs h-8 pl-md pr-sm rounded-full bg-secondary-container text-on-secondary-container border border-secondary/30">
                      <span className="text-label-md">
                        Price: ${filters.minPrice ?? 0} – $
                        {filters.maxPrice ?? MAX_PRICE_SLIDER}
                      </span>
                      <button
                        type="button"
                        aria-label="Remove price filter"
                        onClick={() =>
                          updateFilters({
                            minPrice: null,
                            maxPrice: null,
                            page: 1,
                          })
                        }
                        className="w-5 h-5 rounded-full hover:bg-secondary/20 flex items-center justify-center"
                      >
                        <XIcon size={12} weight="regular" aria-hidden="true" />
                      </button>
                    </span>
                  )}

                  {filters.minRating !== null && (
                    <span className="inline-flex items-center gap-xs h-8 pl-md pr-sm rounded-full bg-secondary-container text-on-secondary-container border border-secondary/30">
                      <span className="text-label-md">
                        Rating: {filters.minRating}+
                      </span>
                      <button
                        type="button"
                        aria-label="Remove rating filter"
                        onClick={() =>
                          updateFilters({ minRating: null, page: 1 })
                        }
                        className="w-5 h-5 rounded-full hover:bg-secondary/20 flex items-center justify-center"
                      >
                        <XIcon size={12} weight="regular" aria-hidden="true" />
                      </button>
                    </span>
                  )}

                  {filters.inStock && (
                    <span className="inline-flex items-center gap-xs h-8 pl-md pr-sm rounded-full bg-secondary-container text-on-secondary-container border border-secondary/30">
                      <span className="text-label-md">In Stock</span>
                      <button
                        type="button"
                        aria-label="Remove in stock filter"
                        onClick={() =>
                          updateFilters({ inStock: false, page: 1 })
                        }
                        className="w-5 h-5 rounded-full hover:bg-secondary/20 flex items-center justify-center"
                      >
                        <XIcon size={12} weight="regular" aria-hidden="true" />
                      </button>
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="text-label-md text-primary hover:underline ml-xs"
                  >
                    Clear All
                  </button>
                </div>
              )}
            </div>

            {/* Loading State */}
            {activeQuery.isLoading &&
              (viewMode === "grid" ? (
                <div className="grid grid-cols-2 xl:grid-cols-3 gap-md sm:gap-xl items-stretch">
                  {Array.from({ length: 6 }).map((_, index) => (
                    <ProductCardSkeleton key={index} />
                  ))}
                </div>
              ) : (
                <div className="bg-surface rounded-lg border border-outline-variant divide-y divide-outline-variant/70 overflow-hidden">
                  {Array.from({ length: 6 }).map((_, index) => (
                    <ProductListRowSkeleton key={index} />
                  ))}
                </div>
              ))}

            {/* Error State */}
            {activeQuery.isError && (
              <div
                role="alert"
                className="bg-surface rounded-lg border border-outline-variant p-2xl flex flex-col items-center text-center gap-md"
              >
                <p className="font-headline text-headline-sm text-on-surface">
                  Unable to load products
                </p>
                <p className="text-body-sm text-on-surface-variant max-w-[28rem]">
                  Something went wrong while fetching products from the
                  marketplace. Please try again.
                </p>
                <button
                  type="button"
                  onClick={() => activeQuery.refetch()}
                  className="h-10 px-xl rounded bg-primary text-on-primary hover:bg-primary-hover text-label-lg transition-colors duration-150"
                >
                  Retry
                </button>
              </div>
            )}

            {/* Empty State */}
            {!activeQuery.isLoading &&
              !activeQuery.isError &&
              displayedProducts.length === 0 && (
                <div className="bg-surface rounded-lg border border-outline-variant p-3xl flex flex-col items-center text-center gap-md">
                  <h2 className="font-headline text-headline-md text-on-surface">
                    {trimmedQuery
                      ? `No results for "${trimmedQuery}"`
                      : "No products match these filters"}
                  </h2>
                  <p className="text-body-sm text-on-surface-variant max-w-[28rem]">
                    Try adjusting your search query, selecting another category,
                    or clearing active filters.
                  </p>
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="h-10 px-xl rounded bg-primary text-on-primary hover:bg-primary-hover text-label-lg transition-colors duration-150"
                  >
                    Clear filters
                  </button>
                </div>
              )}

            {/* Product Grid / List */}
            {!activeQuery.isLoading &&
              !activeQuery.isError &&
              displayedProducts.length > 0 &&
              (viewMode === "grid" ? (
                <div className="grid grid-cols-2 xl:grid-cols-3 gap-md sm:gap-xl items-stretch">
                  {displayedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="bg-surface rounded-lg border border-outline-variant divide-y divide-outline-variant/70 overflow-hidden">
                  {displayedProducts.map((product) => (
                    <ProductListRow key={product.id} product={product} />
                  ))}
                </div>
              ))}

            {/* Pagination */}
            {!activeQuery.isLoading &&
              !activeQuery.isError &&
              totalPages > 1 && (
                <nav
                  aria-label="Pagination"
                  className="flex items-center justify-between gap-sm pt-md"
                >
                  <button
                    type="button"
                    disabled={currentPage <= 1}
                    onClick={() =>
                      updateFilters({ page: Math.max(1, currentPage - 1) })
                    }
                    className="h-10 px-md rounded border border-outline-variant bg-surface text-on-surface text-label-md inline-flex items-center gap-xs hover:border-primary disabled:bg-surface-variant disabled:text-on-surface-variant disabled:cursor-not-allowed transition-colors duration-150"
                  >
                    <CaretLeftIcon
                      size={16}
                      weight="regular"
                      aria-hidden="true"
                    />
                    <span>Prev</span>
                  </button>

                  <span className="text-label-md text-on-surface tabular-nums">
                    Page {currentPage} of {totalPages}
                  </span>

                  <button
                    type="button"
                    disabled={currentPage >= totalPages}
                    onClick={() =>
                      updateFilters({
                        page: Math.min(totalPages, currentPage + 1),
                      })
                    }
                    className="h-10 px-md rounded border border-outline-variant bg-surface text-on-surface text-label-md inline-flex items-center gap-xs hover:border-primary disabled:bg-surface-variant disabled:text-on-surface-variant disabled:cursor-not-allowed transition-colors duration-150"
                  >
                    <span>Next</span>
                    <CaretRightIcon
                      size={16}
                      weight="regular"
                      aria-hidden="true"
                    />
                  </button>
                </nav>
              )}
          </div>
        </section>
      </div>

      <MobileFilterDrawer
        open={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        filters={filters}
        categories={categories}
        isCategoriesLoading={categoriesQuery.isLoading}
        activeFilterCount={activeFilterCount}
        onUpdateFilters={updateFilters}
        onClearAll={clearAllFilters}
      />
    </MainLayout>
  );
};
