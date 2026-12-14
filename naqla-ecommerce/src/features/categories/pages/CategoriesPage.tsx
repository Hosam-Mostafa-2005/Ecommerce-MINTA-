import { Link } from "react-router-dom";
import { CaretRightIcon } from "@phosphor-icons/react";
import { MainLayout } from "../../../components/layout/MainLayout";
import {
  CategoryCard,
  CategoryCardSkeleton,
} from "../../../components/shared/CategoryCard";
import {
  useCategoryPreviews,
  useProductCategories,
} from "../../products/hooks/useProducts";

export const CategoriesPage = () => {
  const {
    data: categories = [],
    isLoading,
    isError,
    refetch,
  } = useProductCategories();

  const slugs = categories.map((cat) => cat.slug);
  const previewQueries = useCategoryPreviews(slugs);

  return (
    <MainLayout>
      <div className="w-full px-lg lg:px-2xl pt-2xl flex flex-col gap-2xl">
        {/* Breadcrumbs & Page Introduction */}
        <section className="flex flex-col gap-md">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-sm text-body-sm text-on-surface-variant"
          >
            <Link to="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <CaretRightIcon size={12} weight="regular" aria-hidden="true" />
            <span className="text-on-surface font-medium">Categories</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-md">
            <div className="flex flex-col gap-xs">
              <h1 className="font-headline text-headline-xl-mobile lg:text-headline-xl text-on-surface">
                Explore by Category
              </h1>
              <p className="text-body-md text-on-surface-variant">
                Browse all marketplace departments and discover curated products
                by category.
              </p>
            </div>
            {!isLoading && !isError && (
              <span className="px-md py-xs rounded-full bg-surface border border-outline-variant text-label-md text-on-surface tabular-nums w-fit">
                {categories.length} categories
              </span>
            )}
          </div>
        </section>

        {/* Loading State */}
        {isLoading && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-md sm:gap-lg items-stretch">
            {Array.from({ length: 12 }).map((_, index) => (
              <CategoryCardSkeleton key={index} />
            ))}
          </div>
        )}

        {/* Error State */}
        {isError && (
          <div
            role="alert"
            className="bg-surface rounded-lg border border-outline-variant p-2xl flex flex-col items-center text-center gap-md"
          >
            <p className="font-headline text-headline-sm text-on-surface">
              Unable to load categories
            </p>
            <p className="text-body-sm text-on-surface-variant max-w-[28rem]">
              Something went wrong while fetching categories from the
              marketplace. Please try again.
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="h-10 px-xl rounded bg-primary text-on-primary hover:bg-primary-hover text-label-lg transition-colors duration-150"
            >
              Retry
            </button>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !isError && categories.length === 0 && (
          <div className="bg-surface rounded-lg border border-outline-variant p-3xl text-center">
            <p className="text-body-md text-on-surface-variant">
              No categories available right now.
            </p>
          </div>
        )}

        {/* Categories Grid */}
        {!isLoading && !isError && categories.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-md sm:gap-lg items-stretch">
            {categories.map((category, index) => {
              const preview = previewQueries[index]?.data;
              return (
                <CategoryCard
                  key={category.slug}
                  category={category}
                  thumbnailUrl={preview?.products[0]?.thumbnail}
                  itemCount={preview?.total}
                  headingLevel="h2"
                />
              );
            })}
          </div>
        )}
      </div>
    </MainLayout>
  );
};
