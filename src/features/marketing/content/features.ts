// ─────────────────────────────────────────────────────────────────────────────
// Product features — the single source for the Features menu, /features,
// every /features/:slug page, the footer and the sitemap.
//
// RULE: only describe what the product does today (verified against the app
// code). When a new capability ships, add it here.
// ─────────────────────────────────────────────────────────────────────────────
import {
  Users, Target, Dumbbell, UserCheck, Megaphone, ShieldCheck, CalendarCheck, Fingerprint,
  Smartphone, Palette, Wallet, CreditCard, FileText, BarChart3, PlayCircle, ClipboardList,
  Timer, Trophy, HeartPulse, Salad,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Feature as PlanFeature } from "@/config/plans";

export type FeatureCategoryId = "members" | "operations" | "billing" | "fitness";

export const FEATURE_CATEGORIES: { id: FeatureCategoryId; name: string; description: string }[] = [
  { id: "members", name: "Members & sales", description: "Members, leads, staff and communication" },
  { id: "operations", name: "Check-ins & operations", description: "Attendance, devices, branding and costs" },
  { id: "billing", name: "Billing & reports", description: "Payments, GST invoices and analytics" },
  { id: "fitness", name: "Member fitness app", description: "Workouts, challenges, BMI and diet plans" },
];

/** Product screenshot keys — files live in /public/product/<key>.png (see scripts/capture-screenshots.mjs). */
export type ShotKey =
  | "dashboard" | "members" | "member-details" | "trial-members" | "crm" | "trainers" | "pt" | "announcements"
  | "attendance" | "biometric" | "branding" | "expenses" | "plans" | "invoices" | "member-app"
  | "workout-library" | "workouts" | "challenges" | "bmi" | "diet" | "mobile";

export interface Feature {
  slug: string;
  name: string;
  category: FeatureCategoryId;
  icon: LucideIcon;
  /** One line for menus and cards. */
  summary: string;
  seo: { title: string; description: string; keywords: string[] };
  hero: { eyebrow: string; title: string; lead: string };
  shot: { key: ShotKey; alt: string };
  highlights: { title: string; description: string }[];
  steps: { title: string; description: string }[];
  faqs: { q: string; a: string }[];
  related: string[];
  /** Plan-gated module this feature belongs to (omit = included in every plan). Source of truth: config/plans.ts */
  access?: PlanFeature;
}

