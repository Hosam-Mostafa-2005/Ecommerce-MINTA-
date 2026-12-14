import { useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckIcon,
  HeartIcon,
  ShoppingBagIcon,
  StarIcon,
} from "@phosphor-icons/react";
import { useCartStore } from "../../cart/store/useCartStore";
import { useWishlistStore } from "../../wishlist/store/useWishlistStore";
import type { Product } from "../types/product";
import {
  formatCategoryLabel,
  formatPrice,
  getOriginalPrice,
  isLowStock,
} from "../utils/productFormatters";

interface ProductListRowProps {
  product: Product;
}

export const ProductListRow = ({ product }: ProductListRowProps) => {
  const [feedbackState, setFeedbackState] = useState<
    "idle" | "added" | "limit"
  >("idle");

  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlistItem = useWishlistStore((state) => state.toggleItem);
  const isWishlisted = useWishlistStore((state) =>
    state.items.some((item) => item.id === product.id)
  );

  const originalPrice = getOriginalPrice(
    product.price,
    product.discountPercentage
  );
  const discountPercent = Math.round(product.discountPercentage);
  const outOfStock = product.stock <= 0;
  const lowStock =
    !outOfStock && isLowStock(product.stock, product.availabilityStatus);
  const productUrl = `/products/${product.id}`;

  const handleAddToCart = () => {
    const result = addItem(product, 1);
    setFeedbackState(result.added ? "added" : "limit");
    window.setTimeout(() => setFeedbackState("idle"), 1800);
  };

  const buttonLabel = outOfStock
    ? "Out of Stock"
    : feedbackState === "added"
      ? "Added to Cart"
      : feedbackState === "limit"
        ? "Max Stock"
        : "Add to Cart";

  return (
    <article className="group bg-surface p-md sm:p-lg lg:p-xl flex flex-col md:flex-row md:items-center gap-md md:gap-xl hover:bg-surface-muted/45 transition-colors duration-150">
      {/* Left + Center Wrapper on Mobile so Image sits beside Details */}
      <div className="flex items-start md:items-center gap-md md:gap-xl flex-1 min-w-0">
        {/* Product Image */}
        <Link
          to={productUrl}
          className="w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 shrink-0 aspect-square rounded-md bg-surface-muted p-sm overflow-hidden flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <img
            src={product.thumbnail || product.images[0]}
            alt={product.title}
            loading="lazy"
            className="w-full h-full object-contain group-hover:scale-[1.04] transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)]"
          />
        </Link>

        {/* Product Details (Center) */}
        <div className="flex-1 min-w-0 flex flex-col gap-xs">
          <div className="flex flex-wrap items-center gap-x-sm gap-y-xs text-caption text-on-surface-variant">
            <span>{formatCategoryLabel(product.category)}</span>
            {product.brand && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-on-surface/80 font-medium">
                  {product.brand}
                </span>
              </>
            )}
          </div>

          <h3 className="font-headline text-body-lg sm:text-headline-sm font-medium text-on-surface line-clamp-2">
            <Link
              to={productUrl}
              className="hover:text-primary transition-colors duration-150 focus-visible:outline-none focus-visible:underline"
            >
              {product.title}
            </Link>
          </h3>

          <div className="flex items-center gap-xs text-caption text-on-surface-variant">
            <StarIcon
              size={14}
              weight="fill"
              className="text-[#C89B3C] shrink-0"
              aria-hidden="true"
            />
            <span className="font-medium text-on-surface tabular-nums">
              {product.rating.toFixed(1)}
            </span>
            {product.reviews && product.reviews.length > 0 && (
              <span className="tabular-nums">
                ({product.reviews.length}{" "}
                {product.reviews.length === 1 ? "review" : "reviews"})
              </span>
            )}
          </div>

          {product.description && (
            <p className="hidden sm:line-clamp-2 text-body-sm text-on-surface-variant max-w-[42rem] pt-xs">
              {product.description}
            </p>
          )}
        </div>
      </div>

      {/* Right Column: Price, Discount, Stock & Actions */}
      <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-md pt-sm md:pt-0 border-t md:border-t-0 md:border-l border-outline-variant/60 md:pl-xl md:w-56 lg:w-64 shrink-0">
        {/* Price, Discount & Stock */}
        <div className="flex flex-col items-start md:items-end gap-xs min-w-0">
          <div className="flex flex-wrap items-baseline md:justify-end gap-sm">
            <span className="font-headline text-headline-sm sm:text-headline-md text-on-surface tabular-nums">
              {formatPrice(product.price)}
            </span>
            {originalPrice !== undefined && (
              <span className="text-body-sm text-on-surface-variant line-through tabular-nums">
                {formatPrice(originalPrice)}
              </span>
            )}
            {discountPercent >= 5 && (
              <span className="px-sm py-0.5 rounded-xs bg-accent-container text-on-accent-container text-label-sm font-medium tabular-nums">
                -{discountPercent}%
              </span>
            )}
          </div>

          <span
            className={
              outOfStock
                ? "inline-flex items-center gap-1.5 text-caption font-medium text-error"
                : lowStock
                  ? "inline-flex items-center gap-1.5 text-caption font-medium text-warning"
                  : "inline-flex items-center gap-1.5 text-caption font-medium text-success"
            }
          >
            <span
              aria-hidden="true"
              className={
                outOfStock
                  ? "w-1.5 h-1.5 rounded-full bg-error"
                  : lowStock
                    ? "w-1.5 h-1.5 rounded-full bg-warning"
                    : "w-1.5 h-1.5 rounded-full bg-success"
              }
            />
            <span>
              {outOfStock
                ? "Out of Stock"
                : lowStock
                  ? `Low Stock (${product.stock} left)`
                  : "In Stock"}
            </span>
          </span>
        </div>

        {/* Actions: Wishlist + Add to Cart */}
        <div className="flex items-center gap-sm shrink-0 md:w-full md:justify-end">
          <button
            type="button"
            aria-label={
              isWishlisted ? "Remove from wishlist" : "Add to wishlist"
            }
            aria-pressed={isWishlisted}
            onClick={() => toggleWishlistItem(product)}
            className={
              isWishlisted
                ? "w-10 h-10 rounded-md border border-primary/30 bg-primary-container/50 text-primary flex items-center justify-center transition-colors duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                : "w-10 h-10 rounded-md border border-outline-variant bg-surface text-on-surface-variant hover:text-primary hover:border-primary/40 flex items-center justify-center transition-colors duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            }
          >
            <HeartIcon
              size={18}
              weight={isWishlisted ? "fill" : "regular"}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            disabled={outOfStock}
            onClick={handleAddToCart}
            className={
              feedbackState === "added"
                ? "h-10 px-md sm:px-lg md:flex-1 rounded-md bg-success text-on-success inline-flex items-center justify-center gap-xs text-label-md transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                : "h-10 px-md sm:px-lg md:flex-1 rounded-md bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-active disabled:bg-surface-variant disabled:text-on-surface-variant disabled:cursor-not-allowed inline-flex items-center justify-center gap-xs text-label-md transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            }
          >
            {feedbackState === "added" ? (
              <CheckIcon size={16} weight="bold" aria-hidden="true" />
            ) : (
              <ShoppingBagIcon size={16} weight="regular" aria-hidden="true" />
            )}
            <span>{buttonLabel}</span>
          </button>
        </div>
      </div>
    </article>
  );
};

