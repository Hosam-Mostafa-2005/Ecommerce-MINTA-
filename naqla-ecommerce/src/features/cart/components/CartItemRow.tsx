import { Link } from "react-router-dom";
import { MinusIcon, PlusIcon, TrashIcon } from "@phosphor-icons/react";
import {
  formatCategoryLabel,
  formatPrice,
  getOriginalPrice,
} from "../../products/utils/productFormatters";
import type { CartItem } from "../store/useCartStore";

interface CartItemRowProps {
  item: CartItem;
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
}

export const CartItemRow = ({
  item,
  onUpdateQuantity,
  onRemove,
}: CartItemRowProps) => {
  const productUrl = `/products/${item.id}`;
  const subtotal = item.price * item.quantity;
  const originalUnitPrice =
    item.discountPercentage !== undefined
      ? getOriginalPrice(item.price, item.discountPercentage)
      : undefined;
  const maxStock = Math.max(1, item.stock);

  return (
    <article className="p-md sm:p-lg lg:p-xl flex gap-md sm:gap-lg items-start sm:items-center">
      <Link to={productUrl} className="shrink-0">
        <img
          src={item.thumbnail}
          alt={item.title}
          className="w-20 h-20 sm:w-24 sm:h-24 rounded-md object-cover bg-surface-muted border border-outline-variant"
        />
      </Link>

      <div className="flex-1 min-w-0 flex flex-col gap-xs">
        <div className="flex items-start justify-between gap-md">
          <div className="flex flex-col gap-xs min-w-0">
            <span className="text-caption text-on-surface-variant">
              {formatCategoryLabel(item.category)}
            </span>
            <h2 className="font-headline text-label-lg sm:text-headline-sm text-on-surface">
              <Link
                to={productUrl}
                className="hover:text-primary transition-colors duration-150"
              >
                {item.title}
              </Link>
            </h2>
          </div>
          <span className="font-headline text-label-lg sm:text-headline-sm text-on-surface tabular-nums shrink-0">
            {formatPrice(subtotal)}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-md pt-sm">
          <div className="flex items-center gap-md">
            <div className="inline-flex items-center rounded border border-outline-variant bg-surface-muted h-9">
              <button
                type="button"
                aria-label={`Decrease quantity of ${item.title}`}
                disabled={item.quantity <= 1}
                onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                className="w-9 h-full flex items-center justify-center text-on-surface hover:bg-surface border-r border-outline-variant rounded-l transition-colors disabled:bg-surface-variant disabled:text-on-surface-variant disabled:cursor-not-allowed"
              >
                <MinusIcon size={14} weight="regular" aria-hidden="true" />
              </button>
              <span
                aria-live="polite"
                className="w-10 text-center text-label-md text-on-surface tabular-nums"
              >
                {item.quantity}
              </span>
              <button
                type="button"
                aria-label={`Increase quantity of ${item.title}`}
                disabled={item.quantity >= maxStock}
                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                className="w-9 h-full flex items-center justify-center text-on-surface hover:bg-surface border-l border-outline-variant rounded-r transition-colors disabled:bg-surface-variant disabled:text-on-surface-variant disabled:cursor-not-allowed"
              >
                <PlusIcon size={14} weight="regular" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-xs">
              <span className="text-caption text-on-surface-variant tabular-nums">
                {formatPrice(item.price)} each
              </span>
              {originalUnitPrice !== undefined && (
                <span className="text-caption text-on-surface-variant line-through tabular-nums">
                  {formatPrice(originalUnitPrice)}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onRemove(item.id)}
            className="text-label-sm text-error hover:underline inline-flex items-center gap-xs"
          >
            <TrashIcon size={16} weight="regular" aria-hidden="true" />
            <span>Remove</span>
          </button>
        </div>
      </div>
    </article>
  );
};
