import { Link } from "react-router-dom";
import { ArrowRightIcon, HeartIcon } from "@phosphor-icons/react";

export const EmptyWishlistState = () => {
  return (
    <section className="bg-surface rounded-2xl border border-outline-variant p-2xl sm:p-4xl flex flex-col items-center text-center gap-lg">
      <div className="w-20 h-20 rounded-full bg-primary-container text-primary flex items-center justify-center">
        <HeartIcon size={36} weight="regular" aria-hidden="true" />
      </div>
      <div className="flex flex-col gap-xs max-w-[28rem]">
        <h2 className="font-headline text-headline-lg text-on-surface">
          Your Wishlist is Empty
        </h2>
        <p className="text-body-md text-on-surface-variant">
          Save products you love by tapping the heart icon on any item so you
          can easily find and add them to your cart later.
        </p>
      </div>
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-md w-full sm:w-auto">
        <Link
          to="/products"
          className="h-12 px-xl rounded bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-active inline-flex items-center justify-center gap-sm text-label-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <span>Explore Products</span>
          <ArrowRightIcon size={18} weight="regular" aria-hidden="true" />
        </Link>
        <Link
          to="/"
          className="h-12 px-xl rounded border border-outline bg-surface text-on-surface hover:border-primary hover:text-primary inline-flex items-center justify-center text-label-lg transition-colors duration-150"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
};
