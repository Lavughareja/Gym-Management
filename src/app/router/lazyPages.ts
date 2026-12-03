import { lazy } from "react";
import type { ComponentType } from "react";

// ─────────────────────────────────────────────────────────────────────────────
// Lazy-loaded pages — every routed page is code-split from here
// ─────────────────────────────────────────────────────────────────────────────

// ── Marketing ────────────────────────────────────────────────────────────────
export const Home = lazy(() => import("@/features/marketing/pages/Home/Home").then((m) => ({ default: m.Home })));
export const About = lazy(() => import("@/features/marketing/pages/About/About").then((m) => ({ default: m.About })));
export const Contact = lazy(() => import("@/features/marketing/pages/Contact/Contact").then((m) => ({ default: m.Contact })));
export const Features = lazy(() => import("@/features/marketing/pages/Features/Features").then((m) => ({ default: m.Features })));
export const FeatureDetail = lazy(() => import("@/features/marketing/pages/FeatureDetail/FeatureDetail"));
export const PlatformScreenshots = lazy(() => import("@/features/marketing/pages/PlatformScreenshots/PlatformScreenshots").then((m) => ({ default: m.PlatformScreenshots })));
export const PlatformIntegrations = lazy(() => import("@/features/marketing/pages/PlatformIntegrations/PlatformIntegrations").then((m) => ({ default: m.PlatformIntegrations })));
export const PlatformTestimonials = lazy(() => import("@/features/marketing/pages/PlatformTestimonials/PlatformTestimonials").then((m) => ({ default: m.PlatformTestimonials })));
export const BlogList = lazy(() => import("@/features/marketing/pages/BlogList/BlogList").then((m) => ({ default: m.BlogList })));
export const BlogDetail = lazy(() => import("@/features/marketing/pages/BlogDetail/BlogDetail").then((m) => ({ default: m.BlogDetail })));

// ── Auth / setup ─────────────────────────────────────────────────────────────
export const Login = lazy(() => import("@/features/auth/pages/Login/Login"));
export const ResetPassword = lazy(() => import("@/features/auth/pages/ResetPassword/ResetPassword"));
export const OwnerOnboarding = lazy(() => import("@/features/auth/pages/OwnerOnboarding/OwnerOnboarding"));
export const ManagerSetup = lazy(() => import("@/features/auth/pages/ManagerSetup/ManagerSetup"));
export const MemberSetup = lazy(() => import("@/features/auth/pages/MemberSetup/MemberSetup"));
export const TrialExpired = lazy(() => import("@/features/auth/pages/TrialExpired/TrialExpired"));

// ── Apps ─────────────────────────────────────────────────────────────────────
export const GymDashboard = lazy(() => import("@/features/dashboard/pages/GymDashboard/GymDashboard"));
export const MemberDashboard = lazy(() => import("@/features/dashboard/pages/MemberDashboard/MemberDashboard"));
export const SuperAdminRoutes = lazy(() => import("@/features/super-admin/SuperAdminRoutes"));

// ── Misc ─────────────────────────────────────────────────────────────────────
export const NotFound = lazy(() => import("@/app/pages/NotFound/NotFound"));

// ── Feature detail pages (/features/<slug>) ──────────────────────────────────
// Slugs must match the links built in the Home navbar mega-menu.
const page = <K extends string>(loader: () => Promise<Record<K, ComponentType>>, name: K) =>
  lazy(() => loader().then((m) => ({ default: m[name] })));

export const FEATURE_PAGES: { slug: string; Component: ComponentType }[] = [
  // Management
  { slug: "member-management", Component: page(() => import("@/features/marketing/pages/feature-pages/MemberManagement/MemberManagement"), "MemberManagement") },
  { slug: "trainer-management", Component: page(() => import("@/features/marketing/pages/feature-pages/TrainerManagement/TrainerManagement"), "TrainerManagement") },
  { slug: "pt-management", Component: page(() => import("@/features/marketing/pages/feature-pages/PTManagement/PTManagement"), "PTManagement") },
  { slug: "announcements", Component: page(() => import("@/features/marketing/pages/feature-pages/Announcements/Announcements"), "Announcements") },
  { slug: "role-permissions", Component: page(() => import("@/features/marketing/pages/feature-pages/RolePermissions/RolePermissions"), "RolePermissions") },
  { slug: "mobile-friendly", Component: page(() => import("@/features/marketing/pages/feature-pages/MobileFriendly/MobileFriendly"), "MobileFriendly") },
  // Operations
  { slug: "crm-leads", Component: page(() => import("@/features/marketing/pages/feature-pages/CRMLeads/CRMLeads"), "CRMLeads") },
  { slug: "attendance-tracking", Component: page(() => import("@/features/marketing/pages/feature-pages/AttendanceTracking/AttendanceTracking"), "AttendanceTracking") },
  { slug: "biometric-qr", Component: page(() => import("@/features/marketing/pages/feature-pages/BiometricQR/BiometricQR"), "BiometricQR") },
  { slug: "workout-library", Component: page(() => import("@/features/marketing/pages/feature-pages/WorkoutLibrary/WorkoutLibrary"), "WorkoutLibrary") },
  { slug: "workout-timing", Component: page(() => import("@/features/marketing/pages/feature-pages/WorkoutTiming/WorkoutTiming"), "WorkoutTiming") },
  { slug: "daily-challenges", Component: page(() => import("@/features/marketing/pages/feature-pages/DailyChallenges/DailyChallenges"), "DailyChallenges") },
  { slug: "ai-diet-generation", Component: page(() => import("@/features/marketing/pages/feature-pages/AIDietGeneration/AIDietGeneration"), "AIDietGeneration") },
  { slug: "bmi-macro-reports", Component: page(() => import("@/features/marketing/pages/feature-pages/BMIMacroReports/BMIMacroReports"), "BMIMacroReports") },
  { slug: "workout-plans", Component: page(() => import("@/features/marketing/pages/feature-pages/WorkoutPlans/WorkoutPlans"), "WorkoutPlans") },
  // Billing
  { slug: "payment-tracking", Component: page(() => import("@/features/marketing/pages/feature-pages/PaymentTracking/PaymentTracking"), "PaymentTracking") },
  { slug: "invoices-billing", Component: page(() => import("@/features/marketing/pages/feature-pages/InvoicesBilling/InvoicesBilling"), "InvoicesBilling") },
  { slug: "expense-tracking", Component: page(() => import("@/features/marketing/pages/feature-pages/ExpenseTracking/ExpenseTracking"), "ExpenseTracking") },
  { slug: "analytics-reports", Component: page(() => import("@/features/marketing/pages/feature-pages/AnalyticsReports/AnalyticsReports"), "AnalyticsReports") },
];
