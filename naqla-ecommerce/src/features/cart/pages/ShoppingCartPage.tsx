import { useState } from "react";
import { Link } from "react-router-dom";
import { CaretRightIcon, CheckCircleIcon, TrashIcon } from "@phosphor-icons/react";
import { MainLayout } from "../../../components/layout/MainLayout";
import { CartItemRow } from "../components/CartItemRow";
import { EmptyCartState } from "../components/EmptyCartState";
import { OrderSummaryCard } from "../components/OrderSummaryCard";
import { useCartStore } from "../store/useCartStore";
import { calculateCartTotals } from "../utils/cartCalculations";

export const ShoppingCartPage = () => {
  const [feedback, setFeedback] = useState<string | null>(null);

  const items = useCartStore((state) => state.items);
  const itemCount = useCartStore((state) => state.itemCount);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);

  const totals = calculateCartTotals(items);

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
            <span className="text-on-surface font-medium">Shopping Cart</span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-md">
            <div className="flex flex-col gap-xs">
              <h1 className="font-headline text-headline-xl-mobile lg:text-headline-xl text-on-surface">
                Your Shopping Cart
              </h1>
              <p className="text-body-md text-on-surface-variant">
                Review your items and adjust quantities before checkout.
              </p>
            </div>
            <div className="flex items-center gap-sm">
              <span className="px-md py-xs rounded-full bg-surface border border-outline-variant text-label-md text-on-surface tabular-nums">
                {itemCount} {itemCount === 1 ? "item" : "items"}
              </span>
              {items.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    clearCart();
                    setFeedback("Cart cleared.");
                  }}
                  className="px-md py-xs rounded-full border border-outline-variant bg-surface text-label-sm text-error hover:border-error inline-flex items-center gap-xs transition-colors"
                >
                  <TrashIcon size={14} weight="regular" aria-hidden="true" />
                  <span>Clear Cart</span>
                </button>
              )}
            </div>
          </div>

          {feedback && (
            <div
              role="status"
              className="bg-surface rounded-md border border-primary/40 px-lg py-md flex items-center justify-between gap-md"
            >
              <div className="flex items-center gap-sm">
                <CheckCircleIcon
                  size={18}
                  weight="fill"
                  className="text-primary shrink-0"
                  aria-hidden="true"
                />
                <span className="text-body-sm text-on-surface">{feedback}</span>
              </div>
              <button
                type="button"
                onClick={() => setFeedback(null)}
                className="text-label-md text-primary hover:underline"
              >
                Dismiss
              </button>
            </div>
          )}
        </section>

        {/* Empty or Populated Cart */}
        {items.length === 0 ? (
          <EmptyCartState />
        ) : (
          <section
            id="cart-main"
            className="grid grid-cols-1 md:grid-cols-12 gap-2xl items-start"
          >
            {/* Left Column: Cart Items */}
            <div className="md:col-span-7 lg:col-span-8 flex flex-col gap-lg">
              <div className="bg-surface rounded-lg border border-outline-variant divide-y divide-outline-variant">
                {items.map((item) => (
                  <CartItemRow
                    key={item.id}
                    item={item}
                    onUpdateQuantity={updateQuantity}
                    onRemove={(id) => {
                      removeItem(id);
                      setFeedback(`Removed "${item.title}" from your cart.`);
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Right Column: Order Summary */}
            <OrderSummaryCard totals={totals} />
          </section>
        )}
      </div>
    </MainLayout>
  );
};
