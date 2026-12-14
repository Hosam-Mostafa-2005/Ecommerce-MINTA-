import { getOriginalPrice } from "../../products/utils/productFormatters";
import type { CartItem } from "../store/useCartStore";

export const FREE_SHIPPING_THRESHOLD = 100;
export const STANDARD_SHIPPING_COST = 8;

export interface CartTotals {
  subtotal: number;
  discountSavings: number;
  shipping: number;
  total: number;
  amountToFreeShipping: number;
  freeShippingProgress: number;
  unlockedFreeShipping: boolean;
}

export function calculateCartTotals(items: CartItem[]): CartTotals {
  let subtotal = 0;
  let discountSavings = 0;

  for (const item of items) {
    subtotal += item.price * item.quantity;
    if (item.discountPercentage && item.discountPercentage >= 5) {
      const original = getOriginalPrice(item.price, item.discountPercentage);
      if (original !== undefined) {
        discountSavings += (original - item.price) * item.quantity;
      }
    }
  }

  const unlockedFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shipping =
    subtotal === 0 || unlockedFreeShipping ? 0 : STANDARD_SHIPPING_COST;
  const total = subtotal + shipping;
  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingProgress = Math.min(
    100,
    (subtotal / FREE_SHIPPING_THRESHOLD) * 100
  );

  return {
    subtotal,
    discountSavings,
    shipping,
    total,
    amountToFreeShipping,
    freeShippingProgress,
    unlockedFreeShipping,
  };
}
