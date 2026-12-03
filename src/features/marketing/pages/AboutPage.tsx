import { HeartHandshake, IndianRupee, Layers, ShieldCheck } from "lucide-react";
import Seo from "../components/Seo";
import { breadcrumbLd, organizationLd } from "../content/structuredData";
import { Breadcrumbs, Container, CtaBanner, IconTile, Section, SectionHeading } from "../components/ui";
import { FEATURES } from "../content/features";
import { INTEGRATIONS } from "../content/integrations";
import { SITE } from "../content/site";

const PRINCIPLES = [
  { icon: Layers, title: "One place, not ten tools", description: "Members, billing, attendance, sales, staff and the member app share the same data, so nothing is typed twice." },
  { icon: IndianRupee, title: "Built for how gyms work in India", description: "GST invoices, ₹ pricing, Razorpay, WhatsApp as a lead source and the biometric brands Indian gyms already own." },
  { icon: ShieldCheck, title: "The right access for everyone", description: "Owners, managers, trainers and members each see what they need, and revenue stays with the owner." },
  { icon: HeartHandshake, title: "Honest software", description: "We describe what the product does today, not what it might do someday, and add features as gyms ask for them." },
];

const AboutPage = () => {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ];
  const deviceBrands = INTEGRATIONS.filter((i) => i.category === "Biometric devices").length;
  const facts = [
    { value: `${FEATURES.length}`, label: "Features in one dashboard" },
    { value: `${deviceBrands}`, label: "Biometric brands supported" },
    { value: "4", label: "Roles: owner, manager, trainer, member" },
    { value: `${SITE.trialDays} days`, label: "Free trial for every gym" },
  ];

  return (
    <>
      <Seo
        title="About GymInvite"
        description="GymInvite builds gym management software that brings members, attendance, billing, sales, staff and a member fitness app into one simple dashboard for gyms and fitness studios."
        path="/about"
        keywords={["about GymInvite", "gym software company"]}
        jsonLd={[breadcrumbLd(crumbs), organizationLd()]}
      />

      <section className="bg-white pb-16 pt-10 sm:pt-14">
        <Container>
          <Breadcrumbs items={crumbs} />
          <div className="max-w-[780px]">
            <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-[color:var(--primary)]">About us</p>
            <h1 className="text-[36px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0b1020] sm:text-[48px]">
              We build the software gym owners wish they had
            </h1>
            <p className="mt-6 text-[18px] leading-relaxed text-[#475569]">
              Most gyms still run on a paper register, an Excel sheet and a WhatsApp group. Fees get missed, enquiries go cold and
              owners spend evenings on admin instead of their members.
            </p>
            <p className="mt-4 text-[18px] leading-relaxed text-[#475569]">
              {SITE.name} replaces that with one dashboard for the whole gym, and gives every member an app with their plan,
              workouts and progress.
            </p>
          </div>

          <dl className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="rounded-2xl border border-slate-200 p-6">
                <dt className="text-[13.5px] text-slate-500">{f.label}</dt>
                <dd className="mt-2 text-[30px] font-bold tracking-[-0.02em] text-[#0b1020]">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Section tone="soft">
        <SectionHeading eyebrow="What we believe" title="How we build GymInvite" />
        <div className="grid gap-5 md:grid-cols-2">
          {PRINCIPLES.map((p) => (
            <div key={p.title} className="flex gap-5 rounded-2xl border border-slate-200 bg-white p-7">
              <IconTile icon={p.icon} size={44} />
              <div>
                <h3 className="text-[17px] font-semibold text-[#0b1020]">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#475569]">{p.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <CtaBanner title="See GymInvite with your own gym's data" />
    </>
  );
};

export default AboutPage;
