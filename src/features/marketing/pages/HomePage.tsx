import { Link } from "react-router-dom";
import {
  ArrowRight, Building2, Dumbbell, Store, UserRound, UserPlus, Upload, Rocket, Check, Sparkles,
  Fingerprint, FileText, Target, BellRing,
} from "lucide-react";
import Seo from "../components/Seo";
import { organizationLd, softwareLd, faqLd } from "../content/structuredData";
import { ButtonLink, CheckList, Container, CtaBanner, FaqList, GradientText, IconTile, ProductShot, Section, SectionHeading } from "../components/ui";
import { FEATURES, FEATURE_CATEGORIES, featuresByCategory } from "../content/features";
import type { FeatureCategoryId, ShotKey } from "../content/features";
import { TONES } from "../content/theme";
import { SITE, CORE_KEYWORDS } from "../content/site";
import { INTEGRATIONS } from "../content/integrations";
import { SUBSCRIPTION_PLANS, formatPlanPrice, PRICE_SUFFIX } from "@/config/plans";
import { usePublicFaqs } from "../hooks/usePublicFaqs";

const AUDIENCE = [
  { icon: Dumbbell, label: "Independent gyms", tone: TONES.members },
  { icon: Store, label: "Fitness studios", tone: TONES.operations },
  { icon: UserRound, label: "Personal trainers", tone: TONES.fitness },
  { icon: Building2, label: "Gym chains", tone: TONES.billing },
];

/** Floating "activity" chips around the hero screenshot — labels only, no invented numbers. */
const HERO_CHIPS = [
  { icon: Fingerprint, title: "Check-in recorded", sub: "Biometric scan", tone: TONES.operations, pos: "left-[-36px] top-[18%]" },
  { icon: FileText, title: "GST invoice ready", sub: "Membership renewal", tone: TONES.billing, pos: "right-[-40px] top-[12%]" },
  { icon: Target, title: "New lead", sub: "Source: Instagram", tone: TONES.members, pos: "left-[-28px] bottom-[16%]" },
  { icon: BellRing, title: "Renewal due", sub: "Expires in 7 days", tone: TONES.fitness, pos: "right-[-32px] bottom-[22%]" },
];

const SPOTLIGHTS: {
  area: FeatureCategoryId;
  eyebrow: string;
  title: string;
  lead: string;
  points: string[];
  link: { to: string; label: string };
  shot: ShotKey;
  alt: string;
  phone?: boolean;
}[] = [
  {
    area: "members",
    eyebrow: "Members & renewals",
    title: "Know who's active, who's expired and who's due",
    lead: "Every member's plan, payment status and attendance on one screen. Import your existing members straight from Excel.",
    points: ["Active, expired and expiring-soon at a glance", "CSV import with a ready-made template", "Trial members you can convert in one click", "Automatic birthday wishes"],
    link: { to: "/features/member-management", label: "member management" },
    shot: "members",
    alt: "GymInvite gym member management list",
  },
  {
    area: "operations",
    eyebrow: "Attendance & biometrics",
    title: "Connect your biometric machine, skip the register",
    lead: "Works with ZKTeco, eSSL, Hikvision, Matrix and Suprema fingerprint and face devices. Every scan lands in live attendance.",
    points: ["Live check-ins and today's footfall", "Cloud push (ADMS), bridge agent, direct IP or webhook", "Members linked to device users automatically", "Monthly attendance calendar for every member"],
    link: { to: "/features/biometric-qr", label: "biometric integration" },
    shot: "attendance",
    alt: "GymInvite live gym attendance from biometric devices",
  },
  {
    area: "billing",
    eyebrow: "Billing & GST",
    title: "Plans, payments and GST invoices in order",
    lead: "Create 1, 3, 6 and 12-month plans, track paid and pending fees, and give members professional invoices with your GST number.",
    points: ["Paid, partial and pending status per member", "Renewals due in the next 7 days", "GST invoices with your address and terms", "Members download invoices themselves"],
    link: { to: "/features/invoices-billing", label: "billing & GST invoices" },
    shot: "invoices",
    alt: "GymInvite gym billing with GST invoices",
  },
  {
    area: "fitness",
    eyebrow: "Member app",
    title: "An app your members will actually open",
    lead: "Members see their plan and invoices, log workouts with a timer, earn XP and streaks, check BMI and get AI diet plans, all with your gym's branding.",
    points: ["Workouts, exercise library and timer", "Challenges with XP, levels and streaks", "BMI, calories and AI diet plans", "Installs to the home screen like an app"],
    link: { to: "/features/mobile-friendly", label: "the member app" },
    shot: "mobile",
    alt: "GymInvite member fitness app on a phone",
    phone: true,
  },
  {
    area: "members",
    eyebrow: "Leads & sales",
    title: "A gym CRM that follows up for you",
    lead: "Capture every enquiry with its source, move it through your pipeline and convert it to a member without retyping a thing.",
    points: ["Sources: walk-in, Instagram, Facebook, WhatsApp, referral…", "Scheduled follow-ups and today's list", "One-click lead-to-member conversion", "Conversion rate by source"],
    link: { to: "/features/crm-leads", label: "the gym CRM" },
    shot: "crm",
    alt: "GymInvite gym CRM dashboard with lead sources",
  },
];

