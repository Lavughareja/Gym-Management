// ─────────────────────────────────────────────────────────────────────────────
// Subscription plans — ONE source for the website, Settings → Upgrade, and the
// Trial Expired page. Plan contents mirror what the app already offered, minus
// items that do not exist in the product yet (multiple branches, WhatsApp
// automation, API access). Add them back here once they ship.
// ─────────────────────────────────────────────────────────────────────────────
import { PLANS } from "@/utils/constants";
import type { PlanType } from "@/utils/constants";

export interface SubscriptionPlan {
  id: PlanType;
  name: string;
  tagline: string;
  /** Price in INR per month. */
  price: number;
  features: string[];
  popular?: boolean;
}

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: PLANS.STARTER,
    name: "Starter",
    tagline: "For small gyms just getting started.",
    price: 1999,
    features: ["Up to 100 members", "1 admin", "Basic reports", "Email support"],
  },
  {
    id: PLANS.PLUS,
    name: "Plus",
    tagline: "For growing fitness centres.",
    price: 2999,
    features: ["Up to 500 members", "5 staff members", "Advanced analytics", "Priority support"],
  },
  {
    id: PLANS.PROFESSIONAL,
    name: "Professional",
    tagline: "Everything you need to scale.",
    price: 4999,
    features: ["Unlimited members", "Unlimited staff", "Biometric device integration", "Advanced analytics", "Priority support"],
    popular: true,
  },
  {
    id: PLANS.ENTERPRISE,
    name: "Enterprise",
    tagline: "For large gyms and fitness chains.",
    price: 9999,
    features: ["Unlimited everything", "White-label branding on your own subdomain", "Custom development", "Dedicated account manager"],
  },
];

export const formatPlanPrice = (price: number) => `₹${price.toLocaleString("en-IN")}`;
