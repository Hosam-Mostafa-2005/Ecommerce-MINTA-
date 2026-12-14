import { Link } from "react-router-dom";
import { ArrowRightIcon, CheckCircleIcon, PackageIcon } from "@phosphor-icons/react";
import { formatPrice } from "../../products/utils/productFormatters";
import type { OrderRecord } from "../types/order";

interface OrderListCardProps {
  order: OrderRecord;
}

function formatOrderDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function formatStatusLabel(status: string): string {
  if (!status) return "Pending";
  return status.charAt(0).toUpperCase() + status.slice(1);
}

export const OrderListCard = ({ order }: OrderListCardProps) => {
  const totalItems = order.items.reduce((sum, item) => sum + item.quantity, 0);
  const previewItems = order.items.slice(0, 3);
  const remainingCount = Math.max(0, order.items.length - previewItems.length);

  return (
    <article className="bg-[#FFFBF6] rounded-xl border border-[#D7CFC9] p-lg sm:p-xl flex flex-col gap-lg hover:border-[#155E63]/45 transition-colors duration-150">
      {/* Order Header */}
      <div className="flex flex-wrap items-center justify-between gap-md pb-md border-b border-[#D7CFC9]">
        <div className="flex flex-wrap items-center gap-x-xl gap-y-xs">
          <div className="flex flex-col gap-0.5">
            <span className="text-caption text-[#5F6B6A]">Order ID</span>
            <span className="text-label-lg text-[#252C2B] tabular-nums">
              #{order.orderId}
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-caption text-[#5F6B6A]">Placed On</span>
            <span className="text-body-sm font-medium text-[#252C2B] tabular-nums">
              {formatOrderDate(order.createdAt)}
            </span>
          </div>
        </div>

        <span className="px-md py-xs rounded-full bg-[#D6EFE8] text-[#155E63] text-label-sm font-medium inline-flex items-center gap-xs">
          <CheckCircleIcon size={14} weight="fill" aria-hidden="true" />
          <span>{formatStatusLabel(order.status)}</span>
        </span>
      </div>

      {/* Order Content */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-lg">
        <div className="flex flex-col gap-sm flex-1 min-w-0">
          {previewItems.map((item) => (
            <div key={item.id} className="flex items-center gap-md min-w-0">
              <img
                src={item.thumbnail}
                alt={item.title}
                loading="lazy"
                className="w-14 h-14 rounded-md object-contain bg-[#F4EEE9] border border-[#D7CFC9]/70 p-1 shrink-0"
              />
              <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                <span className="text-label-md text-[#252C2B] truncate">
                  {item.title}
                </span>
                <span className="text-caption text-[#5F6B6A] tabular-nums">
                  Qty: {item.quantity} · {formatPrice(item.price)}
                </span>
              </div>
            </div>
          ))}

          {remainingCount > 0 && (
            <span className="inline-flex items-center gap-xs text-caption text-[#5F6B6A] pl-1">
              <PackageIcon size={14} weight="regular" aria-hidden="true" />
              <span>
                +{remainingCount} more{" "}
                {remainingCount === 1 ? "product" : "products"} in this order
              </span>
            </span>
          )}
        </div>

        {/* Summary & Action */}
        <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between gap-md pt-md lg:pt-0 border-t lg:border-t-0 lg:border-l border-[#D7CFC9] lg:pl-xl shrink-0">
          <div className="flex flex-col items-start lg:items-end gap-0.5">
            <span className="text-caption text-[#5F6B6A] tabular-nums">
              {totalItems} {totalItems === 1 ? "item" : "items"} · Total
            </span>
            <span className="font-headline text-headline-md text-[#252C2B] tabular-nums">
              {formatPrice(order.total)}
            </span>
          </div>

          <Link
            to={`/orders/${order.orderId}`}
            className="h-10 px-lg rounded-sm bg-[#155E63] text-[#FFFFFF] hover:bg-[#0F4F54] active:bg-[#0B464A] inline-flex items-center justify-center gap-xs text-label-md font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#155E63] focus-visible:ring-offset-2 shrink-0"
          >
            <span>View Details</span>
            <ArrowRightIcon size={15} weight="bold" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
};

export const OrderListCardSkeleton = () => {
  return (
    <div
      aria-hidden="true"
      className="bg-[#FFFBF6] rounded-xl border border-[#D7CFC9] p-lg sm:p-xl flex flex-col gap-lg animate-pulse"
    >
      <div className="flex items-center justify-between pb-md border-b border-[#D7CFC9]">
        <div className="flex items-center gap-xl">
          <div className="h-8 w-36 rounded bg-[#E9E2DC]" />
          <div className="h-8 w-24 rounded bg-[#E9E2DC]" />
        </div>
        <div className="h-7 w-20 rounded-full bg-[#E9E2DC]" />
      </div>
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-lg">
        <div className="flex flex-col gap-sm flex-1">
          <div className="flex items-center gap-md">
            <div className="w-14 h-14 rounded-md bg-[#E9E2DC]" />
            <div className="flex-1 flex flex-col gap-xs">
              <div className="h-4 w-48 rounded bg-[#E9E2DC]" />
              <div className="h-3 w-24 rounded bg-[#E9E2DC]" />
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between lg:flex-col lg:items-end gap-md">
          <div className="h-7 w-24 rounded bg-[#E9E2DC]" />
          <div className="h-10 w-32 rounded-sm bg-[#E9E2DC]" />
        </div>
      </div>
    </div>
  );
};
