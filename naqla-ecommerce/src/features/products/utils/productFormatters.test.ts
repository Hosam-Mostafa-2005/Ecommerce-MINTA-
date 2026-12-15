import { describe, expect, it } from "vitest";
import {
  formatCategoryLabel,
  formatPrice,
  getOriginalPrice,
  isLowStock,
} from "./productFormatters";

describe("productFormatters", () => {
  it("formats hyphenated category slugs into title-cased labels", () => {
    expect(formatCategoryLabel("mens-shirts")).toBe("Mens Shirts");
    expect(formatCategoryLabel("beauty")).toBe("Beauty");
  });

  it("formats numeric prices with two decimal places", () => {
    expect(formatPrice(9.9)).toBe("$9.90");
    expect(formatPrice(100)).toBe("$100.00");
  });

  it("calculates original price only when discount is between 5% and 99%", () => {
    expect(getOriginalPrice(80, 20)).toBeCloseTo(100, 5);
    expect(getOriginalPrice(50, 4.9)).toBeUndefined();
    expect(getOriginalPrice(50, 100)).toBeUndefined();
  });

  it("detects low stock based on stock count or availability status", () => {
    expect(isLowStock(10, "In Stock")).toBe(true);
    expect(isLowStock(25, "Low Stock")).toBe(true);
    expect(isLowStock(25, "In Stock")).toBe(false);
  });
});
