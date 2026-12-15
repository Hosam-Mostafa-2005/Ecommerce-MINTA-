import { Link } from "react-router-dom";
import { ArrowRightIcon } from "@phosphor-icons/react";

export const HeroSection = () => {
  return (
    <section className="relative w-full h-[520px] sm:h-[560px] lg:h-[600px] overflow-hidden">
      {/* Responsive Background Images */}
      <picture className="absolute inset-0 block w-full h-full">
        <source
          media="(max-width: 767px)"
          type="image/webp"
          srcSet="/images/hero-mobile.webp"
        />
        <source media="(max-width: 767px)" srcSet="/images/hero-mobile.png" />
        <source type="image/webp" srcSet="/images/hero-desktop.webp" />
        <img
          src="/images/hero-desktop.png"
          alt="MINTA curated lifestyle collection"
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover object-center"
        />
      </picture>

      {/* Subtle Dark Teal Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#0A2C2F]/15 bg-gradient-to-t from-[#0A2C2F]/75 via-[#0A2C2F]/20 to-transparent"
      />

      {/* Hero Content */}
      <div className="absolute inset-0 z-10 w-full flex flex-col justify-end px-lg md:px-2xl lg:px-3xl pb-10 sm:pb-12 lg:pb-16">
        {/* Main Focal Wordmark */}
        <div className="absolute inset-0 flex items-start justify-center pt-40 sm:pt-28 md:pt-30 pointer-events-none">
          <h1 className="font-editorial font-medium text-5xl sm:text-7xl md:text-8xl lg:text-[112px] tracking-[0.18em] text-[#FAF7F0]/95 select-none [text-shadow:0_2px_20px_rgba(0,0,0,0.25)]">
            MINTA
          </h1>
        </div>

        {/* Lower-Left Supporting Content & CTA */}
        <div className="w-full max-w-[36rem] flex flex-col gap-3 sm:gap-lg text-[#FAF7F0]">
          <h2 className="font-headline text-2xl sm:text-headline-xl lg:text-display-lg leading-tight text-balance [text-shadow:0_1px_12px_rgba(0,0,0,0.25)]">
            Everything You Love, All in One Place.
          </h2>

          <p className="text-xs sm:text-body-lg text-[#FAF7F0]/90 max-w-[30rem] leading-relaxed text-pretty">
            Discover everyday essentials, personal favorites and exciting finds
            across multiple categories.
          </p>

          <div className="pt-1">
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-sm h-10 sm:h-12 px-lg sm:px-xl rounded bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-active transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF7F0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A2C2F]"
            >
              <span className="text-sm sm:text-label-lg">
                Explore Marketplace
              </span>
              <ArrowRightIcon size={16} weight="regular" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
