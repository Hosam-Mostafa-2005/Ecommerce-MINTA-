import { Link } from "react-router-dom";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ShieldCheckIcon,
  TruckIcon,
} from "@phosphor-icons/react";
import { formatPrice } from "../../products/utils/productFormatters";
import type { CartTotals } from "../utils/cartCalculations";

interface OrderSummaryCardProps {
  totals: CartTotals;
}

export const OrderSummaryCard = ({ totals }: OrderSummaryCardProps) => {
  return (
    <aside
      aria-label="Order summary"
      className="md:col-span-5 lg:col-span-4 lg:sticky lg:top-28 bg-surface rounded-lg border border-outline-variant p-lg sm:p-xl flex flex-col gap-lg"
    >
      <h2 className="font-headline text-headline-md text-on-surface">
        Order Summary
      </h2>

      {/* Free Shipping Progress Indicator ($100 threshold) */}
      <div
        className={
          totals.unlockedFreeShipping
            ? "rounded-md bg-success-container border border-success/20 p-md flex flex-col gap-sm"
            : "rounded-md bg-primary-container border border-primary/20 p-md flex flex-col gap-sm"
        }
      >
        <div className="flex items-center gap-sm">
          {totals.unlockedFreeShipping ? (
            <CheckCircleIcon
              size={18}
              weight="fill"
              className="text-success shrink-0"
              aria-hidden="true"
            />
          ) : (
            <TruckIcon
              size={18}
              weight="regular"
              className="text-primary shrink-0"
              aria-hidden="true"
            />
          )}
          <span
            className={
              totals.unlockedFreeShipping
                ? "text-label-md text-on-success-container"
                : "text-label-md text-on-primary-container"
            }
          >
            {totals.unlockedFreeShipping
              ? "You've unlocked free shipping!"
              : `You're only ${formatPrice(totals.amountToFreeShipping)} away from free shipping!`}
          </span>
        </div>
        <div className="w-full h-2 rounded-full bg-surface overflow-hidden">
          <div
            className={
              totals.unlockedFreeShipping
                ? "h-full bg-success rounded-full transition-all duration-250"
                : "h-full bg-primary rounded-full transition-all duration-250"
            }
            style={{ width: `${totals.freeShippingProgress}%` }}
          />
        </div>
      </div>

      {/* Totals Breakdown */}
      <div className="flex flex-col gap-sm pt-xs">
        <div className="flex items-center justify-between">
          <span className="text-body-md text-on-surface-variant">Subtotal</span>
          <span className="text-label-lg text-on-surface tabular-nums">
            {formatPrice(totals.subtotal)}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-body-md text-on-surface-variant">Shipping</span>
          <span
            className={
              totals.shipping === 0
                ? "text-label-lg text-success tabular-nums"
                : "text-label-lg text-on-surface tabular-nums"
            }
          >
            {totals.shipping === 0 ? "Free" : formatPrice(totals.shipping)}
          </span>
        </div>

        {totals.discountSavings > 0 && (
          <div className="flex items-center justify-between">
            <span className="text-body-md text-on-surface-variant">
              Item Discounts
            </span>
            <span className="text-label-lg text-primary tabular-nums">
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

      {/* Primary & Secondary CTAs */}
      <div className="flex flex-col gap-sm">
        <Link
          to="/checkout"
          className="w-full h-12 px-xl rounded bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-active inline-flex items-center justify-center gap-sm text-label-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span>Proceed to Checkout</span>
          <ArrowRightIcon size={18} weight="regular" aria-hidden="true" />
        </Link>
        <Link
          to="/products"
          className="w-full h-11 px-lg rounded border border-outline bg-surface text-on-surface hover:border-primary hover:text-primary inline-flex items-center justify-center text-label-md transition-colors duration-150"
        >
          Continue Shopping
        </Link>
      </div>

      <div className="flex items-center justify-center gap-xs text-caption text-on-surface-variant pt-xs">
        <ShieldCheckIcon
          size={16}
          weight="regular"
          className="text-primary"
          aria-hidden="true"
        />
        <span>Secure encrypted checkout · 30-day returns</span>
      </div>
    </aside>
  );
};
