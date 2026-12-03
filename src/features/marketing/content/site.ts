// ─────────────────────────────────────────────────────────────────────────────
// Site-wide marketing settings. Values marked TODO must be confirmed by the
// business before launch (domain, contact details, trial length).
// ─────────────────────────────────────────────────────────────────────────────

export const SITE = {
  name: "GymInvite",
  /** TODO: confirm the production domain. Used for canonical URLs, sitemap and social previews. */
  url: (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, "") || "https://www.gyminvite.com",
  /** TODO: confirm the support inbox. */
  email: "support@gyminvite.com",
  /** TODO: confirm — the trial length is set by the backend. */
  trialDays: 14,
  logo: "/gym_logo.png",
  /** Default social preview image (1200×630). Falls back to the logo until captured. */
  ogImage: "/product/og-image.png",
  tagline: "Gym management software for gyms and fitness studios",
  description:
    "GymInvite is cloud-based gym management software for gyms and fitness studios in India and worldwide. Manage members, memberships, attendance with biometric devices, GST invoices, leads, trainers, PT and diet plans from one dashboard.",
} as const;

/** Core keywords targeted across the site (India + global). */
export const CORE_KEYWORDS = [
  "gym management software",
  "gym management software India",
  "gym software",
  "fitness studio management software",
  "gym membership management",
  "gym CRM",
  "gym billing software with GST",
  "biometric attendance for gyms",
  "personal training management",
  "online gym management system",
] as const;

export const absoluteUrl = (path = "/") => `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
