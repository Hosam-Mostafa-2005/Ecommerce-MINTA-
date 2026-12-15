import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { CategoryCard } from "./CategoryCard";

describe("CategoryCard", () => {
  const sampleCategory = {
    slug: "mens-shirts",
    name: "Mens Shirts",
    url: "https://dummyjson.com/products/category/mens-shirts",
  };

  it("renders category title, item count, thumbnail image, and category link", () => {
    render(
      <MemoryRouter>
        <CategoryCard
          category={sampleCategory}
          thumbnailUrl="https://cdn.dummyjson.com/shirt.png"
          itemCount={12}
        />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("heading", { name: "Mens Shirts" })
    ).toBeInTheDocument();
    expect(screen.getByText("12 items")).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: "Mens Shirts" })
    ).toHaveAttribute("src", "https://cdn.dummyjson.com/shirt.png");
    expect(screen.getByRole("link")).toHaveAttribute(
      "href",
      "/products?category=mens-shirts"
    );
  });

  it("renders fallback state when thumbnailUrl and itemCount are omitted", () => {
    render(
      <MemoryRouter>
        <CategoryCard category={sampleCategory} />
      </MemoryRouter>
    );

    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(screen.getByText("Explore")).toBeInTheDocument();
  });
});
