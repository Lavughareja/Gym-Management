import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { FEATURE_CATEGORIES, featuresByCategory } from "../content/features";
import { TONES } from "../content/theme";
import { SITE } from "../content/site";
import { ButtonLink, Container } from "./ui";

const NAV = [
  { label: "Pricing", to: "/pricing" },
  { label: "Product tour", to: "/product-tour" },
  { label: "Integrations", to: "/integrations" },
  { label: "Blog", to: "/blogs" },
  { label: "Contact", to: "/contact" },
];

export const Logo = ({ light }: { light?: boolean }) => (
  <Link to="/" className="flex items-center gap-2.5 no-underline" aria-label={`${SITE.name} home`}>
    <img src={SITE.logo} alt="" width={36} height={36} className="h-9 w-9 object-contain" />
    <span className={`text-[19px] font-bold tracking-[-0.02em] ${light ? "text-white" : "text-[#0b1020]"}`}>{SITE.name}</span>
  </Link>
);

const SiteHeader = () => {
  const [productOpen, setProductOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const { pathname } = useLocation();

  // Close menus on navigation (adjust state during render, per React docs)
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setProductOpen(false);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const openProduct = () => {
    window.clearTimeout(closeTimer.current);
    setProductOpen(true);
  };
  const closeProduct = () => {
    closeTimer.current = window.setTimeout(() => setProductOpen(false), 120);
  };

  const linkCls = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3 py-2 text-[14px] font-medium no-underline transition-colors ${
      isActive ? "text-[#0b1020]" : "text-[#475569] hover:text-[#0b1020]"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color] ${
        scrolled || mobileOpen ? "border-slate-200/80 bg-white/90 backdrop-blur-md" : "border-transparent bg-white"
      }`}
    >
      <Container className="flex h-16 items-center justify-between gap-6">
        <Logo />

        {/* Desktop nav */}
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          <div onMouseEnter={openProduct} onMouseLeave={closeProduct}>
            <button
              type="button"
              className="flex cursor-pointer items-center gap-1 rounded-lg border-none bg-transparent px-3 py-2 text-[14px] font-medium text-[#475569] hover:text-[#0b1020]"
              aria-expanded={productOpen}
              aria-haspopup="true"
              onClick={() => setProductOpen((o) => !o)}
            >
              Features <ChevronDown size={15} className={`transition-transform ${productOpen ? "rotate-180" : ""}`} />
            </button>

            {productOpen && (
              <div className="absolute left-1/2 top-full w-[min(960px,calc(100vw-32px))] -translate-x-1/2 pt-2">
                <div className="grid grid-cols-4 gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.25)]">
                  {FEATURE_CATEGORIES.map((cat) => (
                    <div key={cat.id}>
                      <p className="mb-3 px-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400">{cat.name}</p>
                      <ul className="flex list-none flex-col gap-0.5">
                        {featuresByCategory(cat.id).map((f) => (
                          <li key={f.slug}>
                            <Link
                              to={`/features/${f.slug}`}
                              className="group flex items-start gap-2.5 rounded-lg px-2 py-2 no-underline hover:bg-slate-50"
                            >
                              <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${TONES[f.category].soft} ${TONES[f.category].text}`}>
                                <f.icon size={15} />
                              </span>
                              <span>
                                <span className="block text-[13.5px] font-medium text-[#0b1020]">{f.name}</span>
                                <span className="block text-[12px] leading-snug text-slate-500">{f.summary}</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <div className="col-span-4 -mx-6 -mb-6 flex items-center justify-between rounded-b-2xl border-t border-slate-100 bg-slate-50 px-8 py-3.5">
                    <span className="text-[13px] text-slate-500">Everything you need to run a gym, in one place.</span>
                    <Link to="/features" className="flex items-center gap-1 text-[13px] font-semibold text-[color:var(--primary)] no-underline">
                      All features <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className={linkCls}>
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link to="/login" className="rounded-lg px-3 py-2 text-[14px] font-medium text-[#0b1020] no-underline hover:bg-slate-100">
            Log in
          </Link>
          <ButtonLink to="/owner-onboarding">Start free trial</ButtonLink>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border-none bg-transparent text-[#0b1020] hover:bg-slate-100 lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((o) => !o)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </Container>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto border-t border-slate-200 bg-white lg:hidden">
          <Container className="flex flex-col gap-6 py-6">
            {FEATURE_CATEGORIES.map((cat) => (
              <div key={cat.id}>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400">{cat.name}</p>
                <ul className="grid list-none grid-cols-1 gap-1 sm:grid-cols-2">
                  {featuresByCategory(cat.id).map((f) => (
                    <li key={f.slug}>
                      <Link to={`/features/${f.slug}`} className="flex items-center gap-2.5 rounded-lg py-2 text-[15px] text-[#0b1020] no-underline">
                        <f.icon size={17} className={TONES[f.category].text} /> {f.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <ul className="flex list-none flex-col gap-1 border-t border-slate-100 pt-4">
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="block py-2 text-[16px] font-medium text-[#0b1020] no-underline">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-2 pb-6">
              <ButtonLink to="/owner-onboarding" size="lg" arrow>
                Start free trial
              </ButtonLink>
              <ButtonLink to="/login" variant="secondary" size="lg">
                Log in
              </ButtonLink>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
};

export default SiteHeader;
