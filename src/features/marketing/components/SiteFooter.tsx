import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import { FEATURE_CATEGORIES, featuresByCategory } from "../content/features";
import { SITE } from "../content/site";
import { Container } from "./ui";
import { Logo } from "./SiteHeader";

const COMPANY = [
  { label: "Pricing", to: "/pricing" },
  { label: "Product tour", to: "/product-tour" },
  { label: "Integrations", to: "/integrations" },
  { label: "Blog", to: "/blogs" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const SiteFooter = () => (
  <footer className="border-t border-white/5 bg-[#0b1020] pt-16 text-slate-400">
    <Container>
      <div className="grid gap-12 lg:grid-cols-[1.3fr_3fr]">
        <div className="max-w-[320px]">
          <Logo light />
          <p className="mt-4 text-[14px] leading-relaxed">
            {SITE.name} is gym management software for gyms and fitness studios: members, attendance, biometric devices, GST invoices,
            leads, trainers and a member fitness app in one place.
          </p>
          <a href={`mailto:${SITE.email}`} className="mt-5 inline-flex items-center gap-2 text-[14px] text-slate-300 no-underline hover:text-white">
            <Mail size={15} /> {SITE.email}
          </a>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-5">
          {FEATURE_CATEGORIES.map((cat) => (
            <nav key={cat.id} aria-label={cat.name}>
              <p className="mb-4 text-[13px] font-semibold text-white">{cat.name}</p>
              <ul className="flex list-none flex-col gap-2.5">
                {featuresByCategory(cat.id).map((f) => (
                  <li key={f.slug}>
                    <Link to={`/features/${f.slug}`} className="text-[13.5px] text-slate-400 no-underline hover:text-white">
                      {f.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <nav aria-label="Company">
            <p className="mb-4 text-[13px] font-semibold text-white">Company</p>
            <ul className="flex list-none flex-col gap-2.5">
              {COMPANY.map((c) => (
                <li key={c.to}>
                  <Link to={c.to} className="text-[13.5px] text-slate-400 no-underline hover:text-white">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="mt-14 flex flex-col gap-3 border-t border-white/10 py-6 text-[13px] sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </p>
        <p>Gym management software for India and worldwide.</p>
      </div>
    </Container>
  </footer>
);

export default SiteFooter;
