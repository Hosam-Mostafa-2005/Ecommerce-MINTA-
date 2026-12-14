import { Navigate, Outlet, useLocation } from "react-router-dom";
import { SpinnerGapIcon } from "@phosphor-icons/react";
import { MainLayout } from "../../../components/layout/MainLayout";
import { useAuthStore } from "../store/useAuthStore";

export const ProtectedRoute = () => {
  const location = useLocation();
  const isInitialized = useAuthStore((state) => state.isInitialized);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (!isInitialized) {
    return (
      <MainLayout>
        <div className="flex-1 flex flex-col items-center justify-center gap-md py-4xl px-lg text-on-surface-variant">
          <SpinnerGapIcon
            size={28}
            weight="bold"
            className="animate-spin text-primary"
            aria-hidden="true"
          />
          <p className="text-body-sm">Checking your session...</p>
        </div>
      </MainLayout>
    );
  }

  if (!isAuthenticated) {
    const requestedPath = `${location.pathname}${location.search}`;
    return (
      <Navigate
        to={`/login?redirect=${encodeURIComponent(requestedPath)}`}
        state={{ from: requestedPath }}
        replace
      />
    );
  }

  return <Outlet />;
};
