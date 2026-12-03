import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, LineChart, Calculator, Scale, Camera, TrendingUp, Utensils } from 'lucide-react';
import { Navbar, Footer } from '@/features/marketing/pages/Home/Home';
const painPoints = [{
  icon: <Scale size={22} color="#f87171" />,
  title: "Blind progress",
  desc: "Members lose motivation because they don't see day-to-day weight changes. Without data to show them they are actually making progress, they churn."
}, {
  icon: <Calculator size={22} color="#f87171" />,
  title: "Disjointed tools",
  desc: "Trainers use one app for workouts, a second app for calorie tracking, and a messy Excel sheet for body measurements. Data is everywhere."
}, {
  icon: <TrendingUp size={22} color="#f87171" />,
  title: "Inaccurate estimations",
  desc: "Guessing body fat percentage or relying purely on the weighing scale fails to tell the full story of muscle gain versus fat loss."
}];
const tabs = [{
  label: "Body Metrics",
  sub: "Track everything",
  title: "A complete picture of their health.",
  desc: "Log weight, body fat percentage, muscle mass, and detailed circumferences (chest, arms, waist). GymInvite automatically graphs these over time so members can visually see their transformation.",
  bullets: ["Visual progress charts", "Fat vs Muscle analysis", "Automated BMI calculation"]
}, {
  label: "Progress Photos",
  sub: "See the change",
  title: "Before and After, organized.",
  desc: "Members or trainers can snap front, back, and side profile photos. GymInvite stores them chronologically with date overlays, making it incredibly easy to generate side-by-side comparison graphics.",
  bullets: ["Secure chronological storage", "1-click comparison collages", "Great for social media testimonials"]
}, {
  label: "Macro Tracking",
  sub: "Nutrition accountability",
  title: "Calories in, accurately tracked.",
  desc: "Set specific protein, carb, and fat targets for your clients. They can log their meals directly in the member app, and trainers get a dashboard view of their adherence.",
  bullets: ["Custom daily macro goals", "Adherence dashboard", "Integration with workout burn"]
}];
const faqs = [{
  q: "Can members log their own measurements?",
  a: "Yes, members can input their own weight and measurements via their app. However, trainers can lock this feature so that only official gym staff can enter verified data."
}, {
  q: "Does it integrate with smart scales (like InBody)?",
  a: "Yes! GymInvite can import CSV exports from major smart scale brands like InBody and Tanita, automatically populating the member's profile with extreme detail."
}, {
  q: "Are the progress photos private?",
  a: "Absolutely. Privacy is our top priority. Progress photos are encrypted and only accessible by the member and their assigned personal trainer."
}, {
  q: "How does the macro tracker compare to MyFitnessPal?",
  a: "It's built specifically for trainer-client accountability. Unlike standalone apps, when a member logs food here, the trainer instantly sees if they hit the targets set for them."
}];
export const BMIMacroReports: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const tabIcons = [<LineChart size={20} />, <Camera size={20} />, <Utensils size={20} />];
  return <div className="[background:#fff] min-h-screen [font-family:Inter,Segoe_UI,sans-serif]">
      <Navbar onLogin={() => {}} />

      {/* ══ HERO — Blue / Indigo gradient ══ */}
      <section className="[background:linear-gradient(135deg,#1e3a8a_0%,#2563eb_50%,#3b82f6_100%)] text-[#fff] pt-35 pb-25 relative overflow-hidden">
        <div className="absolute top-[-20%] right-[-5%] w-[600px] h-[600px] rounded-[50%] [background:rgba(147,197,253,0.15)] [filter:blur(120px)] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[5%] w-[400px] h-[400px] rounded-[50%] [background:rgba(96,165,250,0.2)] [filter:blur(90px)] pointer-events-none" />

        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8 relative z-1">
          <div className="grid [grid-template-columns:1fr_1fr] gap-20 items-center">

            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 [background:rgba(255,255,255,0.1)] [border:1px_solid_rgba(255,255,255,0.18)] py-1.5 px-4 rounded-[100px] text-[11px] font-bold uppercase tracking-[0.1em] mb-6 text-[#bfdbfe]">
                <span className="w-[7px] h-[7px] rounded-[50%] [background:#60a5fa] inline-block" />
                BMI & Macro Reports
              </div>

              <h1 className="text-[60px] font-black leading-[1.08] mt-0 mr-0 mb-6 ml-0 text-[#fff] tracking-[-2px]">
                Data driven.{' '}
                <span className="[background:linear-gradient(90deg,#93c5fd,#eff6ff)] [webkit-background-clip:text] [webkit-text-fill-color:transparent]">
                  Results proven.
                </span>
              </h1>

              <p className="text-[18px] leading-[1.7] text-[#eff6ff] mb-10 max-w-[480px]">
                Give your members undeniable proof that your gym works. Track weight, body fat, progress photos, and daily calories all in one beautiful dashboard.
              </p>

              <div className="flex gap-4 mb-9 flex-wrap">
                <button className="py-3.5 px-8 [background:#2563eb] text-[#fff] [border:none] rounded-[14px] text-[15px] font-bold cursor-pointer flex items-center gap-2 [box-shadow:0_8px_32px_rgba(37,99,235,0.4)]">
                  Start Free Trial <ArrowRight size={18} />
                </button>
                <button className="py-3.5 px-8 [background:transparent] text-[#fff] [border:1.5px_solid_rgba(255,255,255,0.28)] rounded-[14px] text-[15px] font-bold cursor-pointer">
                  View Sample Report
                </button>
              </div>

              <div className="flex gap-6 flex-wrap">
                {['Visual charts', 'Photo collages', 'Trainer oversight'].map(t => <span key={t} className="flex items-center gap-1.5 text-[13px] font-semibold text-[#bfdbfe]">
                    <CheckCircle2 size={14} color="#60a5fa" /> {t}
                  </span>)}
              </div>
            </div>

            {/* Right — App Mockup for Stats */}
            <div className="flex justify-center relative">
              <div className="w-[280px] [background:#1e293b] rounded-[40px] p-2 [box-shadow:0_40px_80px_rgba(0,0,0,0.5)] relative [border:2px_solid_#334155]">
                <div className="absolute top-2 left-[50%] [transform:translateX(-50%)] w-[100px] h-[24px] [background:#000] [border-bottom-left-radius:16px] [border-bottom-right-radius:16px] z-10"></div>
                
                <div className="[background:#f8fafc] rounded-[32px] overflow-hidden h-[580px] relative flex flex-col">
                  {/* Header */}
                  <div className="[background:#0f172a] pt-12 pr-5 pb-6 pl-5 text-[#fff]">
                    <div className="text-[16px] font-extrabold mb-1">Body Metrics</div>
                    <div className="text-[12px] text-[#94a3b8]">Updated 2 days ago</div>
                  </div>

                  {/* Content Area */}
                  <div className="p-5 flex-1 overflow-y-auto">
                    
                    {/* Weight Card */}
                    <div className="[background:#fff] p-4 rounded-2xl [border:1px_solid_#e2e8f0] mb-4 flex justify-between items-center">
                       <div>
                         <div className="text-[12px] text-[#64748b] font-semibold uppercase mb-1">Weight</div>
                         <div className="text-[24px] font-black text-[#0f172a]">76.4 <span className="text-[14px] text-[#94a3b8]">kg</span></div>
                       </div>
                       <div className="[background:#dcfce7] text-[#16a34a] py-1 px-2 rounded-[100px] text-[12px] font-bold flex items-center gap-1">
                         <TrendingUp size={14} /> -1.2kg
                       </div>
                    </div>

                    {/* Chart Mockup */}
                    <div className="[background:#fff] p-4 rounded-2xl [border:1px_solid_#e2e8f0] mb-4">
                       <div className="text-[13px] font-bold text-[#0f172a] mb-4">3-Month Trend</div>
                       <div className="flex items-end h-[80px] gap-3 [border-bottom:1px_solid_#f1f5f9] pb-2">
                          <div className="flex-1 h-[40%] [background:#bfdbfe] rounded-[4px_4px_0_0]" />
                          <div className="flex-1 h-[60%] [background:#93c5fd] rounded-[4px_4px_0_0]" />
                          <div className="flex-1 h-[80%] [background:#60a5fa] rounded-[4px_4px_0_0]" />
                          <div className="flex-1 h-[70%] [background:#3b82f6] rounded-[4px_4px_0_0]" />
                          <div className="flex-1 h-[50%] [background:#2563eb] rounded-[4px_4px_0_0]" />
                       </div>
                    </div>

                    {/* Macro Card */}
                    <div className="[background:#fff] p-4 rounded-2xl [border:1px_solid_#e2e8f0]">
                       <div className="text-[13px] font-bold text-[#0f172a] mb-3">Today's Macros</div>
                       
                       <div className="flex justify-between mb-2 text-[12px] font-semibold">
                          <span className="text-[#64748b]">Protein</span>
                          <span className="text-[#0f172a]">120 / 150g</span>
                       </div>
                       <div className="w-full h-[6px] [background:#f1f5f9] rounded-sm mb-4 overflow-hidden">
                          <div className="w-[80%] h-full [background:#3b82f6]" />
                       </div>

                       <div className="flex justify-between mb-2 text-[12px] font-semibold">
                          <span className="text-[#64748b]">Carbs</span>
                          <span className="text-[#0f172a]">180 / 200g</span>
                       </div>
                       <div className="w-full h-[6px] [background:#f1f5f9] rounded-sm overflow-hidden">
                          <div className="w-[90%] h-full [background:#f59e0b]" />
                       </div>
                    </div>

                  </div>
                </div>
              </div>
              <div className="absolute right-5 top-[20%] w-[160px] h-[160px] rounded-[50%] [background:#2563eb] [filter:blur(60px)] opacity-40 -z-1" />
              <div className="absolute left-0 bottom-5 w-[200px] h-[200px] rounded-[50%] [background:#8b5cf6] [filter:blur(70px)] opacity-30 -z-1" />
            </div>
          </div>
        </div>
      </section>

      {/* ══ STAT ROW ══ */}
      <div className="[background:#fff] [border-bottom:1px_solid_#f1f5f9]">
        <div className="max-w-[1100px] my-0 mx-auto py-0 px-8 grid [grid-template-columns:repeat(4,1fr)] gap-0">
          {[{
          val: '+45%',
          label: 'Retention rate'
        }, {
          val: 'Visual',
          label: 'Progress tracking'
        }, {
          val: '100%',
          label: 'Data security'
        }, {
          val: 'Automated',
          label: 'Macro adherence'
        }].map((s, i) => <div key={i} style={{
          borderRight: i < 3 ? '1px solid #f1f5f9' : 'none'
        }} className="py-8 px-6 text-center">
              <div className="text-[34px] font-black text-[#3b82f6] tracking-[-1px]">{s.val}</div>
              <div className="text-[13px] text-[#64748b] font-semibold mt-1">{s.label}</div>
            </div>)}
        </div>
      </div>

      {/* ══ PAIN POINTS ══ */}
      <section className="[background:#f8fafc] py-24 px-0">
        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8">
          <div className="text-center max-w-[680px] mt-0 mr-auto mb-16 ml-auto">
            <span className="[background:#fee2e2] text-[#dc2626] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">The Problem</span>
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">Motivation dies in the dark.</h2>
            <p className="text-[18px] text-[#64748b] leading-[1.7]">Members work hard, but when they don't see immediate changes in the mirror, they assume they are failing. Without hard data to prove their progress, they cancel their subscription.</p>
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
            <span className="[background:#eff6ff] text-[#3b82f6] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">How It Works</span>
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">Visualize success.</h2>
          </div>

          <div className="[background:#0f172a] rounded-[32px] overflow-hidden max-w-[960px] my-0 mx-auto [box-shadow:0_40px_80px_rgba(0,0,0,0.3)]">
            <div className="flex gap-2 [border-bottom:1px_solid_rgba(255,255,255,0.08)] p-4">
              {tabs.map((t, i) => <button key={i} onClick={() => setActiveTab(i)} style={{
              border: `1px solid ${activeTab === i ? 'rgba(255,255,255,0.12)' : 'transparent'}`,
              background: activeTab === i ? 'rgba(255,255,255,0.08)' : 'transparent'
            }} className="flex-1 flex flex-col items-center gap-2 py-5 px-3 rounded-2xl cursor-pointer [transition:all_0.2s]">
                  <div style={{
                background: activeTab === i ? '#3b82f6' : 'rgba(255,255,255,0.05)',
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
                      <CheckCircle2 size={17} color="#60a5fa" className="[flex-shrink:0px]" /> {b}
                    </li>)}
                </ul>
              </div>
              <div className="w-[240px] [flex-shrink:0px] aspect-[4/3] [background:#1e293b] rounded-[20px] [border:5px_solid_#334155] flex flex-col items-center justify-center gap-3 [box-shadow:0_20px_60px_rgba(0,0,0,0.4)]">
                {activeTab === 1 ? <Camera size={40} color="#334155" /> : activeTab === 2 ? <Utensils size={40} color="#334155" /> : <LineChart size={40} color="#334155" />}
                <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#475569] text-center py-0 px-3 leading-[1.5]">📷 App Dashboard UI</span>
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
      <section className="[background:linear-gradient(135deg,#1e3a8a_0%,#1e40af_100%)] py-24 px-8 text-center">
        <div className="max-w-[680px] my-0 mx-auto text-[#fff]">
          <div className="w-[64px] h-[64px] [background:rgba(255,255,255,0.12)] rounded-[50%] flex items-center justify-center mt-0 mr-auto mb-8 ml-auto">
            <LineChart size={30} color="#fff" />
          </div>
          <h2 className="text-[48px] font-black mb-5 leading-[1.1] tracking-[-1.5px]">Prove your results.</h2>
          <p className="text-[18px] text-[#93c5fd] leading-[1.7] mb-10">Retain members longer by showing them undeniable, data-backed proof of their transformation.</p>
          <div className="flex gap-4 justify-center flex-wrap mb-6">
            <button className="py-4 px-9 [background:#fff] text-[#1e3a8a] [border:none] rounded-[14px] text-[15px] font-extrabold cursor-pointer [box-shadow:0_8px_32px_rgba(0,0,0,0.15)]">
              Start Free Trial <ArrowRight size={17} className="inline [vertical-align:middle] ml-1.5" />
            </button>
            <button className="py-4 px-9 [background:transparent] text-[#fff] [border:2px_solid_rgba(255,255,255,0.35)] rounded-[14px] text-[15px] font-bold cursor-pointer">Talk to Sales</button>
          </div>
        </div>
      </section>

      <Footer />
    </div>;
};
export default BMIMacroReports;