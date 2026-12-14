import { useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  CheckCircleIcon,
  SpinnerGapIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react";
import { BackendApiError } from "../../../lib/api/backendClient";
import { AuthInputField, AuthLayout } from "../components/AuthLayout";
import { loginSchema, type LoginFormValues } from "../schemas/authSchemas";
import { useAuthStore } from "../store/useAuthStore";
import { getSafeRedirectPath } from "../utils/redirect";

export const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const login = useAuthStore((state) => state.login);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const rawRedirect =
    searchParams.get("redirect") ??
    (location.state as { from?: string } | null)?.from ??
    null;
  const redirectTarget = getSafeRedirectPath(rawRedirect, "/");
  const justRegistered = searchParams.get("registered") === "1";

  const registerHref = rawRedirect
    ? `/register?redirect=${encodeURIComponent(redirectTarget)}`
    : "/register";

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values: LoginFormValues) => {
    if (isSubmitting) return;
    setSubmitError(null);

    try {
      await login({
        email: values.email.trim(),
        password: values.password,
      });
      navigate(redirectTarget, { replace: true });
    } catch (error) {
      if (error instanceof BackendApiError) {
        if (error.errors?.email?.[0]) {
          setError("email", { message: error.errors.email[0] });
        }
        if (error.errors?.password?.[0]) {
          setError("password", { message: error.errors.password[0] });
        }
        setSubmitError(
          error.status >= 500
            ? "Unable to sign in right now. Please try again later."
            : error.message
        );
      } else {
        setSubmitError("Unable to sign in right now. Please try again.");
      }
    }
  };

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Sign in to your MINTA account to continue to checkout and manage your orders."
    >
      {justRegistered && !submitError && (
        <div
          role="status"
          className="rounded-lg border border-[#2E7D32]/35 bg-[#E6F4EA] p-md flex items-center gap-sm text-[#252C2B] text-body-sm"
        >
          <CheckCircleIcon
            size={18}
            weight="fill"
            className="text-[#2E7D32] shrink-0"
            aria-hidden="true"
          />
          <span>Account created! Sign in with your email and password.</span>
        </div>
      )}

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
        <AuthInputField
          id="login-email"
          label="Email Address"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          error={errors.email?.message}
          registration={register("email")}
        />

        <AuthInputField
          id="login-password"
          label="Password"
          type="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          error={errors.password?.message}
          registration={register("password")}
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
          <span>{isSubmitting ? "Signing In..." : "Sign In"}</span>
        </button>
      </form>

      <div className="pt-md border-t border-[#D7CFC9] text-sm text-[#5F6B6A]">
        New to MINTA?{" "}
        <Link
          to={registerHref}
          className="text-[#155E63] font-semibold hover:text-[#0F4F54] hover:underline"
        >
          Create an account
        </Link>
      </div>
    </AuthLayout>
  );
};
