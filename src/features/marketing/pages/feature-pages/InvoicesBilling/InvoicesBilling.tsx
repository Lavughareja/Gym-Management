import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, FileText, Send, Printer, Download, FileDigit } from 'lucide-react';
import { Navbar, Footer } from '@/features/marketing/pages/Home/Home';
const painPoints = [{
  icon: <FileDigit size={22} color="#06b6d4" />,
  title: "Messy receipt books",
  desc: "Writing paper receipts is slow, error-prone, and looks unprofessional to high-paying members."
}, {
  icon: <Send size={22} color="#06b6d4" />,
  title: "Tax compliance nightmares",
  desc: "Come tax season, compiling all the scattered payments and calculating GST/VAT is a massive headache."
}, {
  icon: <Printer size={22} color="#06b6d4" />,
  title: "Lost historical records",
  desc: "When a member asks for their payment history from 6 months ago, finding it in the old filing cabinet takes forever."
}];
const tabs = [{
  label: "Auto-Invoicing",
  sub: "Generated instantly",
  title: "Professional invoices, zero effort.",
  desc: "Every time a member makes a payment (online or offline), GymInvite instantly generates a beautiful, branded PDF invoice complete with your gym's logo and tax details.",
  bullets: ["Auto-emailed to members", "Branded PDF generation", "Tax-compliant formatting"]
}, {
  label: "Digital Records",
  sub: "Searchable history",
  title: "Never lose a transaction.",
  desc: "Every invoice is securely stored in the cloud. You can search by member name, date, or invoice number, and resend it with a single click.",
  bullets: ["Unlimited cloud storage", "Advanced search & filters", "One-click resend"]
}, {
  label: "Tax Ready",
  sub: "Export for accountants",
  title: "Make your accountant happy.",
  desc: "Generate comprehensive billing reports for any date range. Export detailed CSVs that break down base prices, taxes collected, and discounts applied.",
  bullets: ["Detailed tax breakdowns", "CSV/Excel exports", "Custom date ranges"]
}];
const faqs = [{
  q: "Can I customize the invoice with my own logo?",
  a: "Yes, you can upload your gym's logo, set your brand color, and add custom footer notes (like terms and conditions) to every invoice."
}, {
  q: "Does it support multiple tax rates?",
  a: "Yes. You can configure multiple tax rates (e.g., State Tax, Federal Tax) and apply them dynamically based on the plan sold."
}, {
  q: "Can I generate invoices for physical products?",
  a: "Absolutely. If you sell supplements, apparel, or water bottles, you can generate Point-of-Sale (POS) invoices for those items as well."
}, {
  q: "Can members view their own invoice history?",
  a: "Yes, members have a 'Billing' tab in their app where they can view and download all their past invoices at any time."
}];
export const InvoicesBilling: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const tabIcons = [<FileText size={20} />, <Download size={20} />, <Printer size={20} />];
  return <div className="[background:#fff] min-h-screen [font-family:Inter,Segoe_UI,sans-serif]">
      <Navbar onLogin={() => {}} />

      {/* ══ HERO — Cyan gradient ══ */}
      <section className="[background:linear-gradient(135deg,#083344_0%,#0e7490_50%,#06b6d4_100%)] text-[#fff] pt-35 pb-25 relative overflow-hidden">
        <div className="absolute top-[-20%] right-[-5%] w-[600px] h-[600px] rounded-[50%] [background:rgba(34,211,238,0.15)] [filter:blur(120px)] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[5%] w-[400px] h-[400px] rounded-[50%] [background:rgba(6,182,212,0.2)] [filter:blur(90px)] pointer-events-none" />

        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8 relative z-1">
          <div className="grid [grid-template-columns:1fr_1fr] gap-20 items-center">

            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 [background:rgba(255,255,255,0.1)] [border:1px_solid_rgba(255,255,255,0.18)] py-1.5 px-4 rounded-[100px] text-[11px] font-bold uppercase tracking-[0.1em] mb-6 text-[#cffafe]">
                <span className="w-[7px] h-[7px] rounded-[50%] [background:#22d3ee] inline-block" />
                Invoices & Billing
              </div>

              <h1 className="text-[60px] font-black leading-[1.08] mt-0 mr-0 mb-6 ml-0 text-[#fff] tracking-[-2px]">
                Professional billing.{' '}
                <span className="[background:linear-gradient(90deg,#67e8f9,#ecfeff)] [webkit-background-clip:text] [webkit-text-fill-color:transparent]">
                  Zero friction.
                </span>
              </h1>

              <p className="text-[18px] leading-[1.7] text-[#cffafe] mb-10 max-w-[480px]">
                Generate stunning, tax-compliant PDF invoices instantly. Deliver them via email or WhatsApp and keep your accountants happy.
              </p>

              <div className="flex gap-4 mb-9 flex-wrap">
                <button className="py-3.5 px-8 [background:#06b6d4] text-[#fff] [border:none] rounded-[14px] text-[15px] font-bold cursor-pointer flex items-center gap-2 [box-shadow:0_8px_32px_rgba(6,182,212,0.4)]">
                  Start Free Trial <ArrowRight size={18} />
                </button>
                <button className="py-3.5 px-8 [background:transparent] text-[#fff] [border:1.5px_solid_rgba(255,255,255,0.28)] rounded-[14px] text-[15px] font-bold cursor-pointer">
                  View Sample Invoice
                </button>
              </div>

              <div className="flex gap-6 flex-wrap">
                {['Branded PDFs', 'Tax Reports', 'WhatsApp delivery'].map(t => <span key={t} className="flex items-center gap-1.5 text-[13px] font-semibold text-[#cffafe]">
                    <CheckCircle2 size={14} color="#22d3ee" /> {t}
                  </span>)}
              </div>
            </div>

            {/* Right — App Mockup for Invoice */}
            <div className="flex justify-center relative">
              <div className="w-[340px] [background:#fff] rounded-xl p-6 [box-shadow:0_40px_80px_rgba(0,0,0,0.5)] relative">
                
                {/* Invoice Mockup */}
                <div className="flex justify-between items-start [border-bottom:2px_solid_#f1f5f9] pb-4 mb-4">
                  <div>
                    <div className="w-[40px] h-[40px] [background:#0e7490] rounded-lg flex items-center justify-center mb-3">
                      <FileText size={20} color="#fff" />
                    </div>
                    <div className="text-[16px] font-black text-[#0f172a]">IRON GYM</div>
                    <div className="text-[11px] text-[#64748b]">123 Fitness Street</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[24px] font-light text-[#cbd5e1] tracking-[-1px]">INVOICE</div>
                    <div className="text-[12px] font-bold text-[#0f172a] mt-1">#INV-2024-089</div>
                    <div className="text-[11px] text-[#64748b]">Oct 15, 2024</div>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="text-[11px] font-bold text-[#94a3b8] uppercase mb-1">Billed To:</div>
                  <div className="text-[13px] font-bold text-[#0f172a]">Alex Johnson</div>
                  <div className="text-[12px] text-[#64748b]">alex.johnson@email.com</div>
                </div>

                <div className="[border:1px_solid_#e2e8f0] rounded-lg overflow-hidden mb-5">
                  <div className="[background:#f8fafc] py-2 px-3 flex justify-between text-[11px] font-bold text-[#64748b]">
                    <span>Description</span>
                    <span>Amount</span>
                  </div>
                  <div className="p-3 flex justify-between text-[13px] text-[#0f172a] [border-bottom:1px_solid_#f1f5f9]">
                    <span>Annual Membership (Gold)</span>
                    <span className="font-semibold">$500.00</span>
                  </div>
                  <div className="p-3 flex justify-between text-[13px] text-[#0f172a]">
                    <span>Locker Rental</span>
                    <span className="font-semibold">$50.00</span>
                  </div>
                </div>

                <div className="flex justify-end mb-8">
                  <div className="w-[60%]">
                    <div className="flex justify-between text-[12px] text-[#64748b] mb-2">
                      <span>Subtotal</span>
                      <span>$550.00</span>
                    </div>
                    <div className="flex justify-between text-[12px] text-[#64748b] mb-3">
                      <span>Tax (10%)</span>
                      <span>$55.00</span>
                    </div>
                    <div className="flex justify-between text-[16px] font-extrabold text-[#0f172a] [border-top:2px_solid_#f1f5f9] pt-2">
                      <span>Total</span>
                      <span>$605.00</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 p-2.5 [background:#0e7490] text-[#fff] [border:none] rounded-md text-[13px] font-bold flex items-center justify-center gap-1.5">
                    <Download size={16} /> Download
                  </button>
                  <button className="flex-1 p-2.5 [background:#f1f5f9] text-[#0f172a] [border:none] rounded-md text-[13px] font-bold flex items-center justify-center gap-1.5">
                    <Send size={16} /> Send via WA
                  </button>
                </div>

              </div>
              <div className="absolute top-[10%] w-[160px] h-[160px] rounded-[50%] [background:#06b6d4] [filter:blur(60px)] opacity-40 -z-1 -right-5" />
              <div className="absolute w-[200px] h-[200px] rounded-[50%] [background:#22d3ee] [filter:blur(70px)] opacity-30 -z-1 -left-5 -bottom-5" />
            </div>
          </div>
        </div>
      </section>

      {/* ══ STAT ROW ══ */}
      <div className="[background:#fff] [border-bottom:1px_solid_#f1f5f9]">
        <div className="max-w-[1100px] my-0 mx-auto py-0 px-8 grid [grid-template-columns:repeat(4,1fr)] gap-0">
          {[{
          val: 'Instantly',
          label: 'PDF Generation'
        }, {
          val: 'Unlimited',
          label: 'Cloud Storage'
        }, {
          val: 'Tax Ready',
          label: 'Accounting Exports'
        }, {
          val: 'Branded',
          label: 'Professional Look'
        }].map((s, i) => <div key={i} style={{
          borderRight: i < 3 ? '1px solid #f1f5f9' : 'none'
        }} className="py-8 px-6 text-center">
              <div className="text-[34px] font-black text-[#0891b2] tracking-[-1px]">{s.val}</div>
              <div className="text-[13px] text-[#64748b] font-semibold mt-1">{s.label}</div>
            </div>)}
        </div>
      </div>

      {/* ══ PAIN POINTS ══ */}
      <section className="[background:#f8fafc] py-24 px-0">
        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8">
          <div className="text-center max-w-[680px] mt-0 mr-auto mb-16 ml-auto">
            <span className="[background:#fee2e2] text-[#dc2626] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">The Problem</span>
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">Paper receipts look amateur.</h2>
            <p className="text-[18px] text-[#64748b] leading-[1.7]">Handwriting receipts on a notepad doesn't match the premium experience your gym provides. Plus, manually compiling them for tax season is a nightmare.</p>
          </div>
          <div className="grid [grid-template-columns:repeat(3,1fr)] gap-6 max-w-[1000px] my-0 mx-auto">
            {painPoints.map((p, i) => <div key={i} className="[background:#fff] p-8 rounded-[20px] [border:1px_solid_#fee2e2] [box-shadow:0_4px_20px_rgba(0,0,0,0.03)]">
                <div className="w-[48px] h-[48px] [background:#fff1f2] rounded-[14px] flex items-center justify-center mb-5">{p.icon}</div>
                <h3 className="text-[18px] font-extrabold text-[#0f172a] mb-2.5">{p.title}</h3>
                <p className="text-[15px] text-[#64748b] leading-[1.65] m-0">{p.desc}</p>
              </div>)}
          </div>
        </div>
      </section>

      {/* ══ TABS ══ */}
      <section className="[background:#fff] py-24 px-0 [border-top:1px_solid_#f1f5f9]">
        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8">
          <div className="text-center max-w-[680px] mt-0 mr-auto mb-16 ml-auto">
            <span className="[background:#cffafe] text-[#0891b2] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">How It Works</span>
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">Automated invoicing flow.</h2>
          </div>

          <div className="[background:#0f172a] rounded-[32px] overflow-hidden max-w-[960px] my-0 mx-auto [box-shadow:0_40px_80px_rgba(0,0,0,0.3)]">
            <div className="flex gap-2 [border-bottom:1px_solid_rgba(255,255,255,0.08)] p-4">
              {tabs.map((t, i) => <button key={i} onClick={() => setActiveTab(i)} style={{
              border: `1px solid ${activeTab === i ? 'rgba(255,255,255,0.12)' : 'transparent'}`,
              background: activeTab === i ? 'rgba(255,255,255,0.08)' : 'transparent'
            }} className="flex-1 flex flex-col items-center gap-2 py-5 px-3 rounded-2xl cursor-pointer [transition:all_0.2s]">
                  <div style={{
                background: activeTab === i ? '#0891b2' : 'rgba(255,255,255,0.05)',
                color: activeTab === i ? '#fff' : '#64748b'
              }} className="w-[44px] h-[44px] rounded-[50%] flex items-center justify-center">{tabIcons[i]}</div>
                  <span style={{
                color: activeTab === i ? '#fff' : '#475569'
              }} className="font-bold text-[15px]">{t.label}</span>
                  <span className="text-[11px] text-[#475569] font-medium">{t.sub}</span>
                </button>)}
            </div>
            <div className="p-12 flex gap-16 items-center">
              <div className="flex-1">
                <h3 className="text-[30px] font-black text-[#fff] mb-4 leading-[1.2]">{tabs[activeTab].title}</h3>
                <p className="text-[16px] text-[#94a3b8] leading-[1.7] mb-8">{tabs[activeTab].desc}</p>
                <ul className="[list-style:none] p-0 m-0 flex flex-col gap-3.5">
                  {tabs[activeTab].bullets.map((b, i) => <li key={i} className="flex items-center gap-3 text-[14px] font-semibold text-[#cbd5e1]">
                      <CheckCircle2 size={17} color="#22d3ee" className="[flex-shrink:0px]" /> {b}
                    </li>)}
                </ul>
              </div>
              <div className="w-[240px] [flex-shrink:0px] aspect-[4/3] [background:#1e293b] rounded-[20px] [border:5px_solid_#334155] flex flex-col items-center justify-center gap-3 [box-shadow:0_20px_60px_rgba(0,0,0,0.4)]">
                {activeTab === 0 ? <FileText size={40} color="#334155" /> : activeTab === 1 ? <Download size={40} color="#334155" /> : <Printer size={40} color="#334155" />}
                <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#475569] text-center py-0 px-3 leading-[1.5]">
                  {activeTab === 0 ? 'PDF Generation' : activeTab === 1 ? 'Cloud Storage' : 'Tax Exports'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ FAQ ══ */}
      <section className="[background:#fff] py-24 px-0 [border-top:1px_solid_#f1f5f9]">
        <div className="max-w-[720px] my-0 mx-auto py-0 px-8">
          <h2 className="text-[44px] font-black text-[#0f172a] text-center mb-12 tracking-[-1.5px]">Frequently asked</h2>
          <div className="flex flex-col gap-3">
            {faqs.map((f, i) => <div key={i} className="[background:#f8fafc] [border:1px_solid_#e2e8f0] rounded-[18px] overflow-hidden [box-shadow:0_2px_10px_rgba(0,0,0,0.02)]">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full py-5 px-6 text-left flex justify-between items-center font-bold text-[15px] text-[#0f172a] [background:none] [border:none] cursor-pointer">
                  {f.q}
                  <ChevronDown size={20} color="#94a3b8" style={{
                transform: openFaq === i ? 'rotate(180deg)' : 'none'
              }} className="[transition:transform_0.2s] [flex-shrink:0px]" />
                </button>
                {openFaq === i && <div className="pt-0 pr-6 pb-5 pl-6 text-[15px] text-[#64748b] leading-[1.7]">{f.a}</div>}
              </div>)}
          </div>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section className="[background:linear-gradient(135deg,#083344_0%,#020617_100%)] py-24 px-8 text-center">
        <div className="max-w-[680px] my-0 mx-auto text-[#fff]">
          <div className="w-[64px] h-[64px] [background:rgba(255,255,255,0.12)] rounded-[50%] flex items-center justify-center mt-0 mr-auto mb-8 ml-auto">
            <FileText size={30} color="#fff" />
          </div>
          <h2 className="text-[48px] font-black mb-5 leading-[1.1] tracking-[-1.5px]">Upgrade your billing.</h2>
          <p className="text-[18px] text-[#cffafe] leading-[1.7] mb-10">Impress your members with professional invoices and streamline your accounting process.</p>
          <div className="flex gap-4 justify-center flex-wrap mb-6">
            <button className="py-4 px-9 [background:#fff] text-[#083344] [border:none] rounded-[14px] text-[15px] font-extrabold cursor-pointer [box-shadow:0_8px_32px_rgba(0,0,0,0.15)]">
              Start Free Trial <ArrowRight size={17} className="inline [vertical-align:middle] ml-1.5" />
            </button>
            <button className="py-4 px-9 [background:transparent] text-[#fff] [border:2px_solid_rgba(255,255,255,0.35)] rounded-[14px] text-[15px] font-bold cursor-pointer">Talk to Sales</button>
          </div>
        </div>
      </section>

      <Footer />
    </div>;
};
export default InvoicesBilling;