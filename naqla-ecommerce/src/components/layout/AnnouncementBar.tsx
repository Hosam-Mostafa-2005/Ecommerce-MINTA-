import { TruckIcon } from "@phosphor-icons/react";

export const AnnouncementBar = () => {
  return (
    <div className="bg-primary text-on-primary py-sm px-lg text-center">
      <p className="text-label-sm inline-flex items-center justify-center gap-sm">
        <TruckIcon size={16} weight="regular" aria-hidden="true" />
        <span>Free shipping on orders above $100</span>
      </p>
    </div>
  );
};
