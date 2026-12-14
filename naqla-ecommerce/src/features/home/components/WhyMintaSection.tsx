import {
  PackageIcon,
  ShieldCheckIcon,
  SparkleIcon,
  SquaresFourIcon,
} from "@phosphor-icons/react";
import { WHY_MINTA_FEATURES } from "../data/homeData";
import type { WhyMintaFeature } from "../types/home";

const renderFeatureIcon = (icon: WhyMintaFeature["icon"]) => {
  switch (icon) {
    case "squares":
      return <SquaresFourIcon size={24} weight="regular" aria-hidden="true" />;
    case "sparkle":
      return <SparkleIcon size={24} weight="regular" aria-hidden="true" />;
    case "shield":
      return <ShieldCheckIcon size={24} weight="regular" aria-hidden="true" />;
    case "package":
      return <PackageIcon size={24} weight="regular" aria-hidden="true" />;
  }
};

export const WhyMintaSection = () => {
  return (
    <section className="px-lg lg:px-2xl">
      <div className="w-full flex flex-col gap-xl">
        <header>
          <h2 className="font-headline text-headline-lg text-on-surface">
            Why MINTA
          </h2>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg">
          {WHY_MINTA_FEATURES.map((feature) => (
            <div
              key={feature.id}
              className="bg-surface rounded-lg border border-outline-variant p-xl flex flex-col gap-md"
            >
              <div className="w-11 h-11 rounded-md bg-primary-container text-primary flex items-center justify-center">
                {renderFeatureIcon(feature.icon)}
              </div>
              <h3 className="font-headline text-headline-sm text-on-surface">
                {feature.title}
              </h3>
              <p className="text-body-sm text-on-surface-variant">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
