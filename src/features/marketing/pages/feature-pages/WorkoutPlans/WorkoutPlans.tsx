import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, Dumbbell, ClipboardList, Target, CalendarRange, Flame, Activity, ListChecks } from 'lucide-react';
import { Navbar, Footer } from '@/features/marketing/pages/Home/Home';
const painPoints = [{
  icon: <ClipboardList size={22} color="#a78bfa" />,
  title: "Messy paper cards",
  desc: "Trainers write workouts on paper that members lose, sweat on, or misread. There's no proper tracking of past performance."
}, {
  icon: <CalendarRange size={22} color="#a78bfa" />,
  title: "One-size-fits-all routines",
  desc: "Gyms often give the exact same generic 3-day split to a 20-year-old athlete and a 55-year-old beginner."
}, {
  icon: <Activity size={22} color="#a78bfa" />,
  title: "No progression tracking",
  desc: "Members don't know what weight they lifted last week, leading to plateaued results and eventually, canceled memberships."
}];
const tabs = [{
  label: "Custom Builder",
  sub: "Drag & drop workouts",
  title: "Build perfectly tailored plans in minutes.",
  desc: "Use our visual workout builder to drag and drop exercises, set sets, reps, rest times, and RPE. Create anything from a simple full-body circuit to a complex powerlifting block.",
  bullets: ["Drag & drop interface", "Set specific rest timers", "Superset & circuit support"]
}, {
  label: "Template Library",
  sub: "Save time for trainers",
  title: "Stop reinventing the wheel.",
  desc: "Create and save master templates for common goals (e.g., '12-Week Hypertrophy', 'Beginner Fat Loss'). Trainers can assign these templates to clients and make minor tweaks as needed.",
  bullets: ["Save unlimited templates", "One-click assignment", "Standardize your gym's coaching"]
}, {
  label: "Member App View",
  sub: "Interactive logging",
  title: "A digital logbook they'll actually use.",
  desc: "Members see their assigned workout beautifully formatted in their app. They can tap to log their weights, check off sets, and see exactly what they lifted last time.",
  bullets: ["Historical performance data", "Automatic rest timers", "Confetti upon workout completion"]
}];
const scenarios = [{
  icon: <Dumbbell size={22} color="#8b5cf6" />,
  title: "The VIP Client",
  desc: "Your premium PT client gets a bespoke 5-day split. When they log their Monday squats, the trainer immediately gets a notification and can send an encouraging message."
}, {
  icon: <ListChecks size={22} color="#10b981" />,
  title: "The Group Class Prep",
  desc: "The head coach publishes the 'Workout of the Day' (WOD) to the entire gym. Members check their app before arriving so they know exactly what to expect."
}, {
  icon: <Flame size={22} color="#f43f5e" />,
  title: "Breaking Plateaus",
  desc: "A member is stuck on their bench press. The app shows their progression chart flatlining, prompting their trainer to swap the exercise for a dumbbell variation."
}];
const faqs = [{
  q: "Can members create their own workout plans?",
  a: "Yes! While trainers can assign locked plans, members can also use the builder to create their own custom routines if they prefer to train independently."
}, {
  q: "Does it support supersets and drop sets?",
  a: "Absolutely. You can group exercises into supersets, giant sets, or designate sets as drop sets, AMRAPs, or warm-ups."
}, {
  q: "Can I sell premium workout programs?",
  a: "Yes, you can create a 12-week program and put it behind a paywall. Members can purchase it directly through the app, unlocking a new revenue stream for your gym."
}, {
  q: "Is the exercise database customizable?",
  a: "GymInvite comes with 500+ built-in exercises, but you can add your own custom movements, complete with your own video demonstrations."
}];
export const WorkoutPlans: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const tabIcons = [<ClipboardList size={20} />, <Target size={20} />, <Dumbbell size={20} />];
  return <div className="[background:#fff] min-h-screen [font-family:Inter,Segoe_UI,sans-serif]">
      <Navbar onLogin={() => {}} />

      {/* ══ HERO — Purple gradient ══ */}
      <section className="[background:linear-gradient(135deg,#4c1d95_0%,#6d28d9_50%,#8b5cf6_100%)] text-[#fff] pt-35 pb-25 relative overflow-hidden">
        <div className="absolute top-[-20%] right-[-5%] w-[600px] h-[600px] rounded-[50%] [background:rgba(167,139,250,0.15)] [filter:blur(120px)] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[5%] w-[400px] h-[400px] rounded-[50%] [background:rgba(139,92,246,0.2)] [filter:blur(90px)] pointer-events-none" />

        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8 relative z-1">
          <div className="grid [grid-template-columns:1fr_1fr] gap-20 items-center">

            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 [background:rgba(255,255,255,0.1)] [border:1px_solid_rgba(255,255,255,0.18)] py-1.5 px-4 rounded-[100px] text-[11px] font-bold uppercase tracking-[0.1em] mb-6 text-[#ddd6fe]">
                <span className="w-[7px] h-[7px] rounded-[50%] [background:#a78bfa] inline-block" />
                Workout Plans
              </div>

              <h1 className="text-[60px] font-black leading-[1.08] mt-0 mr-0 mb-6 ml-0 text-[#fff] tracking-[-2px]">
                Smarter programming.{' '}
                <span className="[background:linear-gradient(90deg,#c4b5fd,#f5f3ff)] [webkit-background-clip:text] [webkit-text-fill-color:transparent]">
                  Better results.
                </span>
              </h1>

              <p className="text-[18px] leading-[1.7] text-[#ede9fe] mb-10 max-w-[480px]">
                Build, assign, and track custom workout routines. Ditch the paper logbooks and give your members a premium digital coaching experience.
              </p>

              <div className="flex gap-4 mb-9 flex-wrap">
                <button className="py-3.5 px-8 [background:#7c3aed] text-[#fff] [border:none] rounded-[14px] text-[15px] font-bold cursor-pointer flex items-center gap-2 [box-shadow:0_8px_32px_rgba(124,58,237,0.4)]">
                  Start Free Trial <ArrowRight size={18} />
                </button>
                <button className="py-3.5 px-8 [background:transparent] text-[#fff] [border:1.5px_solid_rgba(255,255,255,0.28)] rounded-[14px] text-[15px] font-bold cursor-pointer">
                  View Demo Plan
                </button>
              </div>

              <div className="flex gap-6 flex-wrap">
                {['Drag-and-drop builder', 'Superset support', 'In-app logging'].map(t => <span key={t} className="flex items-center gap-1.5 text-[13px] font-semibold text-[#ddd6fe]">
                    <CheckCircle2 size={14} color="#a78bfa" /> {t}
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
                    <div className="text-[16px] font-extrabold mb-1">Hypertrophy Block</div>
                    <div className="text-[12px] text-[#94a3b8]">Week 4 • Day 1: Push</div>
                  </div>

                  {/* Content Area */}
                  <div className="p-5 flex-1 overflow-y-auto">
                    
                    {/* Exercise Card 1 */}
                    <div className="[background:#fff] p-4 rounded-2xl [border:1px_solid_#e2e8f0] mb-4">
                       <div className="flex justify-between items-start mb-3">
                         <div>
                           <div className="text-[14px] font-extrabold text-[#0f172a]">Bench Press</div>
                           <div className="text-[12px] text-[#64748b] mt-0.5">4 sets • 8-10 reps</div>
                         </div>
                         <div className="[background:#f3e8ff] text-[#9333ea] w-[24px] h-[24px] rounded-[50%] flex items-center justify-center text-[12px] font-bold">A</div>
                       </div>
                       
                       {/* Sets */}
                       <div className="flex flex-col gap-2">
                         <div className="grid [grid-template-columns:30px_1fr_1fr_30px] gap-2 items-center text-[12px]">
                           <span className="text-[#94a3b8] font-semibold">1</span>
                           <input type="text" value="60 kg" readOnly className="[background:#f1f5f9] [border:none] p-2 rounded-md text-center font-semibold text-[#0f172a]" />
                           <input type="text" value="10 reps" readOnly className="[background:#f1f5f9] [border:none] p-2 rounded-md text-center font-semibold text-[#0f172a]" />
                           <div className="w-[24px] h-[24px] rounded-md [background:#22c55e] text-[#fff] flex items-center justify-center"><CheckCircle2 size={14} /></div>
                         </div>
                         <div className="grid [grid-template-columns:30px_1fr_1fr_30px] gap-2 items-center text-[12px]">
                           <span className="text-[#94a3b8] font-semibold">2</span>
                           <input type="text" value="65 kg" readOnly className="[background:#f1f5f9] [border:none] p-2 rounded-md text-center font-semibold text-[#0f172a]" />
                           <input type="text" value="8 reps" readOnly className="[background:#f1f5f9] [border:none] p-2 rounded-md text-center font-semibold text-[#0f172a]" />
                           <div className="w-[24px] h-[24px] rounded-md [background:#22c55e] text-[#fff] flex items-center justify-center"><CheckCircle2 size={14} /></div>
                         </div>
                         <div className="grid [grid-template-columns:30px_1fr_1fr_30px] gap-2 items-center text-[12px]">
                           <span className="text-[#94a3b8] font-semibold">3</span>
                           <input type="text" placeholder="kg" className="[background:#fff] [border:1px_solid_#cbd5e1] p-2 rounded-md text-center" />
                           <input type="text" placeholder="reps" className="[background:#fff] [border:1px_solid_#cbd5e1] p-2 rounded-md text-center" />
                           <div className="w-[24px] h-[24px] rounded-md [border:2px_solid_#cbd5e1]"></div>
                         </div>
                       </div>
                    </div>

                    {/* Superset indicator */}
                    <div className="flex items-center gap-3 mb-4">
                      <div className="h-[1px] [background:#e2e8f0] flex-1"></div>
                      <div className="text-[10px] font-bold text-[#8b5cf6] uppercase tracking-[0.05em] [background:#f3e8ff] py-1 px-3 rounded-[100px]">Superset B</div>
                      <div className="h-[1px] [background:#e2e8f0] flex-1"></div>
                    </div>

                    {/* Exercise Card 2 */}
                    <div className="[background:#fff] p-4 rounded-2xl [border:1px_solid_#e2e8f0] mb-4">
                       <div className="flex justify-between items-start">
                         <div>
                           <div className="text-[14px] font-extrabold text-[#0f172a]">Incline DB Press</div>
                           <div className="text-[12px] text-[#64748b] mt-0.5">3 sets • 10-12 reps</div>
                         </div>
                       </div>
                    </div>
                    
                    <div className="[background:#fff] p-4 rounded-2xl [border:1px_solid_#e2e8f0]">
                       <div className="flex justify-between items-start">
                         <div>
                           <div className="text-[14px] font-extrabold text-[#0f172a]">Pec Deck Fly</div>
                           <div className="text-[12px] text-[#64748b] mt-0.5">3 sets • 12-15 reps</div>
                         </div>
                       </div>
                    </div>

                  </div>
                  
                  {/* Finish Button */}
                  <div className="p-4 [background:#fff] [border-top:1px_solid_#e2e8f0]">
                    <button className="w-full p-3.5 [background:#8b5cf6] text-[#fff] [border:none] rounded-xl text-[14px] font-bold">Finish Workout</button>
                  </div>
                </div>
              </div>
              <div className="absolute right-5 top-[20%] w-[160px] h-[160px] rounded-[50%] [background:#7c3aed] [filter:blur(60px)] opacity-40 -z-1" />
              <div className="absolute left-0 bottom-5 w-[200px] h-[200px] rounded-[50%] [background:#c026d3] [filter:blur(70px)] opacity-30 -z-1" />
            </div>
          </div>
        </div>
      </section>

      {/* ══ SCENARIOS ══ */}
      <section className="[background:#f8fafc] py-24 px-0 [border-top:1px_solid_#f1f5f9]">
        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8">
          <div className="text-center max-w-[680px] mt-0 mr-auto mb-16 ml-auto">
            <span className="[background:#f3e8ff] text-[#8b5cf6] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">Real Scenarios</span>
            <h2 className="text-[44px] font-black text-[#0f172a] m-0 leading-[1.1] tracking-[-1.5px]">Workouts without friction.</h2>
          </div>
          <div className="grid [grid-template-columns:repeat(3,1fr)] gap-6 max-w-[1100px] my-0 mx-auto">
            {scenarios.map((s, i) => <div key={i} className="[background:#fff] p-7 rounded-[20px] [border:1px_solid_#f1f5f9] [box-shadow:0_2px_16px_rgba(0,0,0,0.02)]">
                <div className="w-[40px] h-[40px] [background:#f8fafc] rounded-[10px] flex items-center justify-center mb-5">{s.icon}</div>
                <h3 className="text-[15px] font-extrabold text-[#0f172a] mb-2">{s.title}</h3>
                <p className="text-[13px] text-[#64748b] leading-[1.65] m-0">{s.desc}</p>
              </div>)}
          </div>
        </div>
      </section>

      {/* ══ STAT ROW ══ */}
      <div className="[background:#fff] [border-bottom:1px_solid_#f1f5f9]">
        <div className="max-w-[1100px] my-0 mx-auto py-0 px-8 grid [grid-template-columns:repeat(4,1fr)] gap-0">
          {[{
          val: 'Minutes',
          label: 'To build a full program'
        }, {
          val: 'Unlimited',
          label: 'Workout templates'
        }, {
          val: '100%',
          label: 'Digital logging'
        }, {
          val: 'Visual',
          label: 'Progress tracking'
        }].map((s, i) => <div key={i} style={{
          borderRight: i < 3 ? '1px solid #f1f5f9' : 'none'
        }} className="py-8 px-6 text-center">
              <div className="text-[34px] font-black text-[#8b5cf6] tracking-[-1px]">{s.val}</div>
              <div className="text-[13px] text-[#64748b] font-semibold mt-1">{s.label}</div>
            </div>)}
        </div>
      </div>

      {/* ══ PAIN POINTS ══ */}
      <section className="[background:#f8fafc] py-24 px-0">
        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8">
          <div className="text-center max-w-[680px] mt-0 mr-auto mb-16 ml-auto">
            <span className="[background:#fee2e2] text-[#dc2626] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">The Problem</span>
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">Paper cards belong in the 90s.</h2>
            <p className="text-[18px] text-[#64748b] leading-[1.7]">Relying on paper logbooks or scattered WhatsApp messages leads to lost data, confused members, and trainers wasting hours on manual programming.</p>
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
            <span className="[background:#f3e8ff] text-[#8b5cf6] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">How It Works</span>
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">Precision programming.</h2>
          </div>

          <div className="[background:#0f172a] rounded-[32px] overflow-hidden max-w-[960px] my-0 mx-auto [box-shadow:0_40px_80px_rgba(0,0,0,0.3)]">
            <div className="flex gap-2 [border-bottom:1px_solid_rgba(255,255,255,0.08)] p-4">
              {tabs.map((t, i) => <button key={i} onClick={() => setActiveTab(i)} style={{
              border: `1px solid ${activeTab === i ? 'rgba(255,255,255,0.12)' : 'transparent'}`,
              background: activeTab === i ? 'rgba(255,255,255,0.08)' : 'transparent'
            }} className="flex-1 flex flex-col items-center gap-2 py-5 px-3 rounded-2xl cursor-pointer [transition:all_0.2s]">
                  <div style={{
                background: activeTab === i ? '#8b5cf6' : 'rgba(255,255,255,0.05)',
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
                      <CheckCircle2 size={17} color="#a78bfa" className="[flex-shrink:0px]" /> {b}
                    </li>)}
                </ul>
              </div>
              <div className="w-[240px] [flex-shrink:0px] aspect-[4/3] [background:#1e293b] rounded-[20px] [border:5px_solid_#334155] flex flex-col items-center justify-center gap-3 [box-shadow:0_20px_60px_rgba(0,0,0,0.4)]">
                {activeTab === 0 ? <ClipboardList size={40} color="#334155" /> : activeTab === 1 ? <Target size={40} color="#334155" /> : <Dumbbell size={40} color="#334155" />}
                <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#475569] text-center py-0 px-3 leading-[1.5]">
                  {activeTab === 0 ? 'Builder UI' : activeTab === 1 ? 'Template List' : 'Member Logbook'}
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
      <section className="[background:linear-gradient(135deg,#4c1d95_0%,#3b0764_100%)] py-24 px-8 text-center">
        <div className="max-w-[680px] my-0 mx-auto text-[#fff]">
          <div className="w-[64px] h-[64px] [background:rgba(255,255,255,0.12)] rounded-[50%] flex items-center justify-center mt-0 mr-auto mb-8 ml-auto">
            <ClipboardList size={30} color="#fff" />
          </div>
          <h2 className="text-[48px] font-black mb-5 leading-[1.1] tracking-[-1.5px]">Train smarter today.</h2>
          <p className="text-[18px] text-[#d8b4fe] leading-[1.7] mb-10">Transform how your gym programs and tracks workouts with our powerful builder and member app.</p>
          <div className="flex gap-4 justify-center flex-wrap mb-6">
            <button className="py-4 px-9 [background:#fff] text-[#4c1d95] [border:none] rounded-[14px] text-[15px] font-extrabold cursor-pointer [box-shadow:0_8px_32px_rgba(0,0,0,0.15)]">
              Start Free Trial <ArrowRight size={17} className="inline [vertical-align:middle] ml-1.5" />
            </button>
            <button className="py-4 px-9 [background:transparent] text-[#fff] [border:2px_solid_rgba(255,255,255,0.35)] rounded-[14px] text-[15px] font-bold cursor-pointer">Talk to Sales</button>
          </div>
        </div>
      </section>

      <Footer />
    </div>;
};
export default WorkoutPlans;