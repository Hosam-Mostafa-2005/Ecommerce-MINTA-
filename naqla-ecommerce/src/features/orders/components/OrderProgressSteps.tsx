import {
  CheckIcon,
  HouseLineIcon,
  PackageIcon,
  TruckIcon,
} from "@phosphor-icons/react";

interface OrderProgressStepsProps {
  orderDateFormatted: string;
}

export const OrderProgressSteps = ({
  orderDateFormatted,
}: OrderProgressStepsProps) => {
  return (
    <section
      aria-label="Order progress"
      className="w-full bg-surface rounded-lg border border-outline-variant p-lg sm:p-xl"
    >
      <div className="grid grid-cols-4 gap-xs sm:gap-md">
        {/* Step 1: Completed / Current */}
        <div className="flex flex-col items-center text-center gap-xs sm:gap-sm">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-primary text-on-primary flex items-center justify-center">
            <CheckIcon size={16} weight="bold" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-xs">
            <span className="text-caption sm:text-label-md text-primary font-medium">
              Order Confirmed
            </span>
            <span className="hidden sm:inline text-caption text-on-surface-variant">
              {orderDateFormatted}
            </span>
          </div>
        </div>

        {/* Step 2: Pending */}
        <div className="flex flex-col items-center text-center gap-xs sm:gap-sm">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-surface-variant border border-outline-variant text-on-surface-variant flex items-center justify-center">
            <PackageIcon size={16} weight="regular" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-xs">
            <span className="text-caption sm:text-label-md text-on-surface-variant">
              Processing
            </span>
            <span className="hidden sm:inline text-caption text-on-surface-variant">
              Pending
            </span>
          </div>
        </div>

        {/* Step 3: Pending */}
        <div className="flex flex-col items-center text-center gap-xs sm:gap-sm">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-surface-variant border border-outline-variant text-on-surface-variant flex items-center justify-center">
            <TruckIcon size={16} weight="regular" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-xs">
            <span className="text-caption sm:text-label-md text-on-surface-variant">
              Shipped
            </span>
            <span className="hidden sm:inline text-caption text-on-surface-variant">
              Pending
            </span>
          </div>
        </div>

        {/* Step 4: Pending */}
        <div className="flex flex-col items-center text-center gap-xs sm:gap-sm">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-surface-variant border border-outline-variant text-on-surface-variant flex items-center justify-center">
            <HouseLineIcon size={16} weight="regular" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-xs">
            <span className="text-caption sm:text-label-md text-on-surface-variant">
              Delivered
            </span>
            <span className="hidden sm:inline text-caption text-on-surface-variant">
              Pending
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
