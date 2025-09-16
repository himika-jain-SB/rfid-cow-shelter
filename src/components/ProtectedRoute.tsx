import { Navigate } from "react-router-dom";

interface Props {
  allowedRoles: string[];
  children: JSX.Element;
}

export default function ProtectedRoute({ allowedRoles, children }: Props) {
  const userRole = localStorage.getItem("userRole");
  const token = localStorage.getItem("token");

  // If no role or no token found, redirect to login
  if (!userRole || !token) return <Navigate to="/login" replace />;

  // Case-insensitive comparison to prevent mismatch
  const normalizedRole = userRole.toLowerCase();
  const normalizedAllowedRoles = allowedRoles.map((role) => role.toLowerCase());

  if (!normalizedAllowedRoles.includes(normalizedRole)) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
