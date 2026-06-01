import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, allowedRoles }) {

    const user = JSON.parse(localStorage.getItem("user"));
    const token = localStorage.getItem("token");

    // Not logged in
    if (!token) {
        return <Navigate to="/" />;
    }

    // Role check
    if (allowedRoles && !allowedRoles.includes(user?.role)) {
        return <Navigate to="/dashboard" />;
    }

    return children;
}

export default ProtectedRoute;