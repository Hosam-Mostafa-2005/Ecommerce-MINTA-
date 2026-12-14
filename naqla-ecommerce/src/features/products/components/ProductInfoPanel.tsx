import { useState } from "react";
import {
  ArrowsCounterClockwiseIcon,
  CheckCircleIcon,
  HeartIcon,
  MinusIcon,
  PlusIcon,
  ShieldCheckIcon,
  ShoppingBagIcon,
  StarIcon,
  TruckIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react";
import { useCartStore, type AddToCartResult } from "../../cart/store/useCartStore";
import { useWishlistStore } from "../../wishlist/store/useWishlistStore";
import type { Product } from "../types/product";
import {
  formatCategoryLabel,
  formatPrice,
  getOriginalPrice,
  isLowStock,
} from "../utils/productFormatters";

interface ProductInfoPanelProps {
  product: Product;
  onSelectReviewsTab: () => void;
}

export const ProductInfoPanel = ({
  product,
  onSelectReviewsTab,
}: ProductInfoPanelProps) => {
  const [quantity, setQuantity] = useState(1);
  const [cartFeedback, setCartFeedback] = useState<AddToCartResult | null>(
    null
  );

  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlistItem = useWishlistStore((state) => state.toggleItem);
  const isWishlisted = useWishlistStore((state) =>
    state.items.some((item) => item.id === product.id)
  );
  const cartQtyForProduct = useCartStore(
    (state) => state.items.find((i) => i.id === product.id)?.quantity ?? 0
  );

  const outOfStock = product.stock <= 0;
  const lowStock = !outOfStock && isLowStock(product.stock, product.availabilityStatus);
  const maxQuantity = Math.max(1, product.stock);
  const clampedQuantity = Math.min(quantity, maxQuantity);
  const originalPrice = getOriginalPrice(
    product.price,
    product.discountPercentage
  );
  const discountPercent = Math.round(product.discountPercentage);

  const handleAddToCart = () => {
    const result = addItem(product, clampedQuantity);
    setCartFeedback(result);
  };

  return (
    <div className="md:col-span-6 lg:col-span-5 bg-surface rounded-lg border border-outline-variant p-xl lg:p-2xl flex flex-col gap-lg">
      {/* Category & Stock Status */}
      <div className="flex flex-wrap items-center justify-between gap-sm">
        <div className="flex flex-wrap items-center gap-xs">
          <span className="px-md py-xs rounded-full bg-secondary-container text-on-secondary-container text-label-md">
            {formatCategoryLabel(product.category)}
          </span>
          {product.brand && (
            <span className="text-caption text-on-surface-variant">
              by {product.brand}
            </span>
          )}
        </div>

        {outOfStock ? (
          <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-error-container text-on-error-container text-label-sm">
            <WarningCircleIcon size={14} weight="fill" aria-hidden="true" />
            <span>Out of Stock</span>
          </span>
        ) : lowStock ? (
          <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-warning-container text-on-warning-container text-label-sm">
            <WarningCircleIcon size={14} weight="fill" aria-hidden="true" />
            <span>Low Stock · {product.stock} left</span>
          </span>
        ) : (
          <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-success-container text-on-success-container text-label-sm">
            <CheckCircleIcon size={14} weight="fill" aria-hidden="true" />
            <span>In Stock · {product.stock} left</span>
          </span>
        )}
      </div>

      {/* Title & Rating */}
      <div className="flex flex-col gap-sm">
        <h1 className="font-headline text-headline-xl-mobile lg:text-headline-xl text-on-surface text-balance">
          {product.title}
        </h1>

        <a
          href="#product-details-tabs"
          onClick={onSelectReviewsTab}
          className="inline-flex items-center gap-sm w-fit group"
        >
          <div
            className="flex items-center gap-xs text-accent"
            aria-label={`${product.rating.toFixed(1)} out of 5 stars`}
          >
            {Array.from({ length: 5 }).map((_, index) => (
              <StarIcon
                key={index}
                size={16}
                weight={index < Math.round(product.rating) ? "fill" : "regular"}
                aria-hidden="true"
              />
            ))}
          </div>
          <span className="text-label-md text-on-surface tabular-nums">
            {product.rating.toFixed(1)}
          </span>
          <span className="text-body-sm text-on-surface-variant group-hover:text-primary underline-offset-2 group-hover:underline tabular-nums">
            ({product.reviews.length} reviews)
          </span>
        </a>
      </div>

      {/* Price & Discount */}
      <div className="flex flex-wrap items-baseline gap-md pb-md border-b border-outline-variant">
        <span className="font-headline text-headline-lg text-on-surface tabular-nums">
          {formatPrice(product.price)}
        </span>
        {originalPrice !== undefined && (
          <span className="text-body-md text-on-surface-variant line-through tabular-nums">
            {formatPrice(originalPrice)}
          </span>
        )}
        {discountPercent >= 5 && (
          <span className="px-sm py-xs rounded-xs bg-accent-container text-on-accent-container text-label-sm">
            Save {discountPercent}%
          </span>
        )}
      </div>

      <p className="text-body-md text-on-surface-variant text-pretty">
        {product.description}
      </p>

      {/* Quantity Selector */}
      <div className="flex flex-col gap-xs">
        <div className="flex items-center justify-between">
          <span className="text-label-md text-on-surface">Quantity</span>
          <span className="text-caption text-on-surface-variant tabular-nums">
            {outOfStock
              ? "Currently unavailable"
              : `Max ${product.stock} available${
                  cartQtyForProduct > 0 ? ` (${cartQtyForProduct} in cart)` : ""
                }`}
          </span>
        </div>
        <div className="flex items-center gap-md">
          <div className="inline-flex items-center rounded border border-outline-variant bg-surface-muted h-11">
            <button
              type="button"
              aria-label="Decrease quantity"
              disabled={outOfStock || clampedQuantity <= 1}
              onClick={() => {
                setQuantity((prev) => Math.max(1, prev - 1));
                setCartFeedback(null);
              }}
              className="w-11 h-full flex items-center justify-center text-on-surface hover:bg-surface border-r border-outline-variant rounded-l transition-colors disabled:bg-surface-variant disabled:text-on-surface-variant disabled:cursor-not-allowed"
            >
              <MinusIcon size={16} weight="regular" aria-hidden="true" />
            </button>
            <span
              aria-live="polite"
              className="w-12 text-center text-label-lg text-on-surface tabular-nums"
            >
              {outOfStock ? 0 : clampedQuantity}
            </span>
            <button
              type="button"
              aria-label="Increase quantity"
              disabled={outOfStock || clampedQuantity >= maxQuantity}
              onClick={() => {
                setQuantity((prev) => Math.min(maxQuantity, prev + 1));
                setCartFeedback(null);
              }}
              className="w-11 h-full flex items-center justify-center text-on-surface hover:bg-surface border-l border-outline-variant rounded-r transition-colors disabled:bg-surface-variant disabled:text-on-surface-variant disabled:cursor-not-allowed"
            >
              <PlusIcon size={16} weight="regular" aria-hidden="true" />
            </button>
          </div>
          {!outOfStock && product.price * clampedQuantity < 100 && (
            <span className="text-caption text-on-surface-variant">
              Free shipping over $100
            </span>
          )}
        </div>
      </div>

      {/* Primary & Secondary CTAs */}
      <div className="flex flex-col sm:flex-row gap-md pt-xs">
        <button
          type="button"
          disabled={outOfStock}
          onClick={handleAddToCart}
          className="flex-1 h-12 px-xl rounded bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-active disabled:bg-surface-variant disabled:text-on-surface-variant disabled:border disabled:border-outline-variant disabled:cursor-not-allowed inline-flex items-center justify-center gap-sm text-label-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <ShoppingBagIcon size={18} weight="regular" aria-hidden="true" />
          <span>
            {outOfStock
              ? "Out of Stock"
              : `Add to Cart — ${formatPrice(product.price * clampedQuantity)}`}
          </span>
        </button>

        <button
          type="button"
          aria-pressed={isWishlisted}
          onClick={() => toggleWishlistItem(product)}
          className={
            isWishlisted
              ? "h-12 px-lg rounded border border-primary bg-primary-container text-primary inline-flex items-center justify-center gap-sm text-label-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              : "h-12 px-lg rounded border border-outline bg-surface text-on-surface hover:border-primary hover:text-primary inline-flex items-center justify-center gap-sm text-label-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          }
        >
          <HeartIcon
            size={18}
            weight={isWishlisted ? "fill" : "regular"}
            aria-hidden="true"
          />
          <span>{isWishlisted ? "Saved" : "Add to Wishlist"}</span>
        </button>
      </div>

      {cartFeedback && (
        <div
          role={cartFeedback.added ? "status" : "alert"}
          className={
            cartFeedback.added
              ? "px-md py-sm rounded-md bg-success-container text-on-success-container text-body-sm"
              : "px-md py-sm rounded-md bg-error-container text-on-error-container text-body-sm"
          }
        >
          {cartFeedback.message}
        </div>
      )}

      {/* Shipping, Returns & Warranty Reassurance */}
      <div className="bg-surface-muted rounded-md border border-outline-variant p-lg flex flex-col gap-md">
        <div className="flex items-start gap-md">
          <TruckIcon
            size={20}
            weight="regular"
            className="text-primary shrink-0 mt-xs"
            aria-hidden="true"
          />
          <div className="flex flex-col">
            <span className="text-label-md text-on-surface">
              Shipping Information
            </span>
            <span className="text-caption text-on-surface-variant">
              {product.shippingInformation ??
                "Free shipping on orders above $100."}
            </span>
          </div>
        </div>
        <div className="flex items-start gap-md">
          <ArrowsCounterClockwiseIcon
            size={20}
            weight="regular"
            className="text-primary shrink-0 mt-xs"
            aria-hidden="true"
          />
          <div className="flex flex-col">
            <span className="text-label-md text-on-surface">Return Policy</span>
            <span className="text-caption text-on-surface-variant">
              {product.returnPolicy ?? "Standard marketplace return policy."}
            </span>
          </div>
        </div>
        <div className="flex items-start gap-md">
          <ShieldCheckIcon
            size={20}
            weight="regular"
            className="text-primary shrink-0 mt-xs"
            aria-hidden="true"
          />
          <div className="flex flex-col">
            <span className="text-label-md text-on-surface">Warranty</span>
            <span className="text-caption text-on-surface-variant">
              {product.warrantyInformation ?? "Verified marketplace quality."}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
