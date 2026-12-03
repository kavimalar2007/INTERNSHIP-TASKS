import { Children } from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute() {
    const isAuthenticated = false;

    if (isAuthenticated) {
        return <Navigate to="/login" replace />;
    }
    return Children;
}

export default ProtectedRoute;