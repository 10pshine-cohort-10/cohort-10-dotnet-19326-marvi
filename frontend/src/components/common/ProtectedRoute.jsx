import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function ProtectedRoute({ allowedRoles }) {
    const { user, isAuthenticated } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (
        allowedRoles &&
        !user?.roles?.some((role) => allowedRoles.includes(role))
    ) {
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
}
