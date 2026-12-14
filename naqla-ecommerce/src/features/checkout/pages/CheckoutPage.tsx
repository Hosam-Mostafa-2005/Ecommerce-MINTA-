import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import {
  ArrowRightIcon,
  CaretRightIcon,
  ShoppingBagIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react";
import { MainLayout } from "../../../components/layout/MainLayout";
import { BackendApiError } from "../../../lib/api/backendClient";
import { useAuthStore } from "../../auth/store/useAuthStore";
import { useCartStore } from "../../cart/store/useCartStore";
import { calculateCartTotals } from "../../cart/utils/cartCalculations";
import { orderService } from "../../orders/services/orderService";
import { CheckoutFormSections } from "../components/CheckoutFormSections";
import { CheckoutSummarySidebar } from "../components/CheckoutSummarySidebar";
import {
  checkoutSchema,
  type CheckoutFormValues,
} from "../schemas/checkoutSchema";

export const CheckoutPage = () => {
  const navigate = useNavigate();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const items = useCartStore((state) => state.items);
  const itemCount = useCartStore((state) => state.itemCount);
  const clearCart = useCartStore((state) => state.clearCart);
  const user = useAuthStore((state) => state.user);
  const setUser = useAuthStore((state) => state.setUser);

  const totals = calculateCartTotals(items);

  const {
    register,
    control,
    handleSubmit,
    getValues,
    setValue,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: user ? `${user.firstName} ${user.lastName}`.trim() : "",
      email: user?.email ?? "",
      phone: "",
      street: "",
      apartment: "",
      city: "",
      state: "",
      postalCode: "",
      paymentMethod: "cod",
      cardholderName: "",
      cardNumber: "",
      cardExpiry: "",
      cardCvv: "",
      orderNotes: "",
    },
  });

  useEffect(() => {
    if (!user) return;
    if (!getValues("fullName")) {
      setValue("fullName", `${user.firstName} ${user.lastName}`.trim());
    }
    if (!getValues("email")) {
      setValue("email", user.email);
    }
  }, [user, getValues, setValue]);

  const paymentMethod = useWatch({ control, name: "paymentMethod" });

  const onSubmit = async (formValues: CheckoutFormValues) => {
    if (isSubmitting || items.length === 0) return;

    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const order = await orderService.createOrder({
        formValues,
        items,
      });
      clearCart();
      navigate(`/order-confirmation/${order.orderId}`, { replace: true });
    } catch (err) {
      if (err instanceof BackendApiError) {
        if (err.status === 401) {
          setUser(null);
          return;
        }
        setSubmitError(
          err.status >= 500
            ? "Unable to place your order right now. Please try again later."
            : err.message
        );
      } else {
        setSubmitError(
          err instanceof Error
            ? err.message
            : "Unable to place your order right now. Please try again."
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <MainLayout>
      <div className="w-full px-lg lg:px-2xl pt-2xl flex flex-col gap-2xl">
        {/* Page Header */}
        <section className="flex flex-col gap-md">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-sm text-body-sm text-on-surface-variant"
          >
            <Link to="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <CaretRightIcon size={12} weight="regular" aria-hidden="true" />
            <Link to="/cart" className="hover:text-primary transition-colors">
              Shopping Cart
            </Link>
            <CaretRightIcon size={12} weight="regular" aria-hidden="true" />
            <span className="text-on-surface font-medium">Checkout</span>
          </nav>

          <div className="flex flex-col gap-xs">
            <h1 className="font-headline text-headline-xl-mobile lg:text-headline-xl text-on-surface">
              Checkout
            </h1>
            <p className="text-body-md text-on-surface-variant">
              Complete your shipping details and review your order before
              placing it.
            </p>
          </div>
        </section>

        {/* Empty Cart Protection */}
        {items.length === 0 ? (
          <section className="bg-surface rounded-2xl border border-outline-variant p-2xl sm:p-4xl flex flex-col items-center text-center gap-lg">
            <div className="w-16 h-16 rounded-full bg-primary-container text-primary flex items-center justify-center">
              <ShoppingBagIcon size={32} weight="regular" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-xs max-w-[28rem]">
              <h2 className="font-headline text-headline-lg text-on-surface">
                Your Cart is Empty
              </h2>
              <p className="text-body-md text-on-surface-variant">
                Add items to your cart before proceeding to checkout.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-md">
              <Link
                to="/products"
                className="h-11 px-xl rounded bg-primary text-on-primary hover:bg-primary-hover inline-flex items-center gap-sm text-label-lg transition-colors"
              >
                <span>Browse Products</span>
                <ArrowRightIcon size={18} weight="regular" aria-hidden="true" />
              </Link>
              <Link
                to="/cart"
                className="h-11 px-xl rounded border border-outline bg-surface text-on-surface hover:border-primary inline-flex items-center text-label-md transition-colors"
              >
                Back to Cart
              </Link>
            </div>
          </section>
        ) : (
          <>
            {submitError && (
              <div
                role="alert"
                className="bg-error-container border border-error/40 rounded-lg p-lg flex flex-col sm:flex-row sm:items-center justify-between gap-md"
              >
                <div className="flex items-center gap-sm text-on-error-container">
                  <WarningCircleIcon
                    size={20}
                    weight="fill"
                    className="text-error shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-body-sm">{submitError}</span>
                </div>
                <button
                  type="submit"
                  form="checkout-form"
                  disabled={isSubmitting}
                  className="h-9 px-lg rounded bg-error text-on-error text-label-md hover:opacity-90 shrink-0"
                >
                  Retry Order
                </button>
              </div>
            )}

            <section className="grid grid-cols-1 md:grid-cols-12 gap-2xl items-start">
              <form
                id="checkout-form"
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="md:col-span-7 lg:col-span-8 flex flex-col gap-xl"
              >
                <CheckoutFormSections
                  register={register}
                  errors={errors}
                  paymentMethod={paymentMethod}
                />
              </form>

              <CheckoutSummarySidebar
                items={items}
                itemCount={itemCount}
                totals={totals}
                isSubmitting={isSubmitting}
              />
            </section>
          </>
        )}
      </div>
    </MainLayout>
  );
};
