import { Link } from "react-router-dom";
import { ArrowUpIcon, LeafIcon } from "@phosphor-icons/react";

const FOOTER_GROUPS = [
  {
    title: "Explore",
    links: [
      { label: "Home", to: "/" },
      { label: "All Products", to: "/products" },
      { label: "All Categories", to: "/categories" },
      { label: "Top Rated & Offers", to: "/products?sort=rating_desc" },
    ],
  },
  {
    title: "Your Account & Shopping",
    links: [
      { label: "My Wishlist", to: "/wishlist" },
      { label: "Shopping Cart", to: "/cart" },
      { label: "Checkout", to: "/checkout" },
    ],
  },
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-surface text-[#252C2B] border-t border-outline-variant">
      <div className="w-full px-lg md:px-2xl lg:px-3xl pt-3xl pb-xl flex flex-col gap-2xl">
        {/* Top Brand Section */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-lg pb-xl border-b border-outline-variant">
          <div className="flex flex-col gap-md max-w-[34rem]">
            <div className="flex items-center gap-md">
              <Link
                to="/"
                className="inline-flex items-center gap-sm group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#155E63] focus-visible:ring-offset-2 focus-visible:ring-offset-white rounded-sm"
              >
                <span className="w-9 h-9 rounded-md bg-primary text-on-primary flex items-center justify-center group-hover:bg-primary-hover transition-colors duration-150">
                  <LeafIcon size={18} weight="fill" aria-hidden="true" />
                </span>
                <span className="font-editorial text-3xl tracking-wider text-[#252C2B] group-hover:text-[#155E63] transition-colors duration-150">
                  MINTA
                </span>
              </Link>
              <span
                aria-hidden="true"
                className="hidden sm:inline-block w-10 h-px bg-outline-variant"
              />
            </div>
            <p className="text-body-md text-[#252C2B]/80 leading-relaxed">
              A modern organic marketplace uniting fashion, electronics, beauty,
              home, and everyday essentials.
            </p>
          </div>

          {/* Subtle Brand Identity Decorative Accent */}
          <div
            aria-hidden="true"
            className="hidden lg:flex items-center gap-sm text-[#155E63]/65"
          >
            <span className="w-12 h-px bg-outline-variant" />
            <LeafIcon size={14} weight="regular" />
            <span className="w-4 h-px bg-outline-variant" />
          </div>
        </div>

        {/* Horizontal Navigation Groups */}
        <nav
          aria-label="Footer navigation"
          className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-xl lg:gap-2xl"
        >
          {FOOTER_GROUPS.map((group, index) => (
            <div
              key={group.title}
              className={
                index > 0
                  ? "flex flex-col gap-md lg:border-l lg:border-outline-variant lg:pl-2xl"
                  : "flex flex-col gap-md"
              }
            >
              <h3 className="text-label-sm uppercase tracking-[0.14em] text-[#155E63]">
                {group.title}
              </h3>
              <ul className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-sm sm:gap-x-xl sm:gap-y-sm">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="inline-flex items-center py-xs text-body-md text-[#252C2B] hover:text-[#155E63] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#155E63] focus-visible:ring-offset-2 focus-visible:ring-offset-white rounded-xs"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* Bottom Bar */}
        <div className="pt-xl border-t border-outline-variant flex flex-col sm:flex-row items-start sm:items-center justify-between gap-md">
          <span className="text-body-sm text-[#252C2B]/75">
            © {currentYear} MINTA Marketplace. All rights reserved.
          </span>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-xs py-xs px-sm -mx-sm sm:mx-0 text-label-md text-[#155E63] hover:text-primary-hover transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#155E63] focus-visible:ring-offset-2 focus-visible:ring-offset-white rounded-xs cursor-pointer group"
          >
            <span>Back to Top</span>
            <ArrowUpIcon
              size={15}
              weight="bold"
              aria-hidden="true"
              className="group-hover:-translate-y-0.5 transition-transform duration-150"
            />
          </button>
        </div>
      </div>
    </footer>
  );
};
