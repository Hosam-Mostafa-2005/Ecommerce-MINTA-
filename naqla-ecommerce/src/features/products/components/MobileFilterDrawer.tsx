import { XIcon } from "@phosphor-icons/react";
import type { ProductCategory } from "../types/product";
import type { ListingFilters } from "../utils/listingFilters";
import { ProductFiltersPanel } from "./ProductFiltersPanel";

interface MobileFilterDrawerProps {
  open: boolean;
  onClose: () => void;
  filters: ListingFilters;
  categories: ProductCategory[];
  isCategoriesLoading: boolean;
  activeFilterCount: number;
  onUpdateFilters: (patch: Partial<ListingFilters>) => void;
  onClearAll: () => void;
}

export const MobileFilterDrawer = ({
  open,
  onClose,
  filters,
  categories,
  isCategoriesLoading,
  activeFilterCount,
  onUpdateFilters,
  onClearAll,
}: MobileFilterDrawerProps) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end bg-on-surface/40"
      role="dialog"
      aria-modal="true"
      aria-label="Product filters"
    >
      <div className="bg-surface rounded-t-2xl border-t border-outline-variant max-h-[85vh] flex flex-col overflow-hidden">
        <div className="px-lg py-md border-b border-outline-variant flex items-center justify-between">
          <span className="font-headline text-headline-sm text-on-surface">
            Filter Products
          </span>
          <button
            type="button"
            aria-label="Close filters"
            onClick={onClose}
            className="w-9 h-9 rounded-full hover:bg-surface-muted flex items-center justify-center text-on-surface"
          >
            <XIcon size={20} weight="regular" aria-hidden="true" />
          </button>
        </div>

        <div className="p-lg overflow-y-auto flex-1">
          <ProductFiltersPanel
            filters={filters}
            categories={categories}
            isCategoriesLoading={isCategoriesLoading}
            activeFilterCount={activeFilterCount}
            onUpdateFilters={onUpdateFilters}
            onClearAll={onClearAll}
          />
        </div>

        <div className="p-lg border-t border-outline-variant bg-surface flex items-center gap-md">
          <button
            type="button"
            onClick={() => {
              onClearAll();
              onClose();
            }}
            className="flex-1 h-11 rounded border border-outline bg-surface text-on-surface text-label-lg hover:bg-surface-muted transition-colors duration-150"
          >
            Clear All
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 h-11 rounded bg-primary text-on-primary text-label-lg hover:bg-primary-hover transition-colors duration-150"
          >
            Show Results
          </button>
        </div>
      </div>
    </div>
  );
};
