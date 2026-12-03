import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, Clock, BarChart2, Calendar, Users, Star, Smartphone, TrendingUp, Zap, Target, DollarSign, ClipboardList, UserCheck, Award } from 'lucide-react';
import { Navbar, Footer } from '@/features/marketing/pages/Home/Home';
const painPoints = [{
  icon: <Clock size={22} color="#f87171" />,
  title: "PT sessions tracked in paper registers",
  desc: "Trainers log sessions in notebooks or Excel. At month-end, you're manually counting sessions to calculate dues — errors guaranteed."
}, {
  icon: <DollarSign size={22} color="#f87171" />,
  title: "Clients dispute session counts",
  desc: "No proof, no records. Clients argue about how many PT sessions remain, and you have no audit trail to resolve it professionally."
}, {
  icon: <BarChart2 size={22} color="#f87171" />,
  title: "Zero visibility into client progress",
  desc: "Body measurements, strength milestones, and weight loss tracked in scattered WhatsApp messages. Nothing centralized, nothing shareable."
}, {
  icon: <Calendar size={22} color="#f87171" />,
  title: "Renewals fall through the cracks",
  desc: "PT packages expire silently. No auto-reminder means the client stops coming. You notice only when their name vanishes from the roster."
}];
const tabs = [{
  label: "Sessions",
  sub: "Log & track every PT",
  title: "Every session. Logged instantly.",
  desc: "Trainers mark sessions complete from their mobile app the moment they happen. Client gets notified. Balance updates automatically. No paper, no confusion — an exact audit trail you can show any client, any time.",
  bullets: ["One-tap session logging from trainer app", "Client session balance auto-updates", "Full session history with timestamps"]
}, {
  label: "Progress",
  sub: "Client body metrics",
  title: "Track the transformation, not just the session.",
  desc: "Log body weight, body fat %, chest, waist, hip measurements, and strength milestones after every session. Generate a visual progress chart for the client. Nothing motivates renewals like showing them their own data.",
  bullets: ["Weight, body fat, girth measurements", "Progress photos linked to session dates", "Auto-generated progress PDF for client"]
}, {
  label: "Billing",
  sub: "PT packages & renewals",
  title: "PT packages that sell and renew themselves.",
  desc: "Create unlimited PT package types — 8 sessions, 12 sessions, monthly, quarterly. Assign to members, track remaining sessions, and fire automatic renewal reminders 3 days before the package expires.",
  bullets: ["Flexible session-count packages", "Auto renewal WhatsApp reminder", "Online payment link on renewal nudge"]
}];
const scenarios = [{
  icon: <Award size={22} color="#f59e0b" />,
  title: "Client asks 'how many sessions left?'",
  desc: "Trainer opens the app. Shows client the remaining session count and last session date in real time. Zero arguments, zero awkwardness."
}, {
  icon: <Target size={22} color="#ef4444" />,
  title: "Month-end PT billing in 2 minutes",
  desc: "Every session logged. Every package tracked. Export a clean billing report or send individual payment links — done before your morning chai."
}, {
  icon: <TrendingUp size={22} color="#22c55e" />,
  title: "Progress report closes the renewal",
  desc: "Client says she's thinking about it. You pull up 3 months of body measurements and a before/after comparison. She renews on the spot."
}, {
  icon: <Users size={22} color="#3b82f6" />,
  title: "Trainer assigned, client notified",
  desc: "Assign a PT trainer to a new client. Client gets a WhatsApp introducing the trainer, their bio, and schedule. Professional from day one."
}, {
  icon: <Zap size={22} color="#8b5cf6" />,
  title: "Package expires → auto WhatsApp fires",
  desc: "3 days before expiry, a renewal reminder with a payment link goes out automatically. No reminder, no manual follow-up needed."
}, {
  icon: <Star size={22} color="#ec4899" />,
  title: "Top PT clients get referral rewards",
  desc: "Tag high-value PT clients, export their contact list, and send a referral campaign with one click. Your best clients bring you more clients."
}];
const steps = [{
  title: "Create PT packages",
  desc: "Define session counts, validity, and pricing once. Reuse for every client."
}, {
  title: "Assign trainer & client",
  desc: "Link a PT trainer to the member. Both get app access immediately."
}, {
  title: "Log sessions live",
  desc: "Trainer taps 'Session Done'. Balance updates. Client sees it in real time."
}, {
  title: "Auto-renew reminders",
  desc: "System sends WhatsApp 3 days before package expires. Client pays, package extends."
}];
const faqs = [{
  q: "Can a member have both a gym membership and a PT package?",
  a: "Yes. PT packages are completely separate from the gym membership. A member can hold an active annual membership and an 8-session PT package simultaneously, each tracked independently."
}, {
  q: "What if the trainer forgets to log a session?",
  a: "Admins can manually add sessions with a date and note. Every manual addition is logged with the admin's name for full accountability."
}, {
  q: "Can clients see their own session history?",
  a: "Yes. The member app shows remaining sessions, completed session history with dates, and progress measurements logged by the trainer."
}, {
  q: "How does PT billing work with Razorpay?",
  a: "When a renewal reminder fires, a payment link is included. The client pays online, the package auto-extends, and the trainer is notified. Zero manual steps."
}, {
  q: "Can one member have multiple active PT packages?",
  a: "Yes — for example, a strength package and a yoga package from different trainers, each with its own session balance and history."
}];
export const PTManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const tabIcons = [<ClipboardList size={20} />, <BarChart2 size={20} />, <DollarSign size={20} />];
  return <div className="[background:#fff] min-h-screen [font-family:Inter,Segoe_UI,sans-serif]">
      <Navbar onLogin={() => {}} />

      {/* ══ HERO — deep navy + indigo gradient ══ */}
      <section className="[background:linear-gradient(135deg,#0a0a23_0%,#1e1b4b_55%,#312e81_100%)] text-[#fff] pt-35 pb-25 relative overflow-hidden">
        <div className="absolute top-[-25%] right-[-8%] w-[560px] h-[560px] rounded-[50%] [background:rgba(99,102,241,0.2)] [filter:blur(100px)] pointer-events-none" />
        <div className="absolute bottom-[-15%] left-[8%] w-[380px] h-[380px] rounded-[50%] [background:rgba(139,92,246,0.15)] [filter:blur(80px)] pointer-events-none" />

        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8 relative z-1">
          <div className="grid [grid-template-columns:1fr_1fr] gap-20 items-center">

            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 [background:rgba(255,255,255,0.1)] [border:1px_solid_rgba(255,255,255,0.18)] py-1.5 px-4 rounded-[100px] text-[11px] font-bold uppercase tracking-[0.1em] mb-6 text-[#c7d2fe]">
                <span className="w-[7px] h-[7px] rounded-[50%] [background:#818cf8] inline-block" />
                PT Management
              </div>

              <h1 className="text-[60px] font-black leading-[1.08] mt-0 mr-0 mb-6 ml-0 text-[#fff] tracking-[-2px]">
                Every PT session.{' '}
                <span className="[background:linear-gradient(90deg,#a5b4fc,#c4b5fd)] [webkit-background-clip:text] [webkit-text-fill-color:transparent]">
                  Tracked. Billed. Renewed.
                </span>
              </h1>

              <p className="text-[18px] leading-[1.7] text-[#c7d2fe] mb-10 max-w-[480px]">
                Replace PT paper registers with a live session tracker. Clients see their balance, trainers log in one tap, and renewals happen automatically. Your PT revenue — finally under control.
              </p>

              <div className="flex gap-4 mb-9 flex-wrap">
                <button className="py-3.5 px-8 [background:#6366f1] text-[#fff] [border:none] rounded-[14px] text-[15px] font-bold cursor-pointer flex items-center gap-2 [box-shadow:0_8px_32px_rgba(99,102,241,0.4)]">
                  Start Free Trial <ArrowRight size={18} />
                </button>
                <button className="py-3.5 px-8 [background:transparent] text-[#fff] [border:1.5px_solid_rgba(255,255,255,0.28)] rounded-[14px] text-[15px] font-bold cursor-pointer">
                  Book a Demo
                </button>
              </div>

              <div className="flex gap-6 flex-wrap">
                {['Session audit trail', 'Auto renewal reminders', 'Progress tracking built-in'].map(t => <span key={t} className="flex items-center gap-1.5 text-[13px] font-semibold text-[#c7d2fe]">
                    <CheckCircle2 size={14} color="#818cf8" /> {t}
                  </span>)}
              </div>
            </div>

            {/* Right — PT session card mockup */}
            <div className="flex justify-center relative">
              <div className="w-full max-w-[380px] [background:#fff] rounded-3xl [box-shadow:0_40px_80px_rgba(0,0,0,0.4)] overflow-hidden">
                {/* Header */}
                <div className="[background:linear-gradient(135deg,#6366f1,#8b5cf6)] py-5 px-6">
                  <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-[rgba(255,255,255,0.7)] mb-1.5">Active PT Package</div>
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-black text-[26px] text-[#fff]">Priya Sharma</div>
                      <div className="text-[13px] text-[rgba(255,255,255,0.75)]">Strength & Conditioning · Ravi Kumar</div>
                    </div>
                    <div className="w-[48px] h-[48px] rounded-[50%] [background:rgba(255,255,255,0.2)] flex items-center justify-center font-black text-[16px] text-[#fff]">PS</div>
                  </div>
                </div>

                {/* Session balance */}
                <div className="py-5 px-6 [border-bottom:1px_solid_#f1f5f9]">
                  <div className="flex justify-between mb-3.5">
                    <div className="text-center">
                      <div className="text-[32px] font-black text-[#6366f1]">4</div>
                      <div className="text-[11px] font-semibold text-[#94a3b8] uppercase tracking-[0.06em]">Remaining</div>
                    </div>
                    <div className="text-center">
                      <div className="text-[32px] font-black text-[#0f172a]">8</div>
                      <div className="text-[11px] font-semibold text-[#94a3b8] uppercase tracking-[0.06em]">Total</div>
                    </div>
                    <div className="text-center">
                      <div className="text-[32px] font-black text-[#16a34a]">4</div>
                      <div className="text-[11px] font-semibold text-[#94a3b8] uppercase tracking-[0.06em]">Done</div>
                    </div>
                  </div>
                  <div className="h-[8px] [background:#f1f5f9] rounded-[100px] overflow-hidden">
                    <div className="h-full w-[50%] [background:linear-gradient(90deg,#6366f1,#8b5cf6)] rounded-[100px]" />
                  </div>
                  <div className="text-[11px] text-[#94a3b8] text-right mt-1.5 font-medium">Expires Dec 15, 2026</div>
                </div>

                {/* Recent sessions */}
                <div className="pt-3 pr-6 pb-4 pl-6">
                  <div className="text-[12px] font-bold text-[#64748b] uppercase tracking-[0.08em] mb-3">Recent Sessions</div>
                  {[{
                  date: 'Jul 17',
                  note: 'Deadlift PR: 80kg',
                  done: true
                }, {
                  date: 'Jul 15',
                  note: 'Upper body hypertrophy',
                  done: true
                }, {
                  date: 'Jul 13',
                  note: 'HIIT cardio circuit',
                  done: true
                }].map((s, i) => <div key={i} style={{
                  borderBottom: i < 2 ? '1px solid #f8fafc' : 'none'
                }} className="flex items-center gap-3 py-2 px-0">
                      <div className="w-[28px] h-[28px] rounded-[50%] [background:#eef2ff] flex items-center justify-center">
                        <CheckCircle2 size={14} color="#6366f1" />
                      </div>
                      <div className="flex-1">
                        <div className="text-[13px] font-bold text-[#0f172a]">{s.note}</div>
                        <div className="text-[11px] text-[#94a3b8]">{s.date}</div>
                      </div>
                    </div>)}
                </div>

                <div className="pt-3 pr-6 pb-5 pl-6">
                  <button className="w-full [background:#6366f1] text-[#fff] [border:none] rounded-xl py-3 px-0 font-bold text-[14px] cursor-pointer flex items-center justify-center gap-2">
                    <UserCheck size={16} /> Log Today's Session
                  </button>
                </div>
              </div>

              <div className="absolute top-[20%] w-[130px] h-[130px] rounded-[50%] [background:#818cf8] [filter:blur(50px)] opacity-30 -z-1 -right-10" />
              <div className="absolute w-[160px] h-[160px] rounded-[50%] [background:#8b5cf6] [filter:blur(60px)] opacity-20 -z-1 -left-7.5 -bottom-5" />
            </div>
          </div>
        </div>
      </section>

      {/* ══ STAT ROW ══ */}
      <div className="[background:#fff] [border-bottom:1px_solid_#f1f5f9]">
        <div className="max-w-[1100px] my-0 mx-auto py-0 px-8 grid [grid-template-columns:repeat(4,1fr)] gap-0">
          {[{
          val: '1 tap',
          label: 'Session logging speed'
        }, {
          val: '0',
          label: 'Session count disputes'
        }, {
          val: 'Auto',
          label: 'Renewal reminders sent'
        }, {
          val: '100%',
          label: 'Audit trail accuracy'
        }].map((s, i) => <div key={i} style={{
          borderRight: i < 3 ? '1px solid #f1f5f9' : 'none'
        }} className="py-8 px-6 text-center">
              <div className="text-[34px] font-black text-[#6366f1] tracking-[-1px]">{s.val}</div>
              <div className="text-[13px] text-[#64748b] font-semibold mt-1">{s.label}</div>
            </div>)}
        </div>
      </div>

      {/* ══ PAIN POINTS ══ */}
      <section className="[background:#f8fafc] py-24 px-0">
        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8">
          <div className="text-center max-w-[680px] mt-0 mr-auto mb-16 ml-auto">
            <span className="[background:#fee2e2] text-[#dc2626] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">The Problem</span>
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">PT revenue is leaking everywhere.</h2>
            <p className="text-[18px] text-[#64748b] leading-[1.7]">Most gyms lose 20–30% of PT revenue to under-counted sessions, missed renewals, and disputes that could have been prevented.</p>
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
            <span className="[background:#ffedd5] text-[#ea580c] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">How It Works</span>
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">Sessions. Progress. Billing. One system.</h2>
          </div>

          <div className="[background:#0f172a] rounded-[32px] overflow-hidden max-w-[960px] my-0 mx-auto [box-shadow:0_40px_80px_rgba(0,0,0,0.3)]">
            <div className="flex gap-2 [border-bottom:1px_solid_rgba(255,255,255,0.08)] p-4">
              {tabs.map((t, i) => <button key={i} onClick={() => setActiveTab(i)} style={{
              border: `1px solid ${activeTab === i ? 'rgba(255,255,255,0.12)' : 'transparent'}`,
              background: activeTab === i ? 'rgba(255,255,255,0.08)' : 'transparent'
            }} className="flex-1 flex flex-col items-center gap-2 py-5 px-3 rounded-2xl cursor-pointer [transition:all_0.2s]">
                  <div style={{
                background: activeTab === i ? '#ea580c' : 'rgba(255,255,255,0.05)',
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
                      <CheckCircle2 size={17} color="#fb923c" className="[flex-shrink:0px]" /> {b}
                    </li>)}
                </ul>
              </div>
              <div className="w-[240px] [flex-shrink:0px] aspect-[4/3] [background:#1e293b] rounded-[20px] [border:5px_solid_#334155] flex flex-col items-center justify-center gap-3 [box-shadow:0_20px_60px_rgba(0,0,0,0.4)]">
                <Smartphone size={40} color="#334155" />
                <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#475569] text-center py-0 px-3 leading-[1.5]">📷 Add screenshot</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ SCENARIOS ══ */}
      <section className="[background:#f8fafc] py-24 px-0 [border-top:1px_solid_#f1f5f9]">
        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8">
          <div className="text-center max-w-[680px] mt-0 mr-auto mb-16 ml-auto">
            <span className="[background:#ffedd5] text-[#ea580c] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">Real Scenarios</span>
            <h2 className="text-[44px] font-black text-[#0f172a] m-0 leading-[1.1] tracking-[-1.5px]">PT management that actually pays for itself.</h2>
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

      {/* ══ STEPS ══ */}
      <section className="[background:#fff] py-24 px-0 [border-top:1px_solid_#f1f5f9]">
        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8">
          <div className="text-center max-w-[680px] mt-0 mr-auto mb-16 ml-auto">
            <span className="[background:#ffedd5] text-[#ea580c] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">Setup</span>
            <h2 className="text-[44px] font-black text-[#0f172a] m-0 leading-[1.1] tracking-[-1.5px]">PT live in 4 steps. Running forever.</h2>
          </div>
          <div className="grid [grid-template-columns:repeat(4,1fr)] gap-6 max-w-[1100px] mt-0 mr-auto mb-12 ml-auto">
            {steps.map((s, i) => <div key={i} className="[background:#fff] pt-8 pr-6 pb-7 pl-6 rounded-[20px] [border:1px_solid_#f1f5f9] [box-shadow:0_4px_20px_rgba(0,0,0,0.02)] relative mt-5">
                <div className="absolute left-6 w-[36px] h-[36px] rounded-[50%] [background:#ea580c] text-[#fff] flex items-center justify-center font-extrabold text-[14px] [box-shadow:0_4px_12px_rgba(234,88,12,0.3)] [border:3px_solid_#fff] -top-4.5">{i + 1}</div>
                <h3 className="text-[16px] font-extrabold text-[#0f172a] mb-2.5 mt-2">{s.title}</h3>
                <p className="text-[13px] text-[#64748b] leading-[1.65] m-0">{s.desc}</p>
              </div>)}
          </div>
        </div>
      </section>

      {/* ══ FAQ ══ */}
      <section className="[background:#f8fafc] py-24 px-0 [border-top:1px_solid_#f1f5f9]">
        <div className="max-w-[720px] my-0 mx-auto py-0 px-8">
          <h2 className="text-[44px] font-black text-[#0f172a] text-center mb-12 tracking-[-1.5px]">Frequently asked</h2>
          <div className="flex flex-col gap-3">
            {faqs.map((f, i) => <div key={i} className="[background:#fff] [border:1px_solid_#e2e8f0] rounded-[18px] overflow-hidden [box-shadow:0_2px_10px_rgba(0,0,0,0.02)]">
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
      <section className="[background:linear-gradient(135deg,#ea580c_0%,#dc2626_100%)] py-24 px-8 text-center">
        <div className="max-w-[680px] my-0 mx-auto text-[#fff]">
          <div className="w-[64px] h-[64px] [background:rgba(255,255,255,0.12)] rounded-[50%] flex items-center justify-center mt-0 mr-auto mb-8 ml-auto">
            <Target size={30} color="#fff" />
          </div>
          <h2 className="text-[48px] font-black mb-5 leading-[1.1] tracking-[-1.5px]">Stop letting PT revenue walk out the door.</h2>
          <p className="text-[18px] text-[#fed7aa] leading-[1.7] mb-10">Every session logged. Every package tracked. Every renewal sent automatically. Your PT business — finally running like a business.</p>
          <div className="flex gap-4 justify-center flex-wrap mb-6">
            <button className="py-4 px-9 [background:#fff] text-[#ea580c] [border:none] rounded-[14px] text-[15px] font-extrabold cursor-pointer [box-shadow:0_8px_32px_rgba(0,0,0,0.15)]">
              Start Free Trial <ArrowRight size={17} className="inline [vertical-align:middle] ml-1.5" />
            </button>
            <button className="py-4 px-9 [background:transparent] text-[#fff] [border:2px_solid_rgba(255,255,255,0.35)] rounded-[14px] text-[15px] font-bold cursor-pointer">Book a Demo</button>
          </div>
          <p className="text-[13px] text-[#fed7aa] font-medium">No setup fees • Cancel anytime • Built for modern gyms</p>
        </div>
      </section>

      <Footer />
    </div>;
};
export default PTManagement;