export const ProductCardSkeleton = () => {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col h-full bg-surface rounded-lg border border-outline-variant/70 overflow-hidden animate-pulse"
    >
      <div className="aspect-square bg-surface-variant" />
      <div className="p-md sm:p-lg flex flex-col flex-1 gap-sm">
        <div className="flex items-center justify-between">
          <div className="h-3 w-20 rounded-xs bg-surface-variant" />
          <div className="h-3 w-14 rounded-xs bg-surface-variant" />
        </div>
        <div className="h-5 w-4/5 rounded-xs bg-surface-variant" />
        <div className="h-5 w-20 rounded-xs bg-surface-variant mt-auto pt-xs" />
      </div>
      <div className="lg:hidden px-md pb-md sm:px-lg sm:pb-lg">
        <div className="h-9 w-full rounded bg-surface-variant" />
      </div>
    </div>
  );
};
