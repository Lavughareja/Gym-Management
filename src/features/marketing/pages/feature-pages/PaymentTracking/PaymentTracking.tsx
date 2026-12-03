import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, CreditCard, Clock, BellRing, Smartphone, ShieldCheck, Banknote } from 'lucide-react';
import { Navbar, Footer } from '@/features/marketing/pages/Home/Home';
const painPoints = [{
  icon: <Clock size={22} color="#10b981" />,
  title: "Chasing late payments",
  desc: "Gym owners spend hours every week manually calling members who forgot to pay their dues, creating awkward conversations."
}, {
  icon: <BellRing size={22} color="#10b981" />,
  title: "No automated reminders",
  desc: "Members simply forget when their plan expires. Without an automated nudge, they might go weeks without renewing."
}, {
  icon: <ShieldCheck size={22} color="#10b981" />,
  title: "Cash mismanagement",
  desc: "Relying on a notebook or simple Excel sheet makes it easy for staff to misreport cash collections or lose track of pending amounts."
}];
const tabs = [{
  label: "Auto Reminders",
  sub: "Set it and forget it",
  title: "Never chase a payment again.",
  desc: "GymInvite automatically sends WhatsApp and Push Notification reminders to members 3 days before expiry, on the day of expiry, and post-expiry, completely removing the awkwardness of asking for money.",
  bullets: ["WhatsApp Integration", "Customizable message templates", "Multi-stage reminder logic"]
}, {
  label: "Pending Dues",
  sub: "One clear dashboard",
  title: "Know exactly who owes what.",
  desc: "Get a clear, sorted list of all pending payments. See exactly which members are past due, the amount owed, and when they were last contacted. Resolve dues with one click.",
  bullets: ["Sort by days overdue", "One-click payment collection", "Partial payment tracking"]
}, {
  label: "Online Collection",
  sub: "Frictionless renewals",
  title: "Let them pay from their couch.",
  desc: "Members receive a secure payment link via SMS or WhatsApp. They can renew their membership instantly using credit cards, UPI, or Apple/Google Pay without ever visiting the front desk.",
  bullets: ["Stripe & Razorpay support", "Instant ledger updates", "Zero manual data entry"]
}];
const scenarios = [{
  icon: <Smartphone size={22} color="#34d399" />,
  title: "The Midnight Renewal",
  desc: "A member gets a WhatsApp reminder at 8 PM. They click the link and pay via Apple Pay. Their access is instantly renewed, and the money is in your account by morning."
}, {
  icon: <Banknote size={22} color="#10b981" />,
  title: "Partial Cash Payment",
  desc: "A student wants to pay half their yearly fee in cash today, and the rest next month. You easily log a partial payment, and GymInvite automatically schedules a reminder for the balance."
}, {
  icon: <CreditCard size={22} color="#059669" />,
  title: "Turnstile Lockout",
  desc: "A member who is 5 days overdue tries to scan their QR code at the door. GymInvite gently blocks entry and prompts them to pay their pending balance right there on their phone."
}];
const faqs = [{
  q: "Can I log manual cash payments?",
  a: "Yes, you can easily log cash, cheque, or external bank transfers. The system will instantly generate a digital receipt for the member."
}, {
  q: "Does GymInvite take a cut of my online payments?",
  a: "No! GymInvite charges zero transaction fees. You only pay the standard processing fees of your payment gateway (e.g., Stripe or Razorpay)."
}, {
  q: "Are the WhatsApp messages sent from my own number?",
  a: "Yes, we integrate with the official WhatsApp Cloud API so messages are branded with your gym's name and number."
}, {
  q: "Can I track post-dated cheques?",
  a: "Yes, you can log post-dated cheques and set their clearance dates. GymInvite will remind you to deposit them on the correct day."
}];
export const PaymentTracking: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const tabIcons = [<BellRing size={20} />, <Clock size={20} />, <Smartphone size={20} />];
  return <div className="[background:#fff] min-h-screen [font-family:Inter,Segoe_UI,sans-serif]">
      <Navbar onLogin={() => {}} />

      {/* ══ HERO — Emerald gradient ══ */}
      <section className="[background:linear-gradient(135deg,#064e3b_0%,#059669_50%,#10b981_100%)] text-[#fff] pt-35 pb-25 relative overflow-hidden">
        <div className="absolute top-[-20%] right-[-5%] w-[600px] h-[600px] rounded-[50%] [background:rgba(52,211,153,0.15)] [filter:blur(120px)] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[5%] w-[400px] h-[400px] rounded-[50%] [background:rgba(16,185,129,0.2)] [filter:blur(90px)] pointer-events-none" />

        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8 relative z-1">
          <div className="grid [grid-template-columns:1fr_1fr] gap-20 items-center">

            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 [background:rgba(255,255,255,0.1)] [border:1px_solid_rgba(255,255,255,0.18)] py-1.5 px-4 rounded-[100px] text-[11px] font-bold uppercase tracking-[0.1em] mb-6 text-[#a7f3d0]">
                <span className="w-[7px] h-[7px] rounded-[50%] [background:#34d399] inline-block" />
                Payment Tracking
              </div>

              <h1 className="text-[60px] font-black leading-[1.08] mt-0 mr-0 mb-6 ml-0 text-[#fff] tracking-[-2px]">
                Never miss a{' '}
                <span className="[background:linear-gradient(90deg,#6ee7b7,#ecfdf5)] [webkit-background-clip:text] [webkit-text-fill-color:transparent]">
                  payment.
                </span>
              </h1>

              <p className="text-[18px] leading-[1.7] text-[#d1fae5] mb-10 max-w-[480px]">
                Automate your renewals, collect pending dues instantly, and let the system chase payments so you can focus on building your gym.
              </p>

              <div className="flex gap-4 mb-9 flex-wrap">
                <button className="py-3.5 px-8 [background:#059669] text-[#fff] [border:none] rounded-[14px] text-[15px] font-bold cursor-pointer flex items-center gap-2 [box-shadow:0_8px_32px_rgba(5,150,105,0.4)]">
                  Start Free Trial <ArrowRight size={18} />
                </button>
                <button className="py-3.5 px-8 [background:transparent] text-[#fff] [border:1.5px_solid_rgba(255,255,255,0.28)] rounded-[14px] text-[15px] font-bold cursor-pointer">
                  View Dashboard
                </button>
              </div>

              <div className="flex gap-6 flex-wrap">
                {['WhatsApp Reminders', 'Partial Payments', 'Online Links'].map(t => <span key={t} className="flex items-center gap-1.5 text-[13px] font-semibold text-[#a7f3d0]">
                    <CheckCircle2 size={14} color="#34d399" /> {t}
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
                    <div className="text-[16px] font-extrabold mb-1">Pending Dues</div>
                    <div className="text-[12px] text-[#94a3b8]">$3,250 outstanding</div>
                  </div>

                  {/* Content Area */}
                  <div className="p-5 flex-1 overflow-y-auto">
                    
                    {/* Member Card 1 */}
                    <div className="[background:#fff] p-4 rounded-2xl [border:1px_solid_#fee2e2] mb-3 relative overflow-hidden">
                       <div className="absolute left-0 top-0 bottom-0 w-[4px] [background:#ef4444]"></div>
                       <div className="flex justify-between items-center mb-3">
                         <div>
                           <div className="text-[14px] font-extrabold text-[#0f172a]">Alex Johnson</div>
                           <div className="text-[12px] text-[#ef4444] font-semibold mt-0.5">5 days overdue</div>
                         </div>
                         <div className="text-[16px] font-black text-[#0f172a]">$150</div>
                       </div>
                       <div className="flex gap-2">
                         <button className="flex-1 p-2 [background:#f1f5f9] text-[#475569] [border:none] rounded-lg text-[12px] font-bold flex items-center justify-center gap-1.5">
                           <BellRing size={14} /> Nudge
                         </button>
                         <button className="flex-1 p-2 [background:#10b981] text-[#fff] [border:none] rounded-lg text-[12px] font-bold flex items-center justify-center gap-1.5">
                           <CreditCard size={14} /> Pay
                         </button>
                       </div>
                    </div>

                    {/* Member Card 2 */}
                    <div className="[background:#fff] p-4 rounded-2xl [border:1px_solid_#fef08a] mb-3 relative overflow-hidden">
                       <div className="absolute left-0 top-0 bottom-0 w-[4px] [background:#eab308]"></div>
                       <div className="flex justify-between items-center mb-3">
                         <div>
                           <div className="text-[14px] font-extrabold text-[#0f172a]">Sarah Smith</div>
                           <div className="text-[12px] text-[#eab308] font-semibold mt-0.5">Due today</div>
                         </div>
                         <div className="text-[16px] font-black text-[#0f172a]">$120</div>
                       </div>
                       <div className="flex gap-2">
                         <button className="flex-1 p-2 [background:#f1f5f9] text-[#475569] [border:none] rounded-lg text-[12px] font-bold flex items-center justify-center gap-1.5">
                           <BellRing size={14} /> Nudge
                         </button>
                         <button className="flex-1 p-2 [background:#10b981] text-[#fff] [border:none] rounded-lg text-[12px] font-bold flex items-center justify-center gap-1.5">
                           <CreditCard size={14} /> Pay
                         </button>
                       </div>
                    </div>
                    
                    {/* Member Card 3 */}
                    <div className="[background:#fff] p-4 rounded-2xl [border:1px_solid_#e2e8f0] relative overflow-hidden">
                       <div className="absolute left-0 top-0 bottom-0 w-[4px] [background:#94a3b8]"></div>
                       <div className="flex justify-between items-center mb-3">
                         <div>
                           <div className="text-[14px] font-extrabold text-[#0f172a]">Marcus Cole</div>
                           <div className="text-[12px] text-[#64748b] font-semibold mt-0.5">Partial Balance</div>
                         </div>
                         <div className="text-[16px] font-black text-[#0f172a]">$80</div>
                       </div>
                       <div className="flex gap-2">
                         <button className="flex-1 p-2 [background:#10b981] text-[#fff] [border:none] rounded-lg text-[12px] font-bold flex items-center justify-center gap-1.5">
                           <CreditCard size={14} /> Pay Balance
                         </button>
                       </div>
                    </div>

                  </div>
                </div>
              </div>
              <div className="absolute right-5 top-[20%] w-[160px] h-[160px] rounded-[50%] [background:#059669] [filter:blur(60px)] opacity-40 -z-1" />
              <div className="absolute left-0 bottom-5 w-[200px] h-[200px] rounded-[50%] [background:#34d399] [filter:blur(70px)] opacity-30 -z-1" />
            </div>
          </div>
        </div>
      </section>

      {/* ══ STAT ROW ══ */}
      <div className="[background:#fff] [border-bottom:1px_solid_#f1f5f9]">
        <div className="max-w-[1100px] my-0 mx-auto py-0 px-8 grid [grid-template-columns:repeat(4,1fr)] gap-0">
          {[{
          val: '-85%',
          label: 'Pending Dues'
        }, {
          val: 'Automated',
          label: 'WhatsApp Reminders'
        }, {
          val: 'Instant',
          label: 'Ledger Updates'
        }, {
          val: '0%',
          label: 'Transaction Fees'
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
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">Cashflow should be predictable.</h2>
            <p className="text-[18px] text-[#64748b] leading-[1.7]">Chasing members for payments is uncomfortable and time-consuming. When renewals slip through the cracks, your gym loses money.</p>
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
            <span className="[background:#d1fae5] text-[#059669] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">How It Works</span>
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">A self-driving billing engine.</h2>
          </div>

          <div className="[background:#0f172a] rounded-[32px] overflow-hidden max-w-[960px] my-0 mx-auto [box-shadow:0_40px_80px_rgba(0,0,0,0.3)]">
            <div className="flex gap-2 [border-bottom:1px_solid_rgba(255,255,255,0.08)] p-4">
              {tabs.map((t, i) => <button key={i} onClick={() => setActiveTab(i)} style={{
              border: `1px solid ${activeTab === i ? 'rgba(255,255,255,0.12)' : 'transparent'}`,
              background: activeTab === i ? 'rgba(255,255,255,0.08)' : 'transparent'
            }} className="flex-1 flex flex-col items-center gap-2 py-5 px-3 rounded-2xl cursor-pointer [transition:all_0.2s]">
                  <div style={{
                background: activeTab === i ? '#10b981' : 'rgba(255,255,255,0.05)',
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
                {activeTab === 0 ? <BellRing size={40} color="#334155" /> : activeTab === 1 ? <Clock size={40} color="#334155" /> : <Smartphone size={40} color="#334155" />}
                <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#475569] text-center py-0 px-3 leading-[1.5]">
                  {activeTab === 0 ? 'Automated Comms' : activeTab === 1 ? 'Ledger UI' : 'Payment Links'}
                </span>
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
            <h2 className="text-[44px] font-black text-[#0f172a] m-0 leading-[1.1] tracking-[-1.5px]">Built for real-world gyms.</h2>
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
      <section className="[background:linear-gradient(135deg,#064e3b_0%,#022c22_100%)] py-24 px-8 text-center">
        <div className="max-w-[680px] my-0 mx-auto text-[#fff]">
          <div className="w-[64px] h-[64px] [background:rgba(255,255,255,0.12)] rounded-[50%] flex items-center justify-center mt-0 mr-auto mb-8 ml-auto">
            <Banknote size={30} color="#fff" />
          </div>
          <h2 className="text-[48px] font-black mb-5 leading-[1.1] tracking-[-1.5px]">Take control of your cashflow.</h2>
          <p className="text-[18px] text-[#a7f3d0] leading-[1.7] mb-10">Stop chasing members for payments and let GymInvite handle the heavy lifting of billing and collections.</p>
          <div className="flex gap-4 justify-center flex-wrap mb-6">
            <button className="py-4 px-9 [background:#fff] text-[#064e3b] [border:none] rounded-[14px] text-[15px] font-extrabold cursor-pointer [box-shadow:0_8px_32px_rgba(0,0,0,0.15)]">
              Start Free Trial <ArrowRight size={17} className="inline [vertical-align:middle] ml-1.5" />
            </button>
            <button className="py-4 px-9 [background:transparent] text-[#fff] [border:2px_solid_rgba(255,255,255,0.35)] rounded-[14px] text-[15px] font-bold cursor-pointer">Talk to Sales</button>
          </div>
        </div>
      </section>

      <Footer />
    </div>;
};
export default PaymentTracking;