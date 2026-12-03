import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, CalendarCheck, Clock, Fingerprint, QrCode, Users, BarChart3, Bell, UserX } from 'lucide-react';
import { Navbar, Footer } from '@/features/marketing/pages/Home/Home';
const painPoints = [{
  icon: <Users size={22} color="#f87171" />,
  title: "Ghost members",
  desc: "Members pay for 6 months but stop coming after week 2. You don't realize they're gone until their renewal date, at which point they refuse to renew."
}, {
  icon: <Clock size={22} color="#f87171" />,
  title: "Staff arriving late",
  desc: "Trainers claim they arrived at 6:00 AM, but the gym was actually opened at 6:30 AM by the cleaner. You have no verifiable proof of staff timings."
}, {
  icon: <UserX size={22} color="#f87171" />,
  title: "Buddy punching",
  desc: "Members sharing ID cards or staff signing in for their friends. You are losing money to unauthorized access."
}, {
  icon: <BarChart3 size={22} color="#f87171" />,
  title: "Peak hour chaos",
  desc: "You don't know exactly when your gym is most crowded, leading to understaffing during rushes and overstaffing during dead hours."
}];
const tabs = [{
  label: "Member Tracking",
  sub: "Stop losing drop-offs",
  title: "Know exactly who is coming, and who isn't.",
  desc: "Track every single visit. Set up automated 'We miss you' WhatsApp messages when a member hasn't visited in 7 days. Catch them before they lose motivation and churn.",
  bullets: ["Automated absent alerts", "Total visits per month reporting", "Average workout duration tracking"]
}, {
  label: "Staff Attendance",
  sub: "Accountability matters",
  title: "Verified staff check-ins.",
  desc: "Keep your trainers and receptionists accountable. Track exact check-in and check-out times, calculate total hours worked, and automatically deduct pay for late arrivals or unapproved leaves.",
  bullets: ["Precise time-logging", "Auto-salary deduction for lates", "Shift schedule enforcement"]
}, {
  label: "Hardware Sync",
  sub: "Biometrics & Scanners",
  title: "Hardware that just works.",
  desc: "GymInvite syncs flawlessly with biometric fingerprint scanners, face recognition devices, and QR turnstiles. The moment a finger is placed, the check-in reflects on your dashboard in 0.5 seconds.",
  bullets: ["Essl / Mantra / Realtime device support", "Face recognition ready", "Instant cloud sync via API"]
}];
const scenarios = [{
  icon: <Fingerprint size={22} color="#ea580c" />,
  title: "Member places thumb",
  desc: "BEEP. The turnstile opens. On the receptionist's screen, the member's profile pops up with a big green 'Active' badge and a 'Happy Birthday' alert."
}, {
  icon: <Bell size={22} color="#3b82f6" />,
  title: "The 10-day absence",
  desc: "A member hasn't shown up for 10 days. The system automatically sends them a WhatsApp: 'Hey Priya, missing you at the gym! Let's hit a session tomorrow?'"
}, {
  icon: <Clock size={22} color="#e11d48" />,
  title: "Trainer is late",
  desc: "Trainer arrives at 7:15 AM for a 7:00 AM shift. The system logs a 'Late Arrival' flag and optionally deducts the penalty from their end-of-month payout."
}, {
  icon: <BarChart3 size={22} color="#8b5cf6" />,
  title: "Optimizing AC usage",
  desc: "You check the 'Peak Hours' graph and see the gym is empty from 1 PM to 4 PM. You schedule the AC to power down during these hours, saving electricity."
}, {
  icon: <QrCode size={22} color="#10b981" />,
  title: "Contactless QR entry",
  desc: "Instead of buying expensive biometric machines, you put an iPad at the front desk. Members open their GymInvite app, scan the QR, and walk right in."
}, {
  icon: <Users size={22} color="#f59e0b" />,
  title: "End of month payroll",
  desc: "No more manually counting days in a register. The system generates a single report: 'Rahul: 26 Days Present, 2 Days Late, 2 Paid Leaves'. Salary calculated instantly."
}];
const faqs = [{
  q: "Which biometric machines are compatible?",
  a: "We integrate with 99% of cloud-push devices in the market, including Essl, Realtime, Mantra, and ZKTeco. If it supports HTTP Push APIs, it works with GymInvite."
}, {
  q: "Do I need a biometric machine to use Attendance?",
  a: "No! You can use our Mobile App QR Code scanner, or the receptionist can manually click 'Mark Present' on the dashboard when a member walks in."
}, {
  q: "What happens if the internet goes down at the gym?",
  a: "Most modern biometric machines store attendance logs locally (up to 100,000 logs). The moment the internet is restored, the machine will push all pending logs to the GymInvite cloud automatically."
}, {
  q: "Can I restrict members from entering if their plan expired?",
  a: "Yes. We can link directly to turnstiles or magnetic doors. If a member's plan is expired or they have unpaid dues, the door simply will not open for them."
}];
export const AttendanceTracking: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const tabIcons = [<Users size={20} />, <Clock size={20} />, <Fingerprint size={20} />];
  return <div className="[background:#fff] min-h-screen [font-family:Inter,Segoe_UI,sans-serif]">
      <Navbar onLogin={() => {}} />

      {/* ══ HERO — Emerald / Green gradient ══ */}
      <section className="[background:linear-gradient(135deg,#064e3b_0%,#047857_55%,#059669_100%)] text-[#fff] pt-35 pb-25 relative overflow-hidden">
        <div className="absolute top-[-25%] right-[-8%] w-[560px] h-[560px] rounded-[50%] [background:rgba(52,211,153,0.2)] [filter:blur(100px)] pointer-events-none" />
        <div className="absolute bottom-[-15%] left-[8%] w-[380px] h-[380px] rounded-[50%] [background:rgba(16,185,129,0.15)] [filter:blur(80px)] pointer-events-none" />

        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8 relative z-1">
          <div className="grid [grid-template-columns:1fr_1fr] gap-20 items-center">

            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 [background:rgba(255,255,255,0.1)] [border:1px_solid_rgba(255,255,255,0.18)] py-1.5 px-4 rounded-[100px] text-[11px] font-bold uppercase tracking-[0.1em] mb-6 text-[#a7f3d0]">
                <span className="w-[7px] h-[7px] rounded-[50%] [background:#34d399] inline-block" />
                Attendance Tracking
              </div>

              <h1 className="text-[60px] font-black leading-[1.08] mt-0 mr-0 mb-6 ml-0 text-[#fff] tracking-[-2px]">
                Every check-in.{' '}
                <span className="[background:linear-gradient(90deg,#6ee7b7,#a7f3d0)] [webkit-background-clip:text] [webkit-text-fill-color:transparent]">
                  Logged instantly.
                </span>
              </h1>

              <p className="text-[18px] leading-[1.7] text-[#d1fae5] mb-10 max-w-[480px]">
                Sync with biometric scanners or use mobile QR codes. Track member retention, automate staff payroll based on hours worked, and never let a member quietly drop off again.
              </p>

              <div className="flex gap-4 mb-9 flex-wrap">
                <button className="py-3.5 px-8 [background:#059669] text-[#fff] [border:none] rounded-[14px] text-[15px] font-bold cursor-pointer flex items-center gap-2 [box-shadow:0_8px_32px_rgba(5,150,105,0.4)]">
                  Start Free Trial <ArrowRight size={18} />
                </button>
                <button className="py-3.5 px-8 [background:transparent] text-[#fff] [border:1.5px_solid_rgba(255,255,255,0.28)] rounded-[14px] text-[15px] font-bold cursor-pointer">
                  Book a Demo
                </button>
              </div>

              <div className="flex gap-6 flex-wrap">
                {['Biometric sync', 'QR check-ins', 'Absentee auto-alerts'].map(t => <span key={t} className="flex items-center gap-1.5 text-[13px] font-semibold text-[#a7f3d0]">
                    <CheckCircle2 size={14} color="#34d399" /> {t}
                  </span>)}
              </div>
            </div>

            {/* Right — Live Dashboard Mockup */}
            <div className="flex justify-center relative">
              <div className="w-full max-w-[420px] [background:#fff] rounded-3xl [box-shadow:0_40px_80px_rgba(0,0,0,0.4)] overflow-hidden">
                
                {/* Header */}
                <div className="[background:#0f172a] p-6">
                  <div className="flex justify-between items-center mb-5">
                    <div className="text-[16px] font-extrabold text-[#fff]">Live Dashboard</div>
                    <div className="flex items-center gap-1.5 text-[12px] font-bold text-[#34d399] [background:rgba(52,211,153,0.1)] py-1 px-2.5 rounded-[100px]">
                      <span className="w-[6px] h-[6px] rounded-[50%] [background:#34d399] [box-shadow:0_0_10px_#34d399]" /> Online
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <div className="flex-1 [background:rgba(255,255,255,0.1)] p-3 rounded-xl">
                      <div className="text-[11px] text-[#94a3b8] font-semibold mb-1">Total Walk-ins</div>
                      <div className="text-[24px] font-extrabold text-[#fff]">184</div>
                    </div>
                    <div className="flex-1 [background:rgba(255,255,255,0.1)] p-3 rounded-xl">
                      <div className="text-[11px] text-[#94a3b8] font-semibold mb-1">Staff Present</div>
                      <div className="text-[24px] font-extrabold text-[#fff]">6/8</div>
                    </div>
                  </div>
                </div>

                {/* Log Feed */}
                <div className="py-0 px-6">
                  <div className="text-[11px] font-bold text-[#64748b] uppercase tracking-[0.08em] mt-5 mr-0 mb-3 ml-0">Recent Scans</div>
                  
                  {[{
                  name: 'Karan Mehra',
                  type: 'Member',
                  time: 'Just now',
                  status: 'Active',
                  bg: '#ecfdf5',
                  text: '#059669',
                  icon: <Fingerprint size={14} color="#059669" />
                }, {
                  name: 'Rahul Desai (Trainer)',
                  type: 'Staff',
                  time: '12 mins ago',
                  status: 'Checked In',
                  bg: '#f0f9ff',
                  text: '#0284c7',
                  icon: <Clock size={14} color="#0284c7" />
                }, {
                  name: 'Sneha Patel',
                  type: 'Member',
                  time: '18 mins ago',
                  status: 'Expired',
                  bg: '#fef2f2',
                  text: '#dc2626',
                  icon: <QrCode size={14} color="#dc2626" />
                }, {
                  name: 'Amit Kumar',
                  type: 'Member',
                  time: '45 mins ago',
                  status: 'Active',
                  bg: '#ecfdf5',
                  text: '#059669',
                  icon: <Fingerprint size={14} color="#059669" />
                }].map((scan, i) => <div key={i} style={{
                  borderBottom: i < 3 ? '1px solid #f1f5f9' : 'none'
                }} className="flex items-center gap-3 py-3 px-0">
                      <div style={{
                    background: scan.bg
                  }} className="w-[36px] h-[36px] rounded-[50%] flex items-center justify-center">
                        {scan.icon}
                      </div>
                      <div className="flex-1">
                        <div className="text-[14px] font-bold text-[#0f172a]">{scan.name}</div>
                        <div className="text-[12px] text-[#64748b]">{scan.time}</div>
                      </div>
                      <div style={{
                    color: scan.text,
                    background: scan.bg
                  }} className="text-[11px] font-bold py-1 px-2 rounded-md">
                        {scan.status}
                      </div>
                    </div>)}
                </div>
                <div className="h-[16px]" />
              </div>

              <div className="absolute top-[20%] w-[130px] h-[130px] rounded-[50%] [background:#34d399] [filter:blur(50px)] opacity-30 -z-1 -right-10" />
              <div className="absolute w-[160px] h-[160px] rounded-[50%] [background:#059669] [filter:blur(60px)] opacity-20 -z-1 -left-7.5 -bottom-5" />
            </div>
          </div>
        </div>
      </section>

      {/* ══ STAT ROW ══ */}
      <div className="[background:#fff] [border-bottom:1px_solid_#f1f5f9]">
        <div className="max-w-[1100px] my-0 mx-auto py-0 px-8 grid [grid-template-columns:repeat(4,1fr)] gap-0">
          {[{
          val: '<0.5s',
          label: 'Scanner sync speed'
        }, {
          val: '99%',
          label: 'Biometric device support'
        }, {
          val: 'Auto',
          label: 'Absentee notifications'
        }, {
          val: '0',
          label: 'Buddy punching incidents'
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
            <span className="[background:#fee2e2] text-[#dc2626] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">The Problem</span>
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">Paper registers don't build businesses.</h2>
            <p className="text-[18px] text-[#64748b] leading-[1.7]">If you aren't tracking exactly who is coming to your gym, you can't prevent members from churning, and you can't verify if your staff is actually showing up on time.</p>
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
            <span className="[background:#d1fae5] text-[#059669] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">How It Works</span>
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">Turn data into retention.</h2>
          </div>

          <div className="[background:#0f172a] rounded-[32px] overflow-hidden max-w-[960px] my-0 mx-auto [box-shadow:0_40px_80px_rgba(0,0,0,0.3)]">
            <div className="flex gap-2 [border-bottom:1px_solid_rgba(255,255,255,0.08)] p-4">
              {tabs.map((t, i) => <button key={i} onClick={() => setActiveTab(i)} style={{
              border: `1px solid ${activeTab === i ? 'rgba(255,255,255,0.12)' : 'transparent'}`,
              background: activeTab === i ? 'rgba(255,255,255,0.08)' : 'transparent'
            }} className="flex-1 flex flex-col items-center gap-2 py-5 px-3 rounded-2xl cursor-pointer [transition:all_0.2s]">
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
              <div className="w-[240px] [flex-shrink:0px] aspect-[4/3] [background:#1e293b] rounded-[20px] [border:5px_solid_#334155] flex flex-col items-center justify-center gap-3 [box-shadow:0_20px_60px_rgba(0,0,0,0.4)]">
                <CalendarCheck size={40} color="#334155" />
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
            <h2 className="text-[44px] font-black text-[#0f172a] m-0 leading-[1.1] tracking-[-1.5px]">Smarter gym operations.</h2>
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
      <section className="[background:linear-gradient(135deg,#047857_0%,#064e3b_100%)] py-24 px-8 text-center">
        <div className="max-w-[680px] my-0 mx-auto text-[#fff]">
          <div className="w-[64px] h-[64px] [background:rgba(255,255,255,0.12)] rounded-[50%] flex items-center justify-center mt-0 mr-auto mb-8 ml-auto">
            <CalendarCheck size={30} color="#fff" />
          </div>
          <h2 className="text-[48px] font-black mb-5 leading-[1.1] tracking-[-1.5px]">Stop guessing. Start tracking.</h2>
          <p className="text-[18px] text-[#d1fae5] leading-[1.7] mb-10">Plug in a scanner, catch dropping members before they cancel, and track your staff's real working hours effortlessly.</p>
          <div className="flex gap-4 justify-center flex-wrap mb-6">
            <button className="py-4 px-9 [background:#fff] text-[#059669] [border:none] rounded-[14px] text-[15px] font-extrabold cursor-pointer [box-shadow:0_8px_32px_rgba(0,0,0,0.15)]">
              Start Free Trial <ArrowRight size={17} className="inline [vertical-align:middle] ml-1.5" />
            </button>
            <button className="py-4 px-9 [background:transparent] text-[#fff] [border:2px_solid_rgba(255,255,255,0.35)] rounded-[14px] text-[15px] font-bold cursor-pointer">Book a Demo</button>
          </div>
          <p className="text-[13px] text-[#d1fae5] font-medium">Compatible with 99% of devices • Unlimited logs • Auto-sync</p>
        </div>
      </section>

      <Footer />
    </div>;
};
export default AttendanceTracking;