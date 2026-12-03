import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, DollarSign, Calendar, BarChart2, Users, Clock, Star, Clipboard, Smartphone, TrendingUp, Zap, ShieldCheck, Award } from 'lucide-react';
import { Navbar, Footer } from '@/features/marketing/pages/Home/Home';

/* ─── static data ─────────────────────────────────── */
const painPoints = [{
  icon: <DollarSign size={22} color="#f87171" />,
  title: "Payout disputes every month",
  desc: "Manually calculating commission splits from raw attendance data causes errors, arguments, and delayed payments that kill trainer morale."
}, {
  icon: <Calendar size={22} color="#f87171" />,
  title: "Schedule clashes no one sees coming",
  desc: "Double-booking trainers across time slots, classes, and PT sessions — without a unified view — burns time and disappoints members."
}, {
  icon: <BarChart2 size={22} color="#f87171" />,
  title: "No visibility into trainer performance",
  desc: "You don't know which trainers are retaining members, hitting renewal rates, or slipping on attendance until it's already a problem."
}, {
  icon: <Clipboard size={22} color="#f87171" />,
  title: "Trainer plans live in WhatsApp",
  desc: "Workout plans are sent over chat, overwritten by accidents, and impossible to track. Members get inconsistent routines every week."
}];
const tabs = [{
  label: "Payouts",
  sub: "Auto commission engine",
  title: "Accurate payouts. Zero arguments.",
  desc: "Define each trainer's commission structure once — fixed salary, revenue share, or per-session fees. GymInvite auto-calculates payouts every month based on actual sessions logged, PT renewals, and attendance data.",
  bullets: ["Fixed, % share, or hybrid commission models", "Salary slips auto-generated as PDF", "Payout history visible to trainer in their app"]
}, {
  label: "Scheduling",
  sub: "Conflict-free calendar",
  title: "One calendar. Every trainer. Zero clashes.",
  desc: "Assign trainers to shifts, group classes, and PT slots from a single drag-and-drop calendar. Conflict alerts fire automatically if a trainer is double-booked. Members always know who they're meeting and when.",
  bullets: ["Drag-and-drop schedule builder", "Real-time conflict detection", "Trainer availability self-management"]
}, {
  label: "Performance",
  sub: "Data-backed reviews",
  title: "Know your best trainers before they leave.",
  desc: "Track each trainer's session completion rate, member renewal influence, attendance punctuality, and client progress scores. Spot high performers to reward, and low performers to coach — before members notice.",
  bullets: ["Per-trainer retention & renewal rate", "Session completion & punctuality scores", "Monthly performance report cards"]
}];
const scenarios = [{
  icon: <Award size={22} color="#8b5cf6" />,
  title: "Bonus trigger for top performers",
  desc: "Set a bonus rule: if a trainer logs 95%+ sessions with 90%+ member renewal, a bonus is auto-added to their next payout. Zero manual tracking."
}, {
  icon: <Users size={22} color="#3b82f6" />,
  title: "New trainer onboarding in 2 minutes",
  desc: "Add a trainer, assign their contract type, set availability windows, and link their members. They get an app login and are live before the day ends."
}, {
  icon: <Clock size={22} color="#f59e0b" />,
  title: "Trainer goes on leave — smooth handoff",
  desc: "Mark a trainer on leave. Their assigned members get auto-reassigned to available trainers and notified over WhatsApp. No calls, no confusion."
}, {
  icon: <Star size={22} color="#ec4899" />,
  title: "Member requests a specific trainer",
  desc: "A new member asks for 'the one who helped Priya lose 10kg'. You can look up trainer profiles, see specialisations, and assign in two taps."
}, {
  icon: <TrendingUp size={22} color="#22c55e" />,
  title: "End-of-month payout in one click",
  desc: "Every attendance log, PT renewal, and session note feeds directly into the payout engine. Month-end takes 60 seconds, not 4 hours."
}, {
  icon: <Zap size={22} color="#f97316" />,
  title: "Trainer app keeps staff accountable",
  desc: "Trainers log sessions, mark attendance, and share workout plans directly from their phone. The gym owner sees everything in real time."
}];
const steps = [{
  title: "Add trainer profile",
  desc: "Name, photo, specialisation, certifications, contact. Takes 90 seconds."
}, {
  title: "Set commission & contract",
  desc: "Choose fixed salary, per-session, or revenue-share. Save once, apply forever."
}, {
  title: "Assign members & slots",
  desc: "Pick their working hours and drag-assign existing members to their schedule."
}, {
  title: "Trainer goes live",
  desc: "They get app access, see their schedule, and start logging sessions immediately."
}];
const faqs = [{
  q: "Can a trainer see other trainers' data?",
  a: "No. Role-based access ensures each trainer only sees their own schedule, members, sessions, and payout history. Only admins have full visibility."
}, {
  q: "How does the commission calculator work?",
  a: "You define the rule once (e.g., '₹300 per PT session + 10% of the member's renewal value'). Every logged session and renewal automatically feeds into the monthly payout calculation."
}, {
  q: "Can trainers manage their own availability?",
  a: "Yes. Trainers can block unavailable slots from their mobile app. The scheduling view on the admin side updates in real time, preventing double bookings."
}, {
  q: "What happens to a trainer's members if they leave?",
  a: "You can bulk-reassign all their active members to one or more trainers in a single action. Members are notified automatically over WhatsApp."
}, {
  q: "Is the trainer app a separate download?",
  a: "No. Trainers use the same GymInvite mobile app with a trainer-specific view. There is nothing additional to install or configure."
}];

