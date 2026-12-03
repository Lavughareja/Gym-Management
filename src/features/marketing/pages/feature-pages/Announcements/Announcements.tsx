import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, MessageSquare, Bell, Send, Users, Clock, Smartphone, TrendingUp, Zap, Star, Megaphone, Radio, LayoutList, Image } from 'lucide-react';
import { Navbar, Footer } from '@/features/marketing/pages/Home/Home';
const painPoints = [{
  icon: <MessageSquare size={22} color="#f87171" />,
  title: "Important updates buried in WhatsApp groups",
  desc: "Holiday schedules, class cancellations, and fee hike notices get lost in 300-message group chats. Half your members never see them."
}, {
  icon: <Clock size={22} color="#f87171" />,
  title: "Staff spend 45 mins sending the same message",
  desc: "Copy-pasting announcements to different batches, manually typing member names, resending to people who didn't receive — it's a full-time task."
}, {
  icon: <Bell size={22} color="#f87171" />,
  title: "No way to know who read your announcement",
  desc: "You post on the notice board and hope for the best. WhatsApp shows 'delivered'. You never know if members actually read the new policy."
}, {
  icon: <Users size={22} color="#f87171" />,
  title: "Can't target specific member groups",
  desc: "You want to notify only Sunday batch members about a trainer change. Instead you blast everyone and get replies from 200 confused people."
}];
const tabs = [{
  label: "Broadcast",
  sub: "Reach all or some",
  title: "One click. Every member notified.",
  desc: "Write your announcement once. Choose who gets it — all members, a specific batch, plan type, trainer group, or even individual members. Send via in-app notification, push, WhatsApp, or all three at once.",
  bullets: ["Segment by plan, batch, or trainer", "WhatsApp + push + in-app simultaneously", "Schedule to send at the right time"]
}, {
  label: "Templates",
  sub: "Reuse & brand",
  title: "Beautiful templates your members will actually read.",
  desc: "Choose from pre-built announcement templates — fee reminders, holiday schedules, new class launches, motivational messages, and more. Add your gym's logo and colors. Looks like a premium brand, not a text blast.",
  bullets: ["20+ ready-made announcement templates", "Branded with your logo and colors", "Rich media — images, PDFs attachable"]
}, {
  label: "Analytics",
  sub: "Track engagement",
  title: "Know who read. Know who didn't.",
  desc: "See open rates, read confirmations, and click-through rates for every announcement. Know which messages resonate, which time slots perform best, and which members never engage — so you can nudge them personally.",
  bullets: ["Per-announcement read receipts", "Member engagement scoring", "Best time to send suggestions"]
}];
const scenarios = [{
  icon: <Radio size={22} color="#2563eb" />,
  title: "Sunday class cancelled at 7 AM",
  desc: "Coach calls in sick. You open GymInvite, pick the Sunday 8AM batch, tap 'Notify'. All 40 members get a WhatsApp + push before they leave home."
}, {
  icon: <TrendingUp size={22} color="#16a34a" />,
  title: "Fee revision — zero arguments",
  desc: "Send a fee revision announcement with the new pricing table attached as PDF. Every member gets it, can't claim they didn't know, and you have a delivery record."
}, {
  icon: <Star size={22} color="#f59e0b" />,
  title: "Member of the month celebration",
  desc: "Announce the monthly transformation winner with their before/after photo. Boosts member pride, social sharing, and motivates everyone else to push harder."
}, {
  icon: <Zap size={22} color="#8b5cf6" />,
  title: "Flash offer to inactive members",
  desc: "Filter members who haven't visited in 15+ days. Send a 'We miss you — 20% off renewal' message with a payment link. Reactivations start within the hour."
}, {
  icon: <Bell size={22} color="#ec4899" />,
  title: "Diwali schedule in one broadcast",
  desc: "Holiday opening hours across 3 branches, sent to all members with branch-specific timings. No confusion, no calls, no 'but I thought you were open'."
}, {
  icon: <Image size={22} color="#ea580c" />,
  title: "New trainer introduction",
  desc: "New PT joins on Monday. You send a branded welcome announcement with their photo, specialisations, and how to book a trial. Memberships start flowing."
}];
const steps = [{
  title: "Choose your audience",
  desc: "All members, a specific batch, plan type, or custom filter. Segment in seconds."
}, {
  title: "Pick a template or write fresh",
  desc: "Use a pre-built template or write your own. Add images or PDFs if needed."
}, {
  title: "Select channels",
  desc: "In-app notification, push alert, WhatsApp — pick one or send all three at once."
}, {
  title: "Send now or schedule",
  desc: "Send immediately or schedule for the optimal time. The system handles delivery."
}];
const faqs = [{
  q: "Does GymInvite send WhatsApp messages to members automatically?",
  a: "Yes. GymInvite integrates with WhatsApp Business API to send templated messages. Announcements are sent as approved templates, ensuring delivery and compliance."
}, {
  q: "Can I target members who haven't visited in X days?",
  a: "Yes. The audience filter lets you segment by last attendance date, membership status, payment status, batch, trainer, or plan type — any combination you need."
}, {
  q: "Is there a limit to how many announcements I can send?",
  a: "No hard limit on in-app and push notifications. WhatsApp messages follow your WhatsApp Business API tier limits, which scale with your usage."
}, {
  q: "Can members reply to announcements?",
  a: "In-app announcements have a comment/like feature for community engagement. WhatsApp replies go to your WhatsApp Business inbox where staff can respond."
}, {
  q: "Can I see who specifically hasn't read an announcement?",
  a: "Yes. The read receipt view shows a list of members who opened the announcement vs those who didn't. You can then send a targeted follow-up to non-readers."
}];
export const Announcements: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const tabIcons = [<Send size={20} />, <LayoutList size={20} />, <TrendingUp size={20} />];
  return <div className="[background:#fff] min-h-screen [font-family:Inter,Segoe_UI,sans-serif]">
      <Navbar onLogin={() => {}} />

      {/* ══ HERO — deep blue gradient ══ */}
      <section className="[background:linear-gradient(135deg,#0c1445_0%,#1e3a8a_55%,#1d4ed8_100%)] text-[#fff] pt-35 pb-25 relative overflow-hidden">
        <div className="absolute top-[-25%] right-[-8%] w-[560px] h-[560px] rounded-[50%] [background:rgba(59,130,246,0.2)] [filter:blur(100px)] pointer-events-none" />
        <div className="absolute bottom-[-15%] left-[8%] w-[380px] h-[380px] rounded-[50%] [background:rgba(99,102,241,0.12)] [filter:blur(80px)] pointer-events-none" />

        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8 relative z-1">
          <div className="grid [grid-template-columns:1fr_1fr] gap-20 items-center">

            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 [background:rgba(255,255,255,0.1)] [border:1px_solid_rgba(255,255,255,0.18)] py-1.5 px-4 rounded-[100px] text-[11px] font-bold uppercase tracking-[0.1em] mb-6 text-[#bfdbfe]">
                <span className="w-[7px] h-[7px] rounded-[50%] [background:#60a5fa] inline-block" />
                Announcements
              </div>

              <h1 className="text-[60px] font-black leading-[1.08] mt-0 mr-0 mb-6 ml-0 text-[#fff] tracking-[-2px]">
                Every member.{' '}
                <span className="[background:linear-gradient(90deg,#93c5fd,#a5b4fc)] [webkit-background-clip:text] [webkit-text-fill-color:transparent]">
                  Informed instantly.
                </span>
              </h1>

              <p className="text-[18px] leading-[1.7] text-[#bfdbfe] mb-10 max-w-[480px]">
                Send targeted announcements over WhatsApp, push, and in-app — all from one place. No group chats, no missed messages, no more members saying "I didn't know".
              </p>

              <div className="flex gap-4 mb-9 flex-wrap">
                <button className="py-3.5 px-8 [background:#2563eb] text-[#fff] [border:none] rounded-[14px] text-[15px] font-bold cursor-pointer flex items-center gap-2 [box-shadow:0_8px_32px_rgba(37,99,235,0.4)]">
                  Start Free Trial <ArrowRight size={18} />
                </button>
                <button className="py-3.5 px-8 [background:transparent] text-[#fff] [border:1.5px_solid_rgba(255,255,255,0.28)] rounded-[14px] text-[15px] font-bold cursor-pointer">
                  Book a Demo
                </button>
              </div>

              <div className="flex gap-6 flex-wrap">
                {['WhatsApp + push + in-app', 'Read receipt tracking', 'Segment any audience'].map(t => <span key={t} className="flex items-center gap-1.5 text-[13px] font-semibold text-[#bfdbfe]">
                    <CheckCircle2 size={14} color="#60a5fa" /> {t}
                  </span>)}
              </div>
            </div>

            {/* Right — announcement dashboard mockup */}
            <div className="flex justify-center relative">
              <div className="w-full max-w-[380px] [background:#fff] rounded-3xl [box-shadow:0_40px_80px_rgba(0,0,0,0.4)] overflow-hidden">
                {/* Header */}
                <div className="[background:linear-gradient(135deg,#1d4ed8,#7c3aed)] py-5 px-6 flex justify-between items-center">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-[rgba(255,255,255,0.7)] mb-1">New Announcement</div>
                    <div className="font-black text-[20px] text-[#fff]">Holiday Schedule 🎉</div>
                  </div>
                  <div className="[background:rgba(255,255,255,0.2)] py-1.5 px-3.5 rounded-[100px] text-[12px] font-bold text-[#fff]">Sending...</div>
                </div>

                {/* Stats row */}
                <div className="grid [grid-template-columns:repeat(3,1fr)] [border-bottom:1px_solid_#f1f5f9]">
                  {[{
                  val: '847',
                  label: 'Sent'
                }, {
                  val: '621',
                  label: 'Read'
                }, {
                  val: '73%',
                  label: 'Open rate'
                }].map((s, i) => <div key={i} style={{
                  borderRight: i < 2 ? '1px solid #f1f5f9' : 'none'
                }} className="py-4 px-3 text-center">
                      <div style={{
                    color: i === 2 ? '#2563eb' : '#0f172a'
                  }} className="text-[22px] font-black">{s.val}</div>
                      <div className="text-[11px] text-[#94a3b8] font-semibold uppercase tracking-[0.06em]">{s.label}</div>
                    </div>)}
                </div>

                {/* Channel breakdown */}
                <div className="py-4 px-6 [border-bottom:1px_solid_#f1f5f9]">
                  <div className="text-[12px] font-bold text-[#64748b] uppercase tracking-[0.08em] mb-3">Channels</div>
                  {[{
                  label: 'WhatsApp',
                  val: '812 delivered',
                  color: '#16a34a',
                  pct: 96
                }, {
                  label: 'Push Notification',
                  val: '741 received',
                  color: '#2563eb',
                  pct: 87
                }, {
                  label: 'In-App',
                  val: '621 opened',
                  color: '#7c3aed',
                  pct: 73
                }].map((c, i) => <div key={i} style={{
                  marginBottom: i < 2 ? 12 : 0
                }}>
                      <div className="flex justify-between mb-1">
                        <span className="text-[12px] font-semibold text-[#374151]">{c.label}</span>
                        <span style={{
                      color: c.color
                    }} className="text-[12px] font-semibold">{c.val}</span>
                      </div>
                      <div className="h-[6px] [background:#f1f5f9] rounded-[100px] overflow-hidden">
                        <div style={{
                      width: `${c.pct}%`,
                      background: c.color
                    }} className="h-full rounded-[100px]" />
                      </div>
                    </div>)}
                </div>

                {/* Recent */}
                <div className="pt-3 pr-6 pb-5 pl-6">
                  <div className="text-[12px] font-bold text-[#64748b] uppercase tracking-[0.08em] mb-2.5">Recent</div>
                  {[{
                  title: 'Trainer change - Tue 6AM',
                  time: '2h ago',
                  read: '94%'
                }, {
                  title: 'New batch: Zumba Sat',
                  time: '1d ago',
                  read: '81%'
                }].map((a, i) => <div key={i} style={{
                  borderBottom: i === 0 ? '1px solid #f8fafc' : 'none'
                }} className="flex justify-between items-center py-2 px-0">
                      <div>
                        <div className="text-[13px] font-bold text-[#0f172a]">{a.title}</div>
                        <div className="text-[11px] text-[#94a3b8]">{a.time}</div>
                      </div>
                      <span className="text-[11px] font-bold text-[#2563eb] [background:#eff6ff] py-0.75 px-2.5 rounded-[100px]">{a.read} read</span>
                    </div>)}
                </div>
              </div>

              <div className="absolute top-[20%] w-[130px] h-[130px] rounded-[50%] [background:#60a5fa] [filter:blur(50px)] opacity-30 -z-1 -right-10" />
              <div className="absolute w-[160px] h-[160px] rounded-[50%] [background:#818cf8] [filter:blur(60px)] opacity-20 -z-1 -left-7.5 -bottom-5" />
            </div>
          </div>
        </div>
      </section>

      {/* ══ STAT ROW ══ */}
      <div className="[background:#fff] [border-bottom:1px_solid_#f1f5f9]">
        <div className="max-w-[1100px] my-0 mx-auto py-0 px-8 grid [grid-template-columns:repeat(4,1fr)] gap-0">
          {[{
          val: '< 30s',
          label: 'Time to send any announcement'
        }, {
          val: '3×',
          label: 'More reach vs notice boards'
        }, {
          val: '73%',
          label: 'Average open rate'
        }, {
          val: '0',
          label: 'Group chat chaos'
        }].map((s, i) => <div key={i} style={{
          borderRight: i < 3 ? '1px solid #f1f5f9' : 'none'
        }} className="py-8 px-6 text-center">
              <div className="text-[34px] font-black text-[#2563eb] tracking-[-1px]">{s.val}</div>
              <div className="text-[13px] text-[#64748b] font-semibold mt-1">{s.label}</div>
            </div>)}
        </div>
      </div>

      {/* ══ PAIN POINTS ══ */}
      <section className="[background:#f8fafc] py-24 px-0">
        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8">
          <div className="text-center max-w-[680px] mt-0 mr-auto mb-16 ml-auto">
            <span className="[background:#fee2e2] text-[#dc2626] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">The Problem</span>
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">Your announcements are getting ignored.</h2>
            <p className="text-[18px] text-[#64748b] leading-[1.7]">WhatsApp groups are chaos, notice boards are invisible, and you have no idea who's actually reading your messages.</p>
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
            <span className="[background:#dbeafe] text-[#2563eb] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">How It Works</span>
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">Broadcast. Template. Analyse.</h2>
          </div>

          <div className="[background:#0f172a] rounded-[32px] overflow-hidden max-w-[960px] my-0 mx-auto [box-shadow:0_40px_80px_rgba(0,0,0,0.3)]">
            <div className="flex gap-2 [border-bottom:1px_solid_rgba(255,255,255,0.08)] p-4">
              {tabs.map((t, i) => <button key={i} onClick={() => setActiveTab(i)} style={{
              border: `1px solid ${activeTab === i ? 'rgba(255,255,255,0.12)' : 'transparent'}`,
              background: activeTab === i ? 'rgba(255,255,255,0.08)' : 'transparent'
            }} className="flex-1 flex flex-col items-center gap-2 py-5 px-3 rounded-2xl cursor-pointer [transition:all_0.2s]">
                  <div style={{
                background: activeTab === i ? '#2563eb' : 'rgba(255,255,255,0.05)',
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
            <span className="[background:#dbeafe] text-[#2563eb] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">Real Scenarios</span>
            <h2 className="text-[44px] font-black text-[#0f172a] m-0 leading-[1.1] tracking-[-1.5px]">When communication actually works.</h2>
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
            <span className="[background:#dbeafe] text-[#2563eb] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">How to Send</span>
            <h2 className="text-[44px] font-black text-[#0f172a] m-0 leading-[1.1] tracking-[-1.5px]">Any announcement. 30 seconds.</h2>
          </div>
          <div className="grid [grid-template-columns:repeat(4,1fr)] gap-6 max-w-[1100px] mt-0 mr-auto mb-12 ml-auto">
            {steps.map((s, i) => <div key={i} className="[background:#fff] pt-8 pr-6 pb-7 pl-6 rounded-[20px] [border:1px_solid_#f1f5f9] [box-shadow:0_4px_20px_rgba(0,0,0,0.02)] relative mt-5">
                <div className="absolute left-6 w-[36px] h-[36px] rounded-[50%] [background:#2563eb] text-[#fff] flex items-center justify-center font-extrabold text-[14px] [box-shadow:0_4px_12px_rgba(37,99,235,0.3)] [border:3px_solid_#fff] -top-4.5">{i + 1}</div>
                <h3 className="text-[16px] font-extrabold text-[#0f172a] mb-2.5 mt-2">{s.title}</h3>
                <p className="text-[13px] text-[#64748b] leading-[1.65] m-0">{s.desc}</p>
              </div>)}
          </div>

          {/* Feature highlight banner */}
          <div className="max-w-[1100px] my-0 mx-auto [background:linear-gradient(135deg,#1d4ed8_0%,#7c3aed_100%)] rounded-[28px] py-12 px-14 flex items-center justify-between gap-12 [box-shadow:0_24px_64px_rgba(37,99,235,0.25)]">
            <div>
              <div className="inline-flex items-center gap-2 [background:rgba(255,255,255,0.12)] py-1.5 px-4 rounded-[100px] text-[11px] font-bold uppercase tracking-[0.1em] text-[#bfdbfe] mb-5">
                <Megaphone size={13} /> Smart Scheduling
              </div>
              <h3 className="text-[30px] font-black text-[#fff] mb-3 leading-[1.2]">Send at the right time. Automatically.</h3>
              <p className="text-[16px] text-[#bfdbfe] leading-[1.65] max-w-[540px] m-0">GymInvite analyses when your members are most active in the app and suggests the optimal send time for each announcement. Higher open rates, without the guesswork.</p>
            </div>
            <div className="[background:rgba(255,255,255,0.12)] p-7 rounded-[20px] [flex-shrink:0px]">
              <Bell size={72} color="rgba(255,255,255,0.6)" />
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
                {openFaq === i && <div className="pt-0 pr-6 pb-5 pl-6 text-[15px] text-[#64748b] leading-[1.7]">{f.a}</div>}
              </div>)}
          </div>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section className="[background:linear-gradient(135deg,#1d4ed8_0%,#7c3aed_100%)] py-24 px-8 text-center">
        <div className="max-w-[680px] my-0 mx-auto text-[#fff]">
          <div className="w-[64px] h-[64px] [background:rgba(255,255,255,0.12)] rounded-[50%] flex items-center justify-center mt-0 mr-auto mb-8 ml-auto">
            <Megaphone size={30} color="#fff" />
          </div>
          <h2 className="text-[48px] font-black mb-5 leading-[1.1] tracking-[-1.5px]">Stop sending announcements into the void.</h2>
          <p className="text-[18px] text-[#bfdbfe] leading-[1.7] mb-10">Every member informed. Every message tracked. Every campaign measured. Communication that actually works.</p>
          <div className="flex gap-4 justify-center flex-wrap mb-6">
            <button className="py-4 px-9 [background:#fff] text-[#2563eb] [border:none] rounded-[14px] text-[15px] font-extrabold cursor-pointer [box-shadow:0_8px_32px_rgba(0,0,0,0.15)]">
              Start Free Trial <ArrowRight size={17} className="inline [vertical-align:middle] ml-1.5" />
            </button>
            <button className="py-4 px-9 [background:transparent] text-[#fff] [border:2px_solid_rgba(255,255,255,0.35)] rounded-[14px] text-[15px] font-bold cursor-pointer">Book a Demo</button>
          </div>
          <p className="text-[13px] text-[#bfdbfe] font-medium">No setup fees • Cancel anytime • Built for modern gyms</p>
        </div>
      </section>

      <Footer />
    </div>;
};
export default Announcements;