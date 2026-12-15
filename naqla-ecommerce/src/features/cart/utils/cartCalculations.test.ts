import { describe, expect, it } from "vitest";
import type { CartItem } from "../store/useCartStore";
import {
  calculateCartTotals,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_COST,
} from "./cartCalculations";

function makeCartItem(overrides: Partial<CartItem> = {}): CartItem {
  return {
    id: 1,
    title: "Test Product",
    price: 25,
    thumbnail: "https://example.com/item.png",
    category: "beauty",
    stock: 10,
    quantity: 1,
    ...overrides,
  };
}

describe("calculateCartTotals", () => {
  it("returns zeroed totals and 0 shipping for an empty cart", () => {
    const totals = calculateCartTotals([]);

    expect(totals).toEqual({
      subtotal: 0,
      discountSavings: 0,
      shipping: 0,
      total: 0,
      amountToFreeShipping: FREE_SHIPPING_THRESHOLD,
      freeShippingProgress: 0,
      unlockedFreeShipping: false,
    });
  });

  it("adds standard shipping when subtotal is below the free-shipping threshold", () => {
    const totals = calculateCartTotals([
      makeCartItem({ price: 25, quantity: 2 }),
    ]);

    expect(totals.subtotal).toBe(50);
    expect(totals.shipping).toBe(STANDARD_SHIPPING_COST);
    expect(totals.total).toBe(50 + STANDARD_SHIPPING_COST);
    expect(totals.amountToFreeShipping).toBe(50);
    expect(totals.freeShippingProgress).toBe(50);
    expect(totals.unlockedFreeShipping).toBe(false);
  });

  it("unlocks free shipping when subtotal reaches exactly $100", () => {
    const totals = calculateCartTotals([
      makeCartItem({ price: 50, quantity: 2 }),
    ]);

    expect(totals.subtotal).toBe(100);
    expect(totals.shipping).toBe(0);
    expect(totals.total).toBe(100);
    expect(totals.amountToFreeShipping).toBe(0);
    expect(totals.freeShippingProgress).toBe(100);
    expect(totals.unlockedFreeShipping).toBe(true);
  });

  it("calculates discountSavings only for items with discountPercentage >= 5", () => {
    const totals = calculateCartTotals([
      makeCartItem({ id: 1, price: 80, discountPercentage: 20, quantity: 2 }),
      makeCartItem({ id: 2, price: 30, discountPercentage: 3, quantity: 1 }),
    ]);

    expect(totals.subtotal).toBe(190);
    expect(totals.shipping).toBe(0);
    expect(totals.total).toBe(190);
    expect(totals.discountSavings).toBeCloseTo(40, 2);
  });
});
