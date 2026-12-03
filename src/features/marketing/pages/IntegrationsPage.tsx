import { Link } from "react-router-dom";
import { ArrowRight, Bell, CreditCard, Database, Fingerprint } from "lucide-react";
import Seo from "../components/Seo";
import { breadcrumbLd } from "../content/structuredData";
import { Breadcrumbs, Container, CtaBanner, IconTile, Section, SectionHeading } from "../components/ui";
import { DEVICE_CONNECTIONS, INTEGRATIONS } from "../content/integrations";
import type { Integration } from "../content/integrations";

const ICONS: Record<Integration["category"], typeof Fingerprint> = {
  "Biometric devices": Fingerprint,
  Payments: CreditCard,
  Notifications: Bell,
  Data: Database,
};

const GROUPS: Integration["category"][] = ["Biometric devices", "Payments", "Notifications", "Data"];

const IntegrationsPage = () => {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Integrations", path: "/integrations" },
  ];

  return (
    <>
      <Seo
        title="Integrations – Biometric Devices, Razorpay & More"
        description="GymInvite integrates with ZKTeco, eSSL, Hikvision, Matrix and Suprema biometric devices, Razorpay payments, push notifications, CSV import and PDF export."
        path="/integrations"
        keywords={["gym software integrations", "ZKTeco integration", "eSSL biometric integration", "gym software Razorpay"]}
        jsonLd={[breadcrumbLd(crumbs)]}
      />

      <section className="bg-white pb-6 pt-10 sm:pt-14">
        <Container>
          <Breadcrumbs items={crumbs} />
          <SectionHeading
            as="h1"
            align="left"
            eyebrow="Integrations"
            title="Works with the tools your gym already has"
            lead="Connect your biometric machines, take payments securely and move data in and out without retyping it."
          />
        </Container>
      </section>

      {GROUPS.map((g, gi) => {
        const items = INTEGRATIONS.filter((i) => i.category === g);
        const Icon = ICONS[g];
        return (
          <Section key={g} tone={gi % 2 === 0 ? "soft" : "white"} className="!py-16">
            <h2 className="mb-8 flex items-center gap-3 text-[22px] font-bold text-[#0b1020]">
              <IconTile icon={Icon} /> {g}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((it) => (
                <div key={it.name} className="rounded-2xl border border-slate-200 bg-white p-6">
                  <h3 className="text-[17px] font-semibold text-[#0b1020]">{it.name}</h3>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#475569]">{it.description}</p>
                </div>
              ))}
            </div>

            {g === "Biometric devices" && (
              <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-7">
                <h3 className="text-[17px] font-semibold text-[#0b1020]">Four ways to connect a device</h3>
                <dl className="mt-5 grid gap-5 sm:grid-cols-2">
                  {DEVICE_CONNECTIONS.map((c) => (
                    <div key={c.name}>
                      <dt className="text-[15px] font-semibold text-[#0b1020]">{c.name}</dt>
                      <dd className="mt-1 text-[14.5px] text-[#475569]">{c.description}</dd>
                    </div>
                  ))}
                </dl>
                <Link to="/features/biometric-qr" className="mt-6 inline-flex items-center gap-1 text-[14px] font-semibold text-[color:var(--primary)] no-underline">
                  How biometric integration works <ArrowRight size={14} />
                </Link>
              </div>
            )}
          </Section>
        );
      })}

      <CtaBanner title="Keep the biometric machine you already have" />
    </>
  );
};

export default IntegrationsPage;
