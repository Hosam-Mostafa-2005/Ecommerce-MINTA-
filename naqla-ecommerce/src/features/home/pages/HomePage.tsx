import { MainLayout } from "../../../components/layout/MainLayout";
import { useProducts } from "../../products/hooks/useProducts";
import { CategoryShowcase } from "../components/CategoryShowcase";
import { CustomerReviewsSection } from "../components/CustomerReviewsSection";
import { HeroSection } from "../components/HeroSection";
import { NewsletterSection } from "../components/NewsletterSection";
import { ProductSection } from "../components/ProductSection";
import { PromotionalBanner } from "../components/PromotionalBanner";
import { WhyMintaSection } from "../components/WhyMintaSection";

export const HomePage = () => {
  const featuredQuery = useProducts({
    limit: 4,
    sortBy: "rating",
    order: "desc",
  });

  const newArrivalsQuery = useProducts({
    limit: 4,
    skip: 77,
  });

  return (
    <MainLayout>
      <HeroSection />
      <CategoryShowcase />
      <ProductSection
        id="featured"
        title="Picked for You"
        subtitle="Bestsellers and community favorites across categories."
        actionLabel="View all"
        actionHref="/products"
        products={featuredQuery.data?.products ?? []}
        badgeMode="discount"
        isLoading={featuredQuery.isLoading}
        isError={featuredQuery.isError}
        onRetry={() => featuredQuery.refetch()}
      />
      <PromotionalBanner />
      <ProductSection
        id="new-arrivals"
        title="Fresh Finds, Just In"
        subtitle="New arrivals added this week across MINTA."
        actionLabel="View All"
        actionHref="/products"
        products={newArrivalsQuery.data?.products ?? []}
        badgeMode="new"
        isLoading={newArrivalsQuery.isLoading}
        isError={newArrivalsQuery.isError}
        onRetry={() => newArrivalsQuery.refetch()}
      />
      <WhyMintaSection />
      <CustomerReviewsSection />
      <NewsletterSection />
    </MainLayout>
  );
};
