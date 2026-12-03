import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "@/app/store";
import { ROUTES } from "@/app/router/paths";
import SuperAdminLogin from "@/features/super-admin/pages/SuperAdminLogin/SuperAdminLogin";
import SuperAdminDashboard from "@/features/super-admin/pages/SuperAdminDashboard/SuperAdminDashboard";

// ─────────────────────────────────────────────────────────────────────────────
// SuperAdminRoutes — /super-admin/*
//   not logged in → login screen on any super-admin URL
//   logged in     → /super-admin/:tab (dashboard, gyms, faq, blogs, …)
// ─────────────────────────────────────────────────────────────────────────────

const SuperAdminRoutes: React.FC = () => {
  const isAuthenticated = useSelector((s: RootState) => s.superAdmin.isAuthenticated);

  if (!isAuthenticated) return <SuperAdminLogin />;

  return (
    <Routes>
      <Route index element={<Navigate to={ROUTES.superAdminHome} replace />} />
      <Route path=":tab" element={<SuperAdminDashboard />} />
      <Route path="*" element={<Navigate to={ROUTES.superAdminHome} replace />} />
    </Routes>
  );
};

export default SuperAdminRoutes;
