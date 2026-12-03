import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, Gamepad2, Flame, Trophy, Target, Star, Dumbbell } from 'lucide-react';
import { Navbar, Footer } from '@/features/marketing/pages/Home/Home';
const painPoints = [{
  icon: <Flame size={22} color="#f87171" />,
  title: "The month 2 drop-off",
  desc: "Most new members lose their motivation exactly 6 weeks after joining. They fall out of their routine because going to the gym starts feeling like a chore."
}, {
  icon: <Target size={22} color="#f87171" />,
  title: "Skipping the hard stuff",
  desc: "Members constantly skipping leg day or avoiding cardio because there's no immediate reward for pushing through the uncomfortable workouts."
}, {
  icon: <Star size={22} color="#f87171" />,
  title: "Zero community engagement",
  desc: "Everyone comes in with headphones, lifts in silence, and leaves. There is no gym culture or friendly competition to make them stay long-term."
}];
const tabs = [{
  label: "Quests & Challenges",
  sub: "Daily objectives",
  title: "Turn workouts into side quests.",
  desc: "Set up auto-generating daily quests like 'Burn 500 Calories' or 'Hit a new Leg Press PR'. Members earn XP and badges for completing them in the app.",
  bullets: ["Auto-assigned daily quests", "Gym-wide weekly challenges", "Custom XP payouts"]
}, {
  label: "Attendance Streaks",
  sub: "Keep them coming back",
  title: "Build unbreakable habits.",
  desc: "Members build a 'fire streak' for every consecutive day they visit the gym. The fear of losing a 30-day streak is the strongest motivation to show up.",
  bullets: ["Automatic check-in detection", "Streak milestones", "'Streak freeze' rewards"]
}, {
  label: "Leaderboards & Rewards",
  sub: "Friendly competition",
  title: "Reward your most active members.",
  desc: "Members rank on the gym's monthly leaderboard based on XP. Top performers can redeem XP for real-world rewards like a free protein shake or a merch t-shirt.",
  bullets: ["Monthly reset leaderboards", "Custom reward store", "Push notification announcements"]
}];
const faqs = [{
  q: "Can I choose what rewards members get?",
  a: "Yes! The Reward Store is fully customizable. You can set the XP cost for anything: a free water bottle, 10% off their next renewal, or a free guest pass."
}, {
  q: "Do I have to manually verify the challenges?",
  a: "Most challenges (like attendance, logging a specific exercise, or hitting a PR) are verified automatically by the app. Custom challenges can be verified by trainers."
}, {
  q: "Can members opt-out of the leaderboard?",
  a: "Yes, privacy is important. Members can choose to hide their profile from the public gym leaderboard while still earning personal XP."
}, {
  q: "How does the streak system handle rest days?",
  a: "You can define 'Rest Day allowances' in the settings (e.g., visiting 4 times a week maintains the streak) or offer 'Streak Freezes' they can buy with XP."
}];
export const DailyChallenges: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const tabIcons = [<Target size={20} />, <Flame size={20} />, <Trophy size={20} />];
  return <div className="[background:#fff] min-h-screen [font-family:Inter,Segoe_UI,sans-serif]">
      <Navbar onLogin={() => {}} />

      {/* ══ HERO — Violet / Purple gradient ══ */}
      <section className="[background:linear-gradient(135deg,#4c1d95_0%,#7c3aed_50%,#8b5cf6_100%)] text-[#fff] pt-35 pb-25 relative overflow-hidden">
        <div className="absolute top-[-20%] right-[-5%] w-[600px] h-[600px] rounded-[50%] [background:rgba(196,181,253,0.15)] [filter:blur(120px)] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[5%] w-[400px] h-[400px] rounded-[50%] [background:rgba(139,92,246,0.2)] [filter:blur(90px)] pointer-events-none" />

        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8 relative z-1">
          <div className="grid [grid-template-columns:1fr_1fr] gap-20 items-center">

            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 [background:rgba(255,255,255,0.1)] [border:1px_solid_rgba(255,255,255,0.18)] py-1.5 px-4 rounded-[100px] text-[11px] font-bold uppercase tracking-[0.1em] mb-6 text-[#ddd6fe]">
                <span className="w-[7px] h-[7px] rounded-[50%] [background:#a78bfa] inline-block" />
                Gamification
              </div>

              <h1 className="text-[60px] font-black leading-[1.08] mt-0 mr-0 mb-6 ml-0 text-[#fff] tracking-[-2px]">
                Level up.{' '}
                <span className="[background:linear-gradient(90deg,#a78bfa,#ede9fe)] [webkit-background-clip:text] [webkit-text-fill-color:transparent]">
                  Literally.
                </span>
              </h1>

              <p className="text-[18px] leading-[1.7] text-[#ede9fe] mb-10 max-w-[480px]">
                Stop gym churn by making fitness fun. Implement streaks, daily quests, XP points, and leaderboards to keep your members addicted to progress.
              </p>

              <div className="flex gap-4 mb-9 flex-wrap">
                <button className="py-3.5 px-8 [background:#a78bfa] text-[#fff] [border:none] rounded-[14px] text-[15px] font-bold cursor-pointer flex items-center gap-2 [box-shadow:0_8px_32px_rgba(167,139,250,0.4)]">
                  Start Free Trial <ArrowRight size={18} />
                </button>
                <button className="py-3.5 px-8 [background:transparent] text-[#fff] [border:1.5px_solid_rgba(255,255,255,0.28)] rounded-[14px] text-[15px] font-bold cursor-pointer">
                  View Reward Examples
                </button>
              </div>

              <div className="flex gap-6 flex-wrap">
                {['Daily Quests', 'Custom Rewards', 'Live Leaderboards'].map(t => <span key={t} className="flex items-center gap-1.5 text-[13px] font-semibold text-[#ddd6fe]">
                    <CheckCircle2 size={14} color="#a78bfa" /> {t}
                  </span>)}
              </div>
            </div>

            {/* Right — App Mockup for Gamification */}
            <div className="flex justify-center relative">
              <div className="w-[280px] [background:#1e293b] rounded-[40px] p-2 [box-shadow:0_40px_80px_rgba(0,0,0,0.5)] relative [border:2px_solid_#334155]">
                <div className="absolute top-2 left-[50%] [transform:translateX(-50%)] w-[100px] h-[24px] [background:#000] [border-bottom-left-radius:16px] [border-bottom-right-radius:16px] z-10"></div>
                
                <div className="[background:#f8fafc] rounded-[32px] overflow-hidden h-[580px] relative flex flex-col">
                  {/* Header */}
                  <div className="[background:#0f172a] pt-12 pr-5 pb-6 pl-5 text-[#fff]">
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex items-center gap-3">
                         <div className="w-[48px] h-[48px] rounded-[50%] [background:#4c1d95] [border:2px_solid_#a78bfa] flex items-center justify-center text-[20px]">👤</div>
                         <div>
                           <div className="text-[16px] font-extrabold">Level 12</div>
                           <div className="text-[12px] text-[#94a3b8]">Pro Athlete</div>
                         </div>
                      </div>
                      <div className="flex items-center gap-1.5 [background:#f59e0b] py-1 px-2 rounded-[100px] text-[#fff] text-[12px] font-bold">
                        <Flame size={14} fill="#fff" /> 14
                      </div>
                    </div>
                    {/* XP Bar */}
                    <div className="text-[11px] font-semibold text-[#cbd5e1] mb-2 flex justify-between">
                      <span>2,450 XP</span>
                      <span>3,000 XP to Lvl 13</span>
                    </div>
                    <div className="w-full h-[8px] [background:rgba(255,255,255,0.1)] rounded-sm overflow-hidden">
                       <div className="w-[80%] h-full [background:#a78bfa]" />
                    </div>
                  </div>

                  {/* Quests Area */}
                  <div className="p-5 flex-1 overflow-y-auto">
                    <div className="text-[14px] font-extrabold text-[#0f172a] mb-3 flex justify-between items-center">
                      Daily Quests <span className="text-[11px] text-[#8b5cf6] [background:#ede9fe] py-0.5 px-2 rounded-[100px]">Resets in 4h</span>
                    </div>
                    
                    <div className="flex flex-col gap-3">
                      {/* Completed Quest */}
                      <div className="[background:#fff] p-4 rounded-2xl [border:1px_solid_#e2e8f0] flex items-center gap-4 opacity-60">
                        <div className="w-[40px] h-[40px] rounded-xl [background:#dcfce7] flex items-center justify-center text-[#16a34a]">
                           <CheckCircle2 size={24} />
                        </div>
                        <div className="flex-1">
                           <div className="text-[13px] font-bold text-[#0f172a] line-through">Check in before 8 AM</div>
                           <div className="text-[11px] text-[#64748b]">+50 XP</div>
                        </div>
                      </div>

                      {/* Active Quest */}
                      <div className="[background:#fff] p-4 rounded-2xl [border:1px_solid_#c4b5fd] [box-shadow:0_4px_12px_rgba(139,92,246,0.1)] flex items-center gap-4">
                        <div className="w-[40px] h-[40px] rounded-xl [background:#ede9fe] flex items-center justify-center text-[#8b5cf6]">
                           <Dumbbell size={20} />
                        </div>
                        <div className="flex-1">
                           <div className="text-[13px] font-bold text-[#0f172a]">Log 4 sets of Squats</div>
                           <div className="w-full h-[4px] [background:#f1f5f9] rounded-xs mt-2 overflow-hidden">
                              <div className="w-[50%] h-full [background:#8b5cf6]" />
                           </div>
                           <div className="text-[10px] text-[#8b5cf6] font-semibold mt-1">2 / 4 sets • +100 XP</div>
                        </div>
                      </div>

                      {/* Active Quest 2 */}
                      <div className="[background:#fff] p-4 rounded-2xl [border:1px_solid_#e2e8f0] flex items-center gap-4">
                        <div className="w-[40px] h-[40px] rounded-xl [background:#f1f5f9] flex items-center justify-center text-[#64748b]">
                           <Target size={20} />
                        </div>
                        <div className="flex-1">
                           <div className="text-[13px] font-bold text-[#0f172a]">Burn 400 Calories</div>
                           <div className="text-[11px] text-[#64748b] mt-1">0 / 400 • +150 XP</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute right-5 top-[20%] w-[160px] h-[160px] rounded-[50%] [background:#8b5cf6] [filter:blur(60px)] opacity-40 -z-1" />
              <div className="absolute left-0 bottom-5 w-[200px] h-[200px] rounded-[50%] [background:#c026d3] [filter:blur(70px)] opacity-30 -z-1" />
            </div>
          </div>
        </div>
      </section>

      {/* ══ STAT ROW ══ */}
      <div className="[background:#fff] [border-bottom:1px_solid_#f1f5f9]">
        <div className="max-w-[1100px] my-0 mx-auto py-0 px-8 grid [grid-template-columns:repeat(4,1fr)] gap-0">
          {[{
          val: '+40%',
          label: 'Retention rate'
        }, {
          val: 'Auto',
          label: 'Quest generation'
        }, {
          val: '100%',
          label: 'Customizable rewards'
        }, {
          val: 'Viral',
          label: 'Social sharing'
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
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">Consistency is boring.</h2>
            <p className="text-[18px] text-[#64748b] leading-[1.7]">Building a habit is incredibly difficult. Without immediate dopamine hits and short-term goals, members inevitably lose the motivation they had on day one.</p>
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
            <span className="[background:#ede9fe] text-[#8b5cf6] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">How It Works</span>
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">Make fitness addictive.</h2>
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
                <Gamepad2 size={40} color="#334155" />
                <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#475569] text-center py-0 px-3 leading-[1.5]">📷 App Gamification UI</span>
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
            <Gamepad2 size={30} color="#fff" />
          </div>
          <h2 className="text-[48px] font-black mb-5 leading-[1.1] tracking-[-1.5px]">Make them want to come back.</h2>
          <p className="text-[18px] text-[#d8b4fe] leading-[1.7] mb-10">Drive engagement and retention to all-time highs by turning their fitness journey into a game they can't put down.</p>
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
export default DailyChallenges;