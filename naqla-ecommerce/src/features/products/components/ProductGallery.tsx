import { useState } from "react";
import { CaretLeftIcon, CaretRightIcon, ImageBrokenIcon } from "@phosphor-icons/react";

interface ProductGalleryProps {
  title: string;
  images: string[];
  thumbnail?: string;
  discountPercentage: number;
}

export const ProductGallery = ({
  title,
  images,
  thumbnail,
  discountPercentage,
}: ProductGalleryProps) => {
  const mediaList =
    images.length > 0 ? images : thumbnail ? [thumbnail] : [];

  const [activeIndex, setActiveIndex] = useState(0);
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});

  const safeIndex =
    mediaList.length > 0 ? Math.min(activeIndex, mediaList.length - 1) : 0;
  const currentUrl = mediaList[safeIndex];
  const discountPercent = Math.round(discountPercentage);

  const handlePrev = () => {
    if (mediaList.length <= 1) return;
    setActiveIndex((prev) => (prev - 1 + mediaList.length) % mediaList.length);
  };

  const handleNext = () => {
    if (mediaList.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % mediaList.length);
  };

  const markFailed = (url: string) => {
    setFailedUrls((prev) => ({ ...prev, [url]: true }));
  };

  return (
    <div className="md:col-span-6 lg:col-span-7 flex flex-col gap-md">
      <div className="relative bg-surface rounded-lg border border-outline-variant p-md lg:p-lg overflow-hidden">
        <div className="relative aspect-[4/3] rounded-md bg-surface-muted overflow-hidden flex items-center justify-center">
          {currentUrl && !failedUrls[currentUrl] ? (
            <img
              src={currentUrl}
              alt={`${title} — image ${safeIndex + 1} of ${mediaList.length}`}
              onError={() => markFailed(currentUrl)}
              className="w-full h-full object-contain"
            />
          ) : (
            <div className="flex flex-col items-center justify-center gap-sm text-on-surface-variant p-xl">
              <ImageBrokenIcon size={40} weight="regular" aria-hidden="true" />
              <span className="text-body-sm">Product image unavailable</span>
            </div>
          )}

          {discountPercent >= 5 && (
            <span className="absolute top-md left-md px-md py-xs rounded-xs bg-accent-container text-on-accent-container text-label-sm">
              -{discountPercent}%
            </span>
          )}

          {mediaList.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous product image"
                className="absolute left-md top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface border border-outline-variant text-on-surface hover:border-primary hover:text-primary flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <CaretLeftIcon size={18} weight="regular" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next product image"
                className="absolute right-md top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface border border-outline-variant text-on-surface hover:border-primary hover:text-primary flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <CaretRightIcon size={18} weight="regular" aria-hidden="true" />
              </button>
            </>
          )}

          {mediaList.length > 0 && (
            <span className="absolute bottom-md right-md px-md py-xs rounded-full bg-surface border border-outline-variant text-label-sm text-on-surface tabular-nums">
              {safeIndex + 1} / {mediaList.length}
            </span>
          )}
        </div>
      </div>

      {mediaList.length > 1 && (
        <div
          className="grid grid-cols-4 gap-sm sm:gap-md"
          role="group"
          aria-label="Product image thumbnails"
        >
          {mediaList.map((url, index) => {
            const isActive = index === safeIndex;
            return (
              <button
                key={`${url}-${index}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`View image ${index + 1} of ${mediaList.length}`}
                aria-pressed={isActive}
                className={
                  isActive
                    ? "aspect-[4/3] rounded-md bg-surface p-xs border-2 border-primary ring-2 ring-primary/20 overflow-hidden transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    : "aspect-[4/3] rounded-md bg-surface p-xs border border-outline-variant hover:border-primary overflow-hidden transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                }
              >
                {!failedUrls[url] ? (
                  <img
                    src={url}
                    alt=""
                    onError={() => markFailed(url)}
                    className="w-full h-full object-contain rounded-sm bg-surface-muted"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-surface-muted text-on-surface-variant rounded-sm">
                    <ImageBrokenIcon size={18} weight="regular" aria-hidden="true" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
