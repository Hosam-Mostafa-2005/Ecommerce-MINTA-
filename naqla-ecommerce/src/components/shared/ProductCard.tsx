import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckIcon, HeartIcon, ShoppingBagIcon } from "@phosphor-icons/react";
import {
  useCartStore,
  type AddToCartResult,
} from "../../features/cart/store/useCartStore";
import type { Product } from "../../features/products/types/product";
import {
  formatCategoryLabel,
  formatPrice,
  getOriginalPrice,
  isLowStock,
} from "../../features/products/utils/productFormatters";
import { useWishlistStore } from "../../features/wishlist/store/useWishlistStore";

interface ProductCardProps {
  product: Product;
  badgeMode?: "discount" | "new";
  onAddToCartFeedback?: (result: AddToCartResult) => void;
}

export const ProductCard = ({
  product,
  badgeMode = "discount",
  onAddToCartFeedback,
}: ProductCardProps) => {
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
    onAddToCartFeedback?.(result);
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
    <article className="group flex flex-col h-full bg-surface rounded-lg border border-outline-variant/70 overflow-hidden hover:border-primary/40 transition-colors duration-150">
      {/* 1:1 Product Image Container */}
      <div className="relative aspect-square bg-surface-muted overflow-hidden">
        <Link to={productUrl} className="block w-full h-full p-md">
          <img
            src={product.thumbnail || product.images[0]}
            alt={product.title}
            loading="lazy"
            className="w-full h-full object-contain lg:group-hover:scale-[1.04] transition-transform duration-250 ease-[cubic-bezier(0.2,0,0,1)]"
          />
        </Link>

        {/* Upper-Left Discount / New Badge */}
        {discountPercent >= 5 ? (
          <span className="absolute top-sm left-sm sm:top-md sm:left-md px-sm py-xs rounded-xs bg-accent-container/95 text-on-accent-container text-label-sm pointer-events-none">
            -{discountPercent}%
          </span>
        ) : (
          badgeMode === "new" && (
            <span className="absolute top-sm left-sm sm:top-md sm:left-md px-sm py-xs rounded-xs bg-primary-container/95 text-on-primary-container text-label-sm pointer-events-none">
              New
            </span>
          )
        )}

        {/* Upper-Right Floating Circular Wishlist Button */}
        <button
          type="button"
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={isWishlisted}
          onClick={() => toggleWishlistItem(product)}
          className={
            isWishlisted
              ? "absolute top-sm right-sm sm:top-md sm:right-md w-9 h-9 rounded-full bg-surface/95 shadow-[0_2px_8px_rgba(37,44,43,0.08)] border border-primary/25 flex items-center justify-center text-primary transition-transform duration-150 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              : "absolute top-sm right-sm sm:top-md sm:right-md w-9 h-9 rounded-full bg-surface/90 shadow-[0_2px_8px_rgba(37,44,43,0.08)] border border-outline-variant/80 flex items-center justify-center text-on-surface hover:text-primary transition-transform duration-150 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          }
        >
          <HeartIcon
            size={18}
            weight={isWishlisted ? "fill" : "regular"}
            className={
              isWishlisted
                ? "scale-105 transition-transform duration-150"
                : "transition-transform duration-150"
            }
            aria-hidden="true"
          />
        </button>

        {/* Desktop Hover-Reveal Add to Cart (no card height jump) */}
        <div className="hidden lg:block absolute inset-x-md bottom-md z-10 opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-150">
          <button
            type="button"
            disabled={outOfStock}
            onClick={handleAddToCart}
            className={
              feedbackState === "added"
                ? "w-full h-10 rounded-md bg-success text-on-success inline-flex items-center justify-center gap-xs text-label-md shadow-[0_4px_12px_rgba(21,94,99,0.18)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                : "w-full h-10 rounded-md bg-primary/95 text-on-primary hover:bg-primary-hover active:bg-primary-active disabled:bg-surface-variant disabled:text-on-surface-variant disabled:cursor-not-allowed inline-flex items-center justify-center gap-xs text-label-md shadow-[0_4px_12px_rgba(21,94,99,0.18)] backdrop-blur-xs transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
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

      {/* Editorial Product Information */}
      <div className="p-md sm:p-lg flex flex-col flex-1 gap-xs sm:gap-sm">
        <div className="flex items-center justify-between gap-xs">
          <span className="text-caption text-on-surface-variant truncate">
            {formatCategoryLabel(product.category)}
          </span>
          <span
            className={
              outOfStock
                ? "inline-flex items-center gap-1 text-[11px] font-medium text-error shrink-0"
                : lowStock
                  ? "inline-flex items-center gap-1 text-[11px] font-medium text-warning shrink-0"
                  : "inline-flex items-center gap-1 text-[11px] font-medium text-success shrink-0"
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
                  ? "Low Stock"
                  : "In Stock"}
            </span>
          </span>
        </div>

        <h3 className="font-headline text-label-lg sm:text-headline-sm font-medium text-on-surface line-clamp-2">
          <Link
            to={productUrl}
            className="hover:text-primary transition-colors duration-150 focus-visible:outline-none focus-visible:underline"
          >
            {product.title}
          </Link>
        </h3>

        <div className="flex items-baseline gap-sm mt-auto pt-xs">
          <span className="font-headline text-label-lg sm:text-headline-sm text-on-surface tabular-nums">
            {formatPrice(product.price)}
          </span>
          {originalPrice !== undefined && (
            <span className="text-caption sm:text-body-sm text-on-surface-variant line-through tabular-nums">
              {formatPrice(originalPrice)}
            </span>
          )}
        </div>
      </div>

      {/* Mobile & Tablet Always-Visible Compact Add to Cart */}
      <div className="lg:hidden px-md pb-md sm:px-lg sm:pb-lg">
        <button
          type="button"
          disabled={outOfStock}
          onClick={handleAddToCart}
          className={
            feedbackState === "added"
              ? "w-full h-9 rounded bg-success text-on-success inline-flex items-center justify-center gap-xs text-label-md transition-colors duration-150"
              : "w-full h-9 rounded bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-active disabled:bg-surface-variant disabled:text-on-surface-variant disabled:border disabled:border-outline-variant disabled:cursor-not-allowed inline-flex items-center justify-center gap-xs text-label-md transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          }
        >
          {feedbackState === "added" ? (
            <CheckIcon size={15} weight="bold" aria-hidden="true" />
          ) : (
            <ShoppingBagIcon size={15} weight="regular" aria-hidden="true" />
          )}
          <span>{buttonLabel}</span>
        </button>
      </div>
    </article>
  );
};
