import { Link, useParams } from "react-router-dom";
import {
  ArrowRightIcon,
  CheckIcon,
  LeafIcon,
  LockKeyIcon,
  PrinterIcon,
  QuestionIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react";
import { Footer } from "../../../components/layout/Footer";
import { BackendApiError } from "../../../lib/api/backendClient";
import { OrderInfoCards } from "../components/OrderInfoCards";
import { OrderProgressSteps } from "../components/OrderProgressSteps";
import { OrderSummaryPanel } from "../components/OrderSummaryPanel";
import { useOrder } from "../hooks/useOrder";
import type { OrderRecord } from "../types/order";

function isValidOrderRecord(
  order: OrderRecord | undefined,
): order is OrderRecord {
  return Boolean(
    order &&
    typeof order.orderId === "string" &&
    Array.isArray(order.items) &&
    order.items.length > 0 &&
    order.customer &&
    order.shippingAddress,
  );
}

function formatOrderDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export const OrderConfirmationPage = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const {
    data: rawOrder,
    isLoading,
    isError,
    error,
    refetch,
  } = useOrder(orderId);
  const order = isValidOrderRecord(rawOrder) ? rawOrder : undefined;

  const isUnauthorized =
    error instanceof BackendApiError && error.status === 401;
  const isNotFound =
    !orderId ||
    (error instanceof BackendApiError &&
      (error.status === 404 || error.status === 400));

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background font-body">
      {/* Minimal Post-Purchase Header */}
      <header className="bg-surface border-b border-outline-variant">
        <div className="w-full px-lg lg:px-2xl h-20 flex items-center justify-between gap-lg">
          <Link to="/" className="flex items-center gap-sm shrink-0">
            <div className="w-9 h-9 rounded-md bg-primary text-on-primary flex items-center justify-center">
              <LeafIcon size={20} weight="fill" aria-hidden="true" />
            </div>
            <span className="font-headline text-headline-sm text-on-surface tracking-tight">
              MINTA
            </span>
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-xs text-label-md text-on-surface-variant hover:text-primary transition-colors"
          >
            <QuestionIcon size={18} weight="regular" aria-hidden="true" />
            <span>Need help?</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex flex-col gap-2xl pt-0 pb-2xl px-0">
        {isLoading ? (
          <div className="w-full px-lg lg:px-2xl pt-2xl flex flex-col gap-2xl animate-pulse">
            <div className="w-full h-56 sm:h-72 rounded-2xl bg-surface-variant/70" />
            <div className="grid grid-cols-1 md:grid-cols-12 gap-2xl">
              <div className="md:col-span-6 h-80 rounded-lg bg-surface-variant/70" />
              <div className="md:col-span-6 h-80 rounded-lg bg-surface-variant/70" />
            </div>
          </div>
        ) : isUnauthorized ? (
          <section className="max-w-[42rem] w-full mx-auto bg-surface rounded-2xl border border-outline-variant p-2xl sm:p-4xl flex flex-col items-center text-center gap-lg my-auto">
            <div className="w-16 h-16 rounded-full bg-warning-container text-warning flex items-center justify-center">
              <LockKeyIcon size={32} weight="fill" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-xs">
              <h1 className="font-headline text-headline-lg text-on-surface">
                Session Expired
              </h1>
              <p className="text-body-md text-on-surface-variant">
                Please sign in again to view your order confirmation details.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-md w-full sm:w-auto">
              <Link
                to={`/login?redirect=${encodeURIComponent(`/order-confirmation/${orderId ?? ""}`)}`}
                className="h-11 px-xl rounded bg-primary text-on-primary hover:bg-primary-hover inline-flex items-center justify-center gap-sm text-label-lg transition-colors"
              >
                <span>Sign In</span>
                <ArrowRightIcon size={18} weight="regular" aria-hidden="true" />
              </Link>
              <Link
                to="/"
                className="h-11 px-xl rounded border border-outline bg-surface text-on-surface hover:border-primary inline-flex items-center justify-center text-label-md transition-colors"
              >
                Back to Home
              </Link>
            </div>
          </section>
        ) : isError && !isNotFound ? (
          <section className="max-w-[42rem] w-full mx-auto bg-surface rounded-2xl border border-outline-variant p-2xl sm:p-4xl flex flex-col items-center text-center gap-lg my-auto">
            <div className="w-16 h-16 rounded-full bg-error-container text-error flex items-center justify-center">
              <WarningCircleIcon size={32} weight="fill" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-xs">
              <h1 className="font-headline text-headline-lg text-on-surface">
                Unable to Load Order
              </h1>
              <p className="text-body-md text-on-surface-variant">
                Something went wrong while retrieving your order details. Please
                try again.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-md w-full sm:w-auto">
              <button
                type="button"
                onClick={() => void refetch()}
                className="h-11 px-xl rounded bg-primary text-on-primary hover:bg-primary-hover inline-flex items-center justify-center gap-sm text-label-lg transition-colors cursor-pointer"
              >
                <span>Retry</span>
              </button>
              <Link
                to="/"
                className="h-11 px-xl rounded border border-outline bg-surface text-on-surface hover:border-primary inline-flex items-center justify-center text-label-md transition-colors"
              >
                Back to Home
              </Link>
            </div>
          </section>
        ) : !order ? (
          <section className="max-w-[42rem] w-full mx-auto bg-surface rounded-2xl border border-outline-variant p-2xl sm:p-4xl flex flex-col items-center text-center gap-lg my-auto">
            <div className="w-16 h-16 rounded-full bg-error-container text-error flex items-center justify-center">
              <WarningCircleIcon size={32} weight="fill" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-xs">
              <h1 className="font-headline text-headline-lg text-on-surface">
                Order Not Found
              </h1>
              <p className="text-body-md text-on-surface-variant">
                We couldn&apos;t find an order matching{" "}
                {orderId ? `"${orderId}"` : "that ID"} in your account.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-md w-full sm:w-auto">
              <Link
                to="/products"
                className="h-11 px-xl rounded bg-primary text-on-primary hover:bg-primary-hover inline-flex items-center justify-center gap-sm text-label-lg transition-colors"
              >
                <span>Continue Shopping</span>
                <ArrowRightIcon size={18} weight="regular" aria-hidden="true" />
              </Link>
              <Link
                to="/"
                className="h-11 px-xl rounded border border-outline bg-surface text-on-surface hover:border-primary inline-flex items-center justify-center text-label-md transition-colors"
              >
                Back to Home
              </Link>
            </div>
          </section>
        ) : (
          <>
            {/* Full-Width Confirmation Hero Banner */}
            <section className="relative w-full rounded-[10px] md:rounded-[14px] overflow-hidden">
              <picture className="block w-full">
                <source
                  media="(max-width: 767px)"
                  srcSet="/images/order%20confirmation%20phone.png"
                />
                <img
                  src="/images/order%20confirmation.png"
                  alt="MINTA order confirmation gift bag and curated essentials"
                  className="block w-full h-auto"
                />
              </picture>

              {/* Subtle Dark Teal Overlay */}
              <div
                aria-hidden="true"
                className="absolute inset-0 z-10 bg-[#0A2C2F]/20 bg-gradient-to-b from-[#0A2C2F]/45 via-[#0A2C2F]/20 to-transparent md:bg-[#0A2C2F]/25 pointer-events-none"
              />

              {/* Overlaid Confirmation Message */}
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-start md:justify-center text-center px-lg sm:px-2xl pt-xl sm:pt-3xl md:pt-0">
                <div className="max-w-[34rem] flex flex-col items-center gap-sm sm:gap-md">
                  <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-[#FAF7F0]/15 backdrop-blur-xs border border-[#D5B98C]/50 text-[#FAF7F0] flex items-center justify-center">
                    <CheckIcon size={24} weight="bold" aria-hidden="true" />
                  </div>
                  <h1 className="font-editorial font-medium text-3xl sm:text-4xl lg:text-5xl tracking-wide text-[#FAF7F0] text-balance [text-shadow:0_2px_16px_rgba(0,0,0,0.3)]">
                    Your Order is Confirmed!
                  </h1>
                  <p className="text-body-sm sm:text-body-md text-[#FAF7F0]/90 text-pretty max-w-[30rem] [text-shadow:0_1px_10px_rgba(0,0,0,0.25)]">
                    Thank you for shopping with MINTA. We&apos;ve recorded your
                    order and prepared your confirmation summary below.
                  </p>
                </div>
              </div>
            </section>

            {/* Order Progress Indicator */}
            <div className="px-lg lg:px-2xl">
              <OrderProgressSteps
                orderDateFormatted={formatOrderDate(order.createdAt)}
              />
            </div>

            {/* Two-Column Order Info + Summary */}
            <section className="w-full px-lg lg:px-2xl grid grid-cols-1 md:grid-cols-12 gap-2xl items-start">
              <OrderInfoCards
                order={order}
                orderDateFormatted={formatOrderDate(order.createdAt)}
              />
              <OrderSummaryPanel order={order} />
            </section>

            {/* Action Buttons */}
            <section className="w-full px-lg lg:px-2xl flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-md pb-xl">
              <Link
                to="/products"
                className="h-12 px-2xl rounded bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-active inline-flex items-center justify-center gap-sm text-label-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span>Continue Shopping</span>
                <ArrowRightIcon size={18} weight="regular" aria-hidden="true" />
              </Link>

              <Link
                to="/"
                className="h-12 px-2xl rounded border border-outline bg-surface text-on-surface hover:border-primary hover:text-primary inline-flex items-center justify-center gap-sm text-label-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span>Back to Home</span>
              </Link>

              <button
                type="button"
                onClick={() => window.print()}
                className="h-12 px-xl rounded border border-outline-variant bg-surface-muted text-on-surface hover:border-primary inline-flex items-center justify-center gap-sm text-label-md transition-colors"
              >
                <PrinterIcon
                  size={18}
                  weight="regular"
                  className="text-primary"
                  aria-hidden="true"
                />
                <span>Print Order Details</span>
              </button>
            </section>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
};
