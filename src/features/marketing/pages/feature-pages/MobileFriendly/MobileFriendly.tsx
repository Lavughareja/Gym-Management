import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, Smartphone, BarChart2, Bell, Shield, CreditCard, Calendar, QrCode, MessageSquare, Activity, Zap, UserCheck, Users } from 'lucide-react';
import { Navbar, Footer } from '@/features/marketing/pages/Home/Home';
const painPoints = [{
  icon: <BarChart2 size={22} color="#f87171" />,
  title: "Tied to your reception desk",
  desc: "To check who paid, who came in today, or how much revenue you made, you have to physically sit at the gym PC."
}, {
  icon: <CreditCard size={22} color="#f87171" />,
  title: "Delayed payments on weekends",
  desc: "A member wants to renew on Sunday while you are at home. They have to wait until Monday morning because your software is desktop-only."
}, {
  icon: <Activity size={22} color="#f87171" />,
  title: "Trainers scribbling on paper",
  desc: "Your trainers can't log PT sessions or diet plans while on the gym floor. They have to walk back to the PC, so they just use paper instead."
}, {
  icon: <Bell size={22} color="#f87171" />,
  title: "Members disconnected from the gym",
  desc: "Members don't know their expiry date, can't track their workouts, and miss announcements because they don't have a gym app in their pocket."
}];
const tabs = [{
  label: "Owner App",
  sub: "Run your gym from anywhere",
  title: "Your entire gym, in your pocket.",
  desc: "View live attendance, check daily revenue, approve discounts, and manage staff schedules while sitting at a coffee shop. 100% cloud-based, real-time sync with the front desk.",
  bullets: ["Live revenue & attendance dashboard", "Remote discount approvals", "Staff tracking & audit logs"]
}, {
  label: "Member App",
  sub: "Self-service & engagement",
  title: "Give members a premium experience.",
  desc: "Members can buy/renew packages online, scan a QR code to enter, track their body progress, view assigned diet plans, and log workouts right from the gym floor.",
  bullets: ["In-app Razorpay renewals", "Mobile QR scanner for entry", "Workout & diet plan viewer"]
}, {
  label: "Trainer App",
  sub: "Floor management",
  title: "Keep trainers on the floor, not at a desk.",
  desc: "Trainers can log PT sessions instantly, mark their own attendance, view client profiles, and update body measurements using their own phones.",
  bullets: ["1-tap PT session logging", "Client progress photo uploads", "Trainer schedule viewer"]
}];
const scenarios = [{
  icon: <Zap size={22} color="#d946ef" />,
  title: "Sunday revenue spike",
  desc: "You send a flash discount push notification on Sunday morning. You watch renewals happen and revenue go up directly from your phone app."
}, {
  icon: <QrCode size={22} color="#ec4899" />,
  title: "Forgot access card? No problem.",
  desc: "Member forgot their RFID card at home. They just open the Member App, scan the QR code at the turnstile, and walk in seamlessly."
}, {
  icon: <MessageSquare size={22} color="#8b5cf6" />,
  title: "Instant feedback loop",
  desc: "A member rates their workout 5-stars in the app. The owner app immediately pings you so you know which trainers are performing best."
}, {
  icon: <Shield size={22} color="#14b8a6" />,
  title: "Approving a custom discount",
  desc: "Receptionist calls you about a prospect wanting a 15% discount. You open the app, tap 'Approve', and the invoice is unlocked for the desk to process."
}, {
  icon: <Calendar size={22} color="#f59e0b" />,
  title: "Booking a spin class",
  desc: "Group classes fill up fast. Members open their app on Monday morning and reserve their spot for the evening Zumba class in two taps."
}, {
  icon: <UserCheck size={22} color="#3b82f6" />,
  title: "Trainer logs a PR",
  desc: "Client hits a 100kg bench press. Trainer logs it in the Trainer App immediately. Client gets a push notification celebrating the milestone."
}];
const faqs = [{
  q: "Is the app available for both iOS and Android?",
  a: "Yes. GymInvite mobile apps are natively available on both the Apple App Store for iOS devices and the Google Play Store for Android."
}, {
  q: "Do members have to pay to download the app?",
  a: "No, the member app is completely free for your clients to download and use as long as they are active members of your gym."
}, {
  q: "Is the mobile app a lighter version of the desktop software?",
  a: "The Owner App has about 90% of the desktop features (optimized for mobile), focusing heavily on dashboards, approvals, and communication. Heavy data entry is usually done on desktop."
}, {
  q: "Can I customize the member app with my gym's logo?",
  a: "Yes! The app adapts to display your gym's branding, logo, and primary colors to give members a premium, white-labeled feel."
}];
export const MobileFriendly: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const tabIcons = [<Shield size={20} />, <Smartphone size={20} />, <Activity size={20} />];
  return <div className="[background:#fff] min-h-screen [font-family:Inter,Segoe_UI,sans-serif]">
      <Navbar onLogin={() => {}} />

      {/* ══ HERO — Magenta / Purple gradient ══ */}
      <section className="[background:linear-gradient(135deg,#4a044e_0%,#86198f_55%,#c026d3_100%)] text-[#fff] pt-35 pb-25 relative overflow-hidden">
        <div className="absolute top-[-25%] right-[-8%] w-[560px] h-[560px] rounded-[50%] [background:rgba(232,121,249,0.2)] [filter:blur(100px)] pointer-events-none" />
        <div className="absolute bottom-[-15%] left-[8%] w-[380px] h-[380px] rounded-[50%] [background:rgba(192,38,211,0.15)] [filter:blur(80px)] pointer-events-none" />

        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8 relative z-1">
          <div className="grid [grid-template-columns:1fr_1fr] gap-20 items-center">

            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 [background:rgba(255,255,255,0.1)] [border:1px_solid_rgba(255,255,255,0.18)] py-1.5 px-4 rounded-[100px] text-[11px] font-bold uppercase tracking-[0.1em] mb-6 text-[#f5d0fe]">
                <span className="w-[7px] h-[7px] rounded-[50%] [background:#e879f9] inline-block" />
                Mobile Friendly
              </div>

              <h1 className="text-[60px] font-black leading-[1.08] mt-0 mr-0 mb-6 ml-0 text-[#fff] tracking-[-2px]">
                Your entire gym.{' '}
                <span className="[background:linear-gradient(90deg,#f0abfc,#f5d0fe)] [webkit-background-clip:text] [webkit-text-fill-color:transparent]">
                  In your pocket.
                </span>
              </h1>

              <p className="text-[18px] leading-[1.7] text-[#fdf4ff] mb-10 max-w-[480px]">
                Break free from the reception desk. GymInvite provides dedicated native mobile apps for owners, trainers, and members — keeping everyone connected to the gym 24/7.
              </p>

              <div className="flex gap-4 mb-9 flex-wrap">
                <button className="py-3.5 px-8 [background:#d946ef] text-[#fff] [border:none] rounded-[14px] text-[15px] font-bold cursor-pointer flex items-center gap-2 [box-shadow:0_8px_32px_rgba(217,70,239,0.4)]">
                  Start Free Trial <ArrowRight size={18} />
                </button>
                <button className="py-3.5 px-8 [background:transparent] text-[#fff] [border:1.5px_solid_rgba(255,255,255,0.28)] rounded-[14px] text-[15px] font-bold cursor-pointer">
                  Book a Demo
                </button>
              </div>

              <div className="flex gap-6 flex-wrap">
                {['Owner, Trainer & Member Apps', 'iOS & Android Native', 'Real-time cloud sync'].map(t => <span key={t} className="flex items-center gap-1.5 text-[13px] font-semibold text-[#f5d0fe]">
                    <CheckCircle2 size={14} color="#e879f9" /> {t}
                  </span>)}
              </div>
            </div>

            {/* Right — Phone Mockup */}
            <div className="flex justify-center relative">
              <div className="w-[280px] [background:#0f172a] rounded-[40px] p-2 [box-shadow:0_40px_80px_rgba(0,0,0,0.5)] relative [border:2px_solid_#334155]">
                {/* iPhone Notch */}
                <div className="absolute top-2 left-[50%] [transform:translateX(-50%)] w-[100px] h-[24px] [background:#000] [border-bottom-left-radius:16px] [border-bottom-right-radius:16px] z-10"></div>
                
                <div className="[background:#f8fafc] rounded-[32px] overflow-hidden h-[580px] relative">
                  {/* App Header */}
                  <div className="[background:linear-gradient(135deg,#d946ef,#9333ea)] pt-12 pb-6 pl-5 pr-5 text-[#fff]">
                    <div className="text-[12px] font-semibold text-[rgba(255,255,255,0.8)]">Today's Overview</div>
                    <div className="text-[24px] font-extrabold">₹42,500 <span className="text-[14px] font-medium text-[#f0abfc]">Collected</span></div>
                  </div>

                  {/* App Content */}
                  <div className="p-5">
                    <div className="grid [grid-template-columns:1fr_1fr] gap-3 mb-5">
                      <div className="[background:#fff] p-4 rounded-2xl [box-shadow:0_2px_10px_rgba(0,0,0,0.04)]">
                        <div className="text-[20px] font-extrabold text-[#0f172a]">124</div>
                        <div className="text-[11px] text-[#64748b] font-semibold mt-1">Walk-ins</div>
                      </div>
                      <div className="[background:#fff] p-4 rounded-2xl [box-shadow:0_2px_10px_rgba(0,0,0,0.04)]">
                        <div className="text-[20px] font-extrabold text-[#0f172a]">12</div>
                        <div className="text-[11px] text-[#64748b] font-semibold mt-1">Renewals</div>
                      </div>
                    </div>

                    <div className="text-[13px] font-extrabold text-[#0f172a] mb-3">Pending Approvals</div>
                    <div className="[background:#fff] p-4 rounded-2xl [box-shadow:0_2px_10px_rgba(0,0,0,0.04)] flex justify-between items-center">
                      <div>
                        <div className="text-[14px] font-bold text-[#0f172a]">Arjun K.</div>
                        <div className="text-[12px] text-[#64748b]">Requests 20% Off</div>
                      </div>
                      <button className="[background:#d946ef] text-[#fff] [border:none] py-1.5 px-3 rounded-lg text-[12px] font-bold">Approve</button>
                    </div>
                  </div>

                  {/* Bottom Nav */}
                  <div className="absolute bottom-0 left-0 right-0 h-[60px] [background:#fff] [border-top:1px_solid_#e2e8f0] flex justify-around items-center pb-2">
                    <div className="text-[#d946ef] flex flex-col items-center gap-1"><BarChart2 size={20} /><div className="text-[9px] font-bold">Home</div></div>
                    <div className="text-[#94a3b8] flex flex-col items-center gap-1"><Users size={20} /><div className="text-[9px] font-bold">Members</div></div>
                    <div className="text-[#94a3b8] flex flex-col items-center gap-1"><Bell size={20} /><div className="text-[9px] font-bold">Alerts</div></div>
                  </div>
                </div>
              </div>
              <div className="absolute right-5 top-[20%] w-[160px] h-[160px] rounded-[50%] [background:#d946ef] [filter:blur(60px)] opacity-40 -z-1" />
              <div className="absolute left-0 bottom-5 w-[200px] h-[200px] rounded-[50%] [background:#86198f] [filter:blur(70px)] opacity-30 -z-1" />
            </div>
          </div>
        </div>
      </section>

      {/* ══ STAT ROW ══ */}
      <div className="[background:#fff] [border-bottom:1px_solid_#f1f5f9]">
        <div className="max-w-[1100px] my-0 mx-auto py-0 px-8 grid [grid-template-columns:repeat(4,1fr)] gap-0">
          {[{
          val: '3',
          label: 'Dedicated native apps'
        }, {
          val: 'iOS',
          label: 'Apple App Store ready'
        }, {
          val: 'Android',
          label: 'Google Play Store ready'
        }, {
          val: '0',
          label: 'Hours tied to a desk'
        }].map((s, i) => <div key={i} style={{
          borderRight: i < 3 ? '1px solid #f1f5f9' : 'none'
        }} className="py-8 px-6 text-center">
              <div className="text-[34px] font-black text-[#d946ef] tracking-[-1px]">{s.val}</div>
              <div className="text-[13px] text-[#64748b] font-semibold mt-1">{s.label}</div>
            </div>)}
        </div>
      </div>

      {/* ══ PAIN POINTS ══ */}
      <section className="[background:#f8fafc] py-24 px-0">
        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8">
          <div className="text-center max-w-[680px] mt-0 mr-auto mb-16 ml-auto">
            <span className="[background:#fee2e2] text-[#dc2626] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">The Problem</span>
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">Desktop-only software limits growth.</h2>
            <p className="text-[18px] text-[#64748b] leading-[1.7]">If you have to be physically at the gym to run the gym, you don't own a business — you own a job. And your members expect modern mobile experiences.</p>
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
            <span className="[background:#fae8ff] text-[#d946ef] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">How It Works</span>
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">Apps for everyone.</h2>
          </div>

          <div className="[background:#0f172a] rounded-[32px] overflow-hidden max-w-[960px] my-0 mx-auto [box-shadow:0_40px_80px_rgba(0,0,0,0.3)]">
            <div className="flex gap-2 [border-bottom:1px_solid_rgba(255,255,255,0.08)] p-4">
              {tabs.map((t, i) => <button key={i} onClick={() => setActiveTab(i)} style={{
              border: `1px solid ${activeTab === i ? 'rgba(255,255,255,0.12)' : 'transparent'}`,
              background: activeTab === i ? 'rgba(255,255,255,0.08)' : 'transparent'
            }} className="flex-1 flex flex-col items-center gap-2 py-5 px-3 rounded-2xl cursor-pointer [transition:all_0.2s]">
                  <div style={{
                background: activeTab === i ? '#d946ef' : 'rgba(255,255,255,0.05)',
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
                      <CheckCircle2 size={17} color="#f0abfc" className="[flex-shrink:0px]" /> {b}
                    </li>)}
                </ul>
              </div>
              <div className="w-[240px] [flex-shrink:0px] aspect-[4/3] [background:#1e293b] rounded-[20px] [border:5px_solid_#334155] flex flex-col items-center justify-center gap-3 [box-shadow:0_20px_60px_rgba(0,0,0,0.4)]">
                <Smartphone size={40} color="#334155" />
                <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#475569] text-center py-0 px-3 leading-[1.5]">📷 Add app screenshot</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ SCENARIOS ══ */}
      <section className="[background:#f8fafc] py-24 px-0 [border-top:1px_solid_#f1f5f9]">
        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8">
          <div className="text-center max-w-[680px] mt-0 mr-auto mb-16 ml-auto">
            <span className="[background:#fae8ff] text-[#d946ef] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">Real Scenarios</span>
            <h2 className="text-[44px] font-black text-[#0f172a] m-0 leading-[1.1] tracking-[-1.5px]">Gym management from anywhere.</h2>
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
      <section className="[background:linear-gradient(135deg,#a21caf_0%,#701a75_100%)] py-24 px-8 text-center">
        <div className="max-w-[680px] my-0 mx-auto text-[#fff]">
          <div className="w-[64px] h-[64px] [background:rgba(255,255,255,0.12)] rounded-[50%] flex items-center justify-center mt-0 mr-auto mb-8 ml-auto">
            <Smartphone size={30} color="#fff" />
          </div>
          <h2 className="text-[48px] font-black mb-5 leading-[1.1] tracking-[-1.5px]">Unchain yourself from the desk.</h2>
          <p className="text-[18px] text-[#f5d0fe] leading-[1.7] mb-10">Download the GymInvite app and start running your fitness business from anywhere in the world.</p>
          <div className="flex gap-4 justify-center flex-wrap mb-6">
            <button className="py-4 px-9 [background:#fff] text-[#d946ef] [border:none] rounded-[14px] text-[15px] font-extrabold cursor-pointer [box-shadow:0_8px_32px_rgba(0,0,0,0.15)]">
              Start Free Trial <ArrowRight size={17} className="inline [vertical-align:middle] ml-1.5" />
            </button>
            <button className="py-4 px-9 [background:transparent] text-[#fff] [border:2px_solid_rgba(255,255,255,0.35)] rounded-[14px] text-[15px] font-bold cursor-pointer">Book a Demo</button>
          </div>
          <p className="text-[13px] text-[#f5d0fe] font-medium">Available on iOS & Android • Included in all plans</p>
        </div>
      </section>

      <Footer />
    </div>;
};
export default MobileFriendly;