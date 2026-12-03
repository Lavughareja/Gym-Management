import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { CheckCircle2, Loader2, Mail, MonitorPlay, MessageSquare } from "lucide-react";
import Seo from "../components/Seo";
import { breadcrumbLd, organizationLd } from "../content/structuredData";
import { Breadcrumbs, Container, IconTile } from "../components/ui";
import { SITE } from "../content/site";
import { submitDemoRequestApi } from "../demoRequestApi";
import type { DemoRequestPayload } from "../demoRequestApi";

const EMPTY: DemoRequestPayload = { fullName: "", gymName: "", email: "", phone: "", country: "India" };

const inputCls =
  "h-11 w-full rounded-[10px] border border-slate-200 bg-white px-3.5 text-[15px] text-[#0b1020] shadow-[0_1px_2px_rgba(15,23,42,0.04)] outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-[color:var(--primary)] focus:ring-4 focus:ring-indigo-100";

const ContactPage = () => {
  const [form, setForm] = useState<DemoRequestPayload>(EMPTY);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      await submitDemoRequestApi(form);
      setStatus("sent");
      setForm(EMPTY);
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      setError(msg || "Something went wrong. Please try again or email us.");
      setStatus("error");
    }
  };

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <Seo
        title="Book a Demo – Contact GymInvite"
        description="Book a free demo of GymInvite gym management software. Tell us about your gym and we'll show you members, attendance, billing and the member app."
        path="/contact"
        keywords={["gym software demo", "contact GymInvite", "book gym software demo"]}
        jsonLd={[breadcrumbLd(crumbs), organizationLd()]}
      />

      <section className="bg-white pb-24 pt-10 sm:pt-14">
        <Container>
          <Breadcrumbs items={crumbs} />
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div>
              <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-[color:var(--primary)]">Contact</p>
              <h1 className="text-[36px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0b1020] sm:text-[46px]">Book a free demo</h1>
              <p className="mt-5 text-[17.5px] leading-relaxed text-[#475569]">
                Tell us a little about your gym. We'll walk you through {SITE.name} and answer your questions about members, biometric
                attendance, GST invoices and the member app.
              </p>

              <ul className="mt-10 flex list-none flex-col gap-6">
                <li className="flex gap-4">
                  <IconTile icon={MonitorPlay} size={44} />
                  <div>
                    <h2 className="text-[16px] font-semibold text-[#0b1020]">A live walkthrough</h2>
                    <p className="mt-1 text-[14.5px] text-[#475569]">See the dashboard, member app and reports with real examples.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <IconTile icon={MessageSquare} size={44} />
                  <div>
                    <h2 className="text-[16px] font-semibold text-[#0b1020]">Help moving your data</h2>
                    <p className="mt-1 text-[14.5px] text-[#475569]">We'll show you how to import members from your current sheet.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <IconTile icon={Mail} size={44} />
                  <div>
                    <h2 className="text-[16px] font-semibold text-[#0b1020]">Prefer email?</h2>
                    <a href={`mailto:${SITE.email}`} className="mt-1 inline-block text-[14.5px] font-medium text-[color:var(--primary)]">
                      {SITE.email}
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-[20px] border border-slate-200 bg-white p-7 shadow-[0_24px_60px_-28px_rgba(15,23,42,0.25)] sm:p-9">
              {status === "sent" ? (
                <div className="flex flex-col items-center py-12 text-center" role="status">
                  <CheckCircle2 size={44} className="text-emerald-600" />
                  <h2 className="mt-4 text-[22px] font-bold text-[#0b1020]">Thanks, we've got your request</h2>
                  <p className="mt-2 max-w-[360px] text-[15px] text-[#475569]">We'll contact you shortly to schedule your demo.</p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-6 cursor-pointer rounded-[10px] border border-slate-200 bg-white px-4 py-2 text-[14px] font-semibold text-[#0b1020] hover:bg-slate-50"
                  >
                    Send another request
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="flex flex-col gap-5" noValidate={false}>
                  <h2 className="text-[20px] font-semibold text-[#0b1020]">Request your demo</h2>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="flex flex-col gap-1.5 text-[14px] font-medium text-[#334155]">
                      Your name
                      <input name="fullName" required autoComplete="name" value={form.fullName} onChange={onChange} className={inputCls} placeholder="Rahul Sharma" />
                    </label>
                    <label className="flex flex-col gap-1.5 text-[14px] font-medium text-[#334155]">
                      Gym name
                      <input name="gymName" required autoComplete="organization" value={form.gymName} onChange={onChange} className={inputCls} placeholder="Iron Paradise Gym" />
                    </label>
                  </div>
                  <label className="flex flex-col gap-1.5 text-[14px] font-medium text-[#334155]">
                    Work email
                    <input name="email" type="email" required autoComplete="email" value={form.email} onChange={onChange} className={inputCls} placeholder="you@yourgym.com" />
                  </label>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="flex flex-col gap-1.5 text-[14px] font-medium text-[#334155]">
                      Phone / WhatsApp
                      <input name="phone" type="tel" required autoComplete="tel" value={form.phone} onChange={onChange} className={inputCls} placeholder="+91 98765 43210" />
                    </label>
                    <label className="flex flex-col gap-1.5 text-[14px] font-medium text-[#334155]">
                      Country
                      <select name="country" value={form.country} onChange={onChange} className={inputCls}>
                        {["India", "United Arab Emirates", "United States", "United Kingdom", "Canada", "Australia", "Other"].map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                    </label>
                  </div>

                  {status === "error" && (
                    <p role="alert" className="rounded-[10px] border border-red-200 bg-red-50 px-3.5 py-2.5 text-[14px] text-red-700">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="mt-1 inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-[10px] border-none bg-[color:var(--primary)] text-[15px] font-semibold text-white hover:bg-[color:var(--primary-hover)] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "sending" && <Loader2 size={17} className="animate-spin" />}
                    {status === "sending" ? "Sending…" : "Book my demo"}
                  </button>
                  <p className="text-center text-[12.5px] text-slate-500">We'll only use these details to arrange your demo.</p>
                </form>
              )}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default ContactPage;
