import { StarIcon } from "@phosphor-icons/react";
import type { ProductCategory } from "../types/product";
import {
  MAX_PRICE_SLIDER,
  type ListingFilters,
} from "../utils/listingFilters";

interface ProductFiltersPanelProps {
  filters: ListingFilters;
  categories: ProductCategory[];
  isCategoriesLoading: boolean;
  activeFilterCount: number;
  onUpdateFilters: (patch: Partial<ListingFilters>) => void;
  onClearAll: () => void;
}

const RATING_OPTIONS = [
  { value: 4.5, label: "4.5 & up" },
  { value: 4.0, label: "4.0 & up" },
  { value: 3.5, label: "3.5 & up" },
];

export const ProductFiltersPanel = ({
  filters,
  categories,
  isCategoriesLoading,
  activeFilterCount,
  onUpdateFilters,
  onClearAll,
}: ProductFiltersPanelProps) => {
  const sliderMaxValue = filters.maxPrice ?? MAX_PRICE_SLIDER;

  return (
    <div className="flex flex-col gap-xl">
      <div className="flex items-center justify-between border-b border-outline-variant pb-md">
        <div className="flex items-center gap-sm">
          <h2 className="font-headline text-headline-sm text-on-surface">
            Filters
          </h2>
          {activeFilterCount > 0 && (
            <span className="px-sm py-xs rounded-full bg-primary-container text-on-primary-container text-label-sm tabular-nums">
              {activeFilterCount}
            </span>
          )}
        </div>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="text-label-md text-primary hover:underline"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Category Filter */}
      <div className="flex flex-col gap-sm">
        <div className="flex items-center justify-between">
          <h3 className="text-label-lg text-on-surface">Category</h3>
          {filters.category && (
            <button
              type="button"
              onClick={() => onUpdateFilters({ category: null, page: 1 })}
              className="text-caption text-primary hover:underline"
            >
              All
            </button>
          )}
        </div>

        {isCategoriesLoading ? (
          <div className="flex flex-col gap-sm">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="h-5 w-3/4 rounded-xs bg-surface-variant animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-sm max-h-64 overflow-y-auto pr-xs">
            {categories.map((cat) => {
              const checked = filters.category === cat.slug;
              return (
                <label
                  key={cat.slug}
                  className="flex items-center justify-between gap-sm cursor-pointer"
                >
                  <span className="inline-flex items-center gap-sm">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        onUpdateFilters({
                          category: checked ? null : cat.slug,
                          page: 1,
                        })
                      }
                      className="w-4 h-4 rounded-xs border-outline accent-primary cursor-pointer"
                    />
                    <span className="text-body-sm text-on-surface">
                      {cat.name}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      <hr className="border-outline-variant" />

      {/* Price Range */}
      <div className="flex flex-col gap-md">
        <div className="flex items-center justify-between">
          <h3 className="text-label-lg text-on-surface">Price Range</h3>
          <span className="text-label-sm text-primary tabular-nums">
            ${filters.minPrice ?? 0} – ${filters.maxPrice ?? MAX_PRICE_SLIDER}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-sm">
          <label className="flex flex-col gap-xs">
            <span className="text-caption text-on-surface-variant">Min ($)</span>
            <input
              type="number"
              min={0}
              value={filters.minPrice ?? ""}
              placeholder="0"
              onChange={(e) => {
                const raw = e.target.value;
                onUpdateFilters({
                  minPrice: raw === "" ? null : Math.max(0, Number(raw)),
                  page: 1,
                });
              }}
              className="w-full h-10 px-sm rounded-sm border border-outline-variant bg-surface text-body-sm text-on-surface tabular-nums focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-xs">
            <span className="text-caption text-on-surface-variant">Max ($)</span>
            <input
              type="number"
              min={0}
              value={filters.maxPrice ?? ""}
              placeholder={String(MAX_PRICE_SLIDER)}
              onChange={(e) => {
                const raw = e.target.value;
                onUpdateFilters({
                  maxPrice: raw === "" ? null : Math.max(0, Number(raw)),
                  page: 1,
                });
              }}
              className="w-full h-10 px-sm rounded-sm border border-outline-variant bg-surface text-body-sm text-on-surface tabular-nums focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </label>
        </div>
        <input
          type="range"
          min={10}
          max={MAX_PRICE_SLIDER}
          step={10}
          value={Math.min(sliderMaxValue, MAX_PRICE_SLIDER)}
          aria-label="Maximum price"
          onChange={(e) => {
            const nextVal = Number(e.target.value);
            onUpdateFilters({
              maxPrice: nextVal >= MAX_PRICE_SLIDER ? null : nextVal,
              page: 1,
            });
          }}
          className="w-full accent-primary cursor-pointer"
        />
      </div>

      <hr className="border-outline-variant" />

      {/* Rating Filter */}
      <fieldset className="flex flex-col gap-sm">
        <div className="flex items-center justify-between mb-xs">
          <legend className="text-label-lg text-on-surface">
            Minimum Rating
          </legend>
          {filters.minRating !== null && (
            <button
              type="button"
              onClick={() => onUpdateFilters({ minRating: null, page: 1 })}
              className="text-caption text-primary hover:underline"
            >
              Any
            </button>
          )}
        </div>
        {RATING_OPTIONS.map((option) => (
          <label
            key={option.value}
            className="inline-flex items-center gap-sm cursor-pointer"
          >
            <input
              type="radio"
              name="min-rating"
              checked={filters.minRating === option.value}
              onChange={() =>
                onUpdateFilters({ minRating: option.value, page: 1 })
              }
              className="w-4 h-4 border-outline accent-primary cursor-pointer"
            />
            <span className="inline-flex items-center gap-xs text-body-sm text-on-surface">
              <StarIcon
                size={14}
                weight="fill"
                className="text-accent"
                aria-hidden="true"
              />
              <span>{option.label}</span>
            </span>
          </label>
        ))}
      </fieldset>

      <hr className="border-outline-variant" />

      {/* Availability */}
      <div className="flex items-center justify-between">
        <span className="text-label-lg text-on-surface">In Stock Only</span>
        <label className="inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={filters.inStock}
            onChange={(e) =>
              onUpdateFilters({ inStock: e.target.checked, page: 1 })
            }
            className="sr-only peer"
            aria-label="In stock only"
          />
          <div className="relative w-11 h-6 bg-surface-variant rounded-full peer peer-checked:bg-primary transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-surface after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5" />
        </label>
      </div>
    </div>
  );
};
