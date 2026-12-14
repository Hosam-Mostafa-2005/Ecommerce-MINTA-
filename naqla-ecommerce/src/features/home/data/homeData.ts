import type { CustomerReview, WhyMintaFeature } from "../types/home";

export const HOMEPAGE_CATEGORY_SLUGS = [
  "mens-shirts",
  "laptops",
  "beauty",
  "home-decoration",
  "womens-bags",
  "sports-accessories",
] as const;

export const WHY_MINTA_FEATURES: WhyMintaFeature[] = [
  {
    id: "wide-selection",
    title: "Wide Product Selection",
    description:
      "Curated essentials across fashion, tech, beauty, and home in one place.",
    icon: "squares",
  },
  {
    id: "easy-shopping",
    title: "Easy Shopping Experience",
    description:
      "Clean filtering, transparent pricing, and a calm checkout flow.",
    icon: "sparkle",
  },
  {
    id: "secure-shopping",
    title: "Secure Shopping",
    description: "Encrypted payments and verified quality across every order.",
    icon: "shield",
  },
  {
    id: "convenient-delivery",
    title: "Convenient Delivery",
    description: "Fast doorstep shipping with easy 30-day returns.",
    icon: "package",
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: "nadia-k",
    author: "Nadia K.",
    rating: 5,
    quote:
      '"Everything arrived in plastic-free packaging within two days. The ceramic kettle feels solid and well-made."',
  },
  {
    id: "tariq-m",
    author: "Tariq M.",
    rating: 5,
    quote:
      '"Refreshing to shop a multi-category store that isn\'t cluttered. Found both my headphones and a linen shirt here."',
  },
  {
    id: "sara-a",
    author: "Sara A.",
    rating: 5,
    quote:
      '"Super smooth checkout and honest product photos. The canvas tote is my new daily bag."',
  },
];
