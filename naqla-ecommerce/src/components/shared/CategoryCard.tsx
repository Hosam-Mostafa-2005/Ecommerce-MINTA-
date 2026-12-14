import { Link } from "react-router-dom";
import { ArrowRightIcon } from "@phosphor-icons/react";
import type { ProductCategory } from "../../features/products/types/product";

interface CategoryCardProps {
  category: ProductCategory;
  thumbnailUrl?: string;
  itemCount?: number;
  headingLevel?: "h2" | "h3";
}

export const CategoryCard = ({
  category,
  thumbnailUrl,
  itemCount,
  headingLevel = "h3",
}: CategoryCardProps) => {
  const HeadingTag = headingLevel;

  return (
    <Link
      to={`/products?category=${encodeURIComponent(category.slug)}`}
      className="group flex flex-col h-full bg-surface rounded-lg border border-outline-variant/70 overflow-hidden hover:border-primary/40 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      {/* Dominant 1:1 Category Image */}
      <div className="aspect-square bg-surface-muted overflow-hidden p-md">
        {thumbnailUrl ? (
          <img
            src={thumbnailUrl}
            alt={category.name}
            loading="lazy"
            className="w-full h-full object-contain lg:group-hover:scale-[1.04] transition-transform duration-250 ease-[cubic-bezier(0.2,0,0,1)]"
          />
        ) : (
          <div className="w-full h-full rounded-md bg-surface-variant animate-pulse" />
        )}
      </div>

      {/* Category Title, Count & Directional Indicator */}
      <div className="p-md sm:p-lg flex items-center justify-between gap-sm mt-auto">
        <div className="min-w-0 flex flex-col gap-xs">
          <HeadingTag className="font-headline text-label-lg sm:text-headline-sm font-medium text-on-surface group-hover:text-primary transition-colors duration-150 truncate">
            {category.name}
          </HeadingTag>
          <span className="text-caption text-on-surface-variant tabular-nums">
            {itemCount !== undefined ? `${itemCount} items` : "Explore"}
          </span>
        </div>

        <span
          aria-hidden="true"
          className="w-8 h-8 rounded-full bg-surface-muted group-hover:bg-primary-container text-on-surface-variant group-hover:text-primary flex items-center justify-center shrink-0 transition-colors duration-150"
        >
          <ArrowRightIcon
            size={15}
            weight="regular"
            className="lg:group-hover:translate-x-0.5 transition-transform duration-150"
          />
        </span>
      </div>
    </Link>
  );
};

export const CategoryCardSkeleton = () => {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col h-full bg-surface rounded-lg border border-outline-variant/70 overflow-hidden animate-pulse"
    >
      <div className="aspect-square bg-surface-variant" />
      <div className="p-md sm:p-lg flex items-center justify-between gap-sm">
        <div className="flex flex-col gap-xs">
          <div className="h-4 w-24 rounded-xs bg-surface-variant" />
          <div className="h-3 w-14 rounded-xs bg-surface-variant" />
        </div>
        <div className="w-8 h-8 rounded-full bg-surface-variant shrink-0" />
      </div>
    </div>
  );
};
