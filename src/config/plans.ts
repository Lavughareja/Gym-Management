// ─────────────────────────────────────────────────────────────────────────────
// Subscription plans — ONE source for the website, signup, Settings → Upgrade,
// the Trial Expired page and in-app feature locks.
//
// Two yearly plans: Standard (₹15,999/year) and Premium (₹19,999/year).
// FEATURE_MIN_PLAN and prices must match the backend copy in
// gym managament backend/src/config/planFeatures.ts (the backend enforces it
// and decides the amount Razorpay charges).
// ─────────────────────────────────────────────────────────────────────────────
import { PLANS } from "@/utils/constants";
import type { LegacyPlanType, PlanType } from "@/utils/constants";

export const PLAN_ORDER: PlanType[] = [PLANS.STANDARD, PLANS.PREMIUM];

/** Plans are billed once a year. */
export const BILLING_PERIOD = "year" as const;
export const PRICE_SUFFIX = "/year";

/** Gyms that bought one of the old four plans keep working: map them onto the new two. */
const LEGACY_PLAN_MAP: Record<LegacyPlanType, PlanType> = {
  starter: PLANS.STANDARD,
  plus: PLANS.STANDARD,
  professional: PLANS.PREMIUM,
  enterprise: PLANS.PREMIUM,
};

export const normalizePlan = (plan?: string | null): PlanType | null => {
  if (!plan) return null;
  if ((PLAN_ORDER as string[]).includes(plan)) return plan as PlanType;
  return LEGACY_PLAN_MAP[plan as LegacyPlanType] ?? null;
};

/**
 * First plan that unlocks each module. Premium includes everything in Standard.
 * Premium adds the modules that make it worth upgrading: biometric machines,
 * white-label branding and announcements sent to members as notifications.
 */
export const FEATURE_MIN_PLAN = {
  crm: PLANS.STANDARD,
  expenses: PLANS.STANDARD,
  health: PLANS.STANDARD,
  pt: PLANS.STANDARD,
  announcements: PLANS.PREMIUM,
  biometric: PLANS.PREMIUM,
  branding: PLANS.PREMIUM,
} as const satisfies Record<string, PlanType>;

export type Feature = keyof typeof FEATURE_MIN_PLAN;

export const FEATURE_INFO: Record<Feature, { label: string; description: string }> = {
  crm: { label: "Leads & follow-ups (CRM)", description: "Track enquiries, follow-ups and convert leads into members." },
  expenses: { label: "Expense tracker", description: "Record gym expenses and see where your money goes." },
  health: { label: "BMI reports & diet plans", description: "BMI reports, manual diet plans and AI diet plans for members." },
  pt: { label: "Personal training", description: "Assign trainers, PT workout and diet plans, and body measurements." },
  announcements: { label: "Announcements & app notifications", description: "Send announcements to all members as app notifications." },
  biometric: { label: "Biometric device integration", description: "Fingerprint and face machines mark attendance automatically." },
  branding: { label: "White-label branding", description: "Your logo, colours and your own subdomain." },
};

/** Included in every plan. */
export const CORE_FEATURES = [
  "Members & membership plans",
  "Trial members",
  "Attendance tracking",
  "Trainers & managers",
  "Invoices & online payments",
  "Dashboard & reports",
];

export const planIncludes = (plan: string | null | undefined, feature: Feature) => {
  const p = normalizePlan(plan);
  return !!p && PLAN_ORDER.indexOf(p) >= PLAN_ORDER.indexOf(FEATURE_MIN_PLAN[feature]);
};

export interface SubscriptionPlan {
  id: PlanType;
  name: string;
  tagline: string;
  /** Price in INR per year. */
  price: number;
  /** Bullet list for pricing cards. */
  features: string[];
  /** One line for compact cards. */
  highlight: string;
  popular?: boolean;
}

const PLAN_META = [
  {
    id: PLANS.STANDARD,
    name: "Standard",
    tagline: "Everything to run your gym day to day.",
    price: 15999,
    highlight: "Members, attendance, billing, CRM, PT, BMI & diet",
  },
  {
    id: PLANS.PREMIUM,
    name: "Premium",
    tagline: "Automatic attendance, your own brand and member notifications.",
    price: 19999,
    highlight: "Adds biometric devices, white-label branding and announcements",
    popular: true,
  },
] satisfies Omit<SubscriptionPlan, "features">[];

export const planName = (plan?: string | null) => PLAN_META.find((p) => p.id === normalizePlan(plan))?.name ?? "Standard";

/** Modules first unlocked by this plan. */
export const featuresAddedBy = (plan: PlanType): Feature[] =>
  (Object.keys(FEATURE_MIN_PLAN) as Feature[]).filter((f) => FEATURE_MIN_PLAN[f] === plan);

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = PLAN_META.map((meta, i) => ({
  ...meta,
  features: [
    ...(i === 0 ? CORE_FEATURES : [`Everything in ${PLAN_META[i - 1].name}`]),
    ...featuresAddedBy(meta.id).map((f) => FEATURE_INFO[f].label),
  ],
}));

export const formatPlanPrice = (price: number) => `₹${price.toLocaleString("en-IN")}`;
