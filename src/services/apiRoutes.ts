// ─────────────────────────────────────────────────────────────────────────────
// API Routes — all backend endpoint paths
// ─────────────────────────────────────────────────────────────────────────────

export const apiRoutes = {
  // ── Auth ──────────────────────────────────────────────────────────────────
  login: "/auth/login",
  logout: "/auth/logout",
  registerOwner: "/auth/register-owner",
  managerSetup: "/auth/manager-setup",
  forgotPassword: "/auth/forgot-password",
  resetPassword: "/auth/reset-password",
  changePassword: "/auth/change-password",

  // ── Payment ───────────────────────────────────────────────────────────────
  createOrder: "/payment/create-order",
  verifySignature: "/payment/verify-signature",
  createAiCreditOrder: "/payment/ai-credits/create-order",
  verifyAiCreditSignature: "/payment/ai-credits/verify-signature",

  // ── Managers ──────────────────────────────────────────────────────────────
  managers: "/managers",
  inviteManager: "/managers/invite",
  resendInvitation: "/managers/resend-invitation",

  // ── Subscription (gym plan & unlocked features) ───────────────────────────
  subscription: "/subscription",

  // ── Biometric Devices ─────────────────────────────────────────────────────
  devices: "/manager/devices",

  // ── Attendance ────────────────────────────────────────────────────────────
  attendanceToday: "/attendance/today",
  attendanceHistory: "/attendance/history",

  // ── Members ───────────────────────────────────────────────────────────────
  bulkImportMembers: "/members/import-csv",
  addMember: "/members",
  getMembers: "/members",
  memberSetup: "/members/setup",
  resendMemberInvitation: "/members/resend-invitation",
  memberStreak: "/members/streak",

  // ── Workouts ──────────────────────────────────────────────────────────────
  workouts: "/workouts",
  deleteWorkout: "/workouts/:id",
  logWorkout: "/workouts/log",
  workoutReport: "/workouts/report",

  // ── Plans ─────────────────────────────────────────────────────────────────
  createPlan: "/plans",
  getPlans: "/plans",
  deletePlan: "/plans/:planId",

  // ── BMI & Diet ────────────────────────────────────────────────────────────
  bmi: "/bmi",
  bmiMember: "/bmi/member",
  bmiLatest: "/bmi/latest",
  dietGenerate: "/diet/generate",
  dietGenerateFromWorkout: "/diet/generate-from-workout",
  dietManual: "/diet/manual",
  dietMember: "/diet/member",

  // ── CRM (Leads & FollowUps) ───────────────────────────────────────────────
  crmDashboard: "/crm/dashboard",
  crmLeads: "/crm/leads",
  crmLeadsConvert: "/crm/leads/:id/convert",
  crmFollowUps: "/crm/followups",

  // ── White Label ───────────────────────────────────────────────────────────
  resolveWhiteLabel: '/white-label/resolve',

  // ── Owner Branding ────────────────────────────────────────────────────────
  ownerBranding:          '/owner/branding',
  ownerBrandingLogo:      '/owner/branding/logo',
  ownerBrandingSubdomain: '/owner/branding/check-subdomain',
  // ── Demo Requests ─────────────────────────────────────────────────────────
  demoRequests: '/demo-requests',
  demoRequestStatus: '/demo-requests/:id/status',
  startTrial: '/demo-requests/:id/start-trial',

  // ── Profile ───────────────────────────────────────────────────────────────
  currentUser: '/auth/me',
  updateProfile: '/auth/profile',

  // ── Trials ────────────────────────────────────────────────────────────────
  trials: '/trials',

  // ── Dashboard ─────────────────────────────────────────────────────────────
  dashboardOverview: '/dashboard/overview',
  trainerOverview: '/dashboard/trainer-overview',
  managerOverview: '/dashboard/manager-overview',
} as const;
