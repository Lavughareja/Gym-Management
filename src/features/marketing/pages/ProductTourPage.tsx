import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Seo from "../components/Seo";
import { breadcrumbLd } from "../content/structuredData";
import { Breadcrumbs, Container, CtaBanner, ProductShot, Section, SectionHeading } from "../components/ui";
import type { ShotKey } from "../content/features";

/** Every screen of the product, in the order an owner would explore it. */
const TOUR: { group: string; screens: { shot: ShotKey; title: string; caption: string; link: string; phone?: boolean }[] }[] = [
  {
    group: "Owner dashboard",
    screens: [
      { shot: "dashboard", title: "Overview", caption: "Members, revenue, renewals due, footfall and pending leads at a glance.", link: "/features/analytics-reports" },
      { shot: "members", title: "Members", caption: "Status, plan, payment and today's attendance for every member.", link: "/features/member-management" },
      { shot: "crm", title: "CRM & leads", caption: "Lead sources, pipeline stages and conversion rate.", link: "/features/crm-leads" },
      { shot: "attendance", title: "Live attendance", caption: "Today's check-ins and recent scans from your devices.", link: "/features/attendance-tracking" },
      { shot: "biometric", title: "Biometric devices", caption: "Connect ZKTeco, eSSL, Hikvision, Matrix or Suprema.", link: "/features/biometric-qr" },
      { shot: "plans", title: "Membership plans", caption: "1, 3, 6 and 12-month plans at your prices.", link: "/features/payment-tracking" },
      { shot: "pt", title: "Personal training", caption: "Trainer assignments, plans and body measurements.", link: "/features/pt-management" },
      { shot: "expenses", title: "Expenses", caption: "Costs by category with a 30-day spending trend.", link: "/features/expense-tracking" },
      { shot: "branding", title: "Gym branding", caption: "Your logo, colours and invoice details.", link: "/features/white-label-branding" },
    ],
  },
  {
    group: "Member app",
    screens: [
      { shot: "member-app", title: "Member overview", caption: "Attendance calendar and weekly training overview.", link: "/features/workout-timing" },
      { shot: "workouts", title: "Workouts", caption: "Custom workouts with a built-in timer.", link: "/features/workout-plans" },
      { shot: "challenges", title: "Challenges", caption: "XP, levels and daily streaks.", link: "/features/daily-challenges" },
      { shot: "diet", title: "AI diet plan", caption: "A full-day meal plan generated for the member.", link: "/features/ai-diet-generation" },
      { shot: "invoices", title: "Plan & invoices", caption: "Active plan and downloadable GST invoices.", link: "/features/invoices-billing" },
      { shot: "mobile", title: "On the phone", caption: "Installs to the home screen like an app.", link: "/features/mobile-friendly", phone: true },
    ],
  },
];

const ProductTourPage = () => {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Product tour", path: "/product-tour" },
  ];

  return (
    <>
      <Seo
        title="Product Tour – Gym Software Screenshots"
        description="Take a tour of GymInvite gym management software: real screenshots of the owner dashboard, members, CRM, attendance, biometric devices, billing and the member fitness app."
        path="/product-tour"
        keywords={["gym software screenshots", "gym management software demo", "gym app screenshots"]}
        jsonLd={[breadcrumbLd(crumbs)]}
      />

      <section className="bg-white pb-4 pt-10 sm:pt-14">
        <Container>
          <Breadcrumbs items={crumbs} />
          <SectionHeading
            as="h1"
            align="left"
            eyebrow="Product tour"
            title="See every screen of GymInvite"
            lead="Real screenshots from the product: the owner dashboard first, then the app your members use."
          />
        </Container>
      </section>

      {TOUR.map((g, gi) => (
        <Section key={g.group} tone={gi % 2 === 0 ? "soft" : "white"}>
          <h2 className="mb-10 text-[26px] font-bold tracking-[-0.02em] text-[#0b1020]">{g.group}</h2>
          <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
            {g.screens.map((s) => (
              <article key={s.shot + s.title}>
                {s.phone ? <ProductShot shot={s.shot} alt={`GymInvite ${s.title}`} variant="phone" /> : <ProductShot shot={s.shot} alt={`GymInvite ${s.title}`} />}
                <h3 className="mt-5 text-[17px] font-semibold text-[#0b1020]">{s.title}</h3>
                <p className="mt-1 text-[14.5px] text-[#475569]">{s.caption}</p>
                <Link to={s.link} className="mt-2 inline-flex items-center gap-1 text-[14px] font-semibold text-[color:var(--primary)] no-underline">
                  Learn more <ArrowRight size={14} />
                </Link>
              </article>
            ))}
          </div>
        </Section>
      ))}

      <CtaBanner title="Try it with your own gym" />
    </>
  );
};

export default ProductTourPage;
