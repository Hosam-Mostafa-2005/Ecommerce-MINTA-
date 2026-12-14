import { CreditCardIcon, MoneyIcon } from "@phosphor-icons/react";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { CheckoutFormValues } from "../schemas/checkoutSchema";

interface CheckoutFormSectionsProps {
  register: UseFormRegister<CheckoutFormValues>;
  errors: FieldErrors<CheckoutFormValues>;
  paymentMethod: "cod" | "card";
}

function inputClassName(hasError: boolean): string {
  return hasError
    ? "w-full h-11 px-md rounded-sm border border-error bg-error-container/20 text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:border-error focus:ring-2 focus:ring-error/20 focus:outline-none"
    : "w-full h-11 px-md rounded-sm border border-outline-variant bg-surface text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none";
}

export const CheckoutFormSections = ({
  register,
  errors,
  paymentMethod,
}: CheckoutFormSectionsProps) => {
  return (
    <>
      {/* 1. Contact Information */}
      <div className="bg-surface rounded-lg border border-outline-variant p-lg sm:p-xl lg:p-2xl flex flex-col gap-lg">
        <div className="flex items-center gap-sm border-b border-outline-variant pb-md">
          <span className="w-7 h-7 rounded-full bg-primary text-on-primary text-label-md inline-flex items-center justify-center tabular-nums">
            1
          </span>
          <h2 className="font-headline text-headline-md text-on-surface">
            Contact Information
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-lg">
          <div className="sm:col-span-2 flex flex-col gap-xs">
            <label htmlFor="fullName" className="text-label-md text-on-surface">
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              placeholder="Enter your full name"
              aria-invalid={Boolean(errors.fullName)}
              className={inputClassName(Boolean(errors.fullName))}
              {...register("fullName")}
            />
            {errors.fullName && (
              <p role="alert" className="text-caption text-error">
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-xs">
            <label htmlFor="email" className="text-label-md text-on-surface">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="name@example.com"
              aria-invalid={Boolean(errors.email)}
              className={inputClassName(Boolean(errors.email))}
              {...register("email")}
            />
            {errors.email && (
              <p role="alert" className="text-caption text-error">
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-xs">
            <label htmlFor="phone" className="text-label-md text-on-surface">
              Phone Number
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="+1 (555) 000-0000"
              aria-invalid={Boolean(errors.phone)}
              className={inputClassName(Boolean(errors.phone))}
              {...register("phone")}
            />
            {errors.phone && (
              <p role="alert" className="text-caption text-error">
                {errors.phone.message}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* 2. Shipping Address */}
      <div className="bg-surface rounded-lg border border-outline-variant p-lg sm:p-xl lg:p-2xl flex flex-col gap-lg">
        <div className="flex items-center gap-sm border-b border-outline-variant pb-md">
          <span className="w-7 h-7 rounded-full bg-primary text-on-primary text-label-md inline-flex items-center justify-center tabular-nums">
            2
          </span>
          <h2 className="font-headline text-headline-md text-on-surface">
            Shipping Address
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-lg">
          <div className="sm:col-span-2 flex flex-col gap-xs">
            <label htmlFor="street" className="text-label-md text-on-surface">
              Street Address
            </label>
            <input
              id="street"
              type="text"
              placeholder="Street name and building number"
              aria-invalid={Boolean(errors.street)}
              className={inputClassName(Boolean(errors.street))}
              {...register("street")}
            />
            {errors.street && (
              <p role="alert" className="text-caption text-error">
                {errors.street.message}
              </p>
            )}
          </div>

          <div className="sm:col-span-2 flex flex-col gap-xs">
            <label htmlFor="apartment" className="text-label-md text-on-surface">
              Apartment / Unit{" "}
              <span className="text-on-surface-variant font-normal">
                (Optional)
              </span>
            </label>
            <input
              id="apartment"
              type="text"
              placeholder="Apartment, suite, floor, or unit"
              className={inputClassName(false)}
              {...register("apartment")}
            />
          </div>

          <div className="flex flex-col gap-xs">
            <label htmlFor="city" className="text-label-md text-on-surface">
              City
            </label>
            <input
              id="city"
              type="text"
              placeholder="City"
              aria-invalid={Boolean(errors.city)}
              className={inputClassName(Boolean(errors.city))}
              {...register("city")}
            />
            {errors.city && (
              <p role="alert" className="text-caption text-error">
                {errors.city.message}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-xs">
            <label htmlFor="state" className="text-label-md text-on-surface">
              State / Governorate
            </label>
            <input
              id="state"
              type="text"
              placeholder="State or governorate"
              aria-invalid={Boolean(errors.state)}
              className={inputClassName(Boolean(errors.state))}
              {...register("state")}
            />
            {errors.state && (
              <p role="alert" className="text-caption text-error">
                {errors.state.message}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-xs">
            <label
              htmlFor="postalCode"
              className="text-label-md text-on-surface"
            >
              Postal Code
            </label>
            <input
              id="postalCode"
              type="text"
              placeholder="Postal / ZIP code"
              aria-invalid={Boolean(errors.postalCode)}
              className={`${inputClassName(Boolean(errors.postalCode))} tabular-nums`}
              {...register("postalCode")}
            />
            {errors.postalCode && (
              <p role="alert" className="text-caption text-error">
                {errors.postalCode.message}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* 3. Payment Method */}
      <div className="bg-surface rounded-lg border border-outline-variant p-lg sm:p-xl lg:p-2xl flex flex-col gap-lg">
        <div className="flex items-center gap-sm border-b border-outline-variant pb-md">
          <span className="w-7 h-7 rounded-full bg-primary text-on-primary text-label-md inline-flex items-center justify-center tabular-nums">
            3
          </span>
          <h2 className="font-headline text-headline-md text-on-surface">
            Payment Method
          </h2>
        </div>

        <div className="flex flex-col gap-md">
          {/* Option 1: Cash on Delivery */}
          <label
            className={
              paymentMethod === "cod"
                ? "rounded-md border-2 border-primary bg-primary-container/25 p-lg flex items-start gap-md cursor-pointer transition-colors"
                : "rounded-md border border-outline-variant bg-surface p-lg flex items-start gap-md cursor-pointer hover:border-primary transition-colors"
            }
          >
            <input
              type="radio"
              value="cod"
              className="mt-xs w-4 h-4 accent-primary cursor-pointer"
              {...register("paymentMethod")}
            />
            <div className="flex-1 flex flex-col gap-xs">
              <div className="flex items-center justify-between gap-sm">
                <span className="text-label-lg text-on-surface">
                  Cash on Delivery (COD)
                </span>
                <MoneyIcon
                  size={20}
                  weight="regular"
                  className="text-primary"
                  aria-hidden="true"
                />
              </div>
              <p className="text-body-sm text-on-surface-variant">
                Pay in cash when your order arrives at your doorstep. No
                additional handling fee.
              </p>
            </div>
          </label>

          {/* Option 2: Credit / Debit Card (Simulated) */}
          <div
            className={
              paymentMethod === "card"
                ? "rounded-md border-2 border-primary bg-primary-container/25 p-lg flex flex-col gap-lg transition-colors"
                : "rounded-md border border-outline-variant bg-surface p-lg flex flex-col gap-lg hover:border-primary transition-colors"
            }
          >
            <label className="flex items-start gap-md cursor-pointer">
              <input
                type="radio"
                value="card"
                className="mt-xs w-4 h-4 accent-primary cursor-pointer"
                {...register("paymentMethod")}
              />
              <div className="flex-1 flex items-center justify-between gap-sm">
                <div className="flex flex-col">
                  <span className="text-label-lg text-on-surface">
                    Credit / Debit Card (Simulated)
                  </span>
                  <span className="text-caption text-on-surface-variant">
                    Demo payment fields — card details are never stored or
                    charged
                  </span>
                </div>
                <CreditCardIcon
                  size={20}
                  weight="regular"
                  className="text-primary"
                  aria-hidden="true"
                />
              </div>
            </label>

            {paymentMethod === "card" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-md pt-md border-t border-outline-variant">
                <div className="sm:col-span-2 flex flex-col gap-xs">
                  <label
                    htmlFor="cardholderName"
                    className="text-label-md text-on-surface"
                  >
                    Cardholder Name
                  </label>
                  <input
                    id="cardholderName"
                    type="text"
                    placeholder="Name as shown on card"
                    aria-invalid={Boolean(errors.cardholderName)}
                    className={inputClassName(Boolean(errors.cardholderName))}
                    {...register("cardholderName")}
                  />
                  {errors.cardholderName && (
                    <p role="alert" className="text-caption text-error">
                      {errors.cardholderName.message}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2 flex flex-col gap-xs">
                  <label
                    htmlFor="cardNumber"
                    className="text-label-md text-on-surface"
                  >
                    Card Number
                  </label>
                  <input
                    id="cardNumber"
                    type="text"
                    inputMode="numeric"
                    placeholder="0000 0000 0000 0000"
                    aria-invalid={Boolean(errors.cardNumber)}
                    className={`${inputClassName(Boolean(errors.cardNumber))} tabular-nums`}
                    {...register("cardNumber")}
                  />
                  {errors.cardNumber && (
                    <p role="alert" className="text-caption text-error">
                      {errors.cardNumber.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-xs">
                  <label
                    htmlFor="cardExpiry"
                    className="text-label-md text-on-surface"
                  >
                    Expiration Date
                  </label>
                  <input
                    id="cardExpiry"
                    type="text"
                    placeholder="MM / YY"
                    aria-invalid={Boolean(errors.cardExpiry)}
                    className={`${inputClassName(Boolean(errors.cardExpiry))} tabular-nums`}
                    {...register("cardExpiry")}
                  />
                  {errors.cardExpiry && (
                    <p role="alert" className="text-caption text-error">
                      {errors.cardExpiry.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-xs">
                  <label
                    htmlFor="cardCvv"
                    className="text-label-md text-on-surface"
                  >
                    CVV
                  </label>
                  <input
                    id="cardCvv"
                    type="password"
                    inputMode="numeric"
                    maxLength={4}
                    placeholder="3 or 4 digits"
                    aria-invalid={Boolean(errors.cardCvv)}
                    className={`${inputClassName(Boolean(errors.cardCvv))} tabular-nums`}
                    {...register("cardCvv")}
                  />
                  {errors.cardCvv && (
                    <p role="alert" className="text-caption text-error">
                      {errors.cardCvv.message}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 4. Order Notes */}
      <div className="bg-surface rounded-lg border border-outline-variant p-lg sm:p-xl lg:p-2xl flex flex-col gap-md">
        <div className="flex items-center justify-between">
          <label
            htmlFor="orderNotes"
            className="font-headline text-headline-sm text-on-surface"
          >
            Order Notes
          </label>
          <span className="text-caption text-on-surface-variant">Optional</span>
        </div>
        <textarea
          id="orderNotes"
          rows={3}
          placeholder="Add delivery instructions, gate code, or preferred drop-off spot..."
          className="w-full p-md rounded-sm border border-outline-variant bg-surface text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
          {...register("orderNotes")}
        />
      </div>
    </>
  );
};
