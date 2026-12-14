import { CheckIcon, StarIcon } from "@phosphor-icons/react";
import type { Product } from "../types/product";
import { formatCategoryLabel } from "../utils/productFormatters";

export type ProductTabKey = "description" | "specifications" | "reviews";

interface ProductDetailsTabsProps {
  product: Product;
  activeTab: ProductTabKey;
  onTabChange: (tab: ProductTabKey) => void;
}

function formatReviewDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export const ProductDetailsTabs = ({
  product,
  activeTab,
  onTabChange,
}: ProductDetailsTabsProps) => {
  const specs: { label: string; value: string }[] = [
    { label: "SKU", value: product.sku },
    { label: "Category", value: formatCategoryLabel(product.category) },
  ];

  if (product.brand) specs.push({ label: "Brand", value: product.brand });
  if (product.weight !== undefined) {
    specs.push({ label: "Weight", value: `${product.weight} units` });
  }
  if (product.dimensions) {
    specs.push({
      label: "Dimensions",
      value: `${product.dimensions.width} × ${product.dimensions.height} × ${product.dimensions.depth} cm`,
    });
  }
  if (product.minimumOrderQuantity !== undefined) {
    specs.push({
      label: "Minimum Order Quantity",
      value: String(product.minimumOrderQuantity),
    });
  }
  if (product.warrantyInformation) {
    specs.push({ label: "Warranty", value: product.warrantyInformation });
  }
  if (product.returnPolicy) {
    specs.push({ label: "Return Policy", value: product.returnPolicy });
  }

  return (
    <section
      id="product-details-tabs"
      className="bg-surface rounded-lg border border-outline-variant p-xl lg:p-2xl flex flex-col gap-xl"
    >
      <div
        role="tablist"
        aria-label="Product details"
        className="flex items-center gap-2xl border-b border-outline-variant overflow-x-auto"
      >
        <button
          role="tab"
          id="tab-description"
          aria-selected={activeTab === "description"}
          aria-controls="panel-description"
          onClick={() => onTabChange("description")}
          className={
            activeTab === "description"
              ? "pb-md border-b-2 border-primary text-primary whitespace-nowrap transition-colors"
              : "pb-md border-b-2 border-transparent text-on-surface-variant hover:text-on-surface whitespace-nowrap transition-colors"
          }
        >
          <span className="text-label-lg">Description</span>
        </button>

        <button
          role="tab"
          id="tab-specifications"
          aria-selected={activeTab === "specifications"}
          aria-controls="panel-specifications"
          onClick={() => onTabChange("specifications")}
          className={
            activeTab === "specifications"
              ? "pb-md border-b-2 border-primary text-primary whitespace-nowrap transition-colors"
              : "pb-md border-b-2 border-transparent text-on-surface-variant hover:text-on-surface whitespace-nowrap transition-colors"
          }
        >
          <span className="text-label-lg">Specifications</span>
        </button>

        <button
          role="tab"
          id="tab-reviews"
          aria-selected={activeTab === "reviews"}
          aria-controls="panel-reviews"
          onClick={() => onTabChange("reviews")}
          className={
            activeTab === "reviews"
              ? "pb-md border-b-2 border-primary text-primary whitespace-nowrap transition-colors"
              : "pb-md border-b-2 border-transparent text-on-surface-variant hover:text-on-surface whitespace-nowrap transition-colors"
          }
        >
          <span className="text-label-lg">
            Reviews ({product.reviews.length})
          </span>
        </button>
      </div>

      {/* Panel 1: Description */}
      {activeTab === "description" && (
        <div
          role="tabpanel"
          id="panel-description"
          aria-labelledby="tab-description"
          className="grid grid-cols-1 lg:grid-cols-12 gap-2xl"
        >
          <div className="lg:col-span-7 flex flex-col gap-md">
            <h2 className="font-headline text-headline-md text-on-surface">
              About {product.title}
            </h2>
            <p className="text-body-md text-on-surface-variant text-pretty max-w-prose">
              {product.description}
            </p>
          </div>

          <div className="lg:col-span-5 bg-surface-muted rounded-md border border-outline-variant p-lg flex flex-col gap-md">
            <h3 className="text-label-lg text-on-surface">Product Summary</h3>
            <ul className="flex flex-col gap-sm text-body-sm text-on-surface-variant">
              <li className="flex items-center gap-sm">
                <CheckIcon
                  size={16}
                  weight="regular"
                  className="text-primary shrink-0"
                  aria-hidden="true"
                />
                <span>
                  Availability: {product.availabilityStatus} ({product.stock}{" "}
                  units)
                </span>
              </li>
              {product.brand && (
                <li className="flex items-center gap-sm">
                  <CheckIcon
                    size={16}
                    weight="regular"
                    className="text-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span>Brand: {product.brand}</span>
                </li>
              )}
              {product.tags.length > 0 && (
                <li className="flex items-center gap-sm">
                  <CheckIcon
                    size={16}
                    weight="regular"
                    className="text-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span>Tags: {product.tags.join(", ")}</span>
                </li>
              )}
              <li className="flex items-center gap-sm">
                <CheckIcon
                  size={16}
                  weight="regular"
                  className="text-primary shrink-0"
                  aria-hidden="true"
                />
                <span>SKU: {product.sku}</span>
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* Panel 2: Specifications */}
      {activeTab === "specifications" && (
        <div
          role="tabpanel"
          id="panel-specifications"
          aria-labelledby="tab-specifications"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
            {specs.map((spec) => (
              <div
                key={spec.label}
                className="flex items-center justify-between gap-md py-md px-lg rounded-md bg-surface-muted border border-outline-variant"
              >
                <span className="text-label-md text-on-surface-variant">
                  {spec.label}
                </span>
                <span className="text-body-md text-on-surface font-medium text-right tabular-nums">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Panel 3: Customer Reviews */}
      {activeTab === "reviews" && (
        <div
          id="reviews-section"
          role="tabpanel"
          aria-labelledby="tab-reviews"
          className="flex flex-col gap-lg"
        >
          <div className="flex flex-wrap items-center justify-between gap-md pb-md border-b border-outline-variant">
            <div className="flex items-baseline gap-sm">
              <span className="font-headline text-headline-lg text-on-surface tabular-nums">
                {product.rating.toFixed(1)}
              </span>
              <span className="text-body-sm text-on-surface-variant">
                out of 5 ({product.reviews.length} customer reviews)
              </span>
            </div>
            <div
              className="flex items-center gap-xs text-accent"
              aria-label={`${product.rating.toFixed(1)} out of 5 stars`}
            >
              {Array.from({ length: 5 }).map((_, index) => (
                <StarIcon
                  key={index}
                  size={16}
                  weight={index < Math.round(product.rating) ? "fill" : "regular"}
                  aria-hidden="true"
                />
              ))}
            </div>
          </div>

          {product.reviews.length === 0 ? (
            <p className="text-body-sm text-on-surface-variant">
              No customer reviews yet for this product.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
              {product.reviews.map((review, index) => (
                <article
                  key={`${review.reviewerEmail}-${index}`}
                  className="p-lg rounded-md bg-surface-muted border border-outline-variant flex flex-col gap-sm"
                >
                  <div className="flex items-center justify-between gap-sm">
                    <span className="text-label-md text-on-surface">
                      {review.reviewerName}
                    </span>
                    <span className="text-caption text-on-surface-variant tabular-nums">
                      {formatReviewDate(review.date)}
                    </span>
                  </div>
                  <div
                    className="flex items-center gap-xs text-accent"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <StarIcon
                        key={starIdx}
                        size={14}
                        weight={starIdx < review.rating ? "fill" : "regular"}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="text-body-sm text-on-surface-variant">
                    {review.comment}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
};
