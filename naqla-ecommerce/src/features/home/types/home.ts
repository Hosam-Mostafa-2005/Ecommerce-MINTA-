export interface WhyMintaFeature {
  id: string;
  title: string;
  description: string;
  icon: "squares" | "sparkle" | "shield" | "package";
}

export interface CustomerReview {
  id: string;
  author: string;
  quote: string;
  rating: number;
}
