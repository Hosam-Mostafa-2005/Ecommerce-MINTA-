import { Link } from "react-router-dom";
import { ArrowRightIcon } from "@phosphor-icons/react";

export const PromotionalBanner = () => {
  return (
    <section id="offers" className="w-full">
      <div className="relative w-full rounded-[10px] md:rounded-[14px] overflow-hidden">
        <picture className="block w-full">
          <source
            media="(max-width: 767px)"
            type="image/webp"
            srcSet="/images/Promotional%20phone.webp"
          />
          <source
            media="(max-width: 767px)"
            srcSet="/images/Promotional%20phone.png"
          />
          <source type="image/webp" srcSet="/images/Promotional.webp" />
          <img
            src="/images/Promotional.png"
            alt="MINTA seasonal offers and curated multi-category deals"
            loading="lazy"
            decoding="async"
            className="block w-full h-auto"
          />
        </picture>

        {/* Subtle Dark Teal Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-[#0A2C2F]/15 pointer-events-none"
        />

        {/* Explore Offers CTA positioned below EXCLUSIVE DEALS */}
        <div className="absolute z-20 left-1/2 -translate-x-1/2 top-[43%] md:left-[27.5%] md:top-[70%]">
          <Link
            to="/products?sort=rating_desc"
            className="inline-flex items-center justify-center gap-2 h-11 sm:h-12 md:h-13 px-6 md:px-7 rounded-full bg-[#0B3639]/80 hover:bg-[#155E63]/95 backdrop-blur-sm border border-[#D5B98C]/45 hover:border-[#D5B98C]/80 text-[#FAF7F0] text-sm md:text-base font-semibold whitespace-nowrap transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF7F0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B3639]"
          >
            <span>Explore Offers</span>
            <ArrowRightIcon size={18} weight="regular" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};
