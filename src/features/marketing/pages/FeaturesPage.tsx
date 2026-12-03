import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Seo from "../components/Seo";
import { breadcrumbLd } from "../content/structuredData";
import { Breadcrumbs, Container, CtaBanner, IconTile, Section, SectionHeading } from "../components/ui";
import { FEATURE_CATEGORIES, FEATURES, featuresByCategory } from "../content/features";
import { TONES } from "../content/theme";

const FeaturesPage = () => {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Features", path: "/features" },
  ];

  return (
    <>
      <Seo
        title="Gym Management Software Features"
        description={`All ${FEATURES.length} features of GymInvite gym management software: members, CRM, attendance, biometric devices, GST invoices, PT, workouts, challenges, BMI and AI diet plans.`}
        path="/features"
        keywords={["gym software features", "gym management system features", "fitness studio software features"]}
        jsonLd={[breadcrumbLd(crumbs)]}
      />

      <section className="bg-white pb-6 pt-10 sm:pt-14">
        <Container>
          <Breadcrumbs items={crumbs} />
          <SectionHeading
            as="h1"
            align="left"
            eyebrow="Features"
            title="Gym management software features"
            lead="Everything GymInvite does today, grouped the way you run your gym. Pick any feature to see how it works."
          />
          <nav aria-label="Feature categories" className="-mt-4 flex flex-wrap gap-2">
            {FEATURE_CATEGORIES.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="rounded-full border border-slate-200 px-4 py-1.5 text-[13.5px] font-medium text-[#334155] no-underline hover:border-slate-300 hover:bg-slate-50"
              >
                {c.name}
              </a>
            ))}
          </nav>
        </Container>
      </section>

      {FEATURE_CATEGORIES.map((cat, i) => (
        <Section key={cat.id} id={cat.id} tone={i % 2 === 0 ? "soft" : "white"} className="scroll-mt-16">
          <SectionHeading align="left" title={cat.name} lead={cat.description} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuresByCategory(cat.id).map((f) => (
              <Link
                key={f.slug}
                to={`/features/${f.slug}`}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 no-underline transition-shadow hover:shadow-[0_12px_32px_-12px_rgba(15,23,42,0.18)]"
              >
                <IconTile icon={f.icon} tone={TONES[f.category]} solid size={44} />
                <h3 className="mt-4 text-[17px] font-semibold text-[#0b1020]">{f.name}</h3>
                <p className="mt-1.5 flex-1 text-[14.5px] leading-relaxed text-[#475569]">{f.hero.lead}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-[14px] font-semibold text-[color:var(--primary)]">
                  Learn more <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </Section>
      ))}

      <CtaBanner />
    </>
  );
};

export default FeaturesPage;
