import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, Check, Crown } from "lucide-react";
import Seo from "../components/Seo";
import { breadcrumbLd, faqLd, softwareLd } from "../content/structuredData";
import { Breadcrumbs, ButtonLink, Container, CtaBanner, Eyebrow, FaqList, IconTile, ProductShot, Section, SectionHeading } from "../components/ui";
import { FEATURE_CATEGORIES, getFeature } from "../content/features";
import { TONES } from "../content/theme";
import { SITE } from "../content/site";
import { SUBSCRIPTION_PLANS, FEATURE_MIN_PLAN, PLAN_ORDER, planName } from "@/config/plans";

/** Template for every /features/:slug page — content comes from content/features.ts. */
const FeaturePage = () => {
  const { slug } = useParams<{ slug: string }>();
  const feature = getFeature(slug);
  if (!feature) return <Navigate to="/404" replace />;

  const category = FEATURE_CATEGORIES.find((c) => c.id === feature.category);
  const related = feature.related.map(getFeature).filter((f): f is NonNullable<typeof f> => Boolean(f));
  const path = `/features/${feature.slug}`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Features", path: "/features" },
    { name: feature.name, path },
  ];
  const prices = SUBSCRIPTION_PLANS.map((p) => p.price);

  return (
    <>
      <Seo
        title={feature.seo.title}
        description={feature.seo.description}
        path={path}
        keywords={feature.seo.keywords}
        image={`/product/${feature.shot.key}.png`}
        jsonLd={[breadcrumbLd(crumbs), faqLd(feature.faqs), softwareLd(Math.min(...prices), Math.max(...prices))]}
      />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-white pb-16 pt-10 sm:pt-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[480px] [background:radial-gradient(700px_circle_at_15%_-10%,rgba(79,70,229,0.10),transparent_65%)]"
        />
        <Container className="relative">
          <Breadcrumbs items={crumbs} />
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <IconTile icon={feature.icon} tone={TONES[feature.category]} solid size={48} />
                <Eyebrow>{feature.hero.eyebrow}</Eyebrow>
              </div>
              <h1 className="text-[36px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0b1020] sm:text-[48px]">{feature.hero.title}</h1>
              <p className="mt-5 text-[17.5px] leading-relaxed text-[#475569]">{feature.hero.lead}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink to="/owner-onboarding" size="lg" arrow>
                  Start free trial
                </ButtonLink>
                <ButtonLink to="/contact" variant="secondary" size="lg">
                  Book a demo
                </ButtonLink>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13.5px] text-slate-500">
                {feature.access && FEATURE_MIN_PLAN[feature.access] !== PLAN_ORDER[0] ? (
                  <Link
                    to="/pricing"
                    className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 font-semibold text-amber-700 no-underline hover:bg-amber-100"
                  >
                    <Crown size={14} /> {planName(FEATURE_MIN_PLAN[feature.access])} plan
                  </Link>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-semibold text-emerald-700">
                    <Check size={14} strokeWidth={3} /> Included in every plan
                  </span>
                )}
                <span>
                  {SITE.trialDays}-day free trial · No credit card required
                </span>
              </div>
            </div>
            <div>
              {feature.shot.key === "mobile" ? (
                <ProductShot shot={feature.shot.key} alt={feature.shot.alt} variant="phone" priority />
              ) : (
                <ProductShot shot={feature.shot.key} alt={feature.shot.alt} priority />
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* ── Highlights ───────────────────────────────────────────────── */}
      <Section tone="soft">
        <SectionHeading eyebrow={feature.name} title={`What you get with ${feature.name}`} lead={feature.seo.description} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {feature.highlights.map((h) => (
            <div key={h.title} className="rounded-2xl border border-slate-200 bg-white p-6">
              <span className={`flex h-8 w-8 items-center justify-center rounded-full text-white ${TONES[feature.category].gradient}`}>
                <Check size={16} strokeWidth={3} />
              </span>
              <h3 className="mt-4 text-[16.5px] font-semibold text-[#0b1020]">{h.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#475569]">{h.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── How it works ─────────────────────────────────────────────── */}
      <Section>
        <SectionHeading eyebrow="How it works" title={`${feature.name} in ${feature.steps.length} simple steps`} />
        <ol className={`mx-auto grid max-w-[1000px] list-none gap-5 ${feature.steps.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {feature.steps.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-slate-200 p-6">
              <span className={`flex h-9 w-9 items-center justify-center rounded-full text-[14px] font-bold text-white ${TONES[feature.category].gradient}`}>{i + 1}</span>
              <h3 className="mt-4 text-[16.5px] font-semibold text-[#0b1020]">{s.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#475569]">{s.description}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* ── FAQ ──────────────────────────────────────────────────────── */}
      <Section tone="soft">
        <SectionHeading eyebrow="FAQ" title={`${feature.name}: common questions`} />
        <FaqList faqs={feature.faqs} />
      </Section>

      {/* ── Related ──────────────────────────────────────────────────── */}
      {related.length > 0 && (
        <Section>
          <SectionHeading eyebrow={category?.name} title="Works even better with" />
          <div className="grid gap-5 md:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                to={`/features/${r.slug}`}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 no-underline transition-shadow hover:shadow-[0_12px_32px_-12px_rgba(15,23,42,0.18)]"
              >
                <IconTile icon={r.icon} tone={TONES[r.category]} solid />
                <h3 className="mt-4 text-[16.5px] font-semibold text-[#0b1020]">{r.name}</h3>
                <p className="mt-1.5 flex-1 text-[14px] leading-relaxed text-[#475569]">{r.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-[14px] font-semibold text-[color:var(--primary)]">
                  Learn more <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </Section>
      )}

      <CtaBanner title={`Try ${feature.name} free for ${SITE.trialDays} days`} />
    </>
  );
};

export default FeaturePage;
