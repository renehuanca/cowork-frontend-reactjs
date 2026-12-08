import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { getSession, isAdmin } from "../../utils/session";

export function RequireAuth({ children }: { children: ReactNode }) {
  if (!getSession()) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export function RequireAdmin({ children }: { children: ReactNode }) {
  const session = getSession();
  if (!session) return <Navigate to="/login" replace />;
  if (!isAdmin(session)) return <Navigate to="/admin" replace />;
  return <>{children}</>;
}
