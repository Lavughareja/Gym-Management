import React, { lazy, Suspense, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Loader } from "lucide-react";
import ProtectedRoute, { getStoredUser, getDashboardRoot, isAuthenticated } from "./ProtectedRoute";
import type { UserRole } from "./ProtectedRoute";
import { useDispatch, useSelector } from "react-redux";
import { resolveWhiteLabelAction } from "@/features/branding/whiteLabelSlice";
import type { RootState } from "@/app/store";

// ── Lazy-loaded pages ─────────────────────────────────────────────────────────
const Home = lazy(() => import("@/features/marketing/pages/Home/Home").then((m) => ({ default: m.Home })));
const Login = lazy(() => import("@/features/auth/pages/Login/Login"));
const ResetPassword = lazy(() => import("@/features/auth/pages/ResetPassword/ResetPassword"));
const OwnerOnboarding = lazy(() => import("@/features/auth/pages/OwnerOnboarding/OwnerOnboarding"));
const ManagerSetup = lazy(() => import("@/features/auth/pages/ManagerSetup/ManagerSetup"));
const MemberSetup = lazy(() => import("@/features/auth/pages/MemberSetup/MemberSetup"));
const GymDashboard = lazy(() => import("@/features/dashboard/pages/GymDashboard/GymDashboard"));
const MemberDashboard = lazy(() => import("@/features/dashboard/pages/MemberDashboard/MemberDashboard"));
const SuperAdminRoutes = lazy(() => import("@/features/super-admin/SuperAdminRoutes"));

// ── Feature pages ─────────────────────────────────────────────────────────────
const FeatureDetail = lazy(() => import("@/features/marketing/pages/FeatureDetail/FeatureDetail"));
const MemberManagement = lazy(() => import("@/features/marketing/pages/feature-pages/MemberManagement/MemberManagement").then((m) => ({ default: m.MemberManagement })));
const TrainerManagement = lazy(() => import("@/features/marketing/pages/feature-pages/TrainerManagement/TrainerManagement").then((m) => ({ default: m.TrainerManagement })));
const PTManagement = lazy(() => import("@/features/marketing/pages/feature-pages/PTManagement/PTManagement").then((m) => ({ default: m.PTManagement })));
const Announcements = lazy(() => import("@/features/marketing/pages/feature-pages/Announcements/Announcements").then((m) => ({ default: m.Announcements })));
const RolePermissions = lazy(() => import("@/features/marketing/pages/feature-pages/RolePermissions/RolePermissions").then((m) => ({ default: m.RolePermissions })));
const MobileFriendly = lazy(() => import("@/features/marketing/pages/feature-pages/MobileFriendly/MobileFriendly").then((m) => ({ default: m.MobileFriendly })));
const CRMLeads = lazy(() => import("@/features/marketing/pages/feature-pages/CRMLeads/CRMLeads").then((m) => ({ default: m.CRMLeads })));
const AttendanceTracking = lazy(() => import("@/features/marketing/pages/feature-pages/AttendanceTracking/AttendanceTracking").then((m) => ({ default: m.AttendanceTracking })));
const BiometricQR = lazy(() => import("@/features/marketing/pages/feature-pages/BiometricQR/BiometricQR").then((m) => ({ default: m.BiometricQR })));
const WorkoutLibrary = lazy(() => import("@/features/marketing/pages/feature-pages/WorkoutLibrary/WorkoutLibrary").then((m) => ({ default: m.WorkoutLibrary })));
const WorkoutTiming = lazy(() => import("@/features/marketing/pages/feature-pages/WorkoutTiming/WorkoutTiming").then((m) => ({ default: m.WorkoutTiming })));
const DailyChallenges = lazy(() => import("@/features/marketing/pages/feature-pages/DailyChallenges/DailyChallenges").then((m) => ({ default: m.DailyChallenges })));
const AIDietGeneration = lazy(() => import("@/features/marketing/pages/feature-pages/AIDietGeneration/AIDietGeneration").then((m) => ({ default: m.AIDietGeneration })));
const BMIMacroReports = lazy(() => import("@/features/marketing/pages/feature-pages/BMIMacroReports/BMIMacroReports").then((m) => ({ default: m.BMIMacroReports })));
const WorkoutPlans = lazy(() => import("@/features/marketing/pages/feature-pages/WorkoutPlans/WorkoutPlans").then((m) => ({ default: m.WorkoutPlans })));
const PaymentTracking = lazy(() => import("@/features/marketing/pages/feature-pages/PaymentTracking/PaymentTracking").then((m) => ({ default: m.PaymentTracking })));
const InvoicesBilling = lazy(() => import("@/features/marketing/pages/feature-pages/InvoicesBilling/InvoicesBilling").then((m) => ({ default: m.InvoicesBilling })));
const ExpenseTracking = lazy(() => import("@/features/marketing/pages/feature-pages/ExpenseTracking/ExpenseTracking").then((m) => ({ default: m.ExpenseTracking })));
const AnalyticsReports = lazy(() => import("@/features/marketing/pages/feature-pages/AnalyticsReports/AnalyticsReports").then((m) => ({ default: m.AnalyticsReports })));
const PlatformScreenshots = lazy(() => import("@/features/marketing/pages/PlatformScreenshots/PlatformScreenshots").then((m) => ({ default: m.PlatformScreenshots })));
const PlatformIntegrations = lazy(() => import("@/features/marketing/pages/PlatformIntegrations/PlatformIntegrations").then((m) => ({ default: m.PlatformIntegrations })));
const PlatformTestimonials = lazy(() => import("@/features/marketing/pages/PlatformTestimonials/PlatformTestimonials").then((m) => ({ default: m.PlatformTestimonials })));
const BlogList = lazy(() => import("@/features/marketing/pages/BlogList/BlogList").then((m) => ({ default: m.BlogList })));
const BlogDetail = lazy(() => import("@/features/marketing/pages/BlogDetail/BlogDetail").then((m) => ({ default: m.BlogDetail })));
const NotFound = lazy(() => import("@/app/pages/NotFound/NotFound"));
const TrialExpired = lazy(() => import("@/features/auth/pages/TrialExpired/TrialExpired"));

