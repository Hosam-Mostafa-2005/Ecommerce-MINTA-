import { Link } from "react-router-dom";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { ProductCard } from "../../../components/shared/ProductCard";
import { ProductCardSkeleton } from "../../../components/shared/ProductCardSkeleton";
import type { Product } from "../../products/types/product";

interface ProductSectionProps {
  id: string;
  title: string;
  subtitle: string;
  actionLabel: string;
  actionHref: string;
  products: Product[];
  badgeMode?: "discount" | "new";
  isLoading?: boolean;
  isError?: boolean;
  onRetry?: () => void;
  activeFilterLabel?: string | null;
  onClearFilter?: () => void;
}

export const ProductSection = ({
  id,
  title,
  subtitle,
  actionLabel,
  actionHref,
  products,
  badgeMode = "discount",
  isLoading = false,
  isError = false,
  onRetry,
  activeFilterLabel,
  onClearFilter,
}: ProductSectionProps) => {
  return (
    <section id={id} className="px-lg lg:px-2xl">
      <div className="w-full flex flex-col gap-xl">
        <header className="flex flex-wrap items-end justify-between gap-md">
          <div>
            <div className="flex flex-wrap items-center gap-sm">
              <h2 className="font-headline text-headline-lg text-on-surface">
                {title}
              </h2>
              {activeFilterLabel && onClearFilter && (
                <button
                  type="button"
                  onClick={onClearFilter}
                  className="px-md py-xs rounded-full bg-primary-container text-on-primary-container text-label-sm hover:bg-secondary-container transition-colors duration-150"
                >
                  {activeFilterLabel} ×
                </button>
              )}
            </div>
            <p className="text-body-sm text-on-surface-variant">{subtitle}</p>
          </div>
          <Link
            to={actionHref}
            className="inline-flex items-center gap-xs text-label-md text-primary hover:underline shrink-0"
          >
            <span>{actionLabel}</span>
            <ArrowRightIcon size={16} weight="regular" aria-hidden="true" />
          </Link>
        </header>

        {isLoading && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-md sm:gap-xl items-stretch">
            {Array.from({ length: 4 }).map((_, index) => (
              <ProductCardSkeleton key={index} />
            ))}
          </div>
        )}

        {isError && (
          <div
            role="alert"
            className="bg-surface rounded-lg border border-outline-variant p-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-md"
          >
            <p className="text-body-sm text-on-surface-variant">
              Unable to load products right now. Please try again.
            </p>
            {onRetry && (
              <button
                type="button"
                onClick={onRetry}
                className="h-9 px-lg rounded bg-primary text-on-primary hover:bg-primary-hover text-label-md transition-colors duration-150"
              >
                Retry
              </button>
            )}
          </div>
        )}

        {!isLoading && !isError && products.length === 0 && (
          <div className="bg-surface rounded-lg border border-outline-variant p-xl text-center">
            <p className="text-body-sm text-on-surface-variant">
              No products found in this section.
            </p>
          </div>
        )}

        {!isLoading && !isError && products.length > 0 && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-md sm:gap-xl items-stretch">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                badgeMode={badgeMode}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
