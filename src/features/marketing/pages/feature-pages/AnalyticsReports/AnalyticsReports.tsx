import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, LineChart, Activity, BarChart3, Presentation } from 'lucide-react';
import { Navbar, Footer } from '@/features/marketing/pages/Home/Home';
const painPoints = [{
  icon: <LineChart size={22} color="#64748b" />,
  title: "Blind decision making",
  desc: "Gym owners guess what marketing channels work or when to hire more staff because they don't have hard data to look at."
}, {
  icon: <Activity size={22} color="#64748b" />,
  title: "Unnoticed churn",
  desc: "Members slowly stop attending, but you only find out when they cancel. There's no early warning system for dropping engagement."
}, {
  icon: <BarChart3 size={22} color="#64748b" />,
  title: "Excel spreadsheet hell",
  desc: "Spending every Sunday manually combining export files from 3 different software tools just to figure out last month's revenue."
}];
const tabs = [{
  label: "Growth Metrics",
  sub: "Revenue & Acquisition",
  title: "See how fast you're growing.",
  desc: "Visualize your Monthly Recurring Revenue (MRR), new member sign-ups, and lead conversion rates. Understand exactly which plans are driving the most profit.",
  bullets: ["MRR tracking", "Lead conversion funnels", "Revenue heatmaps"]
}, {
  label: "Retention Data",
  sub: "Stop churn early",
  title: "Keep the members you have.",
  desc: "Track average attendance frequencies. Identify 'At-Risk' members who haven't visited in 14+ days and trigger automated re-engagement campaigns.",
  bullets: ["At-Risk member lists", "Average lifespan value (LTV)", "Attendance trends"]
}, {
  label: "Export & Share",
  sub: "For stakeholders",
  title: "Board-ready reports.",
  desc: "Generate beautiful PDF reports or raw CSV data for investors, partners, or accountants with a single click. Schedule them to auto-email every Monday.",
  bullets: ["Scheduled email reports", "PDF & CSV exports", "Multi-branch consolidation"]
}];
const faqs = [{
  q: "Can I view data across multiple gym branches?",
  a: "Yes! If you have multiple locations, you can view a consolidated dashboard or drill down into branch-specific metrics."
}, {
  q: "Are the reports updated in real-time?",
  a: "Absolutely. Every time a member signs up, pays, or scans in at the door, the analytics dashboard updates instantly."
}, {
  q: "Can I set goals within the dashboard?",
  a: "Yes, you can set monthly targets for Revenue, New Members, and Retention, and track your progress visually."
}, {
  q: "Is there a limit to how far back I can view data?",
  a: "No, GymInvite stores your historical data indefinitely, allowing you to run Year-over-Year (YoY) comparisons effortlessly."
}];
export const AnalyticsReports: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const tabIcons = [<LineChart size={20} />, <Activity size={20} />, <Presentation size={20} />];
  return <div className="[background:#fff] min-h-screen [font-family:Inter,Segoe_UI,sans-serif]">
      <Navbar onLogin={() => {}} />

      {/* ══ HERO — Slate/Dark Blue gradient ══ */}
      <section className="[background:linear-gradient(135deg,#0f172a_0%,#1e293b_50%,#334155_100%)] text-[#fff] pt-35 pb-25 relative overflow-hidden">
        <div className="absolute top-[-20%] right-[-5%] w-[600px] h-[600px] rounded-[50%] [background:rgba(100,116,139,0.15)] [filter:blur(120px)] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[5%] w-[400px] h-[400px] rounded-[50%] [background:rgba(148,163,184,0.1)] [filter:blur(90px)] pointer-events-none" />

        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8 relative z-1">
          <div className="grid [grid-template-columns:1fr_1fr] gap-20 items-center">

            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 [background:rgba(255,255,255,0.1)] [border:1px_solid_rgba(255,255,255,0.18)] py-1.5 px-4 rounded-[100px] text-[11px] font-bold uppercase tracking-[0.1em] mb-6 text-[#e2e8f0]">
                <span className="w-[7px] h-[7px] rounded-[50%] [background:#94a3b8] inline-block" />
                Analytics & Reports
              </div>

              <h1 className="text-[60px] font-black leading-[1.08] mt-0 mr-0 mb-6 ml-0 text-[#fff] tracking-[-2px]">
                Data driven.{' '}
                <span className="[background:linear-gradient(90deg,#cbd5e1,#f8fafc)] [webkit-background-clip:text] [webkit-text-fill-color:transparent]">
                  Gym growth.
                </span>
              </h1>

              <p className="text-[18px] leading-[1.7] text-[#cbd5e1] mb-10 max-w-[480px]">
                Stop guessing. Make strategic decisions based on real-time data about your revenue, attendance, and member retention.
              </p>

              <div className="flex gap-4 mb-9 flex-wrap">
                <button className="py-3.5 px-8 [background:#475569] text-[#fff] [border:none] rounded-[14px] text-[15px] font-bold cursor-pointer flex items-center gap-2 [box-shadow:0_8px_32px_rgba(71,85,105,0.4)]">
                  Start Free Trial <ArrowRight size={18} />
                </button>
                <button className="py-3.5 px-8 [background:transparent] text-[#fff] [border:1.5px_solid_rgba(255,255,255,0.28)] rounded-[14px] text-[15px] font-bold cursor-pointer">
                  View Live Dashboard
                </button>
              </div>

              <div className="flex gap-6 flex-wrap">
                {['Real-time metrics', 'Custom exports', 'Multi-branch support'].map(t => <span key={t} className="flex items-center gap-1.5 text-[13px] font-semibold text-[#e2e8f0]">
                    <CheckCircle2 size={14} color="#94a3b8" /> {t}
                  </span>)}
              </div>
            </div>

            {/* Right — App Mockup for Stats */}
            <div className="flex justify-center relative">
              <div className="w-[440px] [background:#1e293b] rounded-3xl p-2 [box-shadow:0_40px_80px_rgba(0,0,0,0.5)] relative [border:2px_solid_#334155]">
                <div className="[background:#f8fafc] rounded-2xl overflow-hidden">
                  
                  {/* Header */}
                  <div className="p-6 [border-bottom:1px_solid_#e2e8f0] flex justify-between items-center">
                    <div>
                      <div className="text-[18px] font-black text-[#0f172a]">Performance</div>
                      <div className="text-[13px] text-[#64748b]">Last 30 Days</div>
                    </div>
                    <div className="py-1.5 px-3 [background:#e2e8f0] rounded-lg text-[12px] font-bold text-[#475569]">Export</div>
                  </div>

                  {/* Content Area */}
                  <div className="p-6">
                    
                    {/* Top Stats */}
                    <div className="grid [grid-template-columns:1fr_1fr] gap-4 mb-6">
                      <div className="[background:#fff] p-4 rounded-xl [border:1px_solid_#e2e8f0]">
                        <div className="text-[12px] text-[#64748b] font-semibold mb-1">Total Revenue</div>
                        <div className="text-[24px] font-black text-[#0f172a]">$24,500</div>
                        <div className="text-[11px] text-[#10b981] font-bold mt-1">+12% vs last month</div>
                      </div>
                      <div className="[background:#fff] p-4 rounded-xl [border:1px_solid_#e2e8f0]">
                        <div className="text-[12px] text-[#64748b] font-semibold mb-1">New Members</div>
                        <div className="text-[24px] font-black text-[#0f172a]">142</div>
                        <div className="text-[11px] text-[#10b981] font-bold mt-1">+5% vs last month</div>
                      </div>
                    </div>

                    {/* Chart Mockup */}
                    <div className="[background:#fff] p-5 rounded-xl [border:1px_solid_#e2e8f0]">
                      <div className="text-[14px] font-extrabold text-[#0f172a] mb-4">Revenue Growth</div>
                      <div className="flex items-end h-[120px] gap-3 pb-2 [border-bottom:1px_solid_#f1f5f9]">
                        <div className="flex-1 h-[40%] [background:#cbd5e1] rounded-[4px_4px_0_0]"></div>
                        <div className="flex-1 h-[55%] [background:#94a3b8] rounded-[4px_4px_0_0]"></div>
                        <div className="flex-1 h-[45%] [background:#64748b] rounded-[4px_4px_0_0]"></div>
                        <div className="flex-1 h-[70%] [background:#475569] rounded-[4px_4px_0_0]"></div>
                        <div className="flex-1 h-[90%] [background:#334155] rounded-[4px_4px_0_0]"></div>
                        <div className="flex-1 h-full [background:#0f172a] rounded-[4px_4px_0_0]"></div>
                      </div>
                      <div className="flex justify-between mt-2 text-[10px] text-[#94a3b8] font-semibold">
                        <span>May</span>
                        <span>Jun</span>
                        <span>Jul</span>
                        <span>Aug</span>
                        <span>Sep</span>
                        <span>Oct</span>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
              <div className="absolute right-5 top-[20%] w-[160px] h-[160px] rounded-[50%] [background:#475569] [filter:blur(60px)] opacity-40 -z-1" />
              <div className="absolute left-0 bottom-5 w-[200px] h-[200px] rounded-[50%] [background:#334155] [filter:blur(70px)] opacity-30 -z-1" />
            </div>
          </div>
        </div>
      </section>

      {/* ══ STAT ROW ══ */}
      <div className="[background:#fff] [border-bottom:1px_solid_#f1f5f9]">
        <div className="max-w-[1100px] my-0 mx-auto py-0 px-8 grid [grid-template-columns:repeat(4,1fr)] gap-0">
          {[{
          val: 'Real-time',
          label: 'Dashboard Updates'
        }, {
          val: 'Unlimited',
          label: 'Historical Data'
        }, {
          val: 'Automated',
          label: 'Email Reports'
        }, {
          val: 'Multi',
          label: 'Branch Support'
        }].map((s, i) => <div key={i} style={{
          borderRight: i < 3 ? '1px solid #f1f5f9' : 'none'
        }} className="py-8 px-6 text-center">
              <div className="text-[34px] font-black text-[#334155] tracking-[-1px]">{s.val}</div>
              <div className="text-[13px] text-[#64748b] font-semibold mt-1">{s.label}</div>
            </div>)}
        </div>
      </div>

      {/* ══ PAIN POINTS ══ */}
      <section className="[background:#f8fafc] py-24 px-0">
        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8">
          <div className="text-center max-w-[680px] mt-0 mr-auto mb-16 ml-auto">
            <span className="[background:#fee2e2] text-[#dc2626] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">The Problem</span>
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">Operating in the dark.</h2>
            <p className="text-[18px] text-[#64748b] leading-[1.7]">Without clear data, gym owners make emotional decisions instead of logical ones. You can't fix what you aren't measuring.</p>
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
            <span className="[background:#f1f5f9] text-[#334155] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">How It Works</span>
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">Insights at a glance.</h2>
          </div>

          <div className="[background:#0f172a] rounded-[32px] overflow-hidden max-w-[960px] my-0 mx-auto [box-shadow:0_40px_80px_rgba(0,0,0,0.3)]">
            <div className="flex gap-2 [border-bottom:1px_solid_rgba(255,255,255,0.08)] p-4">
              {tabs.map((t, i) => <button key={i} onClick={() => setActiveTab(i)} style={{
              border: `1px solid ${activeTab === i ? 'rgba(255,255,255,0.12)' : 'transparent'}`,
              background: activeTab === i ? 'rgba(255,255,255,0.08)' : 'transparent'
            }} className="flex-1 flex flex-col items-center gap-2 py-5 px-3 rounded-2xl cursor-pointer [transition:all_0.2s]">
                  <div style={{
                background: activeTab === i ? '#475569' : 'rgba(255,255,255,0.05)',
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
                      <CheckCircle2 size={17} color="#94a3b8" className="[flex-shrink:0px]" /> {b}
                    </li>)}
                </ul>
              </div>
              <div className="w-[240px] [flex-shrink:0px] aspect-[4/3] [background:#1e293b] rounded-[20px] [border:5px_solid_#334155] flex flex-col items-center justify-center gap-3 [box-shadow:0_20px_60px_rgba(0,0,0,0.4)]">
                {activeTab === 0 ? <LineChart size={40} color="#64748b" /> : activeTab === 1 ? <Activity size={40} color="#64748b" /> : <Presentation size={40} color="#64748b" />}
                <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#475569] text-center py-0 px-3 leading-[1.5]">
                  {activeTab === 0 ? 'Growth Charts' : activeTab === 1 ? 'Retention Data' : 'PDF Exports'}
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
      <section className="[background:linear-gradient(135deg,#0f172a_0%,#020617_100%)] py-24 px-8 text-center">
        <div className="max-w-[680px] my-0 mx-auto text-[#fff]">
          <div className="w-[64px] h-[64px] [background:rgba(255,255,255,0.12)] rounded-[50%] flex items-center justify-center mt-0 mr-auto mb-8 ml-auto">
            <BarChart3 size={30} color="#fff" />
          </div>
          <h2 className="text-[48px] font-black mb-5 leading-[1.1] tracking-[-1.5px]">Measure what matters.</h2>
          <p className="text-[18px] text-[#94a3b8] leading-[1.7] mb-10">Make intelligent, data-driven decisions that increase revenue and decrease churn.</p>
          <div className="flex gap-4 justify-center flex-wrap mb-6">
            <button className="py-4 px-9 [background:#fff] text-[#0f172a] [border:none] rounded-[14px] text-[15px] font-extrabold cursor-pointer [box-shadow:0_8px_32px_rgba(0,0,0,0.15)]">
              Start Free Trial <ArrowRight size={17} className="inline [vertical-align:middle] ml-1.5" />
            </button>
            <button className="py-4 px-9 [background:transparent] text-[#fff] [border:2px_solid_rgba(255,255,255,0.35)] rounded-[14px] text-[15px] font-bold cursor-pointer">Talk to Sales</button>
          </div>
        </div>
      </section>

      <Footer />
    </div>;
};
export default AnalyticsReports;