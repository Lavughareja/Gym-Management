import React from "react";
import { Navigate } from "react-router-dom";
import { getStoredUser, getDashboardRoot, isAuthenticated } from "./ProtectedRoute";
import type { UserRole } from "./ProtectedRoute";

/** Guest-only route: logged-in users are sent to their dashboard. */
const GuestRoute = ({ children }: { children: React.ReactNode }) => {
  if (isAuthenticated()) {
    const role = getStoredUser()?.role as UserRole;
    return <Navigate to={getDashboardRoot(role)} replace />;
  }
  return <>{children}</>;
};

export default GuestRoute;
