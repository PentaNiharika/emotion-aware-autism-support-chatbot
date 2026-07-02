import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../auth/AuthContext";

export default function ProtectedRoute({ children, role }) {
  const { token, role: r } = useContext(AuthContext);

  if (!token) return <Navigate to="/" replace />;
  if (role && !role.includes(r)) return <Navigate to="/" replace />;

  return children;
}
