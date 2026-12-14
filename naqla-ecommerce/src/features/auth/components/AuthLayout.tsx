import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeftIcon,
  EyeIcon,
  EyeSlashIcon,
  LeafIcon,
} from "@phosphor-icons/react";
import type { UseFormRegisterReturn } from "react-hook-form";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

const TRANSPARENT_PIXEL =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

export const AuthLayout = ({ title, subtitle, children }: AuthLayoutProps) => {
  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-[58fr_42fr] bg-[#F4EEE9] text-[#252C2B] font-body overflow-x-hidden">
      {/* Left Side: Visual Section (Hidden on mobile, full-height left-top anchored cover on desktop) */}
      <aside
        aria-label="MINTA visual showcase"
        className="hidden lg:block relative w-full min-h-screen overflow-hidden"
      >
        <picture className="block w-full h-full">
          <source
            media="(min-width: 1024px)"
            srcSet="/images/Auth%20picture.png"
          />
          <img
            src={TRANSPARENT_PIXEL}
            alt="MINTA — Everything You Love, All in One Place"
            className="block w-full h-full object-cover object-left-top"
          />
        </picture>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#252C2B]/[0.06] pointer-events-none"
        />
      </aside>

      {/* Right Side: Form Section */}
      <main className="w-full flex flex-col justify-start lg:justify-center items-center px-lg sm:px-2xl pt-lg pb-xl lg:py-3xl bg-[#F4EEE9]">
        <div className="w-full max-w-[440px] flex-1 lg:flex-initial flex flex-col gap-md lg:gap-xl">
          <Link
            to="/"
            className="inline-flex items-center gap-sm w-fit group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#155E63] rounded-sm"
          >
            <span className="w-9 h-9 rounded-md bg-[#155E63] text-[#FFFFFF] flex items-center justify-center group-hover:bg-[#0F4F54] transition-colors duration-150">
              <LeafIcon size={18} weight="fill" aria-hidden="true" />
            </span>
            <span className="font-editorial text-2xl tracking-wider text-[#252C2B] group-hover:text-[#155E63] transition-colors duration-150">
              MINTA
            </span>
          </Link>

          <div className="flex-1 lg:flex-initial flex flex-col justify-center gap-xl py-lg lg:py-0">
            <div className="flex flex-col gap-xs">
              <span
                aria-hidden="true"
                className="w-8 h-[2px] bg-[#E76F51] rounded-full"
              />
              <h1 className="font-editorial font-medium text-3xl sm:text-4xl tracking-tight text-[#252C2B]">
                {title}
              </h1>
              <p className="text-body-sm text-[#5F6B6A] leading-relaxed">
                {subtitle}
              </p>
            </div>

            {children}

            <div className="pt-xs">
              <Link
                to="/"
                className="inline-flex items-center gap-xs text-label-md text-[#155E63] hover:text-[#0F4F54] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#155E63] rounded-xs"
              >
                <ArrowLeftIcon size={16} weight="regular" aria-hidden="true" />
                <span>Continue shopping</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

interface AuthInputFieldProps {
  id: string;
  label: string;
  type?: "text" | "email" | "password";
  autoComplete?: string;
  placeholder?: string;
  error?: string;
  registration: UseFormRegisterReturn;
}

export const AuthInputField = ({
  id,
  label,
  type = "text",
  autoComplete,
  placeholder,
  error,
  registration,
}: AuthInputFieldProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const resolvedType = isPassword ? (showPassword ? "text" : "password") : type;

  return (
    <div className="flex flex-col gap-xs">
      <label htmlFor={id} className="text-label-md text-[#252C2B]">
        {label}
      </label>
      <div className="relative flex items-center">
        <input
          id={id}
          type={resolvedType}
          autoComplete={autoComplete}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={
            error
              ? `w-full h-11 px-md ${isPassword ? "pr-3xl" : ""} rounded-sm border border-[#D32F2F] bg-[#FDEAEA]/35 text-body-md text-[#252C2B] placeholder:text-[#5F6B6A]/75 focus:border-[#D32F2F] focus:ring-2 focus:ring-[#D32F2F]/20 focus:outline-none`
              : `w-full h-11 px-md ${isPassword ? "pr-3xl" : ""} rounded-sm border border-[#D7CFC9] bg-[#FFFBF6] text-body-md text-[#252C2B] placeholder:text-[#5F6B6A]/75 focus:border-[#155E63] focus:ring-2 focus:ring-[#155E63]/20 focus:outline-none transition-colors duration-150`
          }
          {...registration}
        />
        {isPassword && (
          <button
            type="button"
            aria-label={showPassword ? `Hide ${label}` : `Show ${label}`}
            aria-pressed={showPassword}
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-sm w-8 h-8 rounded-sm flex items-center justify-center text-[#5F6B6A] hover:text-[#155E63] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#155E63]"
          >
            {showPassword ? (
              <EyeSlashIcon size={18} weight="regular" aria-hidden="true" />
            ) : (
              <EyeIcon size={18} weight="regular" aria-hidden="true" />
            )}
          </button>
        )}
      </div>
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-caption text-[#D32F2F]"
        >
          {error}
        </p>
      )}
    </div>
  );
};
