import { Suspense, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { resolveWhiteLabelAction } from "@/features/branding/whiteLabelSlice";

import ProtectedRoute from "./ProtectedRoute";
import GuestRoute from "./GuestRoute";
import PageLoader from "./PageLoader";
import { ROUTES } from "./paths";
import * as Pages from "./lazyPages";

const STAFF_ROLES = ["admin", "owner", "gymmanager", "trainer"] as const;

// ─────────────────────────────────────────────────────────────────────────────
// AppRouter
// ─────────────────────────────────────────────────────────────────────────────

const AppRouter = () => {
  const dispatch = useAppDispatch();
  const { branding } = useAppSelector((state) => state.whiteLabel);

  // Detect white-label subdomain on app load
  useEffect(() => {
    const parts = window.location.hostname.split(".");
    const reserved = ["www", "app", "localhost"];
    if (parts.length >= 3 && !reserved.includes(parts[0])) {
      dispatch(resolveWhiteLabelAction(parts[0]));
    }
  }, [dispatch]);

  // Apply branding colors as CSS variables
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--primary", branding.primaryColor);
    root.style.setProperty("--primary-hover", branding.secondaryColor);
  }, [branding.primaryColor, branding.secondaryColor]);

  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* ── Public marketing site (shared header/footer, always light) ─── */}
        <Route element={<Pages.SiteLayout />}>
          <Route path={ROUTES.home} element={<Pages.Home />} />
          <Route path={ROUTES.features} element={<Pages.Features />} />
          <Route path={`${ROUTES.features}/:slug`} element={<Pages.FeaturePage />} />
          <Route path={ROUTES.pricing} element={<Pages.Pricing />} />
          <Route path={ROUTES.about} element={<Pages.About />} />
          <Route path={ROUTES.contact} element={<Pages.Contact />} />
          <Route path={ROUTES.productTour} element={<Pages.ProductTour />} />
          <Route path={ROUTES.integrations} element={<Pages.Integrations />} />
          <Route path={ROUTES.blogs} element={<Pages.BlogList />} />
          <Route path={`${ROUTES.blogs}/:slug`} element={<Pages.BlogDetail />} />
        </Route>

        {/* Old marketing URLs */}
        <Route path="/screenshots" element={<Navigate to={ROUTES.productTour} replace />} />
        <Route path="/testimonials" element={<Navigate to={ROUTES.home} replace />} />

        {/* ── Auth / setup ───────────────────────────────────────────────── */}
        <Route path={ROUTES.login} element={<GuestRoute><Pages.Login /></GuestRoute>} />
        <Route path={ROUTES.resetPassword} element={<Pages.ResetPassword />} />
        <Route path={ROUTES.ownerOnboarding} element={<Pages.OwnerOnboarding />} />
        <Route path={ROUTES.managerSetup} element={<Pages.ManagerSetup role="Manager" />} />
        <Route path={ROUTES.trainerSetup} element={<Pages.ManagerSetup role="Trainer" />} />
        <Route path={ROUTES.memberSetup} element={<Pages.MemberSetup />} />
        <Route path={ROUTES.trialExpired} element={<Pages.TrialExpired />} />

        {/* ── Staff dashboard (panels resolved from URL inside GymDashboard) ─ */}
        <Route
          path={`${ROUTES.dashboard}/*`}
          element={
            <ProtectedRoute allowedRoles={[...STAFF_ROLES]}>
              <Pages.GymDashboard />
            </ProtectedRoute>
          }
        />

        {/* ── Member dashboard (panels resolved from URL inside MemberDashboard) */}
        <Route
          path={`${ROUTES.member}/*`}
          element={
            <ProtectedRoute allowedRoles={["member"]}>
              <Pages.MemberDashboard />
            </ProtectedRoute>
          }
        />

        {/* ── Super admin (own auth + nested routes) ─────────────────────── */}
        <Route path={`${ROUTES.superAdmin}/*`} element={<Pages.SuperAdminRoutes />} />

        {/* ── 404 ────────────────────────────────────────────────────────── */}
        <Route path={ROUTES.notFound} element={<Pages.NotFound />} />
        <Route path="*" element={<Navigate to={ROUTES.notFound} replace />} />
      </Routes>
    </Suspense>
  );
};

export default AppRouter;
