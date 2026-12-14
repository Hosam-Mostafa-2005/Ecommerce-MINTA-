import { Link, useParams } from "react-router-dom";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CaretRightIcon,
  LockKeyIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react";
import { MainLayout } from "../../../components/layout/MainLayout";
import { BackendApiError } from "../../../lib/api/backendClient";
import { OrderInfoCards } from "../components/OrderInfoCards";
import { OrderSummaryPanel } from "../components/OrderSummaryPanel";
import { useOrder } from "../hooks/useOrder";

function formatOrderDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export const OrderDetailsPage = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const {
    data: order,
    isLoading,
    isError,
    error,
    refetch,
  } = useOrder(orderId);

  const isUnauthorized =
    error instanceof BackendApiError && error.status === 401;
  const isNotFound =
    !orderId ||
    (error instanceof BackendApiError &&
      (error.status === 404 || error.status === 400));

  return (
    <MainLayout>
      <div className="w-full px-lg lg:px-2xl pt-2xl flex flex-col gap-2xl">
        {/* Page Header */}
        <section className="flex flex-col gap-md">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-sm text-body-sm text-[#5F6B6A]"
          >
            <Link to="/" className="hover:text-[#155E63] transition-colors">
              Home
            </Link>
            <CaretRightIcon size={12} weight="regular" aria-hidden="true" />
            <Link
              to="/orders"
              className="hover:text-[#155E63] transition-colors"
            >
              My Orders
            </Link>
            <CaretRightIcon size={12} weight="regular" aria-hidden="true" />
            <span className="text-[#252C2B] font-medium truncate max-w-[14rem]">
              {orderId ? `#${orderId}` : "Details"}
            </span>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-md">
            <div className="flex flex-col gap-xs">
              <h1 className="font-headline text-headline-xl-mobile lg:text-headline-xl text-[#252C2B]">
                Order Details
              </h1>
              <p className="text-body-md text-[#5F6B6A]">
                Review your order summary, shipping details, and payment
                information.
              </p>
            </div>

            <Link
              to="/orders"
              className="h-10 px-lg rounded-sm border border-[#D7CFC9] bg-[#FFFBF6] text-[#252C2B] hover:border-[#155E63] hover:text-[#155E63] inline-flex items-center gap-xs text-label-md transition-colors"
            >
              <ArrowLeftIcon size={16} weight="regular" aria-hidden="true" />
              <span>Back to My Orders</span>
            </Link>
          </div>
        </section>

        {/* Loading State */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-2xl animate-pulse">
            <div className="md:col-span-6 h-80 rounded-lg bg-[#E9E2DC]" />
            <div className="md:col-span-6 h-80 rounded-lg bg-[#E9E2DC]" />
          </div>
        )}

        {/* Unauthorized State */}
        {!isLoading && isUnauthorized && (
          <section className="bg-[#FFFBF6] rounded-2xl border border-[#D7CFC9] p-2xl sm:p-4xl flex flex-col items-center text-center gap-lg">
            <div className="w-16 h-16 rounded-full bg-[#FFF3E0] text-[#ED6C02] flex items-center justify-center">
              <LockKeyIcon size={32} weight="fill" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-xs max-w-[28rem]">
              <h2 className="font-headline text-headline-lg text-[#252C2B]">
                Session Expired
              </h2>
              <p className="text-body-md text-[#5F6B6A]">
                Please sign in again to view this order.
              </p>
            </div>
            <Link
              to={`/login?redirect=${encodeURIComponent(`/orders/${orderId ?? ""}`)}`}
              className="h-11 px-xl rounded-sm bg-[#155E63] text-[#FFFFFF] hover:bg-[#0F4F54] inline-flex items-center gap-sm text-label-lg transition-colors"
            >
              <span>Sign In</span>
              <ArrowRightIcon size={18} weight="regular" aria-hidden="true" />
            </Link>
          </section>
        )}

        {/* Error State */}
        {!isLoading && isError && !isUnauthorized && !isNotFound && (
          <section
            role="alert"
            className="bg-[#FFFBF6] rounded-2xl border border-[#D7CFC9] p-2xl sm:p-4xl flex flex-col items-center text-center gap-lg"
          >
            <div className="w-16 h-16 rounded-full bg-[#FDEAEA] text-[#D32F2F] flex items-center justify-center">
              <WarningCircleIcon size={32} weight="fill" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-xs max-w-[28rem]">
              <h2 className="font-headline text-headline-lg text-[#252C2B]">
                Unable to Load Order
              </h2>
              <p className="text-body-md text-[#5F6B6A]">
                Something went wrong while retrieving your order details. Please
                try again.
              </p>
            </div>
            <button
              type="button"
              onClick={() => void refetch()}
              className="h-11 px-xl rounded-sm bg-[#155E63] text-[#FFFFFF] hover:bg-[#0F4F54] active:bg-[#0B464A] inline-flex items-center justify-center text-label-lg transition-colors cursor-pointer"
            >
              Retry
            </button>
          </section>
        )}

        {/* Not Found State */}
        {!isLoading && (!isError || isNotFound) && !order && (
          <section className="bg-[#FFFBF6] rounded-2xl border border-[#D7CFC9] p-2xl sm:p-4xl flex flex-col items-center text-center gap-lg">
            <div className="w-16 h-16 rounded-full bg-[#FDEAEA] text-[#D32F2F] flex items-center justify-center">
              <WarningCircleIcon size={32} weight="fill" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-xs max-w-[28rem]">
              <h2 className="font-headline text-headline-lg text-[#252C2B]">
                Order Not Found
              </h2>
              <p className="text-body-md text-[#5F6B6A]">
                We couldn&apos;t find an order matching{" "}
                {orderId ? `"${orderId}"` : "that ID"} in your account.
              </p>
            </div>
            <Link
              to="/orders"
              className="h-11 px-xl rounded-sm bg-[#155E63] text-[#FFFFFF] hover:bg-[#0F4F54] inline-flex items-center gap-sm text-label-lg transition-colors"
            >
              <span>View All Orders</span>
              <ArrowRightIcon size={18} weight="regular" aria-hidden="true" />
            </Link>
          </section>
        )}

        {/* Order Details Content */}
        {!isLoading && !isError && order && (
          <section className="grid grid-cols-1 md:grid-cols-12 gap-2xl items-start">
            <OrderInfoCards
              order={order}
              orderDateFormatted={formatOrderDate(order.createdAt)}
              showEmail
            />
            <OrderSummaryPanel order={order} />
          </section>
        )}
      </div>
    </MainLayout>
  );
};
