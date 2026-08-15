import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

interface PrivateRouteProps {
  requiredRole?: "ADMIN";
}

function PrivateRoute({ requiredRole }: PrivateRouteProps) {
  const { currentUser } = useAuth();

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && currentUser.role !== requiredRole) {
    return <Navigate to="/posts" replace />;
  }

  return <Outlet />;
}

export default PrivateRoute;
