import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, Fingerprint, ScanFace, QrCode, ShieldCheck, UserX, Clock, Database, Smartphone, Shield } from 'lucide-react';
import { Navbar, Footer } from '@/features/marketing/pages/Home/Home';
const painPoints = [{
  icon: <UserX size={22} color="#f87171" />,
  title: "Unauthorized access & tailgating",
  desc: "Ex-members or friends using active members' RFID cards to sneak into the gym, costing you hundreds of dollars in lost revenue every month."
}, {
  icon: <Clock size={22} color="#f87171" />,
  title: "Bottlenecks during peak hours",
  desc: "Staff manually checking every member's subscription status at the desk while a line builds up outside the door."
}, {
  icon: <Database size={22} color="#f87171" />,
  title: "Software and hardware don't talk",
  desc: "Your biometric machine records the punch, but you have to manually download the Excel logs and match them with your gym management software."
}, {
  icon: <QrCode size={22} color="#f87171" />,
  title: "The 'I forgot my card' excuse",
  desc: "Members constantly forgetting or losing their physical access cards, forcing your staff to manually override the turnstile 20 times a day."
}];
const tabs = [{
  label: "QR Code Entry",
  sub: "Zero hardware cost",
  title: "Dynamic QR codes on the Member App.",
  desc: "Members simply open their GymInvite app, scan the dynamic QR code at the reception tablet or turnstile, and walk right in. The code refreshes every 10 seconds to prevent screenshot sharing.",
  bullets: ["No physical cards required", "Anti-screenshot protection", "Real-time subscription check"]
}, {
  label: "Face Recognition",
  sub: "Frictionless access",
  title: "Walk in without slowing down.",
  desc: "Integrate with top-tier face recognition terminals. The camera scans the member's face, verifies their active status in GymInvite, and opens the door in under 0.3 seconds.",
  bullets: ["Zero touch entry", "Eliminates buddy-punching", "Fastest check-in method"]
}, {
  label: "Fingerprint Biometrics",
  sub: "Reliable & standard",
  title: "Direct cloud sync with eSSL & Matrix.",
  desc: "We integrate directly with standard biometric devices via cloud push. Enroll a fingerprint once, and it syncs across all your gym branches automatically.",
  bullets: ["Direct cloud API sync", "Multi-branch synchronization", "Fall-back local storage"]
}];
const scenarios = [{
  icon: <ScanFace size={22} color="#3b82f6" />,
  title: "The 6 PM Rush Hour",
  desc: "50 members walk in within 15 minutes. Face scanners process them instantly, opening the turnstiles without a single manual check by your staff."
}, {
  icon: <ShieldCheck size={22} color="#10b981" />,
  title: "Subscription Expired",
  desc: "A member tries to scan their fingerprint, but their plan expired yesterday. The turnstile stays locked, and a red light gently reminds them to renew at the desk."
}, {
  icon: <Smartphone size={22} color="#d946ef" />,
  title: "Lost RFID Card",
  desc: "Member lost their card? No need to charge them for a new one. They just use the GymInvite mobile app QR scanner to get in."
}];
const faqs = [{
  q: "Which biometric machines do you support?",
  a: "We support a wide range of cloud-enabled devices from brands like eSSL, Matrix, ZKTeco, and Hikvision. If your device supports cloud push APIs, we can integrate it."
}, {
  q: "Can I use QR codes without a physical turnstile?",
  a: "Yes! You can simply place an iPad or Android tablet at the reception desk showing the 'QR Scanner Mode'. Members scan their phones against the tablet camera to check in."
}, {
  q: "What happens if the internet goes down?",
  a: "Our supported biometric devices have local memory. They will continue to allow active members in based on the last sync, and push the attendance logs to GymInvite once the internet is restored."
}, {
  q: "Do QR codes prevent screenshot sharing?",
  a: "Yes. The QR code in the GymInvite Member App is dynamic and refreshes every few seconds. A screenshot sent to a friend will be invalid by the time they try to use it."
}];
export const BiometricQR: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const tabIcons = [<QrCode size={20} />, <ScanFace size={20} />, <Fingerprint size={20} />];
  return <div className="[background:#fff] min-h-screen [font-family:Inter,Segoe_UI,sans-serif]">
      <Navbar onLogin={() => {}} />

      {/* ══ HERO — Blue / Cyan gradient ══ */}
      <section className="[background:linear-gradient(135deg,#0f172a_0%,#1e3a8a_50%,#0369a1_100%)] text-[#fff] pt-35 pb-25 relative overflow-hidden">
        <div className="absolute top-[-20%] right-[-5%] w-[600px] h-[600px] rounded-[50%] [background:rgba(56,189,248,0.15)] [filter:blur(120px)] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[5%] w-[400px] h-[400px] rounded-[50%] [background:rgba(37,99,235,0.2)] [filter:blur(90px)] pointer-events-none" />

        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8 relative z-1">
          <div className="grid [grid-template-columns:1fr_1fr] gap-20 items-center">

            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 [background:rgba(255,255,255,0.1)] [border:1px_solid_rgba(255,255,255,0.18)] py-1.5 px-4 rounded-[100px] text-[11px] font-bold uppercase tracking-[0.1em] mb-6 text-[#bae6fd]">
                <span className="w-[7px] h-[7px] rounded-[50%] [background:#38bdf8] inline-block" />
                Biometric & QR Access
              </div>

              <h1 className="text-[60px] font-black leading-[1.08] mt-0 mr-0 mb-6 ml-0 text-[#fff] tracking-[-2px]">
                Bulletproof access.{' '}
                <span className="[background:linear-gradient(90deg,#7dd3fc,#e0f2fe)] [webkit-background-clip:text] [webkit-text-fill-color:transparent]">
                  Zero friction.
                </span>
              </h1>

              <p className="text-[18px] leading-[1.7] text-[#e0f2fe] mb-10 max-w-[480px]">
                Stop revenue leaks from buddy-punching and unauthorized access. Integrate seamless face scanners, fingerprint biometrics, and dynamic mobile QR codes.
              </p>

              <div className="flex gap-4 mb-9 flex-wrap">
                <button className="py-3.5 px-8 [background:#3b82f6] text-[#fff] [border:none] rounded-[14px] text-[15px] font-bold cursor-pointer flex items-center gap-2 [box-shadow:0_8px_32px_rgba(59,130,246,0.4)]">
                  Start Free Trial <ArrowRight size={18} />
                </button>
                <button className="py-3.5 px-8 [background:transparent] text-[#fff] [border:1.5px_solid_rgba(255,255,255,0.28)] rounded-[14px] text-[15px] font-bold cursor-pointer">
                  View Compatible Devices
                </button>
              </div>

              <div className="flex gap-6 flex-wrap">
                {['Direct cloud integration', 'Anti-screenshot QR codes', 'Turnstile ready'].map(t => <span key={t} className="flex items-center gap-1.5 text-[13px] font-semibold text-[#bae6fd]">
                    <CheckCircle2 size={14} color="#38bdf8" /> {t}
                  </span>)}
              </div>
            </div>

            {/* Right — Access Device Mockup */}
            <div className="flex justify-center relative">
              <div className="w-[320px] [background:#1e293b] rounded-3xl p-4 [box-shadow:0_40px_80px_rgba(0,0,0,0.5)] relative [border:2px_solid_#334155]">
                
                <div className="[background:#0f172a] rounded-2xl overflow-hidden h-[420px] relative flex flex-col items-center justify-center">
                  <div className="w-[140px] h-[140px] rounded-[50%] [border:2px_dashed_#38bdf8] flex items-center justify-center mb-8 relative">
                     <div className="absolute inset-0 [border:4px_solid_transparent] [border-top-color:#38bdf8]! rounded-[50%] [animation:spin_2s_linear_infinite]" />
                     <ScanFace size={64} color="#38bdf8" />
                  </div>
                  
                  <div className="text-[24px] font-bold text-[#fff] mb-2">Scanning...</div>
                  <div className="text-[14px] text-[#94a3b8]">Please look at the camera</div>
                  
                  {/* Success Overlay Simulation */}
                  <div className="absolute bottom-5 left-5 right-5 [background:rgba(16,185,129,0.2)] [border:1px_solid_#10b981] p-4 rounded-xl flex items-center gap-3">
                    <div className="w-[36px] h-[36px] [background:#10b981] rounded-[50%] flex items-center justify-center">
                      <CheckCircle2 size={20} color="#fff" />
                    </div>
                    <div>
                      <div className="text-[14px] font-bold text-[#fff]">Access Granted</div>
                      <div className="text-[12px] text-[#a7f3d0]">Pro Membership Active</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute right-2.5 top-[10%] w-[200px] h-[200px] rounded-[50%] [background:#3b82f6] [filter:blur(70px)] opacity-50 -z-1" />
              <div className="absolute bottom-10 w-[180px] h-[180px] rounded-[50%] [background:#0ea5e9] [filter:blur(80px)] opacity-40 -z-1 -left-5" />
            </div>
          </div>
        </div>
      </section>

      {/* ══ STAT ROW ══ */}
      <div className="[background:#fff] [border-bottom:1px_solid_#f1f5f9]">
        <div className="max-w-[1100px] my-0 mx-auto py-0 px-8 grid [grid-template-columns:repeat(4,1fr)] gap-0">
          {[{
          val: '< 0.3s',
          label: 'Face scan speed'
        }, {
          val: '100%',
          label: 'Cloud synced'
        }, {
          val: 'Zero',
          label: 'Manual check-ins'
        }, {
          val: '24/7',
          label: 'Unsupervised access'
        }].map((s, i) => <div key={i} style={{
          borderRight: i < 3 ? '1px solid #f1f5f9' : 'none'
        }} className="py-8 px-6 text-center">
              <div className="text-[34px] font-black text-[#3b82f6] tracking-[-1px]">{s.val}</div>
              <div className="text-[13px] text-[#64748b] font-semibold mt-1">{s.label}</div>
            </div>)}
        </div>
      </div>

      {/* ══ PAIN POINTS ══ */}
      <section className="[background:#f8fafc] py-24 px-0">
        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8">
          <div className="text-center max-w-[680px] mt-0 mr-auto mb-16 ml-auto">
            <span className="[background:#fee2e2] text-[#dc2626] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">The Problem</span>
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">Turnstiles aren't enough.</h2>
            <p className="text-[18px] text-[#64748b] leading-[1.7]">If your access control hardware doesn't talk instantly to your billing software, you're either letting unpaid members in, or creating a bottleneck at the desk.</p>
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
            <span className="[background:#dbeafe] text-[#3b82f6] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">How It Works</span>
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">Multiple ways to verify.</h2>
          </div>

          <div className="[background:#0f172a] rounded-[32px] overflow-hidden max-w-[960px] my-0 mx-auto [box-shadow:0_40px_80px_rgba(0,0,0,0.3)]">
            <div className="flex gap-2 [border-bottom:1px_solid_rgba(255,255,255,0.08)] p-4">
              {tabs.map((t, i) => <button key={i} onClick={() => setActiveTab(i)} style={{
              border: `1px solid ${activeTab === i ? 'rgba(255,255,255,0.12)' : 'transparent'}`,
              background: activeTab === i ? 'rgba(255,255,255,0.08)' : 'transparent'
            }} className="flex-1 flex flex-col items-center gap-2 py-5 px-3 rounded-2xl cursor-pointer [transition:all_0.2s]">
                  <div style={{
                background: activeTab === i ? '#3b82f6' : 'rgba(255,255,255,0.05)',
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
                      <CheckCircle2 size={17} color="#7dd3fc" className="[flex-shrink:0px]" /> {b}
                    </li>)}
                </ul>
              </div>
              <div className="w-[240px] [flex-shrink:0px] aspect-[4/3] [background:#1e293b] rounded-[20px] [border:5px_solid_#334155] flex flex-col items-center justify-center gap-3 [box-shadow:0_20px_60px_rgba(0,0,0,0.4)]">
                <Shield size={40} color="#334155" />
                <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#475569] text-center py-0 px-3 leading-[1.5]">📷 Add scanner image</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ SCENARIOS ══ */}
      <section className="[background:#f8fafc] py-24 px-0 [border-top:1px_solid_#f1f5f9]">
        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8">
          <div className="text-center max-w-[680px] mt-0 mr-auto mb-16 ml-auto">
            <span className="[background:#dbeafe] text-[#3b82f6] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">Real Scenarios</span>
            <h2 className="text-[44px] font-black text-[#0f172a] m-0 leading-[1.1] tracking-[-1.5px]">Access control in action.</h2>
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
      <section className="[background:linear-gradient(135deg,#1e3a8a_0%,#1e40af_100%)] py-24 px-8 text-center">
        <div className="max-w-[680px] my-0 mx-auto text-[#fff]">
          <div className="w-[64px] h-[64px] [background:rgba(255,255,255,0.12)] rounded-[50%] flex items-center justify-center mt-0 mr-auto mb-8 ml-auto">
            <ScanFace size={30} color="#fff" />
          </div>
          <h2 className="text-[48px] font-black mb-5 leading-[1.1] tracking-[-1.5px]">Stop revenue leakage at the door.</h2>
          <p className="text-[18px] text-[#bfdbfe] leading-[1.7] mb-10">Upgrade your access control with GymInvite and ensure only paying members step onto the gym floor.</p>
          <div className="flex gap-4 justify-center flex-wrap mb-6">
            <button className="py-4 px-9 [background:#fff] text-[#1e40af] [border:none] rounded-[14px] text-[15px] font-extrabold cursor-pointer [box-shadow:0_8px_32px_rgba(0,0,0,0.15)]">
              Start Free Trial <ArrowRight size={17} className="inline [vertical-align:middle] ml-1.5" />
            </button>
            <button className="py-4 px-9 [background:transparent] text-[#fff] [border:2px_solid_rgba(255,255,255,0.35)] rounded-[14px] text-[15px] font-bold cursor-pointer">Talk to Sales</button>
          </div>
          <p className="text-[13px] text-[#bfdbfe] font-medium">Compatible with eSSL, Matrix, and generic QR tablets</p>
        </div>
      </section>

      <Footer />
    </div>;
};
export default BiometricQR;