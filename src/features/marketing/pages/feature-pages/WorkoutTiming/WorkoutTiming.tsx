import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, Timer, History, Trophy, Dumbbell, Clock, CalendarHeart, Zap } from 'lucide-react';
import { Navbar, Footer } from '@/features/marketing/pages/Home/Home';
const painPoints = [{
  icon: <Clock size={22} color="#f87171" />,
  title: "Scrolling Instagram between sets",
  desc: "A 1-minute rest turns into a 5-minute distraction, leading to cold muscles, a crowded gym floor, and suboptimal gains."
}, {
  icon: <Dumbbell size={22} color="#f87171" />,
  title: "Forgetting last week's weight",
  desc: "Members constantly asking themselves 'Did I lift 60kg or 65kg last Tuesday?' because they don't track progressive overload."
}, {
  icon: <History size={22} color="#f87171" />,
  title: "Losing track of sets",
  desc: "The classic 'Was that set 3 or set 4?' dilemma that every lifter faces when they don't actively log their workout."
}, {
  icon: <Timer size={22} color="#f87171" />,
  title: "Clunky third-party apps",
  desc: "Members using separate apps for timers, another for logging, and another for their gym access. It's too much friction."
}];
const tabs = [{
  label: "Smart Rest Timers",
  sub: "Keep the pace",
  title: "Auto-starting rest countdowns.",
  desc: "As soon as a member logs a set, a customizable rest timer automatically starts. It can even buzz their smartwatch or phone when it's time for the next set.",
  bullets: ["Auto-starts on set completion", "Haptic feedback (vibration)", "Custom rest periods per exercise"]
}, {
  label: "Live Logging",
  sub: "Track every rep",
  title: "Progressive overload made easy.",
  desc: "Members simply tap to log reps and weight. The app automatically pulls up their last logged weight for that exercise, ensuring they are always pushing for more.",
  bullets: ["Auto-fills previous weights", "1-tap set completion", "Volume & tonnage tracking"]
}, {
  label: "PR Celebrations",
  sub: "Gamify the workout",
  title: "Celebrate every milestone.",
  desc: "When a member hits a new One Rep Max (1RM) or volume record, the app explodes with confetti and awards them a digital badge they can share on social media.",
  bullets: ["Automatic 1RM calculation", "Social media share cards", "Confetti animations"]
}];
const scenarios = [{
  icon: <Zap size={22} color="#fbbf24" />,
  title: "The Perfect Superset",
  desc: "A member alternates between bench press and pull-ups. The app manages the transition, timing a strict 45-second rest before prompting the next exercise."
}, {
  icon: <Trophy size={22} color="#8b5cf6" />,
  title: "Hitting a 100kg Deadlift",
  desc: "A member finally pulls 100kg. The app recognizes the PR, fires a celebration animation, and the member instantly shares the milestone to their Instagram Story."
}, {
  icon: <CalendarHeart size={22} color="#ec4899" />,
  title: "Looking Back at Progress",
  desc: "After 6 months, a member opens their 'Strength Journey' tab to see a beautiful graph of their squat strength doubling since they joined your gym."
}];
const faqs = [{
  q: "Does the timer work if the phone screen is locked?",
  a: "Yes. The timer utilizes background notifications and haptics, so it will vibrate the phone or smartwatch even when the screen is locked."
}, {
  q: "Can trainers see what the members are logging?",
  a: "Absolutely. If a trainer is assigned to a member, they can view a live feed of the member's workout logs and volume tracking directly from the Trainer App."
}, {
  q: "How does the app calculate 1RM?",
  a: "We use standard strength formulas (like Epley or Brzycki) based on the weight and reps logged in a set to estimate their One Rep Max dynamically."
}, {
  q: "What if there is poor internet in the basement gym?",
  a: "No problem. The live logging works completely offline. As soon as the member connects to Wi-Fi upstairs, the entire workout syncs to the cloud."
}];
export const WorkoutTiming: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const tabIcons = [<Timer size={20} />, <Dumbbell size={20} />, <Trophy size={20} />];
  return <div className="[background:#fff] min-h-screen [font-family:Inter,Segoe_UI,sans-serif]">
      <Navbar onLogin={() => {}} />

      {/* ══ HERO — Yellow / Amber gradient ══ */}
      <section className="[background:linear-gradient(135deg,#78350f_0%,#d97706_50%,#f59e0b_100%)] text-[#fff] pt-35 pb-25 relative overflow-hidden">
        <div className="absolute top-[-20%] right-[-5%] w-[600px] h-[600px] rounded-[50%] [background:rgba(252,211,77,0.15)] [filter:blur(120px)] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[5%] w-[400px] h-[400px] rounded-[50%] [background:rgba(251,191,36,0.2)] [filter:blur(90px)] pointer-events-none" />

        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8 relative z-1">
          <div className="grid [grid-template-columns:1fr_1fr] gap-20 items-center">

            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 [background:rgba(255,255,255,0.1)] [border:1px_solid_rgba(255,255,255,0.18)] py-1.5 px-4 rounded-[100px] text-[11px] font-bold uppercase tracking-[0.1em] mb-6 text-[#fef3c7]">
                <span className="w-[7px] h-[7px] rounded-[50%] [background:#fcd34d] inline-block" />
                Workout Logging & Timing
              </div>

              <h1 className="text-[60px] font-black leading-[1.08] mt-0 mr-0 mb-6 ml-0 text-[#fff] tracking-[-2px]">
                Never miss a set.{' '}
                <span className="[background:linear-gradient(90deg,#fcd34d,#fef3c7)] [webkit-background-clip:text] [webkit-text-fill-color:transparent]">
                  Never guess the weight.
                </span>
              </h1>

              <p className="text-[18px] leading-[1.7] text-[#fef3c7] mb-10 max-w-[480px]">
                Keep your members engaged on the floor with smart rest timers, progressive overload tracking, and personalized PR celebrations — all built into your gym's app.
              </p>

              <div className="flex gap-4 mb-9 flex-wrap">
                <button className="py-3.5 px-8 [background:#d97706] text-[#fff] [border:none] rounded-[14px] text-[15px] font-bold cursor-pointer flex items-center gap-2 [box-shadow:0_8px_32px_rgba(217,119,6,0.4)]">
                  Start Free Trial <ArrowRight size={18} />
                </button>
                <button className="py-3.5 px-8 [background:transparent] text-[#fff] [border:1.5px_solid_rgba(255,255,255,0.28)] rounded-[14px] text-[15px] font-bold cursor-pointer">
                  See it in action
                </button>
              </div>

              <div className="flex gap-6 flex-wrap">
                {['Smart Haptic Timers', 'Offline Support', 'Auto 1RM Calcs'].map(t => <span key={t} className="flex items-center gap-1.5 text-[13px] font-semibold text-[#fef3c7]">
                    <CheckCircle2 size={14} color="#fcd34d" /> {t}
                  </span>)}
              </div>
            </div>

            {/* Right — App Mockup for Logging */}
            <div className="flex justify-center relative">
              <div className="w-[280px] [background:#1e293b] rounded-[40px] p-2 [box-shadow:0_40px_80px_rgba(0,0,0,0.5)] relative [border:2px_solid_#334155]">
                <div className="absolute top-2 left-[50%] [transform:translateX(-50%)] w-[100px] h-[24px] [background:#000] [border-bottom-left-radius:16px] [border-bottom-right-radius:16px] z-10"></div>
                
                <div className="[background:#fff] rounded-[32px] overflow-hidden h-[580px] relative flex flex-col">
                  {/* Timer Header */}
                  <div className="[background:#d97706] pt-12 pr-5 pb-6 pl-5 text-[#fff] text-center">
                    <div className="text-[12px] font-semibold text-[rgba(255,255,255,0.8)] mb-1 uppercase">Resting</div>
                    <div className="text-[48px] font-extrabold [font-family:monospace] tracking-[-2px]">00:42</div>
                    <div className="w-full h-[4px] [background:rgba(255,255,255,0.2)] rounded-xs mt-3 overflow-hidden">
                       <div className="w-[60%] h-full [background:#fff]" />
                    </div>
                  </div>

                  {/* Logging Area */}
                  <div className="p-5 flex-1">
                    <div className="text-[16px] font-extrabold text-[#0f172a] mb-4">Barbell Squat</div>
                    
                    {/* Logged Sets */}
                    <div className="flex flex-col gap-2 mb-4">
                      <div className="flex items-center justify-between py-3 px-4 [background:#f8fafc] rounded-xl [border:1px_solid_#e2e8f0]">
                         <div className="flex gap-3 items-center">
                            <div className="w-[24px] h-[24px] rounded-[50%] [background:#e2e8f0] flex items-center justify-center text-[11px] font-bold text-[#64748b]">1</div>
                            <div className="text-[14px] font-semibold text-[#0f172a]">80 kg × 10</div>
                         </div>
                         <CheckCircle2 size={18} color="#10b981" />
                      </div>
                      <div className="flex items-center justify-between py-3 px-4 [background:#f8fafc] rounded-xl [border:1px_solid_#e2e8f0]">
                         <div className="flex gap-3 items-center">
                            <div className="w-[24px] h-[24px] rounded-[50%] [background:#e2e8f0] flex items-center justify-center text-[11px] font-bold text-[#64748b]">2</div>
                            <div className="text-[14px] font-semibold text-[#0f172a]">85 kg × 8</div>
                         </div>
                         <CheckCircle2 size={18} color="#10b981" />
                      </div>
                    </div>

                    {/* Current Set Input */}
                    <div className="p-4 [border:2px_solid_#fbbf24] rounded-2xl [background:#fffbeb]">
                      <div className="text-[12px] font-bold text-[#b45309] mb-3 uppercase">Set 3 (Target: 90kg)</div>
                      <div className="flex gap-2">
                        <input type="text" defaultValue="90" className="flex-1 py-2.5 px-3 [border:1px_solid_#fcd34d] rounded-lg text-[15px] font-bold text-center [background:#fff]" />
                        <div className="flex items-center text-[#64748b] text-[14px]">kg</div>
                        <input type="text" defaultValue="8" className="flex-1 py-2.5 px-3 [border:1px_solid_#fcd34d] rounded-lg text-[15px] font-bold text-center [background:#fff]" />
                        <div className="flex items-center text-[#64748b] text-[14px]">reps</div>
                      </div>
                      <button className="w-full p-3 [background:#d97706] text-[#fff] [border:none] rounded-lg text-[14px] font-extrabold mt-3 opacity-50">Finish Rest First</button>
                    </div>

                  </div>
                </div>
              </div>
              <div className="absolute right-5 top-[20%] w-[160px] h-[160px] rounded-[50%] [background:#f59e0b] [filter:blur(60px)] opacity-40 -z-1" />
              <div className="absolute left-0 bottom-5 w-[200px] h-[200px] rounded-[50%] [background:#d97706] [filter:blur(70px)] opacity-30 -z-1" />
            </div>
          </div>
        </div>
      </section>

      {/* ══ STAT ROW ══ */}
      <div className="[background:#fff] [border-bottom:1px_solid_#f1f5f9]">
        <div className="max-w-[1100px] my-0 mx-auto py-0 px-8 grid [grid-template-columns:repeat(4,1fr)] gap-0">
          {[{
          val: '100%',
          label: 'Offline support'
        }, {
          val: 'Auto',
          label: 'Rest calculation'
        }, {
          val: '1-Tap',
          label: 'History recall'
        }, {
          val: 'Smart',
          label: '1RM Estimates'
        }].map((s, i) => <div key={i} style={{
          borderRight: i < 3 ? '1px solid #f1f5f9' : 'none'
        }} className="py-8 px-6 text-center">
              <div className="text-[34px] font-black text-[#d97706] tracking-[-1px]">{s.val}</div>
              <div className="text-[13px] text-[#64748b] font-semibold mt-1">{s.label}</div>
            </div>)}
        </div>
      </div>

      {/* ══ PAIN POINTS ══ */}
      <section className="[background:#f8fafc] py-24 px-0">
        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8">
          <div className="text-center max-w-[680px] mt-0 mr-auto mb-16 ml-auto">
            <span className="[background:#fee2e2] text-[#dc2626] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">The Problem</span>
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">Stop guessing on the gym floor.</h2>
            <p className="text-[18px] text-[#64748b] leading-[1.7]">Members who don't track their workouts hit plateaus faster, get frustrated, and churn. Taking out a notebook or juggling 3 different apps is annoying.</p>
          </div>
          <div className="grid [grid-template-columns:1fr_1fr] gap-6 max-w-[900px] my-0 mx-auto">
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
            <span className="[background:#fef3c7] text-[#d97706] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">How It Works</span>
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">Everything in one flow.</h2>
          </div>

          <div className="[background:#0f172a] rounded-[32px] overflow-hidden max-w-[960px] my-0 mx-auto [box-shadow:0_40px_80px_rgba(0,0,0,0.3)]">
            <div className="flex gap-2 [border-bottom:1px_solid_rgba(255,255,255,0.08)] p-4">
              {tabs.map((t, i) => <button key={i} onClick={() => setActiveTab(i)} style={{
              border: `1px solid ${activeTab === i ? 'rgba(255,255,255,0.12)' : 'transparent'}`,
              background: activeTab === i ? 'rgba(255,255,255,0.08)' : 'transparent'
            }} className="flex-1 flex flex-col items-center gap-2 py-5 px-3 rounded-2xl cursor-pointer [transition:all_0.2s]">
                  <div style={{
                background: activeTab === i ? '#d97706' : 'rgba(255,255,255,0.05)',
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
                      <CheckCircle2 size={17} color="#fbbf24" className="[flex-shrink:0px]" /> {b}
                    </li>)}
                </ul>
              </div>
              <div className="w-[240px] [flex-shrink:0px] aspect-[4/3] [background:#1e293b] rounded-[20px] [border:5px_solid_#334155] flex flex-col items-center justify-center gap-3 [box-shadow:0_20px_60px_rgba(0,0,0,0.4)]">
                <Timer size={40} color="#334155" />
                <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#475569] text-center py-0 px-3 leading-[1.5]">📷 App Timer Mockup</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ SCENARIOS ══ */}
      <section className="[background:#f8fafc] py-24 px-0 [border-top:1px_solid_#f1f5f9]">
        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8">
          <div className="text-center max-w-[680px] mt-0 mr-auto mb-16 ml-auto">
            <span className="[background:#fef3c7] text-[#d97706] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">Real Scenarios</span>
            <h2 className="text-[44px] font-black text-[#0f172a] m-0 leading-[1.1] tracking-[-1.5px]">Better workouts, automatically.</h2>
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
      <section className="[background:linear-gradient(135deg,#92400e_0%,#78350f_100%)] py-24 px-8 text-center">
        <div className="max-w-[680px] my-0 mx-auto text-[#fff]">
          <div className="w-[64px] h-[64px] [background:rgba(255,255,255,0.12)] rounded-[50%] flex items-center justify-center mt-0 mr-auto mb-8 ml-auto">
            <Clock size={30} color="#fff" />
          </div>
          <h2 className="text-[48px] font-black mb-5 leading-[1.1] tracking-[-1.5px]">Make every set count.</h2>
          <p className="text-[18px] text-[#fcd34d] leading-[1.7] mb-10">Upgrade your members' experience with smart logging and auto-timers, driving better results and higher retention.</p>
          <div className="flex gap-4 justify-center flex-wrap mb-6">
            <button className="py-4 px-9 [background:#fff] text-[#92400e] [border:none] rounded-[14px] text-[15px] font-extrabold cursor-pointer [box-shadow:0_8px_32px_rgba(0,0,0,0.15)]">
              Start Free Trial <ArrowRight size={17} className="inline [vertical-align:middle] ml-1.5" />
            </button>
            <button className="py-4 px-9 [background:transparent] text-[#fff] [border:2px_solid_rgba(255,255,255,0.35)] rounded-[14px] text-[15px] font-bold cursor-pointer">Talk to Sales</button>
          </div>
        </div>
      </section>

      <Footer />
    </div>;
};
export default WorkoutTiming;