import { useState } from "react";
import {
  CheckCircleIcon,
  CopyIcon,
  CreditCardIcon,
  MapPinIcon,
  MoneyIcon,
} from "@phosphor-icons/react";
import type { OrderRecord } from "../types/order";

interface OrderInfoCardsProps {
  order: OrderRecord;
  orderDateFormatted: string;
  showEmail?: boolean;
}

export const OrderInfoCards = ({
  order,
  orderDateFormatted,
  showEmail = false,
}: OrderInfoCardsProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopyOrderId = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(order.orderId);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="md:col-span-6 flex flex-col gap-xl">
      {/* Order Information Card */}
      <article className="bg-surface rounded-lg border border-outline-variant p-lg sm:p-xl flex flex-col gap-lg">
        <div className="flex items-center justify-between gap-sm border-b border-outline-variant pb-md">
          <h2 className="font-headline text-headline-md text-on-surface">
            Order Information
          </h2>
          <span className="px-md py-xs rounded-full bg-success-container text-on-success-container text-label-sm inline-flex items-center gap-xs">
            <CheckCircleIcon size={14} weight="fill" aria-hidden="true" />
            <span>{order.status}</span>
          </span>
        </div>

        <div className="flex flex-col gap-md">
          <div className="flex flex-wrap items-center justify-between gap-sm">
            <span className="text-body-sm text-on-surface-variant">
              Order Number
            </span>
            <div className="flex items-center gap-sm">
              <span className="text-label-lg text-on-surface tabular-nums">
                #{order.orderId}
              </span>
              <button
                type="button"
                onClick={handleCopyOrderId}
                aria-label="Copy order number"
                className="px-sm py-xs rounded-sm border border-outline-variant bg-surface-muted hover:border-primary text-label-sm text-on-surface inline-flex items-center gap-xs transition-colors"
              >
                <CopyIcon
                  size={14}
                  weight="regular"
                  className="text-primary"
                  aria-hidden="true"
                />
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-md">
            <span className="text-body-sm text-on-surface-variant">
              Order Date
            </span>
            <span className="text-label-md text-on-surface tabular-nums">
              {orderDateFormatted}
            </span>
          </div>

          <div className="flex items-center justify-between gap-md">
            <span className="text-body-sm text-on-surface-variant">
              Payment Method
            </span>
            <span className="text-label-md text-on-surface inline-flex items-center gap-xs">
              {order.paymentMethod === "cod" ? (
                <>
                  <MoneyIcon
                    size={16}
                    weight="regular"
                    className="text-primary"
                    aria-hidden="true"
                  />
                  <span>Cash on Delivery (COD)</span>
                </>
              ) : (
                <>
                  <CreditCardIcon
                    size={16}
                    weight="regular"
                    className="text-primary"
                    aria-hidden="true"
                  />
                  <span>
                    {order.cardLast4
                      ? `Card ending in ${order.cardLast4} (Simulated)`
                      : "Credit / Debit Card (Simulated)"}
                  </span>
                </>
              )}
            </span>
          </div>

          {order.orderNotes && (
            <div className="pt-sm border-t border-outline-variant flex flex-col gap-xs">
              <span className="text-caption text-on-surface-variant">
                Delivery Notes
              </span>
              <p className="text-body-sm text-on-surface">{order.orderNotes}</p>
            </div>
          )}
        </div>
      </article>

      {/* Shipping Information Card */}
      <article className="bg-surface rounded-lg border border-outline-variant p-lg sm:p-xl flex flex-col gap-md">
        <div className="flex items-center gap-sm border-b border-outline-variant pb-md">
          <MapPinIcon
            size={20}
            weight="regular"
            className="text-primary"
            aria-hidden="true"
          />
          <h2 className="font-headline text-headline-md text-on-surface">
            Shipping Information
          </h2>
        </div>

        <div className="flex flex-col gap-xs">
          <span className="text-label-lg text-on-surface">
            {order.customer.fullName}
          </span>
          {showEmail && (
            <span className="text-body-sm text-on-surface-variant">
              {order.customer.email}
            </span>
          )}
          <span className="text-body-sm text-on-surface-variant tabular-nums">
            {order.customer.phone}
          </span>
          <p className="text-body-md text-on-surface-variant pt-xs">
            {order.shippingAddress.street}
            {order.shippingAddress.apartment
              ? `, ${order.shippingAddress.apartment}`
              : ""}
            <br />
            {order.shippingAddress.city}, {order.shippingAddress.state}{" "}
            {order.shippingAddress.postalCode}
          </p>
        </div>
      </article>
    </div>
  );
};
