import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowRightIcon,
  CaretLeftIcon,
  CaretRightIcon,
  LockKeyIcon,
  ShoppingBagIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react";
import { MainLayout } from "../../../components/layout/MainLayout";
import { BackendApiError } from "../../../lib/api/backendClient";
import {
  OrderListCard,
  OrderListCardSkeleton,
} from "../components/OrderListCard";
import { useMyOrders } from "../hooks/useOrder";

const ORDERS_PAGE_SIZE = 10;

export const MyOrdersPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawPage = Number(searchParams.get("page") ?? "1");
  const currentPage =
    Number.isInteger(rawPage) && rawPage >= 1 ? rawPage : 1;

  const { data, isLoading, isError, error, refetch } = useMyOrders(
    currentPage,
    ORDERS_PAGE_SIZE
  );

  const orders = data?.orders ?? [];
  const pagination = data?.pagination;
  const isUnauthorized =
    error instanceof BackendApiError && error.status === 401;

  const handlePageChange = (nextPage: number) => {
    const nextParams = new URLSearchParams(searchParams);
    if (nextPage <= 1) {
      nextParams.delete("page");
    } else {
      nextParams.set("page", String(nextPage));
    }
    setSearchParams(nextParams);
  };

  return (
    <MainLayout>
      <div className="w-full px-lg lg:px-2xl pt-2xl flex flex-col gap-2xl">
        {/* Page Header */}
        <section className="flex flex-col gap-md">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-sm text-body-sm text-[#5F6B6A]"
          >
            <Link
              to="/"
              className="hover:text-[#155E63] transition-colors"
            >
              Home
            </Link>
            <CaretRightIcon size={12} weight="regular" aria-hidden="true" />
            <span className="text-[#252C2B] font-medium">My Orders</span>
          </nav>

          <div className="flex flex-wrap items-end justify-between gap-md">
            <div className="flex flex-col gap-xs">
              <h1 className="font-headline text-headline-xl-mobile lg:text-headline-xl text-[#252C2B]">
                My Orders
              </h1>
              <p className="text-body-md text-[#5F6B6A]">
                Track and manage your recent purchases.
              </p>
            </div>

            {!isLoading && !isError && pagination && (
              <span className="px-md py-xs rounded-full bg-[#D6EFE8] text-[#155E63] text-label-md font-medium tabular-nums">
                {pagination.total}{" "}
                {pagination.total === 1 ? "order" : "orders"}
              </span>
            )}
          </div>
        </section>

        {/* Loading State */}
        {isLoading && (
          <section aria-label="Loading orders" className="flex flex-col gap-lg">
            {Array.from({ length: 3 }).map((_, index) => (
              <OrderListCardSkeleton key={index} />
            ))}
          </section>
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
                Please sign in again to view your order history.
              </p>
            </div>
            <Link
              to="/login?redirect=%2Forders"
              className="h-11 px-xl rounded-sm bg-[#155E63] text-[#FFFFFF] hover:bg-[#0F4F54] inline-flex items-center gap-sm text-label-lg transition-colors"
            >
              <span>Sign In</span>
              <ArrowRightIcon size={18} weight="regular" aria-hidden="true" />
            </Link>
          </section>
        )}

        {/* Error State */}
        {!isLoading && isError && !isUnauthorized && (
          <section
            role="alert"
            className="bg-[#FFFBF6] rounded-2xl border border-[#D7CFC9] p-2xl sm:p-4xl flex flex-col items-center text-center gap-lg"
          >
            <div className="w-16 h-16 rounded-full bg-[#FDEAEA] text-[#D32F2F] flex items-center justify-center">
              <WarningCircleIcon size={32} weight="fill" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-xs max-w-[28rem]">
              <h2 className="font-headline text-headline-lg text-[#252C2B]">
                Unable to Load Orders
              </h2>
              <p className="text-body-md text-[#5F6B6A]">
                Something went wrong while fetching your orders. Please try
                again.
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

        {/* Empty State */}
        {!isLoading && !isError && orders.length === 0 && (
          <section className="bg-[#FFFBF6] rounded-2xl border border-[#D7CFC9] p-2xl sm:p-4xl flex flex-col items-center text-center gap-lg">
            <div className="w-16 h-16 rounded-full bg-[#D6EFE8] text-[#155E63] flex items-center justify-center">
              <ShoppingBagIcon size={32} weight="regular" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-xs max-w-[28rem]">
              <h2 className="font-headline text-headline-lg text-[#252C2B]">
                No orders yet
              </h2>
              <p className="text-body-md text-[#5F6B6A]">
                Your purchases will appear here once you place your first order.
              </p>
            </div>
            <Link
              to="/products"
              className="h-11 px-xl rounded-sm bg-[#155E63] text-[#FFFFFF] hover:bg-[#0F4F54] active:bg-[#0B464A] inline-flex items-center gap-sm text-label-lg transition-colors"
            >
              <span>Start Shopping</span>
              <ArrowRightIcon size={18} weight="regular" aria-hidden="true" />
            </Link>
          </section>
        )}

        {/* Orders List */}
        {!isLoading && !isError && orders.length > 0 && (
          <section aria-label="Orders list" className="flex flex-col gap-lg">
            {orders.map((order) => (
              <OrderListCard key={order.orderId} order={order} />
            ))}
          </section>
        )}

        {/* Pagination */}
        {!isLoading &&
          !isError &&
          pagination &&
          pagination.totalPages > 1 && (
            <nav
              aria-label="Orders pagination"
              className="flex items-center justify-between gap-sm pt-sm"
            >
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                className="h-10 px-md rounded-sm border border-[#D7CFC9] bg-[#FFFBF6] text-[#252C2B] text-label-md inline-flex items-center gap-xs hover:border-[#155E63] disabled:bg-[#E9E2DC] disabled:text-[#5F6B6A] disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <CaretLeftIcon size={16} weight="regular" aria-hidden="true" />
                <span>Prev</span>
              </button>

              <span className="text-label-md text-[#252C2B] tabular-nums">
                Page {pagination.page} of {pagination.totalPages}
              </span>

              <button
                type="button"
                disabled={currentPage >= pagination.totalPages}
                onClick={() =>
                  handlePageChange(
                    Math.min(pagination.totalPages, currentPage + 1)
                  )
                }
                className="h-10 px-md rounded-sm border border-[#D7CFC9] bg-[#FFFBF6] text-[#252C2B] text-label-md inline-flex items-center gap-xs hover:border-[#155E63] disabled:bg-[#E9E2DC] disabled:text-[#5F6B6A] disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <span>Next</span>
                <CaretRightIcon size={16} weight="regular" aria-hidden="true" />
              </button>
            </nav>
          )}
      </div>
    </MainLayout>
  );
};
