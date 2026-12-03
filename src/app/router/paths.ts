// ─────────────────────────────────────────────────────────────────────────────
// Central route paths — use these instead of hard-coded strings
// ─────────────────────────────────────────────────────────────────────────────

export const ROUTES = {
  // Public / marketing
  home: "/",
  about: "/about",
  contact: "/contact",
  features: "/features",
  featureDetail: (featureId: string) => `/features/${featureId}`,
  screenshots: "/screenshots",
  integrations: "/integrations",
  testimonials: "/testimonials",
  blogs: "/blogs",
  blogDetail: (slug: string) => `/blogs/${slug}`,

  // Auth / setup
  login: "/login",
  resetPassword: "/reset-password",
  ownerOnboarding: "/owner-onboarding",
  managerSetup: "/manager-setup",
  trainerSetup: "/trainer-setup",
  memberSetup: "/member-setup",
  trialExpired: "/trial-expired",

  // Apps
  dashboard: "/dashboard",
  dashboardHome: "/dashboard/overview",
  member: "/member",
  memberHome: "/member/overview",
  superAdmin: "/super-admin",
  superAdminHome: "/super-admin/dashboard",

  notFound: "/404",
} as const;

/** Super-admin sections — each one is a URL segment under /super-admin */
export const SUPER_ADMIN_TABS = [
  "dashboard",
  "gyms",
  "workout-library",
  "faq",
  "blogs",
  "demo-requests",
] as const;

export type SuperAdminTab = (typeof SUPER_ADMIN_TABS)[number];

export const isSuperAdminTab = (value: string | undefined): value is SuperAdminTab =>
  !!value && (SUPER_ADMIN_TABS as readonly string[]).includes(value);