const STEPS = [
  { icon: UserPlus, title: "Create your gym", description: `Sign up with your gym name, email and phone. Your ${SITE.trialDays}-day free trial starts right away.`, tone: TONES.members },
  { icon: Upload, title: "Add members and plans", description: "Import members from a CSV, create your membership plans and invite your trainers and managers.", tone: TONES.operations },
  { icon: Rocket, title: "Go live", description: "Connect your biometric device, add your branding and invite members to their app.", tone: TONES.fitness },
];

const HomePage = () => {
  const faqs = usePublicFaqs();
  const prices = SUBSCRIPTION_PLANS.map((p) => p.price);
  const brands = INTEGRATIONS.filter((i) => i.category === "Biometric devices").map((i) => i.name);
  const facts = [
    { value: `${FEATURES.length}`, label: "features in one dashboard" },
    { value: `${brands.length}`, label: "biometric brands supported" },
    { value: "4", label: "roles: owner, manager, trainer, member" },
    { value: `${SITE.trialDays} days`, label: "free trial, no card needed" },
  ];

  return (
    <>
      <Seo
        title="GymInvite – Gym Management Software for Gyms & Fitness Studios"
        description={SITE.description}
        path="/"
        keywords={CORE_KEYWORDS}
        jsonLd={[organizationLd(), softwareLd(Math.min(...prices), Math.max(...prices)), faqLd(faqs)]}
      />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-white pb-20 pt-14 sm:pt-20">
        {/* colourful mesh background */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-indigo-300/40 blur-[110px]" />
          <div className="absolute -right-32 top-[-60px] h-[460px] w-[460px] rounded-full bg-fuchsia-300/35 blur-[110px]" />
          <div className="absolute left-1/2 top-[380px] h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-teal-200/40 blur-[120px]" />
          <div className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(rgba(99,102,241,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.08)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]" />
        </div>

        <Container className="relative text-center">
          <Link
            to="/features/ai-diet-generation"
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-200/70 bg-white/80 py-1.5 pl-1.5 pr-4 text-[13px] font-medium text-[#334155] no-underline shadow-[0_2px_10px_-4px_rgba(99,102,241,0.35)] backdrop-blur hover:border-indigo-300"
          >
            <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-2.5 py-0.5 text-[12px] font-semibold text-white">
              <Sparkles size={12} /> AI
            </span>
            AI diet plans for your members <ArrowRight size={14} className="text-indigo-500" />
          </Link>

          <h1 className="mx-auto max-w-[920px] text-[42px] font-extrabold leading-[1.04] tracking-[-0.04em] text-[#0b1020] sm:text-[64px]">
            Run your entire gym from <GradientText>one dashboard</GradientText>
          </h1>
          <p className="mx-auto mt-6 max-w-[680px] text-[18px] leading-relaxed text-[#475569]">
            {SITE.name} is gym management software for members, memberships, biometric attendance, GST invoices, leads, trainers and
            personal training, plus a fitness app for your members.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink to="/owner-onboarding" size="lg" arrow>
              Start free trial
            </ButtonLink>
            <ButtonLink to="/contact" variant="secondary" size="lg">
              Book a demo
            </ButtonLink>
          </div>
          <ul className="mt-6 flex list-none flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13.5px] text-[#64748b]">
            {[`${SITE.trialDays}-day free trial`, "No credit card required", "GST-ready invoices", "Works with ZKTeco & eSSL"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-white">
                  <Check size={10} strokeWidth={3.5} />
                </span>
                {t}
              </li>
            ))}
          </ul>

          {/* Product shot with glow + floating activity chips */}
          <div className="relative mx-auto mt-16 max-w-[1100px]">
            <div aria-hidden="true" className="absolute -inset-4 rounded-[28px] bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-teal-400 opacity-30 blur-2xl" />
            <div className="relative rounded-[18px] bg-gradient-to-br from-indigo-200 via-white to-fuchsia-200 p-[3px]">
              <ProductShot shot="dashboard" alt="GymInvite gym management dashboard with members, revenue and attendance" priority className="!rounded-[15px] !border-0" />
            </div>
            {HERO_CHIPS.map((c) => (
              <div
                key={c.title}
                aria-hidden="true"
                className={`absolute hidden items-center gap-3 rounded-2xl border border-white/80 bg-white/90 py-2.5 pl-2.5 pr-4 text-left shadow-[0_18px_40px_-16px_rgba(15,23,42,0.35)] backdrop-blur lg:flex ${c.pos}`}
              >
                <IconTile icon={c.icon} tone={c.tone} solid size={36} />
                <span>
                  <span className="block text-[13px] font-semibold text-[#0b1020]">{c.title}</span>
                  <span className="block text-[12px] text-slate-500">{c.sub}</span>
                </span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Built for ────────────────────────────────────────────────── */}
      <section className="bg-white pb-6">
        <Container className="flex flex-col items-center gap-5 sm:flex-row sm:justify-center sm:gap-10">
          <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-slate-400">Built for</p>
          <ul className="flex list-none flex-wrap items-center justify-center gap-3">
            {AUDIENCE.map((a) => (
              <li key={a.label} className="flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1.5 pl-1.5 pr-4 text-[14.5px] font-semibold text-[#334155]">
                <IconTile icon={a.icon} tone={a.tone} size={30} />
                {a.label}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ── Facts band ───────────────────────────────────────────────── */}
      <section className="bg-white py-14">
        <Container>
          <dl className="relative grid overflow-hidden rounded-[24px] bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 px-6 py-10 text-white shadow-[0_30px_60px_-30px_rgba(124,58,237,0.6)] sm:grid-cols-2 lg:grid-cols-4">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:22px_22px]" />
            {facts.map((f, i) => (
              <div key={f.label} className={`relative flex flex-col-reverse px-4 py-3 text-center ${i > 0 ? "lg:border-l lg:border-white/20" : ""}`}>
                <dt className="mt-2 text-[14px] text-indigo-100">{f.label}</dt>
                <dd className="text-[40px] font-extrabold leading-none tracking-[-0.03em]">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* ── Everything in one place ──────────────────────────────────── */}
      <Section id="features" tone="soft">
        <SectionHeading
          eyebrow="All-in-one gym software"
          title={<>Everything your gym needs, <GradientText>nothing it doesn't</GradientText></>}
          lead="One login for the front desk, trainers, managers and owners, and an app for your members. No spreadsheets, registers or separate tools."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURE_CATEGORIES.map((cat) => {
            const t = TONES[cat.id];
            return (
              <div key={cat.id} className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-[0_20px_40px_-20px_rgba(15,23,42,0.25)]">
                <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1.5 ${t.gradient}`} />
                <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-[0.12] blur-2xl" style={{ background: t.hex }} />
                <IconTile icon={featuresByCategory(cat.id)[0].icon} tone={t} solid size={44} />
                <h3 className="mt-5 text-[17px] font-bold text-[#0b1020]">{cat.name}</h3>
                <p className="mt-1 text-[13.5px] text-slate-500">{cat.description}</p>
                <ul className="mt-5 flex list-none flex-col gap-0.5">
                  {featuresByCategory(cat.id).map((f) => (
                    <li key={f.slug}>
                      <Link
                        to={`/features/${f.slug}`}
                        className="group/link -mx-2 flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-[14px] text-[#334155] no-underline hover:bg-slate-50 hover:text-[#0b1020]"
                      >
                        <f.icon size={16} className={`shrink-0 ${t.text}`} />
                        <span className="flex-1">{f.name}</span>
                        <ArrowRight size={14} className="text-slate-300 opacity-0 transition-opacity group-hover/link:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Section>

      {/* ── Spotlights ───────────────────────────────────────────────── */}
      <section className="bg-white py-20 sm:py-28">
        <Container className="flex flex-col gap-24 sm:gap-32">
          {SPOTLIGHTS.map((s, i) => {
            const t = TONES[s.area];
            return (
              <div key={s.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <span className={`inline-flex items-center gap-2 rounded-full ${t.soft} px-3 py-1 text-[12.5px] font-semibold uppercase tracking-[0.06em] ${t.text}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${t.gradient}`} />
                    {s.eyebrow}
                  </span>
                  <h2 className="mt-4 text-[28px] font-bold leading-tight tracking-[-0.025em] text-[#0b1020] sm:text-[36px]">{s.title}</h2>
                  <p className="mt-4 text-[16.5px] leading-relaxed text-[#475569]">{s.lead}</p>
                  <div className="mt-6">
                    <CheckList items={s.points} tone={t} />
                  </div>
                  <Link
                    to={s.link.to}
                    className={`mt-7 inline-flex items-center gap-1.5 text-[15px] font-semibold no-underline transition-[gap] hover:gap-2.5 ${t.text}`}
                  >
                    Explore {s.link.label} <ArrowRight size={16} />
                  </Link>
                </div>
                <div className={`relative ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div aria-hidden="true" className="absolute -inset-6 rounded-[36px] opacity-25 blur-2xl" style={{ background: `radial-gradient(closest-side, ${t.hex}, transparent)` }} />
                  <div className="relative">
                    {s.phone ? <ProductShot shot={s.shot} alt={s.alt} variant="phone" /> : <ProductShot shot={s.shot} alt={s.alt} />}
                  </div>
                </div>
              </div>
            );
          })}
        </Container>
      </section>

      {/* ── How it works ─────────────────────────────────────────────── */}
      <Section tone="soft">
        <SectionHeading eyebrow="Getting started" title={<>Up and running <GradientText>in an afternoon</GradientText></>} lead="No installation and no hardware to buy. If you already have a biometric machine, keep it." />
        <ol className="grid list-none gap-5 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-7">
              <span aria-hidden="true" className={`absolute right-5 top-3 bg-clip-text text-[64px] font-extrabold leading-none text-transparent opacity-25 ${s.tone.gradient}`}>
                {i + 1}
              </span>
              <IconTile icon={s.icon} tone={s.tone} solid size={48} />
              <h3 className="mt-5 text-[17px] font-bold text-[#0b1020]">{s.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#475569]">{s.description}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* ── Works with ───────────────────────────────────────────────── */}
      <section className="bg-white py-16">
        <Container className="text-center">
          <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-slate-400">Works with the biometric devices gyms already use</p>
          <ul className="mx-auto mt-6 flex max-w-[860px] list-none flex-wrap items-center justify-center gap-3">
            {[...brands, "Razorpay"].map((b, i) => {
              const t = [TONES.members, TONES.operations, TONES.fitness, TONES.billing][i % 4];
              return (
                <li key={b} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-[15px] font-semibold text-[#334155] shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                  <span className={`h-2 w-2 rounded-full ${t.gradient}`} />
                  {b}
                </li>
              );
            })}
          </ul>
          <Link to="/integrations" className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-semibold text-indigo-600 no-underline">
            See all integrations <ArrowRight size={15} />
          </Link>
        </Container>
      </section>

      {/* ── Pricing teaser ───────────────────────────────────────────── */}
      <Section id="pricing" tone="soft">
        <SectionHeading eyebrow="Pricing" title={<>Simple yearly pricing in <GradientText>₹</GradientText></>} lead={`Every plan starts with a ${SITE.trialDays}-day free trial. Pay once a year and upgrade to Premium whenever you need it.`} />
        <div className="mx-auto grid max-w-[880px] gap-5 sm:grid-cols-2">
          {SUBSCRIPTION_PLANS.map((p) => {
            const card = (
              <div className="relative flex h-full flex-col rounded-[15px] bg-white p-6">
                {p.popular && (
                  <span className="absolute -top-3 left-6 rounded-full bg-gradient-to-r from-indigo-600 to-fuchsia-600 px-2.5 py-0.5 text-[11.5px] font-semibold text-white shadow">
                    Most popular
                  </span>
                )}
                <h3 className="text-[16px] font-bold text-[#0b1020]">{p.name}</h3>
                <p className="mt-1 text-[13.5px] text-slate-500">{p.tagline}</p>
                <p className="mt-5 flex items-baseline gap-1">
                  <span className="text-[32px] font-extrabold tracking-[-0.02em] text-[#0b1020]">{formatPlanPrice(p.price)}</span>
                  <span className="text-[14px] text-slate-500">{PRICE_SUFFIX}</span>
                </p>
                <p className="mt-3 text-[13.5px] text-[#334155]">{p.highlight}</p>
              </div>
            );
            return p.popular ? (
              <div key={p.id} className="rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 p-[2px] shadow-[0_24px_48px_-24px_rgba(124,58,237,0.6)]">
                {card}
              </div>
            ) : (
              <div key={p.id} className="rounded-2xl border border-slate-200 bg-white">
                {card}
              </div>
            );
          })}
        </div>
        <div className="mt-10 text-center">
          <ButtonLink to="/pricing" variant="secondary" arrow>
            Compare plans
          </ButtonLink>
        </div>
      </Section>

      {/* ── FAQ ──────────────────────────────────────────────────────── */}
      <Section id="faq">
        <SectionHeading eyebrow="FAQ" title="Questions gym owners ask us" />
        <FaqList faqs={faqs} />
      </Section>

      <CtaBanner />
    </>
  );
};

export default HomePage;
