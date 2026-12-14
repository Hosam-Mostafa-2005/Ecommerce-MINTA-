import { Link } from "react-router-dom";
import {
  CheckCircleIcon,
  LockKeyIcon,
  ShieldCheckIcon,
  SpinnerGapIcon,
  TruckIcon,
} from "@phosphor-icons/react";
import type { CartItem } from "../../cart/store/useCartStore";
import type { CartTotals } from "../../cart/utils/cartCalculations";
import { formatPrice } from "../../products/utils/productFormatters";

interface CheckoutSummarySidebarProps {
  items: CartItem[];
  itemCount: number;
  totals: CartTotals;
  isSubmitting: boolean;
}

export const CheckoutSummarySidebar = ({
  items,
  itemCount,
  totals,
  isSubmitting,
}: CheckoutSummarySidebarProps) => {
  return (
    <aside
      aria-label="Order summary"
      className="md:col-span-5 lg:col-span-4 lg:sticky lg:top-28 bg-surface rounded-lg border border-outline-variant p-lg sm:p-xl flex flex-col gap-lg"
    >
      <div className="flex items-center justify-between border-b border-outline-variant pb-md">
        <h2 className="font-headline text-headline-md text-on-surface">
          Order Summary
        </h2>
        <span className="text-caption text-on-surface-variant tabular-nums">
          {itemCount} {itemCount === 1 ? "item" : "items"}
        </span>
      </div>

      {/* Product Line Items */}
      <div className="flex flex-col gap-md max-h-72 overflow-y-auto pr-xs">
        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-md">
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-14 h-14 rounded-sm object-cover bg-surface-muted border border-outline-variant shrink-0"
            />
            <div className="flex-1 min-w-0 flex flex-col">
              <span className="text-label-md text-on-surface truncate">
                {item.title}
              </span>
              <span className="text-caption text-on-surface-variant tabular-nums">
                Qty: {item.quantity} × {formatPrice(item.price)}
              </span>
            </div>
            <span className="text-label-md text-on-surface tabular-nums shrink-0">
              {formatPrice(item.price * item.quantity)}
            </span>
          </div>
        ))}
      </div>

      {/* Free Shipping Status */}
      {totals.unlockedFreeShipping ? (
        <div className="rounded-md bg-success-container px-md py-sm flex items-center gap-sm">
          <CheckCircleIcon
            size={16}
            weight="fill"
            className="text-success shrink-0"
            aria-hidden="true"
          />
          <span className="text-label-sm text-on-success-container">
            You&apos;ve unlocked free shipping!
          </span>
        </div>
      ) : (
        <div className="rounded-md bg-primary-container px-md py-sm flex items-center gap-sm">
          <TruckIcon
            size={16}
            weight="regular"
            className="text-primary shrink-0"
            aria-hidden="true"
          />
          <span className="text-label-sm text-on-primary-container">
            Add {formatPrice(totals.amountToFreeShipping)} more for free shipping
          </span>
        </div>
      )}

      {/* Totals */}
      <div className="flex flex-col gap-sm pt-sm border-t border-outline-variant">
        <div className="flex items-center justify-between">
          <span className="text-body-sm text-on-surface-variant">Subtotal</span>
          <span className="text-label-md text-on-surface tabular-nums">
            {formatPrice(totals.subtotal)}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-body-sm text-on-surface-variant">Shipping</span>
          <span
            className={
              totals.shipping === 0
                ? "text-label-md text-success tabular-nums"
                : "text-label-md text-on-surface tabular-nums"
            }
          >
            {totals.shipping === 0 ? "Free" : formatPrice(totals.shipping)}
          </span>
        </div>
        {totals.discountSavings > 0 && (
          <div className="flex items-center justify-between">
            <span className="text-body-sm text-on-surface-variant">
              Item Discounts
            </span>
            <span className="text-label-md text-primary tabular-nums">
              -{formatPrice(totals.discountSavings)}
            </span>
          </div>
        )}
      </div>

      <div className="pt-md border-t border-outline-variant flex items-baseline justify-between">
        <span className="font-headline text-headline-sm text-on-surface">
          Total
        </span>
        <span className="font-headline text-headline-lg text-on-surface tabular-nums">
          {formatPrice(totals.total)}
        </span>
      </div>

      <div className="flex flex-col gap-sm">
        <button
          type="submit"
          form="checkout-form"
          disabled={isSubmitting}
          className="w-full h-12 px-xl rounded bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-active disabled:bg-surface-variant disabled:text-on-surface-variant disabled:cursor-not-allowed inline-flex items-center justify-center gap-sm text-label-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {isSubmitting ? (
            <>
              <SpinnerGapIcon
                size={18}
                weight="regular"
                className="animate-spin"
                aria-hidden="true"
              />
              <span>Processing Order...</span>
            </>
          ) : (
            <>
              <LockKeyIcon size={18} weight="regular" aria-hidden="true" />
              <span>Place Order — {formatPrice(totals.total)}</span>
            </>
          )}
        </button>

        <Link
          to="/cart"
          className="w-full h-11 px-lg rounded border border-outline bg-surface text-on-surface hover:border-primary hover:text-primary inline-flex items-center justify-center text-label-md transition-colors duration-150"
        >
          Back to Cart
        </Link>
      </div>

      <div className="flex items-center justify-center gap-xs text-caption text-on-surface-variant text-center">
        <ShieldCheckIcon
          size={16}
          weight="regular"
          className="text-primary shrink-0"
          aria-hidden="true"
        />
        <span>Simulated checkout · No real payment is processed</span>
      </div>
    </aside>
  );
};
