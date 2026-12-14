export function formatCategoryLabel(slug: string): string {
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function formatPrice(value: number): string {
  return `$${value.toFixed(2)}`;
}

export function getOriginalPrice(
  price: number,
  discountPercentage: number
): number | undefined {
  if (discountPercentage < 5 || discountPercentage >= 100) {
    return undefined;
  }
  return price / (1 - discountPercentage / 100);
}

export function isLowStock(stock: number, availabilityStatus: string): boolean {
  return (
    stock <= 10 || availabilityStatus.toLowerCase().includes("low stock")
  );
}
