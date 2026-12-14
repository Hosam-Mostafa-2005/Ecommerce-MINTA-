import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { SpinnerGapIcon, WarningCircleIcon } from "@phosphor-icons/react";
import { BackendApiError } from "../../../lib/api/backendClient";
import { AuthInputField, AuthLayout } from "../components/AuthLayout";
import {
  registerSchema,
  type RegisterFormValues,
} from "../schemas/authSchemas";
import { useAuthStore } from "../store/useAuthStore";
import { getSafeRedirectPath } from "../utils/redirect";

export const RegisterPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const registerUser = useAuthStore((state) => state.register);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const rawRedirect = searchParams.get("redirect");
  const safeRedirect = getSafeRedirectPath(rawRedirect, "");
  const loginHref = safeRedirect
    ? `/login?redirect=${encodeURIComponent(safeRedirect)}`
    : "/login";

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values: RegisterFormValues) => {
    if (isSubmitting) return;
    setSubmitError(null);

    try {
      await registerUser({
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        email: values.email.trim(),
        password: values.password,
      });

      const nextParams = new URLSearchParams({ registered: "1" });
      if (safeRedirect) {
        nextParams.set("redirect", safeRedirect);
      }
      navigate(`/login?${nextParams.toString()}`, { replace: true });
    } catch (error) {
      if (error instanceof BackendApiError) {
        if (error.errors?.firstName?.[0]) {
          setError("firstName", { message: error.errors.firstName[0] });
        }
        if (error.errors?.lastName?.[0]) {
          setError("lastName", { message: error.errors.lastName[0] });
        }
        if (error.errors?.email?.[0]) {
          setError("email", { message: error.errors.email[0] });
        }
        if (error.errors?.password?.[0]) {
          setError("password", { message: error.errors.password[0] });
        }
        setSubmitError(
          error.status >= 500
            ? "Unable to create your account right now. Please try again later."
            : error.message
        );
      } else {
        setSubmitError(
          "Unable to create your account right now. Please try again."
        );
      }
    }
  };

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Join MINTA to streamline checkout and keep track of your orders."
    >
      {submitError && (
        <div
          role="alert"
          className="rounded-lg border border-[#D32F2F]/35 bg-[#FDEAEA] p-md flex items-center gap-sm text-[#252C2B] text-body-sm"
        >
          <WarningCircleIcon
            size={18}
            weight="fill"
            className="text-[#D32F2F] shrink-0"
            aria-hidden="true"
          />
          <span>{submitError}</span>
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-lg"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
          <AuthInputField
            id="register-first-name"
            label="First Name"
            type="text"
            autoComplete="given-name"
            placeholder="Jane"
            error={errors.firstName?.message}
            registration={register("firstName")}
          />

          <AuthInputField
            id="register-last-name"
            label="Last Name"
            type="text"
            autoComplete="family-name"
            placeholder="Doe"
            error={errors.lastName?.message}
            registration={register("lastName")}
          />
        </div>

        <AuthInputField
          id="register-email"
          label="Email Address"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          error={errors.email?.message}
          registration={register("email")}
        />

        <AuthInputField
          id="register-password"
          label="Password"
          type="password"
          autoComplete="new-password"
          placeholder="At least 8 characters"
          error={errors.password?.message}
          registration={register("password")}
        />

        <AuthInputField
          id="register-confirm-password"
          label="Confirm Password"
          type="password"
          autoComplete="new-password"
          placeholder="Re-enter your password"
          error={errors.confirmPassword?.message}
          registration={register("confirmPassword")}
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="h-11 px-xl rounded-sm bg-[#155E63] text-[#FFFFFF] hover:bg-[#0F4F54] active:bg-[#0B464A] disabled:opacity-60 disabled:cursor-not-allowed inline-flex items-center justify-center gap-sm text-label-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#155E63] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4EEE9] cursor-pointer"
        >
          {isSubmitting && (
            <SpinnerGapIcon
              size={18}
              weight="bold"
              className="animate-spin"
              aria-hidden="true"
            />
          )}
          <span>{isSubmitting ? "Creating Account..." : "Create Account"}</span>
        </button>
      </form>

      <div className="pt-md border-t border-[#D7CFC9] text-sm text-[#5F6B6A]">
        Already have an account?{" "}
        <Link
          to={loginHref}
          className="text-[#155E63] font-semibold hover:text-[#0F4F54] hover:underline"
        >
          Sign in
        </Link>
      </div>
    </AuthLayout>
  );
};