export const ProductListRowSkeleton = () => {
  return (
    <div
      aria-hidden="true"
      className="bg-surface p-md sm:p-lg lg:p-xl flex flex-col md:flex-row md:items-center gap-md md:gap-xl animate-pulse"
    >
      <div className="flex items-start md:items-center gap-md md:gap-xl flex-1 min-w-0">
        <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 shrink-0 rounded-md bg-surface-variant/70" />
        <div className="flex-1 flex flex-col gap-sm">
          <div className="h-3.5 w-28 rounded bg-surface-variant/70" />
          <div className="h-5 w-3/4 max-w-[20rem] rounded bg-surface-variant/70" />
          <div className="h-3.5 w-24 rounded bg-surface-variant/70" />
          <div className="hidden sm:block h-4 w-full max-w-[30rem] rounded bg-surface-variant/60 mt-xs" />
        </div>
      </div>
      <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-md md:w-56 lg:w-64 shrink-0 md:pl-xl">
        <div className="flex flex-col items-start md:items-end gap-xs">
          <div className="h-6 w-20 rounded bg-surface-variant/70" />
          <div className="h-3.5 w-16 rounded bg-surface-variant/60" />
        </div>
        <div className="flex items-center gap-sm md:w-full">
          <div className="w-10 h-10 rounded-md bg-surface-variant/70" />
          <div className="h-10 w-28 md:flex-1 rounded-md bg-surface-variant/70" />
        </div>
      </div>
    </div>
  );
};
