import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRightIcon, CaretRightIcon } from "@phosphor-icons/react";
import { MainLayout } from "../../../components/layout/MainLayout";
import { ProductCard } from "../../../components/shared/ProductCard";
import { ProductCardSkeleton } from "../../../components/shared/ProductCardSkeleton";
import { ApiError } from "../../../lib/api/client";
import {
  ProductDetailsTabs,
  type ProductTabKey,
} from "../components/ProductDetailsTabs";
import { ProductGallery } from "../components/ProductGallery";
import { ProductInfoPanel } from "../components/ProductInfoPanel";
import {
  useProductById,
  useProductsByCategory,
} from "../hooks/useProducts";
import { formatCategoryLabel } from "../utils/productFormatters";

export const ProductDetailsPage = () => {
  const { productId } = useParams<{ productId: string }>();
  const [activeTab, setActiveTab] = useState<ProductTabKey>("description");

  const productQuery = useProductById(productId);
  const product = productQuery.data;

  const relatedQuery = useProductsByCategory(product?.category, { limit: 5 });
  const relatedProducts = (relatedQuery.data?.products ?? [])
    .filter((item) => item.id !== product?.id)
    .slice(0, 4);

  const isNotFound =
    productQuery.isError &&
    productQuery.error instanceof ApiError &&
    productQuery.error.status === 404;

  return (
    <MainLayout>
      <div className="w-full px-lg lg:px-2xl pt-2xl flex flex-col gap-3xl">
        {/* Loading Skeleton */}
        {productQuery.isLoading && (
          <div className="flex flex-col gap-2xl" aria-busy="true">
            <div className="h-4 w-64 rounded-xs bg-surface-variant animate-pulse" />
            <div className="grid grid-cols-1 md:grid-cols-12 gap-2xl items-start">
              <div className="md:col-span-6 lg:col-span-7 flex flex-col gap-md">
                <div className="aspect-[4/3] rounded-lg bg-surface-variant animate-pulse" />
                <div className="grid grid-cols-4 gap-md">
                  {Array.from({ length: 4 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="aspect-[4/3] rounded-md bg-surface-variant animate-pulse"
                    />
                  ))}
                </div>
              </div>
              <div className="md:col-span-6 lg:col-span-5 bg-surface rounded-lg border border-outline-variant p-xl lg:p-2xl flex flex-col gap-lg animate-pulse">
                <div className="h-6 w-32 rounded-full bg-surface-variant" />
                <div className="h-9 w-4/5 rounded-xs bg-surface-variant" />
                <div className="h-5 w-40 rounded-xs bg-surface-variant" />
                <div className="h-8 w-36 rounded-xs bg-surface-variant" />
                <div className="h-20 w-full rounded-xs bg-surface-variant" />
                <div className="h-12 w-full rounded bg-surface-variant" />
              </div>
            </div>
          </div>
        )}

        {/* Not Found / Error State */}
        {productQuery.isError && (
          <div
            role="alert"
            className="bg-surface rounded-lg border border-outline-variant p-3xl flex flex-col items-center text-center gap-md"
          >
            <h1 className="font-headline text-headline-md text-on-surface">
              {isNotFound ? "Product not found" : "Unable to load product"}
            </h1>
            <p className="text-body-sm text-on-surface-variant max-w-[28rem]">
              {isNotFound
                ? "The product you are looking for may have been removed or the URL is incorrect."
                : "Something went wrong while fetching product details. Please try again."}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-md pt-xs">
              {!isNotFound && (
                <button
                  type="button"
                  onClick={() => productQuery.refetch()}
                  className="h-10 px-xl rounded bg-primary text-on-primary hover:bg-primary-hover text-label-lg transition-colors duration-150"
                >
                  Retry
                </button>
              )}
              <Link
                to="/products"
                className="h-10 px-xl rounded border border-outline bg-surface text-on-surface hover:bg-surface-muted inline-flex items-center justify-center text-label-lg transition-colors duration-150"
              >
                Browse All Products
              </Link>
            </div>
          </div>
        )}

        {/* Product Content */}
        {!productQuery.isLoading && !productQuery.isError && product && (
          <>
            {/* Breadcrumbs */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-sm text-body-sm text-on-surface-variant"
            >
              <Link to="/" className="hover:text-primary transition-colors">
                Home
              </Link>
              <CaretRightIcon size={12} weight="regular" aria-hidden="true" />
              <Link
                to="/products"
                className="hover:text-primary transition-colors"
              >
                Shop
              </Link>
              <CaretRightIcon size={12} weight="regular" aria-hidden="true" />
              <Link
                to={`/products?category=${encodeURIComponent(product.category)}`}
                className="hover:text-primary transition-colors"
              >
                {formatCategoryLabel(product.category)}
              </Link>
              <CaretRightIcon size={12} weight="regular" aria-hidden="true" />
              <span className="text-on-surface font-medium">
                {product.title}
              </span>
            </nav>

            {/* Main Two-Column Product Section */}
            <section
              id="product-main"
              className="grid grid-cols-1 md:grid-cols-12 gap-2xl items-start"
            >
              <ProductGallery
                key={`gallery-${product.id}`}
                title={product.title}
                images={product.images}
                thumbnail={product.thumbnail}
                discountPercentage={product.discountPercentage}
              />
              <ProductInfoPanel
                key={`info-${product.id}`}
                product={product}
                onSelectReviewsTab={() => setActiveTab("reviews")}
              />
            </section>

            {/* Product Tabs */}
            <ProductDetailsTabs
              product={product}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />

            {/* Related Products: You May Also Like */}
            <section id="related-products" className="flex flex-col gap-xl">
              <header className="flex items-end justify-between gap-md">
                <div>
                  <h2 className="font-headline text-headline-lg text-on-surface">
                    You May Also Like
                  </h2>
                  <p className="text-body-sm text-on-surface-variant">
                    More curated finds from{" "}
                    {formatCategoryLabel(product.category)}.
                  </p>
                </div>
                <Link
                  to={`/products?category=${encodeURIComponent(product.category)}`}
                  className="inline-flex items-center gap-xs text-label-md text-primary hover:underline shrink-0"
                >
                  <span>Explore category</span>
                  <ArrowRightIcon size={16} weight="regular" aria-hidden="true" />
                </Link>
              </header>

              {relatedQuery.isLoading && (
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-md sm:gap-xl items-stretch">
                  {Array.from({ length: 4 }).map((_, index) => (
                    <ProductCardSkeleton key={index} />
                  ))}
                </div>
              )}

              {!relatedQuery.isLoading && relatedProducts.length > 0 && (
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-md sm:gap-xl items-stretch">
                  {relatedProducts.map((related) => (
                    <ProductCard key={related.id} product={related} />
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </MainLayout>
  );
};
