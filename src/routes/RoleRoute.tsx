import { Navigate, Outlet } from "react-router-dom";
import type { UserRole } from "../types/auth.types";
import { useAuth } from "../features/auth/hooks/useAuth";
import { getRoleHome } from "../features/auth/services/authRedirect";
export function RoleRoute({ allowedRoles }: { allowedRoles: UserRole[] }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return allowedRoles.includes(user.role) ? (
    <Outlet />
  ) : (
    <Navigate to={getRoleHome(user.role)} replace />
  );
}