/* ─── component ───────────────────────────────────── */
export const TrainerManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const tabIcons = [<DollarSign size={20} />, <Calendar size={20} />, <BarChart2 size={20} />];
  return <div className="[background:#fff] min-h-screen [font-family:Inter,Segoe_UI,sans-serif]">
      <Navbar onLogin={() => {}} />

      {/* ══ HERO — teal/green gradient (different from Member Mgmt purple) ══ */}
      <section className="[background:linear-gradient(135deg,#052e16_0%,#064e3b_55%,#0f766e_100%)] text-[#fff] pt-35 pb-25 relative overflow-hidden">
        {/* blobs */}
        <div className="absolute top-[-25%] right-[-8%] w-[560px] h-[560px] rounded-[50%] [background:rgba(16,185,129,0.18)] [filter:blur(100px)] pointer-events-none" />
        <div className="absolute bottom-[-15%] left-[8%] w-[380px] h-[380px] rounded-[50%] [background:rgba(59,130,246,0.1)] [filter:blur(80px)] pointer-events-none" />

        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8 relative z-1">

          {/* back button — simple link style, no pill */}

          <div className="grid [grid-template-columns:1fr_1fr] gap-20 items-center">

            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 [background:rgba(255,255,255,0.1)] [border:1px_solid_rgba(255,255,255,0.18)] py-1.5 px-4 rounded-[100px] text-[11px] font-bold uppercase tracking-[0.1em] mb-6 text-[#a7f3d0]">
                <span className="w-[7px] h-[7px] rounded-[50%] [background:#34d399] inline-block" />
                Trainer Management
              </div>

              <h1 className="text-[60px] font-black leading-[1.08] mt-0 mr-0 mb-6 ml-0 text-[#fff] tracking-[-2px]">
                Your trainers.{' '}
                <span className="[background:linear-gradient(90deg,#6ee7b7,#67e8f9)] [webkit-background-clip:text] [webkit-text-fill-color:transparent]">
                  Paid right,
                </span>{' '}
                scheduled right.
              </h1>

              <p className="text-[18px] leading-[1.7] text-[#a7f3d0] mb-10 max-w-[480px]">
                Automated commission payouts, conflict-free scheduling, and real-time performance tracking — all in one place. Stop managing trainers in WhatsApp and Excel.
              </p>

              <div className="flex gap-4 mb-9 flex-wrap">
                <button className="py-3.5 px-8 [background:#059669] text-[#fff] [border:none] rounded-[14px] text-[15px] font-bold cursor-pointer flex items-center gap-2 [box-shadow:0_8px_32px_rgba(5,150,105,0.4)] [transition:transform_0.2s]">Start Free Trial <ArrowRight size={18} /></button>
                <button className="py-3.5 px-8 [background:transparent] text-[#fff] [border:1.5px_solid_rgba(255,255,255,0.28)] rounded-[14px] text-[15px] font-bold cursor-pointer">Book a Demo</button>
              </div>

              <div className="flex gap-6 flex-wrap">
                {['No manual payout math', 'WhatsApp notifications', 'Trainer mobile app included'].map(t => <span key={t} className="flex items-center gap-1.5 text-[13px] font-semibold text-[#6ee7b7]">
                    <CheckCircle2 size={14} color="#34d399" /> {t}
                  </span>)}
              </div>
            </div>

            {/* Right — dashboard mockup */}
            <div className="flex justify-center relative">
              <div className="w-full max-w-[380px] [background:#fff] rounded-3xl [box-shadow:0_40px_80px_rgba(0,0,0,0.4)] overflow-hidden [border:1px_solid_rgba(255,255,255,0.1)]">
                {/* Header bar */}
                <div className="[background:linear-gradient(135deg,#059669,#0d9488)] py-5 px-6 flex justify-between items-center">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-[rgba(255,255,255,0.7)] mb-1">Payout Preview — July 2026</div>
                    <div className="text-[28px] font-black text-[#fff]">₹1,24,500</div>
                    <div className="text-[12px] text-[rgba(255,255,255,0.7)] mt-0.5">4 trainers · 3 pending approval</div>
                  </div>
                  <div className="w-[44px] h-[44px] rounded-xl [background:rgba(255,255,255,0.15)] flex items-center justify-center">
                    <DollarSign size={22} color="#fff" />
                  </div>
                </div>

                {/* Trainer rows */}
                {[{
                name: 'Ravi Kumar',
                role: 'PT + Group',
                amount: '₹38,200',
                status: 'Approved',
                color: '#16a34a',
                bg: '#dcfce7'
              }, {
                name: 'Neha Sharma',
                role: 'Yoga Specialist',
                amount: '₹29,800',
                status: 'Pending',
                color: '#d97706',
                bg: '#fef3c7'
              }, {
                name: 'Arjun Mehta',
                role: 'Strength Coach',
                amount: '₹32,500',
                status: 'Approved',
                color: '#16a34a',
                bg: '#dcfce7'
              }, {
                name: 'Priya Patel',
                role: 'Zumba + Pilates',
                amount: '₹24,000',
                status: 'Review',
                color: '#7c3aed',
                bg: '#ede9fe'
              }].map((tr, i) => <div key={i} style={{
                borderBottom: i < 3 ? '1px solid #f1f5f9' : 'none'
              }} className="flex items-center justify-between py-3.5 px-6">
                    <div className="flex items-center gap-3">
                      <div style={{
                    background: `hsl(${i * 70 + 120},60%,85%)`
                  }} className="w-[36px] h-[36px] rounded-[50%] flex items-center justify-center font-extrabold text-[13px] text-[#1e293b]">
                        {tr.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="font-bold text-[13px] text-[#0f172a]">{tr.name}</div>
                        <div className="text-[11px] text-[#94a3b8] font-medium">{tr.role}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-extrabold text-[14px] text-[#0f172a]">{tr.amount}</div>
                      <span style={{
                    background: tr.bg,
                    color: tr.color
                  }} className="text-[10px] font-bold py-0.5 px-2 rounded-[100px]">{tr.status}</span>
                    </div>
                  </div>)}

                <div className="py-3.5 px-6 [background:#f8fafc] flex justify-center">
                  <button className="[background:#059669] text-[#fff] [border:none] rounded-[10px] py-2.5 px-7 font-bold text-[13px] cursor-pointer flex items-center gap-1.5">
                    Approve All & Pay <ArrowRight size={14} />
                  </button>
                </div>
              </div>

              {/* glow blobs */}
              <div className="absolute top-[20%] w-[130px] h-[130px] rounded-[50%] [background:#34d399] [filter:blur(50px)] opacity-30 -z-1 -right-10" />
              <div className="absolute w-[160px] h-[160px] rounded-[50%] [background:#0ea5e9] [filter:blur(60px)] opacity-20 -z-1 -left-7.5 -bottom-5" />
            </div>
          </div>
        </div>
      </section>

      {/* ══ STAT ROW ══ */}
      <div className="[background:#fff] [border-bottom:1px_solid_#f1f5f9]">
        <div className="max-w-[1100px] my-0 mx-auto py-0 px-8 grid [grid-template-columns:repeat(4,1fr)] gap-0">
          {[{
          val: '< 60s',
          label: 'Monthly payout calculation'
        }, {
          val: '0',
          label: 'Manual spreadsheet errors'
        }, {
          val: '100%',
          label: 'Session visibility for owners'
        }, {
          val: '24×7',
          label: 'Trainer app uptime'
        }].map((s, i) => <div key={i} style={{
          borderRight: i < 3 ? '1px solid #f1f5f9' : 'none'
        }} className="py-8 px-6 text-center">
              <div className="text-[34px] font-black text-[#059669] tracking-[-1px]">{s.val}</div>
              <div className="text-[13px] text-[#64748b] font-semibold mt-1">{s.label}</div>
            </div>)}
        </div>
      </div>

      {/* ══ PAIN POINTS ══ */}
      <section className="[background:#f8fafc] py-24 px-0">
        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8">
          <div className="text-center max-w-[680px] mt-0 mr-auto mb-16 ml-auto">
            <span className="[background:#fee2e2] text-[#dc2626] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">Where It Breaks Down</span>
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">Managing trainers manually is a full-time job.</h2>
            <p className="text-[18px] text-[#64748b] leading-[1.7]">Most gym owners spend 10+ hours a month on trainer admin that should take 10 minutes.</p>
          </div>
          <div className="grid [grid-template-columns:1fr_1fr] gap-6 max-w-[900px] my-0 mx-auto">
            {painPoints.map((p, i) => <div key={i} className="[background:#fff] p-8 rounded-[20px] [border:1px_solid_#fee2e2] [box-shadow:0_4px_20px_rgba(0,0,0,0.03)]">
                <div className="w-[48px] h-[48px] [background:#fff1f2] rounded-[14px] flex items-center justify-center mb-5">
                  {p.icon}
                </div>
                <h3 className="text-[18px] font-extrabold text-[#0f172a] mb-2.5">{p.title}</h3>
                <p className="text-[15px] text-[#64748b] leading-[1.65] m-0">{p.desc}</p>
              </div>)}
          </div>
        </div>
      </section>

      {/* ══ INTERACTIVE TABS ══ */}
      <section className="[background:#fff] py-24 px-0 [border-top:1px_solid_#f1f5f9]">
        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8">
          <div className="text-center max-w-[680px] mt-0 mr-auto mb-16 ml-auto">
            <span className="[background:#d1fae5] text-[#059669] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">How It Works</span>
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">Three systems. One dashboard.</h2>
            <p className="text-[18px] text-[#64748b] leading-[1.7]">Payouts, scheduling, and performance management — fully integrated and talking to each other.</p>
          </div>

          <div className="[background:#0f172a] rounded-[32px] overflow-hidden max-w-[960px] my-0 mx-auto [box-shadow:0_40px_80px_rgba(0,0,0,0.3)]">
            {/* Tab nav */}
            <div className="flex gap-2 [border-bottom:1px_solid_rgba(255,255,255,0.08)] p-4">
              {tabs.map((t, i) => <button key={i} onClick={() => setActiveTab(i)} style={{
              background: activeTab === i ? 'rgba(255,255,255,0.08)' : 'transparent',
              borderColor: activeTab === i ? 'rgba(255,255,255,0.12)' : 'transparent'
            }} className="flex-1 flex flex-col items-center gap-2 py-5 px-3 rounded-2xl [border:1px_solid_transparent] cursor-pointer [transition:all_0.2s]">
                  <div style={{
                background: activeTab === i ? '#059669' : 'rgba(255,255,255,0.05)',
                color: activeTab === i ? '#fff' : '#64748b'
              }} className="w-[44px] h-[44px] rounded-[50%] flex items-center justify-center">{tabIcons[i]}</div>
                  <span style={{
                color: activeTab === i ? '#fff' : '#475569'
              }} className="font-bold text-[15px]">{t.label}</span>
                  <span className="text-[11px] text-[#475569] font-medium">{t.sub}</span>
                </button>)}
            </div>

            {/* Tab content */}
            <div className="p-12 flex gap-16 items-center">
              <div className="flex-1">
                <h3 className="text-[30px] font-black text-[#fff] mb-4 leading-[1.2]">{tabs[activeTab].title}</h3>
                <p className="text-[16px] text-[#94a3b8] leading-[1.7] mb-8">{tabs[activeTab].desc}</p>
                <ul className="[list-style:none] p-0 m-0 flex flex-col gap-3.5">
                  {tabs[activeTab].bullets.map((b, i) => <li key={i} className="flex items-center gap-3 text-[14px] font-semibold text-[#cbd5e1]">
                      <CheckCircle2 size={17} color="#34d399" className="[flex-shrink:0px]" /> {b}
                    </li>)}
                </ul>
              </div>
              {/* screenshot placeholder */}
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
            <span className="[background:#d1fae5] text-[#059669] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">Real Scenarios</span>
            <h2 className="text-[44px] font-black text-[#0f172a] m-0 leading-[1.1] tracking-[-1.5px]">When trainer management actually runs itself.</h2>
          </div>
          <div className="grid [grid-template-columns:repeat(3,1fr)] gap-6 max-w-[1100px] my-0 mx-auto">
            {scenarios.map((s, i) => <div key={i} className="[background:#fff] p-7 rounded-[20px] [border:1px_solid_#f1f5f9] [box-shadow:0_2px_16px_rgba(0,0,0,0.02)]">
                <div className="w-[40px] h-[40px] [background:#f8fafc] rounded-[10px] flex items-center justify-center mb-5">
                  {s.icon}
                </div>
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
            <span className="[background:#d1fae5] text-[#059669] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">Setup</span>
            <h2 className="text-[44px] font-black text-[#0f172a] m-0 leading-[1.1] tracking-[-1.5px]">Trainer live in 4 steps. Permanent.</h2>
          </div>
          <div className="grid [grid-template-columns:repeat(4,1fr)] gap-6 max-w-[1100px] mt-0 mr-auto mb-12 ml-auto">
            {steps.map((s, i) => <div key={i} className="[background:#fff] pt-8 pr-6 pb-7 pl-6 rounded-[20px] [border:1px_solid_#f1f5f9] [box-shadow:0_4px_20px_rgba(0,0,0,0.02)] relative mt-5">
                <div className="absolute left-6 w-[36px] h-[36px] rounded-[50%] [background:#059669] text-[#fff] flex items-center justify-center font-extrabold text-[14px] [box-shadow:0_4px_12px_rgba(5,150,105,0.3)] [border:3px_solid_#fff] -top-4.5">
                  {i + 1}
                </div>
                <h3 className="text-[16px] font-extrabold text-[#0f172a] mb-2.5 mt-2">{s.title}</h3>
                <p className="text-[13px] text-[#64748b] leading-[1.65] m-0">{s.desc}</p>
              </div>)}
          </div>

          {/* Feature highlight banner */}
          <div className="max-w-[1100px] my-0 mx-auto [background:linear-gradient(135deg,#059669_0%,#0d9488_100%)] rounded-[28px] py-12 px-14 flex items-center justify-between gap-12 [box-shadow:0_24px_64px_rgba(5,150,105,0.25)]">
            <div>
              <div className="inline-flex items-center gap-2 [background:rgba(255,255,255,0.12)] py-1.5 px-4 rounded-[100px] text-[11px] font-bold uppercase tracking-[0.1em] text-[#a7f3d0] mb-5">
                <ShieldCheck size={13} /> Role-based access
              </div>
              <h3 className="text-[30px] font-black text-[#fff] mb-3 leading-[1.2]">Trainers see only what they need to.</h3>
              <p className="text-[16px] text-[#a7f3d0] leading-[1.65] max-w-[540px] m-0">Granular permissions mean trainers access their own schedule, members, and session logs — nothing more. Payroll data, revenue figures, and other trainers' data stay private.</p>
            </div>
            <div className="[background:rgba(255,255,255,0.12)] p-7 rounded-[20px] [flex-shrink:0px]">
              <ShieldCheck size={72} color="rgba(255,255,255,0.6)" />
            </div>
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
                {openFaq === i && <div className="pt-0 pr-6 pb-5 pl-6 text-[15px] text-[#64748b] leading-[1.7]">
                    {f.a}
                  </div>}
              </div>)}
          </div>
        </div>
      </section>

      {/* ══ BOTTOM CTA ══ */}
      <section className="[background:linear-gradient(135deg,#059669_0%,#0f766e_100%)] py-24 px-8 text-center">
        <div className="max-w-[680px] my-0 mx-auto text-[#fff]">
          <div className="w-[64px] h-[64px] [background:rgba(255,255,255,0.12)] rounded-[50%] flex items-center justify-center mt-0 mr-auto mb-8 ml-auto">
            <Users size={30} color="#fff" />
          </div>
          <h2 className="text-[48px] font-black mb-5 leading-[1.1] tracking-[-1.5px]">Happy trainers build loyal members.</h2>
          <p className="text-[18px] text-[#a7f3d0] leading-[1.7] mb-10">When payouts are accurate, schedules are clear, and performance is visible — your trainers do their best work. Set it up in 15 minutes.</p>
          <div className="flex gap-4 justify-center flex-wrap mb-6">
            <button className="py-4 px-9 [background:#fff] text-[#059669] [border:none] rounded-[14px] text-[15px] font-extrabold cursor-pointer [box-shadow:0_8px_32px_rgba(0,0,0,0.15)]">
              Start Free Trial <ArrowRight size={17} className="inline [vertical-align:middle] ml-1.5" />
            </button>
            <button className="py-4 px-9 [background:transparent] text-[#fff] [border:2px_solid_rgba(255,255,255,0.35)] rounded-[14px] text-[15px] font-bold cursor-pointer">
              Book a Demo
            </button>
          </div>
          <p className="text-[13px] text-[#6ee7b7] font-medium">No setup fees • Cancel anytime • Built for modern gyms</p>
        </div>
      </section>

      <Footer />
    </div>;
};
export default TrainerManagement;