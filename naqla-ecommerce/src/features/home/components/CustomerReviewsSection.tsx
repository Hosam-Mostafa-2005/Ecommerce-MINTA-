import { StarIcon } from "@phosphor-icons/react";
import { CUSTOMER_REVIEWS } from "../data/homeData";

export const CustomerReviewsSection = () => {
  return (
    <section className="px-lg lg:px-2xl">
      <div className="w-full flex flex-col gap-lg">
        <h2 className="font-headline text-headline-lg text-on-surface">
          Loved by Everyday Shoppers
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
          {CUSTOMER_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="bg-surface rounded-lg border border-outline-variant p-xl flex flex-col gap-md"
            >
              <div
                role="img"
                className="flex items-center gap-xs text-accent"
                aria-label={`${review.rating} out of 5 stars`}
              >
                {Array.from({ length: review.rating }).map((_, index) => (
                  <StarIcon
                    key={index}
                    size={16}
                    weight="fill"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="text-body-sm text-on-surface-variant">
                {review.quote}
              </p>
              <span className="text-label-md text-on-surface mt-auto">
                {review.author}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
