import {
  formatCategoryLabel,
  formatPrice,
} from "../../products/utils/productFormatters";
import type { OrderRecord } from "../types/order";

interface OrderSummaryPanelProps {
  order: OrderRecord;
}

export const OrderSummaryPanel = ({ order }: OrderSummaryPanelProps) => {
  const totalQuantity = order.items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <aside
      aria-label="Order summary"
      className="md:col-span-6 bg-surface rounded-lg border border-outline-variant p-lg sm:p-xl flex flex-col gap-lg"
    >
      <div className="flex items-center justify-between border-b border-outline-variant pb-md">
        <h2 className="font-headline text-headline-md text-on-surface">
          Order Summary
        </h2>
        <span className="text-caption text-on-surface-variant tabular-nums">
          {totalQuantity} {totalQuantity === 1 ? "item" : "items"}
        </span>
      </div>

      {/* Purchased Products */}
      <div className="flex flex-col gap-md divide-y divide-outline-variant">
        {order.items.map((item, index) => (
          <div
            key={item.id}
            className={
              index === 0
                ? "flex items-center gap-md pt-xs"
                : "flex items-center gap-md pt-md"
            }
          >
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-16 h-16 rounded-md object-cover bg-surface-muted border border-outline-variant shrink-0"
            />
            <div className="flex-1 min-w-0 flex flex-col gap-xs">
              <span className="text-label-lg text-on-surface truncate">
                {item.title}
              </span>
              <span className="text-caption text-on-surface-variant tabular-nums">
                {item.category ? `${formatCategoryLabel(item.category)} · ` : ""}
                Qty: {item.quantity} · {formatPrice(item.price)} each
              </span>
            </div>
            <span className="text-label-lg text-on-surface tabular-nums shrink-0">
              {formatPrice(item.price * item.quantity)}
            </span>
          </div>
        ))}
      </div>

      {/* Totals */}
      <div className="flex flex-col gap-sm pt-md border-t border-outline-variant">
        <div className="flex items-center justify-between">
          <span className="text-body-sm text-on-surface-variant">Subtotal</span>
          <span className="text-label-md text-on-surface tabular-nums">
            {formatPrice(order.subtotal)}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-body-sm text-on-surface-variant">
            Shipping Cost
          </span>
          <span
            className={
              order.shipping === 0
                ? "text-label-md text-success tabular-nums"
                : "text-label-md text-on-surface tabular-nums"
            }
          >
            {order.shipping === 0 ? "Free" : formatPrice(order.shipping)}
          </span>
        </div>
        {order.discountSavings > 0 && (
          <div className="flex items-center justify-between">
            <span className="text-body-sm text-on-surface-variant">
              Item Discounts
            </span>
            <span className="text-label-md text-primary tabular-nums">
              -{formatPrice(order.discountSavings)}
            </span>
          </div>
        )}
      </div>

      <div className="pt-md border-t border-outline-variant flex items-baseline justify-between">
        <span className="font-headline text-headline-sm text-on-surface">
          Final Total
        </span>
        <span className="font-headline text-headline-lg text-on-surface tabular-nums">
          {formatPrice(order.total)}
        </span>
      </div>
    </aside>
  );
};