// ── Loading Spinner ───────────────────────────────────────────────────────────
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen">
    <Loader size={36} style={{ animation: "spin 1s linear infinite", color: "var(--primary)" }} />
    <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
  </div>
);

// ── SmartRedirect removed — we want the landing page available at "/" to everyone

// ── GuestRoute — redirect logged-in users away from login/signup ──────────────
const GuestRoute = ({ children }: { children: React.ReactNode }) => {
  if (isAuthenticated()) {
    const user = getStoredUser();
    const role = user?.role as UserRole;
    return <Navigate to={getDashboardRoot(role)} replace />;
  }
  return <>{children}</>;
};

// ─────────────────────────────────────────────────────────────────────────────
// AppRouter
// ─────────────────────────────────────────────────────────────────────────────

const AppRouter = () => {
  const dispatch = useDispatch();
  const { branding } = useSelector((state: RootState) => state.whiteLabel);

  // Detect subdomain on app load
  useEffect(() => {
    const hostname = window.location.hostname;
    const parts = hostname.split('.');
    const reserved = ['www', 'app', 'localhost'];
    if (parts.length >= 3 && !reserved.includes(parts[0])) {
      dispatch(resolveWhiteLabelAction(parts[0]) as any);
    }
  }, []);

  // Razorpay script will be dynamically loaded only when needed by payment components

  // Apply primary/secondary colors as CSS variables whenever branding changes
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--primary', branding.primaryColor);
    root.style.setProperty('--primary-hover', branding.secondaryColor);
  }, [branding.primaryColor, branding.secondaryColor]);

  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>

        {/* ── Public / Landing ──────────────────────────────────────────── */}
        <Route path="/" element={<Home />} />
        <Route path="/screenshots" element={<PlatformScreenshots />} />
        <Route path="/integrations" element={<PlatformIntegrations />} />
        <Route path="/testimonials" element={<PlatformTestimonials />} />
        <Route path="/blogs" element={<BlogList />} />
        <Route path="/blogs/:slug" element={<BlogDetail />} />

        {/* Feature detail pages */}
        <Route path="/features/member-management" element={<MemberManagement />} />
        <Route path="/features/trainer-management" element={<TrainerManagement />} />
        <Route path="/features/pt-management" element={<PTManagement />} />
        <Route path="/features/announcements" element={<Announcements />} />
        <Route path="/features/role-permissions" element={<RolePermissions />} />
        <Route path="/features/mobile-friendly" element={<MobileFriendly />} />
        <Route path="/features/crm-leads" element={<CRMLeads />} />
        <Route path="/features/attendance-tracking" element={<AttendanceTracking />} />
        <Route path="/features/biometric-qr" element={<BiometricQR />} />
        <Route path="/features/workout-library" element={<WorkoutLibrary />} />
        <Route path="/features/workout-timing" element={<WorkoutTiming />} />
        <Route path="/features/daily-challenges" element={<DailyChallenges />} />
        <Route path="/features/ai-diet-generation" element={<AIDietGeneration />} />
        <Route path="/features/bmi-macro-reports" element={<BMIMacroReports />} />
        <Route path="/features/workout-plans" element={<WorkoutPlans />} />
        <Route path="/features/payment-tracking" element={<PaymentTracking />} />
        <Route path="/features/invoices-billing" element={<InvoicesBilling />} />
        <Route path="/features/expense-tracking" element={<ExpenseTracking />} />
        <Route path="/features/analytics-reports" element={<AnalyticsReports />} />
        <Route path="/features/:featureId" element={<FeatureDetail />} />

        {/* ── Auth / Setup Routes (guest-only) ──────────────────────────── */}
        <Route
          path="/login"
          element={
            <GuestRoute>
              <Login />
            </GuestRoute>
          }
        />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/owner-onboarding" element={<OwnerOnboarding />} />
        <Route path="/manager-setup" element={<ManagerSetup role="Manager" />} />
        <Route path="/trainer-setup" element={<ManagerSetup role="Trainer" />} />
        <Route path="/member-setup" element={<MemberSetup />} />

        {/* ── Super Admin (isolated) ────────────────────────────────────── */}
        <Route path="/super-admin/*" element={<SuperAdminRoutes />} />

        {/* ── Staff Dashboard (owner / admin / gymmanager / trainer) ───── */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRoles={["admin", "owner", "gymmanager", "trainer"]}>
              <GymDashboard />
            </ProtectedRoute>
          }
        >
          {/* Nested routes handled inside GymDashboard via Outlet */}
        </Route>
        <Route
          path="/dashboard/*"
          element={
            <ProtectedRoute allowedRoles={["admin", "owner", "gymmanager", "trainer"]}>
              <GymDashboard />
            </ProtectedRoute>
          }
        />

        {/* ── Member Dashboard ──────────────────────────────────────────── */}
        <Route
          path="/member/*"
          element={
            <ProtectedRoute allowedRoles={["member"]}>
              <MemberDashboard />
            </ProtectedRoute>
          }
        />

        {/* ── Trial Expired ─────────────────────────────────────────────── */}
        <Route path="/trial-expired" element={<TrialExpired />} />

        {/* ── Fallback / 404 ────────────────────────────────────────────── */}
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<Navigate to="/404" replace />} />

      </Routes>
    </Suspense>
  );
};

export default AppRouter;
