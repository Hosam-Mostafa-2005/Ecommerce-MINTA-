import { Link } from "react-router-dom";
import { ArrowRightIcon } from "@phosphor-icons/react";
import {
  CategoryCard,
  CategoryCardSkeleton,
} from "../../../components/shared/CategoryCard";
import {
  useCategoryPreviews,
  useProductCategories,
} from "../../products/hooks/useProducts";
import { HOMEPAGE_CATEGORY_SLUGS } from "../data/homeData";

export const CategoryShowcase = () => {
  const {
    data: categories,
    isLoading,
    isError,
    refetch,
  } = useProductCategories();

  const matchedCategories = (categories ?? []).filter((cat) =>
    (HOMEPAGE_CATEGORY_SLUGS as readonly string[]).includes(cat.slug)
  );
  const previewSlugs = matchedCategories.map((cat) => cat.slug);
  const previewQueries = useCategoryPreviews(previewSlugs);

  return (
    <section id="categories" className="px-lg lg:px-2xl">
      <div className="w-full flex flex-col gap-xl">
        <header className="flex items-end justify-between gap-md">
          <div>
            <h2 className="font-headline text-headline-lg text-on-surface">
              Explore by Category
            </h2>
            <p className="text-body-sm text-on-surface-variant">
              Thoughtfully organized across six everyday departments.
            </p>
          </div>
          <Link
            to="/categories"
            className="inline-flex items-center gap-xs text-label-md text-primary hover:underline shrink-0"
          >
            <span>All categories</span>
            <ArrowRightIcon size={16} weight="regular" aria-hidden="true" />
          </Link>
        </header>

        {isLoading && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-md sm:gap-lg items-stretch">
            {HOMEPAGE_CATEGORY_SLUGS.map((slug) => (
              <CategoryCardSkeleton key={slug} />
            ))}
          </div>
        )}

        {isError && (
          <div
            role="alert"
            className="bg-surface rounded-lg border border-outline-variant p-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-md"
          >
            <p className="text-body-sm text-on-surface-variant">
              Unable to load categories right now.
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="h-9 px-lg rounded bg-primary text-on-primary hover:bg-primary-hover text-label-md transition-colors duration-150"
            >
              Retry
            </button>
          </div>
        )}

        {!isLoading && !isError && matchedCategories.length === 0 && (
          <div className="bg-surface rounded-lg border border-outline-variant p-xl text-center">
            <p className="text-body-sm text-on-surface-variant">
              No categories available at the moment.
            </p>
          </div>
        )}

        {!isLoading && !isError && matchedCategories.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-md sm:gap-lg items-stretch">
            {matchedCategories.map((category, index) => {
              const preview = previewQueries[index]?.data;
              return (
                <CategoryCard
                  key={category.slug}
                  category={category}
                  thumbnailUrl={preview?.products[0]?.thumbnail}
                  itemCount={preview?.total}
                  headingLevel="h3"
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