export const FEATURES: Feature[] = [
  // ── Members & sales ────────────────────────────────────────────────────
  {
    slug: "member-management",
    name: "Member Management",
    category: "members",
    icon: Users,
    summary: "Profiles, plans, status and history for every member",
    seo: {
      title: "Gym Member Management Software",
      description: "Manage every gym member in one place: profiles, membership plans, active and expired status, attendance, CSV import, trial members and birthday wishes.",
      keywords: ["gym member management software", "gym membership software", "member database for gyms", "gym member tracking"],
    },
    hero: {
      eyebrow: "Member management",
      title: "Every member, plan and renewal in one place",
      lead: "Add members in seconds or import your whole list from a spreadsheet. See who is active, who has expired and who is due for renewal this week, without digging through registers.",
    },
    shot: { key: "members", alt: "GymInvite members list with status, plan, payment and today's attendance" },
    highlights: [
      { title: "Complete member profiles", description: "Contact details, date of birth, membership plan, payment status, notes and attendance history on one screen." },
      { title: "Status at a glance", description: "Total, active, expired, expiring-soon and new-this-month counts update automatically as plans start and end." },
      { title: "Import from Excel or CSV", description: "Download the template, fill in your existing members and bulk-import them in one step." },
      { title: "Search and filter", description: "Find any member by ID, name, phone or email, and filter the list by membership status." },
      { title: "Trial members", description: "Track walk-in trials separately and convert them to paying members when they join." },
      { title: "Birthday wishes", description: "Members receive an automatic birthday wish from your gym, using the date of birth on their profile." },
    ],
    steps: [
      { title: "Add or import members", description: "Use the quick form or upload a CSV of your existing members." },
      { title: "Assign a plan", description: "Pick a membership plan; start and expiry dates are tracked for you." },
      { title: "Invite them to the app", description: "Members get an invitation to set up their own account and member app." },
    ],
    faqs: [
      { q: "Can I import my existing members?", a: "Yes. Download the CSV template from the Members page, fill it in from your current register or Excel sheet, and import everyone at once." },
      { q: "How do I know whose membership is expiring?", a: "The Members page shows expiring-soon and expired counts, and the dashboard lists memberships expiring in the next 7 days." },
    ],
    related: ["payment-tracking", "attendance-tracking", "crm-leads"],
  },
  {
    slug: "crm-leads",
    access: "crm",
    name: "CRM & Leads",
    category: "members",
    icon: Target,
    summary: "Capture enquiries, schedule follow-ups, convert to members",
    seo: {
      title: "Gym CRM Software for Leads & Follow-ups",
      description: "A gym CRM built for enquiries: log leads from walk-ins, calls, Instagram, Facebook, WhatsApp and referrals, schedule follow-ups and convert leads to members in one click.",
      keywords: ["gym CRM", "gym lead management", "fitness CRM software", "gym enquiry follow-up", "gym sales pipeline"],
    },
    hero: {
      eyebrow: "CRM & leads",
      title: "Turn every enquiry into a membership",
      lead: "Log each enquiry with its source, move it through your sales stages and never miss a follow-up. When the lead says yes, convert them to a member without typing their details again.",
    },
    shot: { key: "crm", alt: "GymInvite CRM dashboard with lead sources, pipeline and conversion rate" },
    highlights: [
      { title: "Lead sources that matter", description: "Walk-in, phone call, website form, Instagram, Facebook, WhatsApp, referral and other, so you see which channel brings members." },
      { title: "A clear sales pipeline", description: "New, contacted, visit scheduled, visited gym, trial started, negotiation, joined or lost: always know where each lead stands." },
      { title: "Scheduled follow-ups", description: "Plan the next call or visit for every lead and see today's follow-ups on the CRM dashboard." },
      { title: "Timeline of every interaction", description: "Notes and activities are kept on the lead, so anyone on the team can pick up the conversation." },
      { title: "One-click conversion", description: "Convert a lead into a member with their details already filled in." },
      { title: "Conversion reporting", description: "Total leads, conversion rate, joined and lost leads, and the split by source and status." },
    ],
    steps: [
      { title: "Log the enquiry", description: "Add the lead with name, phone and source in a few seconds." },
      { title: "Follow up on time", description: "Schedule follow-ups and update the status as the conversation moves." },
      { title: "Convert and measure", description: "Convert to a member and watch your conversion rate by source." },
    ],
    faqs: [
      { q: "Who can use the CRM?", a: "The CRM is available to gym owners and admins, so your sales data stays with the people responsible for it." },
      { q: "Can I see which marketing channel works best?", a: "Yes. The CRM dashboard shows how many leads came from each source and your overall conversion rate." },
    ],
    related: ["member-management", "analytics-reports", "announcements"],
  },
  {
    slug: "trainer-management",
    name: "Trainer & Staff Management",
    category: "members",
    icon: Dumbbell,
    summary: "Invite trainers and managers with their own logins",
    seo: {
      title: "Gym Trainer & Staff Management",
      description: "Invite trainers and gym managers with their own logins, control who can add members, and give each role a dashboard made for their work.",
      keywords: ["gym staff management", "gym trainer management software", "fitness staff scheduling", "gym manager login"],
    },
    hero: {
      eyebrow: "Trainers & staff",
      title: "Give your team their own logins, not your password",
      lead: "Invite managers and trainers by email. Each person gets a dashboard for their role, and you decide who is allowed to add new members.",
    },
    shot: { key: "trainers", alt: "GymInvite trainers list with invitation status and permissions" },
    highlights: [
      { title: "Email invitations", description: "Invite trainers and managers by email and resend the invite if it gets lost." },
      { title: "Role-based dashboards", description: "Trainers see their PT members and today's check-ins; managers run day-to-day operations." },
      { title: "Add-member permission", description: "Choose per person whether they can add new members." },
      { title: "Owner-only areas", description: "Revenue, CRM, trials and expenses stay visible to the owner and admins only." },
    ],
    steps: [
      { title: "Invite your team", description: "Enter a name and email; they receive an invitation to set a password." },
      { title: "Set permissions", description: "Decide who can add members." },
      { title: "Work in parallel", description: "Everyone works from their own login with the right level of access." },
    ],
    faqs: [
      { q: "Can trainers see revenue?", a: "No. Revenue, expenses, CRM and trial data are limited to the gym owner and admins." },
    ],
    related: ["pt-management", "role-permissions", "attendance-tracking"],
  },
  {
    slug: "pt-management",
    access: "pt",
    name: "Personal Training (PT)",
    category: "members",
    icon: UserCheck,
    summary: "Assign PT clients, plans and body measurements",
    seo: {
      title: "Personal Training (PT) Management Software for Gyms",
      description: "Assign PT members to trainers, share workout and diet plans, and record body measurements like weight, BMI, body fat, chest, waist, hips and arms.",
      keywords: ["personal training software", "PT management for gyms", "personal trainer client management", "body measurement tracking"],
    },
    hero: {
      eyebrow: "Personal training",
      title: "Run personal training like a proper service",
      lead: "Assign members to trainers, give them workout and diet plans, and track their measurements over time, so PT clients can see the results they are paying for.",
    },
    shot: { key: "pt", alt: "GymInvite PT management with trainer assignments and member measurements" },
    highlights: [
      { title: "Trainer assignments", description: "Assign a PT member to a trainer; the trainer accepts or declines the request." },
      { title: "Workout plans", description: "Trainers create workout plans for each PT member, visible in the member app." },
      { title: "Diet plans", description: "Trainers can write diet plans for their clients alongside AI-generated plans." },
      { title: "Body measurements", description: "Record weight, height, BMI, body fat %, chest, waist, hips, arms, thighs and shoulders over time." },
    ],
    steps: [
      { title: "Assign a trainer", description: "Pick the member and trainer; the trainer accepts the assignment." },
      { title: "Share plans", description: "The trainer adds workout and diet plans for the member." },
      { title: "Track progress", description: "Log measurements regularly and review the history together." },
    ],
    faqs: [
      { q: "Do members see their PT plans?", a: "Yes. Members see their assigned trainer, workout plans and diet plans in the member app." },
    ],
    related: ["trainer-management", "workout-plans", "bmi-macro-reports"],
  },
  {
    slug: "announcements",
    access: "announcements",
    name: "Announcements",
    category: "members",
    icon: Megaphone,
    summary: "Share events, holidays and updates with members",
    seo: {
      title: "Gym Announcements & Member Communication",
      description: "Post events, holiday timings and updates once and every member sees them in the GymInvite member app, with push notifications on supported devices.",
      keywords: ["gym announcements", "gym member communication", "fitness studio notifications", "gym event updates"],
    },
    hero: {
      eyebrow: "Announcements",
      title: "Tell every member at once",
      lead: "Holiday timings, a new batch, a weekend event: post it once and it appears for members and staff in their app, instead of getting lost in a group chat.",
    },
    shot: { key: "announcements", alt: "GymInvite announcements with announcement history" },
    highlights: [
      { title: "Events & announcements", description: "Create an announcement in seconds from the owner dashboard." },
      { title: "In the member app", description: "Members and staff see announcements in their own dashboard." },
      { title: "Push notifications", description: "Members who allow notifications are alerted on their phone or browser." },
      { title: "Announcement history", description: "Every past announcement is kept for reference." },
    ],
    steps: [
      { title: "Write the update", description: "Add a title and message." },
      { title: "Publish", description: "It appears in the member and staff apps immediately." },
    ],
    faqs: [
      { q: "Do members need to install an app?", a: "No. The member app runs in the browser and can be installed on the phone's home screen like an app." },
    ],
    related: ["mobile-friendly", "member-management", "daily-challenges"],
  },
  {
    slug: "role-permissions",
    name: "Roles & Permissions",
    category: "members",
    icon: ShieldCheck,
    summary: "Owner, manager, trainer and member access levels",
    seo: {
      title: "Role-Based Access for Gym Software",
      description: "Separate dashboards and access for gym owners, managers, trainers and members, with owner-only revenue and CRM data and a per-staff add-member permission.",
      keywords: ["gym software permissions", "role based access gym", "gym staff access control"],
    },
    hero: {
      eyebrow: "Roles & permissions",
      title: "The right access for every person",
      lead: "Owners, managers, trainers and members each get a dashboard designed for them, so sensitive numbers stay with the people who need them.",
    },
    shot: { key: "trainers", alt: "GymInvite staff with roles and add-member permission" },
    highlights: [
      { title: "Four roles", description: "Owner/admin, gym manager, trainer and member, each with its own dashboard." },
      { title: "Owner-only data", description: "Revenue, expenses, CRM and trial members are visible to owners and admins only." },
      { title: "Add-member permission", description: "Allow or block individual staff from adding members." },
      { title: "Secure invitations", description: "Staff and members set their own password from an email invitation." },
    ],
    steps: [
      { title: "Invite staff by role", description: "Choose manager or trainer when you invite them." },
      { title: "Fine-tune access", description: "Turn the add-member permission on or off per person." },
    ],
    faqs: [
      { q: "Can a manager see my revenue?", a: "No. Revenue is shown only to the gym owner and admins." },
    ],
    related: ["trainer-management", "member-management", "white-label-branding"],
  },

  // ── Check-ins & operations ─────────────────────────────────────────────
  {
    slug: "attendance-tracking",
    name: "Attendance Tracking",
    category: "operations",
    icon: CalendarCheck,
    summary: "Live check-ins, footfall and attendance history",
    seo: {
      title: "Gym Attendance Tracking Software",
      description: "Track gym attendance live: today's check-ins and footfall, recent scans, and a monthly attendance calendar for every member, with biometric devices or manual entry.",
      keywords: ["gym attendance software", "gym attendance tracking", "member check-in system", "gym footfall tracking"],
    },
    hero: {
      eyebrow: "Attendance",
      title: "Know who is in the gym, right now",
      lead: "See today's check-ins as they happen, how busy the gym has been, and a calendar of every member's visits, without a paper register at the front desk.",
    },
    shot: { key: "attendance", alt: "GymInvite live attendance with recent scans" },
    highlights: [
      { title: "Live attendance", description: "Today's check-ins and recent scans update as members arrive." },
      { title: "Footfall on the dashboard", description: "Today's footfall sits next to your other key numbers on the overview." },
      { title: "Monthly calendar", description: "Members and staff can see attendance for any month at a glance." },
      { title: "Present today", description: "The members list shows who has already checked in today." },
    ],
    steps: [
      { title: "Connect a device", description: "Link your biometric machine, or record attendance from the dashboard." },
      { title: "Members check in", description: "Each scan is matched to the member automatically." },
      { title: "Review anytime", description: "Check today's footfall or a member's month in seconds." },
    ],
    faqs: [
      { q: "Do I need a biometric machine?", a: "No, but it helps. GymInvite works with popular biometric devices for automatic check-ins." },
    ],
    related: ["biometric-qr", "member-management", "analytics-reports"],
  },
  {
    slug: "biometric-qr",
    access: "biometric",
    name: "Biometric Integration",
    category: "operations",
    icon: Fingerprint,
    summary: "Works with ZKTeco, eSSL, Hikvision, Matrix and Suprema",
    seo: {
      title: "Biometric Attendance Integration for Gyms (ZKTeco, eSSL)",
      description: "Connect fingerprint and face recognition devices from ZKTeco, eSSL, Hikvision, Matrix and Suprema to your gym software via cloud push (ADMS), bridge agent, direct IP or webhook.",
      keywords: ["biometric attendance for gyms", "ZKTeco gym software", "eSSL gym software", "face recognition gym attendance", "fingerprint gym access"],
    },
    hero: {
      eyebrow: "Biometric devices",
      title: "Connect the biometric machine you already have",
      lead: "GymInvite connects to fingerprint and face recognition devices from leading brands, pulls every scan into attendance and keeps device users linked to the right members.",
    },
    shot: { key: "biometric", alt: "GymInvite biometric device settings with connection methods" },
    highlights: [
      { title: "Popular brands", description: "ZKTeco, eSSL, Hikvision, Matrix and Suprema devices are supported." },
      { title: "Four ways to connect", description: "Cloud Push (ADMS), a bridge agent on your PC, direct IP, or webhook/API." },
      { title: "Member linking", description: "Link each member to their user on the machine and sync members to the device." },
      { title: "Sync & offline support", description: "Pull device logs on demand, and catch up automatically when a device reconnects." },
      { title: "Your timezone", description: "Set the device timezone so every scan lands on the right day." },
    ],
    steps: [
      { title: "Add your device", description: "Pick the brand and connection method in Settings." },
      { title: "Link members", description: "Match machine users to members, or sync members to the device." },
      { title: "Scans become attendance", description: "Every check-in appears in live attendance automatically." },
    ],
    faqs: [
      { q: "Which biometric devices work with GymInvite?", a: "Devices from ZKTeco, eSSL, Hikvision, Matrix and Suprema. Connect them via ADMS cloud push, the bridge agent, direct IP or webhook." },
      { q: "What happens if the internet goes down?", a: "The device keeps its logs, and attendance syncs when it reconnects." },
    ],
    related: ["attendance-tracking", "member-management", "mobile-friendly"],
  },
  {
    slug: "mobile-friendly",
    name: "Mobile & Member App",
    category: "operations",
    icon: Smartphone,
    summary: "Works on any phone, installable like an app",
    seo: {
      title: "Gym Management App for Mobile",
      description: "Run your gym from your phone and give members their own app for plans, attendance, workouts and diet. Works on any device and installs to the home screen.",
      keywords: ["gym management app", "gym app for members", "mobile gym software", "gym member app India"],
    },
    hero: {
      eyebrow: "Mobile & member app",
      title: "Your gym in your pocket, and your members' too",
      lead: "The owner dashboard works on any phone, tablet or laptop. Members get their own app with their plan, attendance, workouts, challenges and diet, which installs to the home screen.",
    },
    shot: { key: "mobile", alt: "GymInvite member app on a phone" },
    highlights: [
      { title: "Any device", description: "Responsive dashboards for phones, tablets and desktops." },
      { title: "Installable", description: "Add GymInvite to the home screen and open it like a native app." },
      { title: "Member self-service", description: "Members see their active plan, invoices, attendance calendar and announcements." },
      { title: "Notifications", description: "Push notifications for members who allow them." },
    ],
    steps: [
      { title: "Invite members", description: "They set a password from the invitation email." },
      { title: "Install", description: "Add it to the home screen from the browser." },
    ],
    faqs: [
      { q: "Is there an app on the Play Store or App Store?", a: "GymInvite runs in the browser and installs to the home screen (a progressive web app), so members don't need an app store." },
    ],
    related: ["announcements", "daily-challenges", "workout-library"],
  },
  {
    slug: "white-label-branding",
    access: "branding",
    name: "Gym Branding (White-label)",
    category: "operations",
    icon: Palette,
    summary: "Your logo, colours and subdomain",
    seo: {
      title: "White-label Gym Software with Your Branding",
      description: "Put your gym's name, logo and brand colours on the dashboard and member app, and run it on your own subdomain.",
      keywords: ["white label gym software", "branded gym app", "custom gym app"],
    },
    hero: {
      eyebrow: "Gym branding",
      title: "Your gym's brand, not ours",
      lead: "Add your gym name, logo and colours. Staff and members see your brand across the dashboard and the member app, and Premium gyms get their own subdomain.",
    },
    shot: { key: "branding", alt: "GymInvite gym branding settings with logo and colours" },
    highlights: [
      { title: "Name and logo", description: "Shown in the sidebar, the member app and the browser tab." },
      { title: "Brand colours", description: "Buttons, charts and highlights follow your colours." },
      { title: "Own subdomain", description: "Premium gyms run on their own subdomain, e.g. yourgym.gyminvite.com." },
    ],
    steps: [
      { title: "Upload your logo", description: "In Settings → Gym Branding." },
      { title: "Pick your colours", description: "The whole app updates instantly." },
    ],
    faqs: [
      { q: "Does branding apply to the member app?", a: "Yes. Members see your gym name, logo and colours." },
    ],
    related: ["mobile-friendly", "role-permissions", "invoices-billing"],
  },
  {
    slug: "expense-tracking",
    access: "expenses",
    name: "Expense Tracking",
    category: "operations",
    icon: Wallet,
    summary: "Log gym costs by category and watch spending",
    seo: {
      title: "Gym Expense Tracking",
      description: "Record gym expenses such as equipment, maintenance, marketing, supplements and utilities, and see your spending trend for the last 30 days.",
      keywords: ["gym expense tracker", "gym accounting", "fitness business expenses"],
    },
    hero: {
      eyebrow: "Expenses",
      title: "Know where the money goes",
      lead: "Record every purchase in seconds, grouped by category, and see 30 days of spending on one chart next to your revenue.",
    },
    shot: { key: "expenses", alt: "GymInvite expense tracker with 30-day spending chart" },
    highlights: [
      { title: "Categories", description: "Equipment, maintenance, marketing, supplements, utilities and other." },
      { title: "30-day trend", description: "Daily spending, total and daily average for the last 30 days." },
      { title: "Recent purchases", description: "A running list of what was bought and when." },
    ],
    steps: [
      { title: "Add an expense", description: "Title, amount, date and category." },
      { title: "Review spending", description: "Check the trend and the recent purchases list." },
    ],
    faqs: [
      { q: "Who can see expenses?", a: "Expenses are visible to gym owners and admins only." },
    ],
    related: ["analytics-reports", "payment-tracking", "invoices-billing"],
  },

  // ── Billing & reports ──────────────────────────────────────────────────
  {
    slug: "payment-tracking",
    name: "Membership Plans & Payments",
    category: "billing",
    icon: CreditCard,
    summary: "Plans, payment status and renewals",
    seo: {
      title: "Gym Membership Plans & Payment Tracking",
      description: "Create 1, 3, 6 and 12-month membership plans, track paid, partial and pending payments, and see renewals due and monthly revenue on the dashboard.",
      keywords: ["gym payment tracking", "gym membership plans", "gym fee management", "gym renewal reminders"],
    },
    hero: {
      eyebrow: "Plans & payments",
      title: "Stop chasing fees from memory",
      lead: "Set up your membership plans once, then see exactly who has paid, who has paid part and whose membership is about to run out.",
    },
    shot: { key: "plans", alt: "GymInvite membership plans" },
    highlights: [
      { title: "Flexible plans", description: "Monthly, quarterly, half-yearly and yearly plans at your own prices." },
      { title: "Payment status", description: "Paid, partial and pending status on every member." },
      { title: "Renewals due", description: "Memberships expiring in the next 7 days on the dashboard." },
      { title: "Monthly revenue", description: "Revenue for the month on the owner dashboard." },
    ],
    steps: [
      { title: "Create plans", description: "Name, duration and price." },
      { title: "Assign to members", description: "Start and expiry dates are tracked automatically." },
      { title: "Follow up on dues", description: "Filter pending payments and upcoming expiries." },
    ],
    faqs: [
      { q: "Can I offer different plan lengths?", a: "Yes: 1, 3, 6 and 12-month plans, each at its own price." },
    ],
    related: ["invoices-billing", "member-management", "analytics-reports"],
  },
  {
    slug: "invoices-billing",
    name: "GST Invoices",
    category: "billing",
    icon: FileText,
    summary: "Professional invoices with your GST number",
    seo: {
      title: "Gym Billing Software with GST Invoices",
      description: "Generate professional gym membership invoices with your gym address, phone, GST number and terms, which members can download as PDF from their app.",
      keywords: ["gym billing software", "GST invoice for gym", "gym invoice software India", "membership invoice PDF"],
    },
    hero: {
      eyebrow: "GST invoices",
      title: "Professional GST invoices, without the spreadsheet",
      lead: "Add your gym's address, phone, GST number and terms once. Every membership invoice uses them, and members can download theirs from the app.",
    },
    shot: { key: "invoices", alt: "GymInvite member plan and invoice history" },
    highlights: [
      { title: "Your invoice details", description: "Gym address, phone, GST/tax number and terms & conditions on every invoice." },
      { title: "PDF download", description: "Download any invoice as a clean PDF." },
      { title: "Member self-service", description: "Members see their active plan and full payment history in the app." },
    ],
    steps: [
      { title: "Add invoice details", description: "Settings → Invoice Details." },
      { title: "Download or share", description: "Members download their own invoices anytime." },
    ],
    faqs: [
      { q: "Is the GST number required?", a: "No, it's optional. Add it if your gym is GST-registered and it appears on every invoice." },
    ],
    related: ["payment-tracking", "member-management", "expense-tracking"],
  },
  {
    slug: "analytics-reports",
    name: "Dashboard & Reports",
    category: "billing",
    icon: BarChart3,
    summary: "Members, revenue, footfall and conversion at a glance",
    seo: {
      title: "Gym Analytics Dashboard & Reports",
      description: "One dashboard for members, active members, monthly joins, revenue, renewals due, footfall and pending leads, plus member-join charts, CRM conversion and expense trends.",
      keywords: ["gym analytics", "gym reports", "gym dashboard software", "fitness business KPIs"],
    },
    hero: {
      eyebrow: "Dashboard & reports",
      title: "Your gym's numbers, the moment you log in",
      lead: "Members, revenue, renewals due, today's footfall and pending leads on one screen, with charts that show how the gym is trending.",
    },
    shot: { key: "dashboard", alt: "GymInvite owner dashboard with key numbers and member joins chart" },
    highlights: [
      { title: "Key numbers", description: "Total and active members, joined this month, monthly revenue, expiring in 7 days, today's footfall and pending leads." },
      { title: "Member joins chart", description: "New members and PT members per month, this year." },
      { title: "Sales & costs", description: "CRM conversion rate and lead sources; 30-day expense trend." },
      { title: "Member workout reports", description: "Members get daily, monthly and yearly workout reports." },
    ],
    steps: [
      { title: "Log in", description: "The overview loads with today's numbers." },
      { title: "Drill in", description: "Open members, CRM or expenses for detail." },
    ],
    faqs: [
      { q: "Can I export the data behind a chart?", a: "Every chart has a table view showing the exact numbers." },
    ],
    related: ["crm-leads", "expense-tracking", "payment-tracking"],
  },

  // ── Member fitness app ─────────────────────────────────────────────────
  {
    slug: "workout-library",
    name: "Workout Library",
    category: "fitness",
    icon: PlayCircle,
    summary: "Exercise library organised by muscle group",
    seo: {
      title: "Gym Workout Library for Members",
      description: "Give members an exercise library organised by category and muscle group, with exercise videos, inside the GymInvite member app.",
      keywords: ["gym workout library", "exercise library app", "gym exercise videos"],
    },
    hero: {
      eyebrow: "Workout library",
      title: "An exercise library your members actually open",
      lead: "Members browse exercises by category and muscle group, watch how they're done and add them to their workouts.",
    },
    shot: { key: "workout-library", alt: "GymInvite workout library by category" },
    highlights: [
      { title: "Organised by category", description: "Exercises grouped by muscle group and category." },
      { title: "Exercise videos", description: "Watch how each exercise is performed." },
      { title: "Built into the member app", description: "No separate app to install." },
    ],
    steps: [
      { title: "Browse", description: "Members pick a category." },
      { title: "Watch & train", description: "Open an exercise and follow along." },
    ],
    faqs: [
      { q: "Can trainers create workouts too?", a: "Yes. Trainers create workout plans for PT members, and members can build their own custom workouts." },
    ],
    related: ["workout-plans", "workout-timing", "daily-challenges"],
  },
  {
    slug: "workout-plans",
    name: "Workout Plans",
    category: "fitness",
    icon: ClipboardList,
    summary: "Custom workouts and trainer-made plans",
    seo: {
      title: "Workout Plan Software for Gyms & Trainers",
      description: "Members build custom workouts and trainers create workout plans for PT clients, all inside the gym's member app.",
      keywords: ["workout plan software", "gym workout planner", "trainer workout plans"],
    },
    hero: {
      eyebrow: "Workout plans",
      title: "A plan for every session",
      lead: "Members build their own day-wise workouts, and personal trainers create plans for their clients, so nobody walks in without a plan.",
    },
    shot: { key: "workouts", alt: "GymInvite member workouts with a custom workout" },
    highlights: [
      { title: "Custom workouts", description: "Members create and save their own workouts." },
      { title: "Trainer plans", description: "PT trainers create workout plans for their clients." },
      { title: "Day-wise view", description: "See what's planned for each day." },
    ],
    steps: [
      { title: "Create a workout", description: "Choose exercises and save." },
      { title: "Train", description: "Start the workout and log it." },
    ],
    faqs: [
      { q: "Do members need a trainer to use workouts?", a: "No. Any member can build custom workouts; PT members also get plans from their trainer." },
    ],
    related: ["workout-library", "workout-timing", "pt-management"],
  },
  {
    slug: "workout-timing",
    name: "Workout Logging & Timer",
    category: "fitness",
    icon: Timer,
    summary: "Time sessions and see weekly training trends",
    seo: {
      title: "Workout Timer & Training Logs for Gym Members",
      description: "Members time and log their workouts, and see total training time, gym time versus workout time and muscle-group trends compared with last week.",
      keywords: ["workout timer app", "workout log", "gym training tracker"],
    },
    hero: {
      eyebrow: "Workout logging",
      title: "Every session timed and logged",
      lead: "Members start a timer when they train. GymInvite logs the session and shows how training time and muscle groups compare with last week.",
    },
    shot: { key: "member-app", alt: "GymInvite member weekly overview of gym and workout time" },
    highlights: [
      { title: "Built-in timer", description: "Start and finish a workout with one tap." },
      { title: "Weekly overview", description: "Gym time versus workout time for the last 7 days." },
      { title: "Muscle-group trends", description: "Minutes per muscle group compared with last week." },
      { title: "Workout reports", description: "Daily, monthly and yearly reports to download." },
    ],
    steps: [
      { title: "Start the timer", description: "Pick a workout and begin." },
      { title: "Review the week", description: "See trends on the member overview." },
    ],
    faqs: [
      { q: "Where do members see their history?", a: "In Workout Reports, as daily, monthly or yearly reports." },
    ],
    related: ["workout-plans", "daily-challenges", "analytics-reports"],
  },
  {
    slug: "daily-challenges",
    name: "Challenges, XP & Streaks",
    category: "fitness",
    icon: Trophy,
    summary: "Keep members coming back with XP and streaks",
    seo: {
      title: "Gym Member Challenges, Streaks & Rewards",
      description: "Keep members motivated with challenges that earn XP, levels and daily streaks inside the gym's member app.",
      keywords: ["gym member engagement", "fitness challenges app", "gym gamification", "member retention gym"],
    },
    hero: {
      eyebrow: "Challenges",
      title: "Make showing up a habit",
      lead: "Members complete challenges to earn XP, level up and keep their daily streak alive, a simple reason to come back tomorrow.",
    },
    shot: { key: "challenges", alt: "GymInvite member challenges with XP level and daily streak" },
    highlights: [
      { title: "Challenges", description: "Tasks members complete to earn XP." },
      { title: "Levels", description: "XP adds up to levels, with progress to the next one." },
      { title: "Daily streaks", description: "Consecutive active days tracked and shown." },
    ],
    steps: [
      { title: "Complete a challenge", description: "Members tick off tasks in the app." },
      { title: "Level up", description: "XP and streaks update instantly." },
    ],
    faqs: [
      { q: "Why do challenges help?", a: "Small daily goals and visible streaks give members a reason to return, which helps renewals." },
    ],
    related: ["workout-timing", "mobile-friendly", "announcements"],
  },
  {
    slug: "bmi-macro-reports",
    access: "health",
    name: "BMI & Health Reports",
    category: "fitness",
    icon: HeartPulse,
    summary: "BMI, body fat, calories and macros",
    seo: {
      title: "BMI, Calorie & Macro Calculator for Gyms",
      description: "BMI with WHO categories, body fat estimate, ideal weight range, BMR and daily calories with macro split, BMI report uploads and PDF health reports for members.",
      keywords: ["BMI calculator for gyms", "calorie calculator", "macro calculator", "gym health report"],
    },
    hero: {
      eyebrow: "BMI & health",
      title: "Health reports your members can take home",
      lead: "Calculate BMI, body fat and daily calories with a macro split, keep a history of BMI reports, and download a clean PDF for the member.",
    },
    shot: { key: "bmi", alt: "GymInvite BMI and health report" },
    highlights: [
      { title: "BMI with categories", description: "From severe thinness to obese class III, with the ideal weight range." },
      { title: "Body fat estimate", description: "Estimated body fat percentage." },
      { title: "Calories & macros", description: "BMR, daily calories by activity level and a protein/carbs/fat split." },
      { title: "Report history", description: "Upload BMI reports (PDF, CSV, Excel or image) and keep the history." },
      { title: "PDF export", description: "Download BMI and calorie reports as PDF." },
      { title: "Water reminder", description: "Members set water reminders from every 15 minutes to every 5 hours." },
    ],
    steps: [
      { title: "Enter measurements", description: "Height, weight, age and activity." },
      { title: "Get the report", description: "BMI, calories and macros in one view." },
      { title: "Share", description: "Download the PDF." },
    ],
    faqs: [
      { q: "Can members upload reports from a body analyser?", a: "Yes. Upload BMI reports as PDF, CSV, Excel or image and keep the history." },
    ],
    related: ["ai-diet-generation", "pt-management", "workout-plans"],
  },
  {
    slug: "ai-diet-generation",
    access: "health",
    name: "AI Diet Plans",
    category: "fitness",
    icon: Salad,
    summary: "Personal diet plans generated by AI",
    seo: {
      title: "AI Diet Plan Generator for Gym Members",
      description: "Generate personalised diet plans with AI from a member's BMI report or goals, with a full-day meal schedule, foods to avoid and recommendations.",
      keywords: ["AI diet plan", "diet plan generator for gyms", "gym nutrition software", "AI nutrition plan"],
    },
    hero: {
      eyebrow: "AI diet plans",
      title: "A personal diet plan in seconds",
      lead: "GymInvite uses AI to build a diet plan from the member's BMI report or goals: meals from morning snack to bedtime, foods to avoid and practical recommendations.",
    },
    shot: { key: "diet", alt: "GymInvite AI diet plan with meal schedule" },
    highlights: [
      { title: "Personalised", description: "Generated from the member's BMI report or age, height, weight and goal." },
      { title: "Full-day schedule", description: "Morning snack, breakfast, lunch, evening snack, pre- and post-workout, dinner and bedtime." },
      { title: "Foods to avoid", description: "Clear guidance alongside general recommendations." },
      { title: "Free & premium", description: "A normal diet plan is free; AI plans use AI credits." },
      { title: "Trainer plans too", description: "Trainers can write diet plans manually for PT clients." },
    ],
    steps: [
      { title: "Add a BMI report or goal", description: "The AI uses the member's details." },
      { title: "Generate", description: "The plan appears in the member app." },
    ],
    faqs: [
      { q: "How are AI diet plans paid for?", a: "AI plans use AI credits, which can be purchased in the app. A normal diet plan is free." },
    ],
    related: ["bmi-macro-reports", "pt-management", "workout-plans"],
  },
];

export const getFeature = (slug: string | undefined) => FEATURES.find((f) => f.slug === slug);
export const featuresByCategory = (id: FeatureCategoryId) => FEATURES.filter((f) => f.category === id);
