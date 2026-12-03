import React from "react";
import { useSelector } from "react-redux";
import type { RootState } from "@/app/store";
import SuperAdminLogin from "@/features/super-admin/pages/SuperAdminLogin/SuperAdminLogin";
import SuperAdminDashboard from "@/features/super-admin/pages/SuperAdminDashboard/SuperAdminDashboard";

// ─────────────────────────────────────────────────────────────────────────────
// SuperAdminRoutes — shows Login or Dashboard based on auth state
// ─────────────────────────────────────────────────────────────────────────────

const SuperAdminRoutes: React.FC = () => {
  const isAuthenticated = useSelector(
    (s: RootState) => s.superAdmin.isAuthenticated
  );

  return isAuthenticated ? <SuperAdminDashboard /> : <SuperAdminLogin />;
};

export default SuperAdminRoutes;
