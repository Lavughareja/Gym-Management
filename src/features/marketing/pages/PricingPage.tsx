import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import { breadcrumbLd, faqLd, softwareLd } from "../content/structuredData";
import { Breadcrumbs, ButtonLink, CheckList, Container, CtaBanner, FaqList, Section, SectionHeading } from "../components/ui";
import { SITE } from "../content/site";
import { Check, Minus } from "lucide-react";
import { SUBSCRIPTION_PLANS, formatPlanPrice, CORE_FEATURES, FEATURE_INFO, planIncludes, PRICE_SUFFIX } from "@/config/plans";
import type { Feature } from "@/config/plans";

const Included = () => (
  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 text-white" aria-label="Included">
    <Check size={14} strokeWidth={3} />
  </span>
);

const NotIncluded = () => (
  <span className="inline-flex h-6 w-6 items-center justify-center text-slate-300" aria-label="Not included">
    <Minus size={16} />
  </span>
);

const PRICING_FAQS = [
  { q: "Is there a free trial?", a: `Yes. Every new gym gets a ${SITE.trialDays}-day free trial. No credit card is needed to start.` },
  { q: "How is GymInvite billed?", a: "Plans are billed yearly in Indian rupees and paid securely online with Razorpay." },
  { q: "Can I change my plan later?", a: "Yes. Owners on Standard can upgrade to Premium anytime from Settings → Subscription Plan." },
  { q: "What are AI credits?", a: "AI diet plans use AI credits, which you can buy inside the app when you need them. Normal diet plans are free." },
  { q: "Which plan do I need for biometric devices?", a: "Biometric device integration is included in the Premium plan." },
];

const PricingPage = () => {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Pricing", path: "/pricing" },
  ];
  const prices = SUBSCRIPTION_PLANS.map((p) => p.price);

  return (
    <>
      <Seo
        title="Pricing – Gym Management Software Plans in ₹"
        description={`GymInvite pricing: gym management software from ${formatPlanPrice(Math.min(...prices))} per year. Standard and Premium plans with a ${SITE.trialDays}-day free trial.`}
        path="/pricing"
        keywords={["gym software pricing", "gym management software price India", "gym software cost"]}
        jsonLd={[breadcrumbLd(crumbs), faqLd(PRICING_FAQS), softwareLd(Math.min(...prices), Math.max(...prices))]}
      />

      <section className="bg-white pb-20 pt-10 sm:pt-14">
        <Container>
          <Breadcrumbs items={crumbs} />
          <SectionHeading
            as="h1"
            eyebrow="Pricing"
            title="Simple pricing for every size of gym"
            lead={`Start with a ${SITE.trialDays}-day free trial, then pay once a year in ₹.`}
          />

          <div className="mx-auto grid max-w-[900px] gap-6 md:grid-cols-2">
            {SUBSCRIPTION_PLANS.map((p) => (
              <div
                key={p.id}
                className={`relative flex flex-col rounded-2xl border bg-white p-7 ${
                  p.popular ? "border-[color:var(--primary)] shadow-[0_0_0_1px_var(--primary),0_24px_48px_-24px_rgba(79,70,229,0.4)]" : "border-slate-200"
                }`}
              >
                {p.popular && (
                  <span className="absolute -top-3 left-7 rounded-full bg-[color:var(--primary)] px-3 py-0.5 text-[12px] font-semibold text-white">Most popular</span>
                )}
                <h2 className="text-[18px] font-semibold text-[#0b1020]">{p.name}</h2>
                <p className="mt-1 min-h-[40px] text-[14px] text-slate-500">{p.tagline}</p>
                <p className="mt-6 flex items-baseline gap-1">
                  <span className="text-[38px] font-bold tracking-[-0.03em] text-[#0b1020]">{formatPlanPrice(p.price)}</span>
                  <span className="text-[14px] text-slate-500">{PRICE_SUFFIX}</span>
                </p>
                <ButtonLink to="/owner-onboarding" variant={p.popular ? "primary" : "secondary"} className="mt-6 w-full">
                  Start free trial
                </ButtonLink>
                <div className="mt-7 border-t border-slate-100 pt-6">
                  <CheckList items={p.features} />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-[13.5px] text-slate-500">
            Prices in Indian rupees (INR), billed yearly. Need something custom?{" "}
            <Link to="/contact" className="font-medium text-[color:var(--primary)]">
              Talk to us
            </Link>
            .
          </p>
        </Container>
      </section>

      {/* ── Plan comparison (same rules the app and backend enforce) ─── */}
      <Section tone="soft">
        <SectionHeading eyebrow="Compare plans" title="What's included in each plan" lead="Every plan includes the core of the gym. Higher plans add the modules below." />
        <div className="mx-auto max-w-[900px] overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[560px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200">
                <th scope="col" className="px-6 py-5 text-[13px] font-semibold uppercase tracking-[0.06em] text-slate-400">
                  Feature
                </th>
                {SUBSCRIPTION_PLANS.map((p) => (
                  <th key={p.id} scope="col" className={`px-4 py-5 text-center ${p.popular ? "bg-indigo-50/60" : ""}`}>
                    <span className="block text-[15px] font-bold text-[#0b1020]">{p.name}</span>
                    <span className="block text-[13px] font-medium text-slate-500">{formatPlanPrice(p.price)}{PRICE_SUFFIX}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CORE_FEATURES.map((label) => (
                <tr key={label} className="border-b border-slate-100">
                  <th scope="row" className="px-6 py-3.5 text-[14.5px] font-medium text-[#334155]">
                    {label}
                  </th>
                  {SUBSCRIPTION_PLANS.map((p) => (
                    <td key={p.id} className={`px-4 py-3.5 text-center ${p.popular ? "bg-indigo-50/60" : ""}`}>
                      <Included />
                    </td>
                  ))}
                </tr>
              ))}
              {(Object.keys(FEATURE_INFO) as Feature[]).map((f) => (
                <tr key={f} className="border-b border-slate-100 last:border-b-0">
                  <th scope="row" className="px-6 py-3.5 text-[14.5px] font-medium text-[#334155]">
                    {FEATURE_INFO[f].label}
                    <span className="mt-0.5 block text-[12.5px] font-normal text-slate-500">{FEATURE_INFO[f].description}</span>
                  </th>
                  {SUBSCRIPTION_PLANS.map((p) => (
                    <td key={p.id} className={`px-4 py-3.5 text-center ${p.popular ? "bg-indigo-50/60" : ""}`}>
                      {planIncludes(p.id, f) ? <Included /> : <NotIncluded />}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="FAQ" title="Pricing questions" />
        <FaqList faqs={PRICING_FAQS} />
      </Section>

      <CtaBanner />
    </>
  );
};

export default PricingPage;
