import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";
import { useCartStore } from "../../features/cart/store/useCartStore";
import type { Product } from "../../features/products/types/product";
import { useWishlistStore } from "../../features/wishlist/store/useWishlistStore";
import { ProductCard } from "./ProductCard";

function makeProduct(overrides: Partial<Product> = {}): Product {
  return {
    id: 42,
    title: "Organic Serum",
    description: "Gentle botanical serum",
    category: "skin-care",
    price: 80,
    discountPercentage: 20,
    rating: 4.8,
    stock: 15,
    tags: ["skincare"],
    brand: "MINTA",
    sku: "MNT-042",
    warrantyInformation: "1 year",
    shippingInformation: "Ships in 2 days",
    availabilityStatus: "In Stock",
    reviews: [],
    returnPolicy: "30 days",
    minimumOrderQuantity: 1,
    images: ["https://cdn.dummyjson.com/serum.png"],
    thumbnail: "https://cdn.dummyjson.com/serum-thumb.png",
    ...overrides,
  };
}

describe("ProductCard", () => {
  beforeEach(() => {
    useCartStore.setState({ items: [], itemCount: 0 });
    useWishlistStore.setState({ items: [] });
  });

  it("renders product title, category, discounted price, original price, and badge", () => {
    render(
      <MemoryRouter>
        <ProductCard product={makeProduct()} />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("heading", { name: "Organic Serum" })
    ).toBeInTheDocument();
    expect(screen.getByText("Skin Care")).toBeInTheDocument();
    expect(screen.getByText("$80.00")).toBeInTheDocument();
    expect(screen.getByText("$100.00")).toBeInTheDocument();
    expect(screen.getByText("-20%")).toBeInTheDocument();
    expect(screen.getByText("In Stock")).toBeInTheDocument();
  });

  it("toggles wishlist state when the heart button is clicked", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <ProductCard product={makeProduct()} />
      </MemoryRouter>
    );

    const addBtn = screen.getByRole("button", { name: "Add to wishlist" });
    expect(addBtn).toHaveAttribute("aria-pressed", "false");

    await user.click(addBtn);

    const removeBtn = screen.getByRole("button", {
      name: "Remove from wishlist",
    });
    expect(removeBtn).toHaveAttribute("aria-pressed", "true");
    expect(useWishlistStore.getState().items).toHaveLength(1);

    await user.click(removeBtn);
    expect(useWishlistStore.getState().items).toHaveLength(0);
  });

  it("adds product to cart and updates feedback on Add to Cart click", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <ProductCard product={makeProduct()} />
      </MemoryRouter>
    );

    const addButtons = screen.getAllByRole("button", { name: "Add to Cart" });
    await user.click(addButtons[0]);

    expect(useCartStore.getState().itemCount).toBe(1);
    expect(useCartStore.getState().items[0]?.id).toBe(42);
    expect(
      screen.getAllByRole("button", { name: "Added to Cart" }).length
    ).toBeGreaterThan(0);
  });

  it("disables Add to Cart buttons and displays Out of Stock when stock is 0", () => {
    render(
      <MemoryRouter>
        <ProductCard
          product={makeProduct({ stock: 0, availabilityStatus: "Out of Stock" })}
        />
      </MemoryRouter>
    );

    const buttons = screen.getAllByRole("button", { name: "Out of Stock" });
    expect(buttons.length).toBeGreaterThan(0);
    for (const btn of buttons) {
      expect(btn).toBeDisabled();
    }
  });
});
