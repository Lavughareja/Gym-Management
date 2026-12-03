import { useState } from "react";
import type { ComponentType, ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ChevronDown, ChevronRight, ImageIcon } from "lucide-react";
import type { ShotKey } from "../content/features";
import type { Tone } from "../content/theme";
import { SITE } from "../content/site";

// ── Layout ──────────────────────────────────────────────────────────────────
export const Container = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 ${className}`}>{children}</div>
);

const TONES = {
  white: "bg-white",
  soft: "bg-[#f8fafc] border-y border-[#eef2f7]",
  dark: "bg-[#0b1020] text-white",
} as const;

export const Section = ({
  id,
  tone = "white",
  className = "",
  children,
}: {
  id?: string;
  tone?: keyof typeof TONES;
  className?: string;
  children: ReactNode;
}) => (
  <section id={id} className={`py-20 sm:py-24 ${TONES[tone]} ${className}`}>
    <Container>{children}</Container>
  </section>
);

export const Eyebrow = ({ children, dark }: { children: ReactNode; dark?: boolean }) => (
  <p className={`mb-3 text-[13px] font-semibold uppercase tracking-[0.08em] ${dark ? "text-indigo-300" : "text-[color:var(--primary)]"}`}>
    {children}
  </p>
);

export const SectionHeading = ({
  eyebrow,
  title,
  lead,
  align = "center",
  as: Tag = "h2",
  dark,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "center" | "left";
  as?: "h1" | "h2";
  dark?: boolean;
}) => (
  <div className={`mb-12 max-w-[720px] ${align === "center" ? "mx-auto text-center" : ""}`}>
    {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
    <Tag className={`text-[30px] font-bold leading-[1.15] tracking-[-0.025em] sm:text-[40px] ${dark ? "text-white" : "text-[#0b1020]"}`}>
      {title}
    </Tag>
    {lead && <p className={`mt-4 text-[17px] leading-relaxed ${dark ? "text-slate-300" : "text-[#475569]"}`}>{lead}</p>}
  </div>
);

// ── Buttons ─────────────────────────────────────────────────────────────────
const BTN = {
  primary:
    "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-[0_8px_20px_-8px_rgba(99,102,241,0.7),inset_0_1px_0_rgba(255,255,255,0.18)] hover:from-indigo-500 hover:to-violet-500",
  dark: "bg-[#0b1020] text-white hover:bg-[#1e293b]",
  secondary: "bg-white text-[#0b1020] border border-[#e2e8f0] shadow-[0_1px_2px_rgba(15,23,42,0.05)] hover:border-[#cbd5e1] hover:bg-[#f8fafc]",
  light: "bg-white text-[#0b1020] hover:bg-slate-100",
  ghostDark: "text-white border border-white/20 hover:bg-white/10",
} as const;

export const ButtonLink = ({
  to,
  children,
  variant = "primary",
  size = "md",
  arrow,
  className = "",
}: {
  to: string;
  children: ReactNode;
  variant?: keyof typeof BTN;
  size?: "md" | "lg";
  arrow?: boolean;
  className?: string;
}) => (
  <Link
    to={to}
    className={`inline-flex items-center justify-center gap-2 rounded-[10px] font-semibold no-underline transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-200 ${
      size === "lg" ? "h-12 px-6 text-[15px]" : "h-10 px-4 text-[14px]"
    } ${BTN[variant]} ${className}`}
  >
    {children}
    {arrow && <ArrowRight size={16} />}
  </Link>
);

// ── Content bits ────────────────────────────────────────────────────────────
export const CheckList = ({ items, dark, tone }: { items: string[]; dark?: boolean; tone?: Tone }) => (
  <ul className="flex list-none flex-col gap-2.5">
    {items.map((it) => (
      <li key={it} className={`flex items-start gap-2.5 text-[15px] ${dark ? "text-slate-200" : "text-[#334155]"}`}>
        <span
          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
            tone ? `${tone.gradient} text-white` : "bg-[color:var(--primary-light)] text-[color:var(--primary)]"
          }`}
        >
          <Check size={12} strokeWidth={3} />
        </span>
        {it}
      </li>
    ))}
  </ul>
);

/** Icon in a tinted tile. `solid` uses the tone's gradient with a white icon. */
export const IconTile = ({
  icon: Icon,
  size = 40,
  tone,
  solid,
}: {
  icon: ComponentType<{ size?: number }>;
  size?: number;
  tone?: Tone;
  solid?: boolean;
}) => (
  <span
    className={`flex shrink-0 items-center justify-center rounded-[12px] ${
      tone
        ? solid
          ? `${tone.gradient} text-white shadow-[0_8px_16px_-8px_rgba(15,23,42,0.4)]`
          : `${tone.soft} ${tone.text}`
        : "bg-[color:var(--primary-light)] text-[color:var(--primary)]"
    }`}
    style={{ width: size, height: size }}
  >
    <Icon size={Math.round(size * 0.5)} />
  </span>
);

/** Gradient text for headline highlights. */
export const GradientText = ({ children }: { children: ReactNode }) => (
  <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-pink-500 bg-clip-text text-transparent">{children}</span>
);

