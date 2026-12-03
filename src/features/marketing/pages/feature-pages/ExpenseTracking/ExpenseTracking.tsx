import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, Wallet, TrendingDown, Receipt, PieChart, Building2, ListOrdered } from 'lucide-react';
import { Navbar, Footer } from '@/features/marketing/pages/Home/Home';
const painPoints = [{
  icon: <Receipt size={22} color="#f43f5e" />,
  title: "Shoebox full of receipts",
  desc: "Gym owners often stuff physical receipts for equipment maintenance or cleaning supplies in a drawer, losing track of real costs."
}, {
  icon: <TrendingDown size={22} color="#f43f5e" />,
  title: "Fake profitability",
  desc: "You might see $10k in revenue, but without tracking your $6k in operating expenses, you have a false sense of how much money you actually made."
}, {
  icon: <Building2 size={22} color="#f43f5e" />,
  title: "Staff spending leaks",
  desc: "When staff buy petty cash items for the gym, it's difficult to track who spent what, when, and if it was approved."
}];
const tabs = [{
  label: "Easy Logging",
  sub: "Log in seconds",
  title: "Record expenses on the go.",
  desc: "Whether you just paid the electricity bill or bought new resistance bands, log it instantly from your phone or desktop. Categorize it to keep your ledger organized.",
  bullets: ["Mobile-friendly logging", "Custom expense categories", "Attach photo receipts"]
}, {
  label: "Profit Dashboard",
  sub: "Revenue vs Expenses",
  title: "Know your true bottom line.",
  desc: "GymInvite automatically subtracts your logged expenses from your membership revenue, giving you a real-time view of your actual net profit for the day, week, or month.",
  bullets: ["Real-time P&L calculation", "Visual breakdown charts", "Compare month-over-month"]
}, {
  label: "Staff Approvals",
  sub: "Petty cash control",
  title: "Track what your team spends.",
  desc: "Allow managers to log expenses, but require owner approval for amounts over a certain limit. Keep a clear audit trail of who bought what.",
  bullets: ["Role-based access", "Audit logs", "Approval workflows"]
}];
const faqs = [{
  q: "Can I create my own expense categories?",
  a: "Yes, you can fully customize the categories (e.g., Rent, Utilities, Equipment, Marketing, Salaries) to match how you run your business."
}, {
  q: "Does it calculate staff salaries automatically?",
  a: "If you use the Trainer Management module, trainer payouts can automatically be routed into your expenses ledger."
}, {
  q: "Can I export this data for my accountant?",
  a: "Absolutely. You can export a CSV of all expenses within any date range, categorized perfectly for tax purposes."
}, {
  q: "Is there a limit on how many receipts I can upload?",
  a: "No, there are no storage limits. You can attach a photo or PDF to every single expense you log."
}];
export const ExpenseTracking: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const tabIcons = [<Receipt size={20} />, <PieChart size={20} />, <ListOrdered size={20} />];
  return <div className="[background:#fff] min-h-screen [font-family:Inter,Segoe_UI,sans-serif]">
      <Navbar onLogin={() => {}} />

      {/* ══ HERO — Rose gradient ══ */}
      <section className="[background:linear-gradient(135deg,#881337_0%,#e11d48_50%,#f43f5e_100%)] text-[#fff] pt-35 pb-25 relative overflow-hidden">
        <div className="absolute top-[-20%] right-[-5%] w-[600px] h-[600px] rounded-[50%] [background:rgba(251,113,133,0.15)] [filter:blur(120px)] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[5%] w-[400px] h-[400px] rounded-[50%] [background:rgba(244,63,94,0.2)] [filter:blur(90px)] pointer-events-none" />

        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8 relative z-1">
          <div className="grid [grid-template-columns:1fr_1fr] gap-20 items-center">

            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 [background:rgba(255,255,255,0.1)] [border:1px_solid_rgba(255,255,255,0.18)] py-1.5 px-4 rounded-[100px] text-[11px] font-bold uppercase tracking-[0.1em] mb-6 text-[#fecdd3]">
                <span className="w-[7px] h-[7px] rounded-[50%] [background:#fb7185] inline-block" />
                Expense Tracking
              </div>

              <h1 className="text-[60px] font-black leading-[1.08] mt-0 mr-0 mb-6 ml-0 text-[#fff] tracking-[-2px]">
                Track every{' '}
                <span className="[background:linear-gradient(90deg,#fda4af,#fff1f2)] [webkit-background-clip:text] [webkit-text-fill-color:transparent]">
                  penny.
                </span>
              </h1>

              <p className="text-[18px] leading-[1.7] text-[#ffe4e6] mb-10 max-w-[480px]">
                Know your true profitability by logging and categorizing every gym expense in one central place.
              </p>

              <div className="flex gap-4 mb-9 flex-wrap">
                <button className="py-3.5 px-8 [background:#e11d48] text-[#fff] [border:none] rounded-[14px] text-[15px] font-bold cursor-pointer flex items-center gap-2 [box-shadow:0_8px_32px_rgba(225,29,72,0.4)]">
                  Start Free Trial <ArrowRight size={18} />
                </button>
                <button className="py-3.5 px-8 [background:transparent] text-[#fff] [border:1.5px_solid_rgba(255,255,255,0.28)] rounded-[14px] text-[15px] font-bold cursor-pointer">
                  View Sample P&L
                </button>
              </div>

              <div className="flex gap-6 flex-wrap">
                {['Receipt uploads', 'Real-time Profit', 'Custom categories'].map(t => <span key={t} className="flex items-center gap-1.5 text-[13px] font-semibold text-[#fecdd3]">
                    <CheckCircle2 size={14} color="#fb7185" /> {t}
                  </span>)}
              </div>
            </div>

            {/* Right — App Mockup */}
            <div className="flex justify-center relative">
              <div className="w-[280px] [background:#1e293b] rounded-[40px] p-2 [box-shadow:0_40px_80px_rgba(0,0,0,0.5)] relative [border:2px_solid_#334155]">
                <div className="absolute top-2 left-[50%] [transform:translateX(-50%)] w-[100px] h-[24px] [background:#000] [border-bottom-left-radius:16px] [border-bottom-right-radius:16px] z-10"></div>
                
                <div className="[background:#f8fafc] rounded-[32px] overflow-hidden h-[580px] relative flex flex-col">
                  {/* Header */}
                  <div className="[background:#0f172a] pt-12 pr-5 pb-6 pl-5 text-[#fff]">
                    <div className="text-[16px] font-extrabold mb-1">October Overview</div>
                    <div className="text-[12px] text-[#94a3b8]">Net Profit: $4,250.00</div>
                  </div>

                  {/* Content Area */}
                  <div className="p-5 flex-1 overflow-y-auto">
                    
                    {/* Summary Chart */}
                    <div className="[background:#fff] p-4 rounded-2xl [border:1px_solid_#e2e8f0] mb-4 flex gap-4 items-center">
                      <div className="w-[80px] h-[80px] rounded-[50%] [border:8px_solid_#f1f5f9] [border-top-color:#e11d48]! [border-right-color:#fb7185]! relative">
                        <div className="absolute inset-0 flex items-center justify-center text-[12px] font-extrabold">$6.2k</div>
                      </div>
                      <div className="flex-1">
                        <div className="text-[11px] text-[#64748b] font-semibold uppercase">Total Expenses</div>
                        <div className="flex items-center gap-1.5 mt-1">
                          <span className="w-[8px] h-[8px] rounded-[50%] [background:#e11d48]"></span>
                          <span className="text-[12px] font-semibold text-[#0f172a]">Rent (45%)</span>
                        </div>
                        <div className="flex items-center gap-1.5 mt-1">
                          <span className="w-[8px] h-[8px] rounded-[50%] [background:#fb7185]"></span>
                          <span className="text-[12px] font-semibold text-[#0f172a]">Equip. (30%)</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-[14px] font-extrabold text-[#0f172a] mb-3">Recent Logged</div>
                    
                    {/* Expense Item 1 */}
                    <div className="flex justify-between items-center py-3 px-0 [border-bottom:1px_solid_#f1f5f9]">
                      <div className="flex gap-3 items-center">
                        <div className="w-[36px] h-[36px] rounded-[10px] [background:#fee2e2] flex items-center justify-center">
                          <Building2 size={18} color="#e11d48" />
                        </div>
                        <div>
                          <div className="text-[13px] font-bold text-[#0f172a]">Monthly Rent</div>
                          <div className="text-[11px] text-[#64748b]">Oct 1st</div>
                        </div>
                      </div>
                      <div className="text-[13px] font-extrabold text-[#0f172a]">$2,500.00</div>
                    </div>

                    {/* Expense Item 2 */}
                    <div className="flex justify-between items-center py-3 px-0 [border-bottom:1px_solid_#f1f5f9]">
                      <div className="flex gap-3 items-center">
                        <div className="w-[36px] h-[36px] rounded-[10px] [background:#fef08a] flex items-center justify-center">
                          <TrendingDown size={18} color="#ca8a04" />
                        </div>
                        <div>
                          <div className="text-[13px] font-bold text-[#0f172a]">New Dumbbells</div>
                          <div className="text-[11px] text-[#64748b]">Sep 28th</div>
                        </div>
                      </div>
                      <div className="text-[13px] font-extrabold text-[#0f172a]">$850.00</div>
                    </div>

                    {/* Expense Item 3 */}
                    <div className="flex justify-between items-center py-3 px-0">
                      <div className="flex gap-3 items-center">
                        <div className="w-[36px] h-[36px] rounded-[10px] [background:#e0e7ff] flex items-center justify-center">
                          <Receipt size={18} color="#4f46e5" />
                        </div>
                        <div>
                          <div className="text-[13px] font-bold text-[#0f172a]">Cleaning Supplies</div>
                          <div className="text-[11px] text-[#64748b]">Sep 25th</div>
                        </div>
                      </div>
                      <div className="text-[13px] font-extrabold text-[#0f172a]">$125.50</div>
                    </div>

                  </div>

                  <div className="p-4 [background:#fff] [border-top:1px_solid_#e2e8f0]">
                    <button className="w-full p-3 [background:#e11d48] text-[#fff] [border:none] rounded-lg text-[14px] font-bold">+ Add Expense</button>
                  </div>
                </div>
              </div>
              <div className="absolute right-5 top-[20%] w-[160px] h-[160px] rounded-[50%] [background:#be123c] [filter:blur(60px)] opacity-40 -z-1" />
              <div className="absolute left-0 bottom-5 w-[200px] h-[200px] rounded-[50%] [background:#f43f5e] [filter:blur(70px)] opacity-30 -z-1" />
            </div>
          </div>
        </div>
      </section>

      {/* ══ STAT ROW ══ */}
      <div className="[background:#fff] [border-bottom:1px_solid_#f1f5f9]">
        <div className="max-w-[1100px] my-0 mx-auto py-0 px-8 grid [grid-template-columns:repeat(4,1fr)] gap-0">
          {[{
          val: 'Real-time',
          label: 'Profit Calculations'
        }, {
          val: 'Unlimited',
          label: 'Receipt Uploads'
        }, {
          val: '100%',
          label: 'Tax Deductible Tracking'
        }, {
          val: 'Visual',
          label: 'Spending Charts'
        }].map((s, i) => <div key={i} style={{
          borderRight: i < 3 ? '1px solid #f1f5f9' : 'none'
        }} className="py-8 px-6 text-center">
              <div className="text-[34px] font-black text-[#e11d48] tracking-[-1px]">{s.val}</div>
              <div className="text-[13px] text-[#64748b] font-semibold mt-1">{s.label}</div>
            </div>)}
        </div>
      </div>

      {/* ══ PAIN POINTS ══ */}
      <section className="[background:#f8fafc] py-24 px-0">
        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8">
          <div className="text-center max-w-[680px] mt-0 mr-auto mb-16 ml-auto">
            <span className="[background:#fee2e2] text-[#dc2626] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">The Problem</span>
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">Revenue isn't profit.</h2>
            <p className="text-[18px] text-[#64748b] leading-[1.7]">Tracking how much money comes in is easy, but if you aren't tracking what goes out, you have no idea if your gym is actually making money.</p>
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
            <span className="[background:#fecdd3] text-[#e11d48] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">How It Works</span>
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">A crystal clear ledger.</h2>
          </div>

          <div className="[background:#0f172a] rounded-[32px] overflow-hidden max-w-[960px] my-0 mx-auto [box-shadow:0_40px_80px_rgba(0,0,0,0.3)]">
            <div className="flex gap-2 [border-bottom:1px_solid_rgba(255,255,255,0.08)] p-4">
              {tabs.map((t, i) => <button key={i} onClick={() => setActiveTab(i)} style={{
              border: `1px solid ${activeTab === i ? 'rgba(255,255,255,0.12)' : 'transparent'}`,
              background: activeTab === i ? 'rgba(255,255,255,0.08)' : 'transparent'
            }} className="flex-1 flex flex-col items-center gap-2 py-5 px-3 rounded-2xl cursor-pointer [transition:all_0.2s]">
                  <div style={{
                background: activeTab === i ? '#e11d48' : 'rgba(255,255,255,0.05)',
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
                      <CheckCircle2 size={17} color="#fb7185" className="[flex-shrink:0px]" /> {b}
                    </li>)}
                </ul>
              </div>
              <div className="w-[240px] [flex-shrink:0px] aspect-[4/3] [background:#1e293b] rounded-[20px] [border:5px_solid_#334155] flex flex-col items-center justify-center gap-3 [box-shadow:0_20px_60px_rgba(0,0,0,0.4)]">
                {activeTab === 0 ? <Receipt size={40} color="#334155" /> : activeTab === 1 ? <PieChart size={40} color="#334155" /> : <ListOrdered size={40} color="#334155" />}
                <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#475569] text-center py-0 px-3 leading-[1.5]">
                  {activeTab === 0 ? 'Logging UI' : activeTab === 1 ? 'Charts & Data' : 'Approval Board'}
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
      <section className="[background:linear-gradient(135deg,#881337_0%,#4c0519_100%)] py-24 px-8 text-center">
        <div className="max-w-[680px] my-0 mx-auto text-[#fff]">
          <div className="w-[64px] h-[64px] [background:rgba(255,255,255,0.12)] rounded-[50%] flex items-center justify-center mt-0 mr-auto mb-8 ml-auto">
            <Wallet size={30} color="#fff" />
          </div>
          <h2 className="text-[48px] font-black mb-5 leading-[1.1] tracking-[-1.5px]">Master your margins.</h2>
          <p className="text-[18px] text-[#fda4af] leading-[1.7] mb-10">Stop guessing your profit. Track every expense easily and keep your gym financially healthy.</p>
          <div className="flex gap-4 justify-center flex-wrap mb-6">
            <button className="py-4 px-9 [background:#fff] text-[#881337] [border:none] rounded-[14px] text-[15px] font-extrabold cursor-pointer [box-shadow:0_8px_32px_rgba(0,0,0,0.15)]">
              Start Free Trial <ArrowRight size={17} className="inline [vertical-align:middle] ml-1.5" />
            </button>
            <button className="py-4 px-9 [background:transparent] text-[#fff] [border:2px_solid_rgba(255,255,255,0.35)] rounded-[14px] text-[15px] font-bold cursor-pointer">Talk to Sales</button>
          </div>
        </div>
      </section>

      <Footer />
    </div>;
};
export default ExpenseTracking;