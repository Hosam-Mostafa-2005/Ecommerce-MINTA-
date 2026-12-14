import { Link } from "react-router-dom";
import { ArrowRightIcon, ShoppingBagIcon } from "@phosphor-icons/react";

export const EmptyCartState = () => {
  return (
    <section className="bg-surface rounded-2xl border border-outline-variant p-2xl sm:p-4xl flex flex-col items-center text-center gap-lg">
      <div className="w-20 h-20 rounded-full bg-primary-container text-primary flex items-center justify-center">
        <ShoppingBagIcon size={36} weight="regular" aria-hidden="true" />
      </div>
      <div className="flex flex-col gap-xs max-w-[28rem]">
        <h2 className="font-headline text-headline-lg text-on-surface">
          Your Cart is Empty
        </h2>
        <p className="text-body-md text-on-surface-variant">
          Looks like you haven&apos;t added anything yet. Explore our curated
          collections to find everyday essentials you&apos;ll love.
        </p>
      </div>
      <Link
        to="/products"
        className="h-12 px-xl rounded bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-active inline-flex items-center justify-center gap-sm text-label-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        <span>Start Shopping</span>
        <ArrowRightIcon size={18} weight="regular" aria-hidden="true" />
      </Link>
    </section>
  );
};
