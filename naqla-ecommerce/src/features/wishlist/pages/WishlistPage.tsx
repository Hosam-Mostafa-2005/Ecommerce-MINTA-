import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRightIcon,
  CaretRightIcon,
  CheckCircleIcon,
  TrashIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react";
import { MainLayout } from "../../../components/layout/MainLayout";
import { ProductCard } from "../../../components/shared/ProductCard";
import type { AddToCartResult } from "../../cart/store/useCartStore";
import { EmptyWishlistState } from "../components/EmptyWishlistState";
import { useWishlistStore } from "../store/useWishlistStore";

export const WishlistPage = () => {
  const [cartFeedback, setCartFeedback] = useState<AddToCartResult | null>(
    null
  );
  const items = useWishlistStore((state) => state.items);
  const clearWishlist = useWishlistStore((state) => state.clearWishlist);

  return (
    <MainLayout>
      <div className="w-full px-lg lg:px-2xl pt-2xl flex flex-col gap-2xl">
        {/* Page Header */}
        <section className="flex flex-col gap-md">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-sm text-body-sm text-on-surface-variant"
          >
            <Link to="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <CaretRightIcon size={12} weight="regular" aria-hidden="true" />
            <span className="text-on-surface font-medium">Wishlist</span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-md">
            <div className="flex flex-col gap-xs">
              <h1 className="font-headline text-headline-xl-mobile lg:text-headline-xl text-on-surface">
                My Wishlist
              </h1>
              <p className="text-body-md text-on-surface-variant">
                Your saved favorites, ready to review or move to your cart.
              </p>
            </div>

            <div className="flex items-center gap-sm">
              <span className="px-md py-xs rounded-full bg-surface border border-outline-variant text-label-md text-on-surface tabular-nums">
                {items.length} {items.length === 1 ? "item" : "items"}
              </span>
              {items.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    clearWishlist();
                    setCartFeedback(null);
                  }}
                  className="px-md py-xs rounded-full border border-outline-variant bg-surface text-label-sm text-error hover:border-error inline-flex items-center gap-xs transition-colors"
                >
                  <TrashIcon size={14} weight="regular" aria-hidden="true" />
                  <span>Clear Wishlist</span>
                </button>
              )}
            </div>
          </div>

          {cartFeedback && (
            <div
              role={cartFeedback.added ? "status" : "alert"}
              className={
                cartFeedback.added
                  ? "bg-success-container border border-success/30 rounded-md px-lg py-md flex items-center justify-between gap-md"
                  : "bg-error-container border border-error/30 rounded-md px-lg py-md flex items-center justify-between gap-md"
              }
            >
              <div className="flex items-center gap-sm">
                {cartFeedback.added ? (
                  <CheckCircleIcon
                    size={18}
                    weight="fill"
                    className="text-success shrink-0"
                    aria-hidden="true"
                  />
                ) : (
                  <WarningCircleIcon
                    size={18}
                    weight="fill"
                    className="text-error shrink-0"
                    aria-hidden="true"
                  />
                )}
                <span className="text-body-sm text-on-surface">
                  {cartFeedback.message}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setCartFeedback(null)}
                className="text-label-md text-primary hover:underline shrink-0"
              >
                Dismiss
              </button>
            </div>
          )}
        </section>

        {/* Empty or Saved Products Grid */}
        {items.length === 0 ? (
          <EmptyWishlistState />
        ) : (
          <section className="flex flex-col gap-xl">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-md sm:gap-xl items-stretch">
              {items.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCartFeedback={setCartFeedback}
                />
              ))}
            </div>

            <div className="flex justify-center pt-md">
              <Link
                to="/products"
                className="h-11 px-xl rounded border border-outline bg-surface text-on-surface hover:border-primary hover:text-primary inline-flex items-center gap-sm text-label-md transition-colors"
              >
                <span>Continue Shopping</span>
                <ArrowRightIcon size={16} weight="regular" aria-hidden="true" />
              </Link>
            </div>
          </section>
        )}
      </div>
    </MainLayout>
  );
};
