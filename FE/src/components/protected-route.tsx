import { useAuth } from "@/features/auth";
import { ROUTES } from "@/app/router/route-paths";
import { getSafeRedirectPath } from "@/app/router/redirect";
import { Navigate, Outlet, useLocation } from "react-router";

export default function ProtectedRoute() {
    const { isAuthenticated } = useAuth();
    const location = useLocation();

    if (!isAuthenticated) {
        const from = `${location.pathname}${location.search}${location.hash}`;
        return (
            <Navigate
                to={ROUTES.LOGIN}
                replace
                state={{ from }}
            />
        );
    }

    return <Outlet />;
}

export function GuestRoute() {
    const { isAuthenticated } = useAuth();
    const location = useLocation();

    if (isAuthenticated) {
        return (
            <Navigate
                to={getSafeRedirectPath(location.state)}
                replace
            />
        );
    }

    return <Outlet />;
}