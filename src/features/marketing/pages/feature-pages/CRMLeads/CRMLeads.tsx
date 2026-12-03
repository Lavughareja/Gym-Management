import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, Target, Magnet, MessageSquare, PhoneCall, UserPlus, TrendingUp, Filter, Calendar } from 'lucide-react';
import { Navbar, Footer } from '@/features/marketing/pages/Home/Home';
const painPoints = [{
  icon: <Magnet size={22} color="#f87171" />,
  title: "Leads scribbled on sticky notes",
  desc: "Walk-ins write their name in a notebook. You promise to call them back, but the notebook gets lost, and they join the gym across the street."
}, {
  icon: <Filter size={22} color="#f87171" />,
  title: "No follow-up system",
  desc: "A prospect says 'I'll join next month'. Your sales team forgets to call them. You lose a ₹15,000 annual membership simply due to bad memory."
}, {
  icon: <TrendingUp size={22} color="#f87171" />,
  title: "Zero conversion tracking",
  desc: "You spend ₹10,000 on Facebook ads, get 50 inquiries, but have absolutely no idea how many actually converted into paying members."
}, {
  icon: <PhoneCall size={22} color="#f87171" />,
  title: "Cold calling without context",
  desc: "Calling a lead and asking 'Have you visited us before?' because you have no history of their previous interactions or trial classes."
}];
const tabs = [{
  label: "Lead Capture",
  sub: "Never lose a prospect",
  title: "Capture every inquiry instantly.",
  desc: "Whether they walk in, call, or fill out a web form, log the lead in GymInvite in 10 seconds. Tag the source (Instagram, Walk-in, Referral) so you know exactly where your best customers come from.",
  bullets: ["Quick-add lead form", "Lead source tracking", "Auto-assign to sales staff"]
}, {
  label: "Follow-ups",
  sub: "Automated pipeline",
  title: "A pipeline that actually closes sales.",
  desc: "Move leads through a visual pipeline: New → Contacted → Trial Booked → Converted. Schedule follow-up calls with reminders. The system tells your team exactly who to call today.",
  bullets: ["Visual drag-and-drop pipeline", "Scheduled follow-up reminders", "One-click WhatsApp messaging"]
}, {
  label: "Conversion Analytics",
  sub: "Measure your ROI",
  title: "Stop guessing your marketing ROI.",
  desc: "See exactly what percentage of leads convert into paying members. Track conversion rates by staff member to see who your best closers are, and track by source to see which ads are actually working.",
  bullets: ["Conversion rate dashboards", "Sales staff performance tracking", "Marketing source ROI reports"]
}];
const scenarios = [{
  icon: <MessageSquare size={22} color="#0284c7" />,
  title: "Lead says 'Call me on Friday'",
  desc: "You log the lead, add a note 'Interested in PT', and schedule a follow-up for Friday at 11 AM. On Friday morning, GymInvite reminds you to call."
}, {
  icon: <UserPlus size={22} color="#16a34a" />,
  title: "1-Click conversion to member",
  desc: "The prospect says yes! You don't have to re-enter their data. Click 'Convert to Member', pick a plan, and send them the payment link instantly."
}, {
  icon: <TrendingUp size={22} color="#8b5cf6" />,
  title: "Analyzing Instagram ad spend",
  desc: "You look at the conversion report and see that Instagram brought in 40 leads but only 2 converted, while referrals brought 10 leads and 8 converted."
}, {
  icon: <Calendar size={22} color="#ea580c" />,
  title: "Booking a trial class",
  desc: "Prospect wants to try before buying. You book a free trial session in the CRM. The system texts them a reminder 2 hours before the class."
}, {
  icon: <Magnet size={22} color="#e11d48" />,
  title: "Re-engaging dead leads",
  desc: "Filter the CRM for all leads older than 60 days who never joined. Send them a bulk WhatsApp blast: 'Try 3 days free this weekend!'."
}, {
  icon: <Target size={22} color="#059669" />,
  title: "Sales team accountability",
  desc: "At the end of the day, you see that Rahul made 15 follow-up calls and closed 3 memberships, while Amit made 0 calls. Data doesn't lie."
}];
const faqs = [{
  q: "Can I connect my Facebook/Instagram ads directly?",
  a: "Yes! Using our Zapier integration or webhooks, leads generated from Meta ads can automatically flow into your GymInvite CRM in real-time."
}, {
  q: "How does the system remind staff to follow up?",
  a: "Staff have a 'Today's Tasks' dashboard. Any scheduled follow-up calls or trials for that day appear there automatically."
}, {
  q: "Can I send WhatsApp messages directly from the CRM?",
  a: "Absolutely. We have a direct WhatsApp integration. Click the WhatsApp icon next to a lead, select a template (or type a custom message), and it sends instantly."
}, {
  q: "Is there a limit on how many leads I can store?",
  a: "No. You can store unlimited leads in your CRM. We don't charge per lead or per contact."
}];
export const CRMLeads: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const tabIcons = [<UserPlus size={20} />, <PhoneCall size={20} />, <TrendingUp size={20} />];
  return <div className="[background:#fff] min-h-screen [font-family:Inter,Segoe_UI,sans-serif]">
      <Navbar onLogin={() => {}} />

      {/* ══ HERO — Deep Blue / Sky gradient ══ */}
      <section className="[background:linear-gradient(135deg,#082f49_0%,#0369a1_55%,#0284c7_100%)] text-[#fff] pt-35 pb-25 relative overflow-hidden">
        <div className="absolute top-[-25%] right-[-8%] w-[560px] h-[560px] rounded-[50%] [background:rgba(56,189,248,0.2)] [filter:blur(100px)] pointer-events-none" />
        <div className="absolute bottom-[-15%] left-[8%] w-[380px] h-[380px] rounded-[50%] [background:rgba(14,165,233,0.15)] [filter:blur(80px)] pointer-events-none" />

        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8 relative z-1">
          <div className="grid [grid-template-columns:1fr_1fr] gap-20 items-center">

            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 [background:rgba(255,255,255,0.1)] [border:1px_solid_rgba(255,255,255,0.18)] py-1.5 px-4 rounded-[100px] text-[11px] font-bold uppercase tracking-[0.1em] mb-6 text-[#bae6fd]">
                <span className="w-[7px] h-[7px] rounded-[50%] [background:#38bdf8] inline-block" />
                CRM & Leads
              </div>

              <h1 className="text-[60px] font-black leading-[1.08] mt-0 mr-0 mb-6 ml-0 text-[#fff] tracking-[-2px]">
                Turn inquiries.{' '}
                <span className="[background:linear-gradient(90deg,#7dd3fc,#bae6fd)] [webkit-background-clip:text] [webkit-text-fill-color:transparent]">
                  Into members.
                </span>
              </h1>

              <p className="text-[18px] leading-[1.7] text-[#e0f2fe] mb-10 max-w-[480px]">
                Throw away the paper inquiry register. Capture leads digitally, automate follow-up reminders, and track your sales pipeline in real time. Never lose a potential member again.
              </p>

              <div className="flex gap-4 mb-9 flex-wrap">
                <button className="py-3.5 px-8 [background:#0284c7] text-[#fff] [border:none] rounded-[14px] text-[15px] font-bold cursor-pointer flex items-center gap-2 [box-shadow:0_8px_32px_rgba(2,132,199,0.4)]">
                  Start Free Trial <ArrowRight size={18} />
                </button>
                <button className="py-3.5 px-8 [background:transparent] text-[#fff] [border:1.5px_solid_rgba(255,255,255,0.28)] rounded-[14px] text-[15px] font-bold cursor-pointer">
                  Book a Demo
                </button>
              </div>

              <div className="flex gap-6 flex-wrap">
                {['Visual sales pipeline', 'Follow-up reminders', 'Conversion analytics'].map(t => <span key={t} className="flex items-center gap-1.5 text-[13px] font-semibold text-[#bae6fd]">
                    <CheckCircle2 size={14} color="#38bdf8" /> {t}
                  </span>)}
              </div>
            </div>

            {/* Right — CRM Kanban Mockup */}
            <div className="flex justify-center relative">
              <div className="w-full max-w-[460px] [background:#f8fafc] rounded-3xl [box-shadow:0_40px_80px_rgba(0,0,0,0.4)] [border:1px_solid_#e2e8f0] overflow-hidden">
                
                {/* Header */}
                <div className="[background:#fff] py-5 px-6 [border-bottom:1px_solid_#e2e8f0] flex justify-between items-center">
                  <div>
                    <div className="font-extrabold text-[18px] text-[#0f172a]">Sales Pipeline</div>
                    <div className="text-[12px] text-[#64748b]">43 active leads</div>
                  </div>
                  <button className="[background:#0ea5e9] text-[#fff] [border:none] py-2 px-4 rounded-[10px] text-[12px] font-bold">+ Add Lead</button>
                </div>

                {/* Pipeline Board */}
                <div className="flex gap-3 p-5 overflow-x-auto">
                  {/* Column 1 */}
                  <div className="min-w-[200px]">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-[12px] font-extrabold text-[#475569] uppercase tracking-[0.05em]">New Lead</span>
                      <span className="[background:#e2e8f0] text-[#475569] text-[11px] font-bold py-0.5 px-2 rounded-[100px]">2</span>
                    </div>
                    
                    <div className="[background:#fff] p-3.5 rounded-xl [border:1px_solid_#e2e8f0] [box-shadow:0_2px_4px_rgba(0,0,0,0.02)] mb-2">
                      <div className="text-[14px] font-bold text-[#0f172a]">Vikram Singh</div>
                      <div className="text-[11px] text-[#64748b] mt-1">Source: Instagram</div>
                      <div className="flex items-center gap-1 mt-3 text-[#ef4444] text-[11px] font-semibold">
                        <PhoneCall size={12} /> Call ASAP
                      </div>
                    </div>
                    
                    <div className="[background:#fff] p-3.5 rounded-xl [border:1px_solid_#e2e8f0] [box-shadow:0_2px_4px_rgba(0,0,0,0.02)]">
                      <div className="text-[14px] font-bold text-[#0f172a]">Neha Sharma</div>
                      <div className="text-[11px] text-[#64748b] mt-1">Source: Walk-in</div>
                    </div>
                  </div>

                  {/* Column 2 */}
                  <div className="min-w-[200px]">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-[12px] font-extrabold text-[#475569] uppercase tracking-[0.05em]">Trial Booked</span>
                      <span className="[background:#e0f2fe] text-[#0284c7] text-[11px] font-bold py-0.5 px-2 rounded-[100px]">1</span>
                    </div>
                    
                    <div className="[background:#fff] p-3.5 rounded-xl [border:2px_solid_#38bdf8] [box-shadow:0_4px_12px_rgba(56,189,248,0.15)]">
                      <div className="text-[14px] font-bold text-[#0f172a]">Rahul Desai</div>
                      <div className="text-[11px] text-[#64748b] mt-1">Source: Referral</div>
                      <div className="flex items-center gap-1 mt-3 text-[#0284c7] text-[11px] font-bold [background:#e0f2fe] py-1 px-2 rounded-md">
                        <Calendar size={12} /> Today, 6:00 PM
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute top-[20%] w-[130px] h-[130px] rounded-[50%] [background:#38bdf8] [filter:blur(50px)] opacity-30 -z-1 -right-10" />
              <div className="absolute w-[160px] h-[160px] rounded-[50%] [background:#0284c7] [filter:blur(60px)] opacity-20 -z-1 -left-7.5 -bottom-5" />
            </div>
          </div>
        </div>
      </section>

      {/* ══ STAT ROW ══ */}
      <div className="[background:#fff] [border-bottom:1px_solid_#f1f5f9]">
        <div className="max-w-[1100px] my-0 mx-auto py-0 px-8 grid [grid-template-columns:repeat(4,1fr)] gap-0">
          {[{
          val: '+35%',
          label: 'Average conversion lift'
        }, {
          val: '10s',
          label: 'Time to add a lead'
        }, {
          val: 'Auto',
          label: 'Follow-up reminders'
        }, {
          val: '0',
          label: 'Lost sticky notes'
        }].map((s, i) => <div key={i} style={{
          borderRight: i < 3 ? '1px solid #f1f5f9' : 'none'
        }} className="py-8 px-6 text-center">
              <div className="text-[34px] font-black text-[#0284c7] tracking-[-1px]">{s.val}</div>
              <div className="text-[13px] text-[#64748b] font-semibold mt-1">{s.label}</div>
            </div>)}
        </div>
      </div>

      {/* ══ PAIN POINTS ══ */}
      <section className="[background:#f8fafc] py-24 px-0">
        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8">
          <div className="text-center max-w-[680px] mt-0 mr-auto mb-16 ml-auto">
            <span className="[background:#fee2e2] text-[#dc2626] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">The Problem</span>
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">You are leaking money through bad follow-ups.</h2>
            <p className="text-[18px] text-[#64748b] leading-[1.7]">Getting leads is expensive. Losing them because your staff forgot to call them back or lost the notebook is unacceptable. You need a system.</p>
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
            <span className="[background:#e0f2fe] text-[#0284c7] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">How It Works</span>
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">Capture. Nurture. Convert.</h2>
          </div>

          <div className="[background:#0f172a] rounded-[32px] overflow-hidden max-w-[960px] my-0 mx-auto [box-shadow:0_40px_80px_rgba(0,0,0,0.3)]">
            <div className="flex gap-2 [border-bottom:1px_solid_rgba(255,255,255,0.08)] p-4">
              {tabs.map((t, i) => <button key={i} onClick={() => setActiveTab(i)} style={{
              border: `1px solid ${activeTab === i ? 'rgba(255,255,255,0.12)' : 'transparent'}`,
              background: activeTab === i ? 'rgba(255,255,255,0.08)' : 'transparent'
            }} className="flex-1 flex flex-col items-center gap-2 py-5 px-3 rounded-2xl cursor-pointer [transition:all_0.2s]">
                  <div style={{
                background: activeTab === i ? '#0284c7' : 'rgba(255,255,255,0.05)',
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
                      <CheckCircle2 size={17} color="#38bdf8" className="[flex-shrink:0px]" /> {b}
                    </li>)}
                </ul>
              </div>
              <div className="w-[240px] [flex-shrink:0px] aspect-[4/3] [background:#1e293b] rounded-[20px] [border:5px_solid_#334155] flex flex-col items-center justify-center gap-3 [box-shadow:0_20px_60px_rgba(0,0,0,0.4)]">
                <Target size={40} color="#334155" />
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
            <span className="[background:#e0f2fe] text-[#0284c7] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">Real Scenarios</span>
            <h2 className="text-[44px] font-black text-[#0f172a] m-0 leading-[1.1] tracking-[-1.5px]">Sales made simple.</h2>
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
      <section className="[background:linear-gradient(135deg,#0369a1_0%,#0c4a6e_100%)] py-24 px-8 text-center">
        <div className="max-w-[680px] my-0 mx-auto text-[#fff]">
          <div className="w-[64px] h-[64px] [background:rgba(255,255,255,0.12)] rounded-[50%] flex items-center justify-center mt-0 mr-auto mb-8 ml-auto">
            <Target size={30} color="#fff" />
          </div>
          <h2 className="text-[48px] font-black mb-5 leading-[1.1] tracking-[-1.5px]">Close more memberships today.</h2>
          <p className="text-[18px] text-[#e0f2fe] leading-[1.7] mb-10">Throw away the paper register. Manage your sales pipeline digitally and watch your conversion rates soar.</p>
          <div className="flex gap-4 justify-center flex-wrap mb-6">
            <button className="py-4 px-9 [background:#fff] text-[#0284c7] [border:none] rounded-[14px] text-[15px] font-extrabold cursor-pointer [box-shadow:0_8px_32px_rgba(0,0,0,0.15)]">
              Start Free Trial <ArrowRight size={17} className="inline [vertical-align:middle] ml-1.5" />
            </button>
            <button className="py-4 px-9 [background:transparent] text-[#fff] [border:2px_solid_rgba(255,255,255,0.35)] rounded-[14px] text-[15px] font-bold cursor-pointer">Book a Demo</button>
          </div>
          <p className="text-[13px] text-[#e0f2fe] font-medium">No setup fees • Cancel anytime • Built for modern gyms</p>
        </div>
      </section>

      <Footer />
    </div>;
};
export default CRMLeads;