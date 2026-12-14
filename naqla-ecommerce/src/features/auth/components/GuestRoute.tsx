import { Navigate, Outlet, useSearchParams } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { getSafeRedirectPath } from "../utils/redirect";

export const GuestRoute = () => {
  const [searchParams] = useSearchParams();
  const isInitialized = useAuthStore((state) => state.isInitialized);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (isInitialized && isAuthenticated) {
    const redirectTarget = getSafeRedirectPath(
      searchParams.get("redirect"),
      "/"
    );
    return <Navigate to={redirectTarget} replace />;
  }

  return <Outlet />;
};