// ── Product screenshot ─────────────────────────────────────────────────────
/**
 * Real product screenshot from /public/product/<key>.png (captured by
 * scripts/capture-screenshots.mjs). Shows a neutral placeholder until the file exists.
 */
export const ProductShot = ({
  shot,
  alt,
  variant = "browser",
  priority,
  className = "",
}: {
  shot: ShotKey;
  alt: string;
  variant?: "browser" | "phone";
  priority?: boolean;
  className?: string;
}) => {
  const [missing, setMissing] = useState(false);
  const src = `/product/${shot}.png`;
  const phone = variant === "phone";

  const image = missing ? (
    <div className={`flex w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-50 to-indigo-50 text-center text-[13px] text-slate-400 ${phone ? "aspect-[390/844]" : "aspect-[16/10]"}`}>
      <ImageIcon size={22} />
      <span className="max-w-[260px] px-4">{alt}</span>
    </div>
  ) : (
    <img
      src={src}
      alt={alt}
      width={phone ? 390 : 1440}
      height={phone ? 844 : 900}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
      onError={() => setMissing(true)}
      className="block h-auto w-full"
    />
  );

  if (phone) {
    return (
      <figure className={`mx-auto w-full max-w-[300px] rounded-[38px] border border-slate-200 bg-[#0b1020] p-2.5 shadow-[0_30px_60px_-20px_rgba(15,23,42,0.35)] ${className}`}>
        <div className="overflow-hidden rounded-[30px] bg-white">{image}</div>
      </figure>
    );
  }

  return (
    <figure
      className={`overflow-hidden rounded-[14px] border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_24px_60px_-24px_rgba(15,23,42,0.28)] ${className}`}
    >
      <div className="flex h-9 items-center gap-1.5 border-b border-slate-100 bg-slate-50/80 px-4" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
        <span className="ml-3 h-5 flex-1 max-w-[280px] rounded-md bg-white text-[11px] leading-5 text-slate-400 ring-1 ring-slate-200/70 px-2 truncate">
          {SITE.url.replace(/^https?:\/\//, "")}
        </span>
      </div>
      {image}
    </figure>
  );
};

// ── FAQ ─────────────────────────────────────────────────────────────────────
export const FaqList = ({ faqs }: { faqs: { q: string; a: string }[] }) => {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mx-auto max-w-[800px] divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q}>
            <h3>
              <button
                type="button"
                className="flex w-full cursor-pointer items-center justify-between gap-4 border-none bg-transparent px-6 py-5 text-left text-[16px] font-semibold text-[#0b1020]"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                {f.q}
                <ChevronDown size={18} className={`shrink-0 text-slate-400 transition-transform ${isOpen ? "rotate-180" : ""}`} />
              </button>
            </h3>
            {/* Kept in the DOM (hidden) so search engines can read every answer */}
            <div hidden={!isOpen} className="px-6 pb-5 text-[15px] leading-relaxed text-[#475569]">
              {f.a}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ── Breadcrumbs ─────────────────────────────────────────────────────────────
export const Breadcrumbs = ({ items }: { items: { name: string; path: string }[] }) => (
  <nav aria-label="Breadcrumb" className="mb-6">
    <ol className="flex list-none flex-wrap items-center gap-1.5 text-[13px] text-slate-500">
      {items.map((it, i) => (
        <li key={it.path} className="flex items-center gap-1.5">
          {i < items.length - 1 ? (
            <>
              <Link to={it.path} className="text-slate-500 no-underline hover:text-[#0b1020]">
                {it.name}
              </Link>
              <ChevronRight size={14} className="text-slate-300" />
            </>
          ) : (
            <span aria-current="page" className="font-medium text-[#0b1020]">
              {it.name}
            </span>
          )}
        </li>
      ))}
    </ol>
  </nav>
);

// ── Closing call-to-action ─────────────────────────────────────────────────
export const CtaBanner = ({
  title = "Run your gym from one dashboard",
  lead = `Start your ${SITE.trialDays}-day free trial. No credit card required. Import your members straight from a spreadsheet.`,
}: {
  title?: string;
  lead?: string;
}) => (
  <section className="bg-white pb-24">
    <Container>
      <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 px-6 py-14 text-center shadow-[0_30px_60px_-30px_rgba(124,58,237,0.7)] sm:px-12 sm:py-16">
        {/* soft light blobs + dotted texture */}
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -right-16 h-80 w-80 rounded-full bg-pink-300/30 blur-3xl" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:22px_22px]"
        />
        <div className="relative mx-auto max-w-[640px]">
          <h2 className="text-[28px] font-bold leading-tight tracking-[-0.02em] text-white sm:text-[38px]">{title}</h2>
          <p className="mt-4 text-[16.5px] leading-relaxed text-indigo-100">{lead}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink to="/owner-onboarding" variant="light" size="lg" arrow>
              Start free trial
            </ButtonLink>
            <ButtonLink to="/contact" variant="ghostDark" size="lg">
              Book a demo
            </ButtonLink>
          </div>
        </div>
      </div>
    </Container>
  </section>
);
