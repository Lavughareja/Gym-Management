import { lazy } from "react";

// ─────────────────────────────────────────────────────────────────────────────
// Lazy-loaded pages — every routed page is code-split from here
// ─────────────────────────────────────────────────────────────────────────────

// ── Marketing site (all wrapped by SiteLayout) ───────────────────────────
export const SiteLayout = lazy(() => import("@/features/marketing/components/SiteLayout"));
export const Home = lazy(() => import("@/features/marketing/pages/HomePage"));
export const Features = lazy(() => import("@/features/marketing/pages/FeaturesPage"));
export const FeaturePage = lazy(() => import("@/features/marketing/pages/FeaturePage"));
export const Pricing = lazy(() => import("@/features/marketing/pages/PricingPage"));
export const About = lazy(() => import("@/features/marketing/pages/AboutPage"));
export const Contact = lazy(() => import("@/features/marketing/pages/ContactPage"));
export const ProductTour = lazy(() => import("@/features/marketing/pages/ProductTourPage"));
export const Integrations = lazy(() => import("@/features/marketing/pages/IntegrationsPage"));
export const BlogList = lazy(() => import("@/features/marketing/pages/BlogListPage"));
export const BlogDetail = lazy(() => import("@/features/marketing/pages/BlogDetailPage"));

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
