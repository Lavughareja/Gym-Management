import React, { useEffect, useState } from 'react';
import { CheckCircle2, ArrowRight, Clock, Phone, MessageSquare, TrendingUp, Store, Megaphone, Moon, Users, UserMinus, Gift, ChevronDown, Smartphone, Activity, CreditCard, Calendar, QrCode } from 'lucide-react';
import { featuresData } from '@/features/marketing/data/featuresData';
import { Navbar, Footer } from '@/features/marketing/pages/Home/Home';
const iconColors: Record<string, string> = {
  clock: '#f87171',
  phone: '#f87171',
  message: '#f87171',
  trending: '#f87171',
  store: '#3b82f6',
  megaphone: '#ec4899',
  moon: '#facc15',
  users: '#22c55e',
  'user-minus': '#a855f7',
  gift: '#f97316'
};
const getIcon = (iconName: string) => {
  const color = iconColors[iconName] || '#4f46e5';
  const props = {
    size: 22,
    color
  };
  switch (iconName) {
    case 'clock':
      return <Clock {...props} />;
    case 'phone':
      return <Phone {...props} />;
    case 'message':
      return <MessageSquare {...props} />;
    case 'trending':
      return <TrendingUp {...props} />;
    case 'store':
      return <Store {...props} />;
    case 'megaphone':
      return <Megaphone {...props} />;
    case 'moon':
      return <Moon {...props} />;
    case 'users':
      return <Users {...props} />;
    case 'user-minus':
      return <UserMinus {...props} />;
    case 'gift':
      return <Gift {...props} />;
    default:
      return <CheckCircle2 {...props} />;
  }
};
const tabIcons = [<Calendar size={20} />, <Activity size={20} />, <CreditCard size={20} />];
const tabSubs = ['Warm lead capture', 'Class + PT slots', 'Full membership'];
export const MemberManagement: React.FC = () => {
  const feature = featuresData['member-management'];
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  if (!feature || !feature.marketing) return null;
  const m = feature.marketing;
  return <div className="[background:#fff] min-h-screen [font-family:Inter,Segoe_UI,sans-serif]">
      <Navbar onLogin={() => {}} />

      {/* ── HERO ── */}
      <section className="[background:linear-gradient(135deg,#1e1145_0%,#2D1B69_60%,#3b1fa8_100%)] text-[#fff] pt-35 pb-24 overflow-hidden relative">
        {/* Glow blobs */}
        <div className="absolute top-[-20%] right-[-5%] w-[600px] h-[600px] rounded-[50%] [background:rgba(79,70,229,0.18)] [filter:blur(100px)] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[5%] w-[400px] h-[400px] rounded-[50%] [background:rgba(236,72,153,0.1)] [filter:blur(80px)] pointer-events-none" />

        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8 relative z-1">


          {/* 2-col grid */}
          <div className="grid [grid-template-columns:1fr_1fr] gap-20 items-center">
            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 [background:rgba(255,255,255,0.1)] [border:1px_solid_rgba(255,255,255,0.2)] py-1.5 px-4 rounded-[100px] text-[11px] font-bold uppercase tracking-[0.1em] mb-6 text-[#e2e8f0]">
                <span className="w-[7px] h-[7px] rounded-[50%] [background:#4ade80] inline-block [animation:pulse_2s_infinite]" />
                {feature.title}
              </div>

              <h1 className="text-[62px] font-black leading-[1.07] mt-0 mr-0 mb-6 ml-0 text-[#fff] tracking-[-2px]">
                {(m.headline || '').split('while you sleep')[0]}
                <span className="[background:linear-gradient(90deg,#a78bfa,#f472b6)] [webkit-background-clip:text] [webkit-text-fill-color:transparent]">
                  while you sleep.
                </span>
              </h1>

              <p className="text-[18px] leading-[1.7] text-[#c4b5fd] mb-10 max-w-[480px]">
                {m.subHeadline}
              </p>

              <div className="flex gap-4 mb-9 flex-wrap">
                <button className="py-3.5 px-8 [background:#8b5cf6] text-[#fff] [border:none] rounded-[14px] text-[15px] font-bold cursor-pointer flex items-center gap-2 [box-shadow:0_8px_32px_rgba(139,92,246,0.35)] [transition:transform_0.2s,box-shadow_0.2s]">Start Free Trial <ArrowRight size={18} /></button>
                <button className="py-3.5 px-8 [background:transparent] text-[#fff] [border:1.5px_solid_rgba(255,255,255,0.3)] rounded-[14px] text-[15px] font-bold cursor-pointer">Book a Demo</button>
              </div>

              <div className="flex gap-6 flex-wrap">
                {['Fully white-labeled', 'Razorpay powered'].map(t => <span key={t} className="flex items-center gap-1.5 text-[13px] font-semibold text-[#ddd6fe]">
                    <CheckCircle2 size={15} color="#4ade80" /> {t}
                  </span>)}
              </div>
            </div>

            {/* Right - Phone mockup */}
            <div className="flex justify-center relative">
              <div className="w-[300px] rounded-[40px] [border:8px_solid_#1a0f3c] [background:#fff] [box-shadow:0_40px_80px_rgba(0,0,0,0.5)] overflow-hidden">
                {/* Header */}
                <div className="[background:linear-gradient(135deg,#8b5cf6,#4f46e5)] pt-7 pr-6 pb-6 pl-6 relative">
                  <div className="absolute top-2.5 left-[50%] [transform:translateX(-50%)] w-[80px] h-[20px] [background:#000] rounded-[100px]" />
                  <div className="w-[44px] h-[44px] [background:#fff] text-[#7c3aed] rounded-xl flex items-center justify-center font-black text-[16px] mb-3 [box-shadow:0_4px_12px_rgba(0,0,0,0.2)]">FX</div>
                  <div className="font-black text-[22px] text-[#fff]">FRX Premium</div>
                  <div className="text-[13px] text-[rgba(255,255,255,0.75)] font-medium">Unlimited Access + Diet</div>
                </div>

                {/* Body */}
                <div className="p-5">
                  <div className="flex gap-4 [border-bottom:1px_solid_#f1f5f9] pb-3 mb-4">
                    <span className="text-[#4f46e5] [border-bottom:2px_solid_#4f46e5] pb-1 font-bold text-[13px]">Join Now</span>
                    <span className="text-[#9ca3af] font-bold text-[13px]">Free Trial</span>
                  </div>
                  <div className="[border:1.5px_solid_#4f46e5] [background:#ede9fe] rounded-[14px] py-3 px-3.5 mb-3">
                    <div className="flex justify-between items-center mb-1">
                      <span className="[background:#4f46e5] text-[#fff] text-[9px] font-bold py-0.5 px-1.75 rounded-sm uppercase tracking-[0.08em]">Selected</span>
                      <span className="font-black text-[16px] text-[#111]">₹19,999</span>
                    </div>
                    <div className="font-bold text-[13px] text-[#111]">Annual Elite</div>
                    <div className="text-[11px] text-[#6b7280] mt-0.5">12 Months Access • No setup fee</div>
                  </div>
                  <div className="[background:#f0fdf4] [border:1px_solid_#bbf7d0] text-[#16a34a] text-[11px] font-bold py-2.5 px-3 rounded-[10px] flex items-center justify-center gap-1.5 mb-4">
                    <Gift size={13} /> Coupon NEW10 applied!
                  </div>
                  <button className="w-full [background:#4f46e5] text-[#fff] font-bold py-3.5 px-0 rounded-xl [border:none] text-[14px] flex items-center justify-center gap-2 cursor-pointer [box-shadow:0_4px_16px_rgba(79,70,229,0.3)]">
                    Pay ₹17,999 <ArrowRight size={16} />
                  </button>
                </div>
              </div>
              {/* Glow behind phone */}
              <div className="absolute top-[30%] w-[120px] h-[120px] rounded-[50%] [background:#ec4899] [filter:blur(50px)] opacity-40 -z-1 -right-10" />
              <div className="absolute w-[150px] h-[150px] rounded-[50%] [background:#8b5cf6] [filter:blur(60px)] opacity-30 -z-1 -left-7.5 -bottom-5" />
            </div>
          </div>
        </div>
      </section>

      {/* ── PAIN POINTS ── */}
      {m.painPoints && <section className="[background:#f8fafc] py-24 px-0">
          <div className="max-w-[1200px] my-0 mx-auto py-0 px-8">
            <div className="text-center max-w-[680px] mt-0 mr-auto mb-16 ml-auto">
              <span className="[background:#fee2e2] text-[#dc2626] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">The Real Cost</span>
              <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">{m.painPointsHeadline}</h2>
              <p className="text-[18px] text-[#64748b] leading-[1.7]">{m.painPointsSub}</p>
            </div>
            <div className="grid [grid-template-columns:1fr_1fr] gap-6 max-w-[900px] my-0 mx-auto">
              {m.painPoints.map((p, i) => <div key={i} className="[background:#fff] p-8 rounded-[20px] [border:1px_solid_#fee2e2] [box-shadow:0_4px_20px_rgba(0,0,0,0.03)] [transition:box-shadow_0.2s]">
                  <div className="w-[48px] h-[48px] [background:#fff1f2] rounded-[14px] flex items-center justify-center mb-5">
                    {getIcon(p.icon)}
                  </div>
                  <h3 className="text-[18px] font-extrabold text-[#0f172a] mb-2.5">{p.title}</h3>
                  <p className="text-[15px] text-[#64748b] leading-[1.65] m-0">{p.desc}</p>
                </div>)}
            </div>
          </div>
        </section>}

      {/* ── FEATURE TABS ── */}
      {m.featureTabs && <section className="[background:#fff] py-24 px-0 [border-top:1px_solid_#f1f5f9]">
          <div className="max-w-[1200px] my-0 mx-auto py-0 px-8">
            <div className="text-center max-w-[680px] mt-0 mr-auto mb-16 ml-auto">
              <span className="[background:#dbeafe] text-[#2563eb] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">The Fix</span>
              <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">{m.tabsHeadline}</h2>
              <p className="text-[18px] text-[#64748b] leading-[1.7]">{m.tabsSub}</p>
            </div>

            <div className="[background:#0f172a] rounded-[32px] overflow-hidden max-w-[960px] my-0 mx-auto [box-shadow:0_40px_80px_rgba(0,0,0,0.3)]">
              {/* Tab Nav */}
              <div className="flex gap-2 [border-bottom:1px_solid_rgba(255,255,255,0.08)] p-4">
                {m.featureTabs.map((t, i) => <button key={i} onClick={() => setActiveTab(i)} style={{
              background: activeTab === i ? 'rgba(255,255,255,0.08)' : 'transparent',
              borderColor: activeTab === i ? 'rgba(255,255,255,0.12)' : 'transparent'
            }} className="flex-1 flex flex-col items-center gap-2 py-5 px-3 rounded-2xl [border:1px_solid_transparent] cursor-pointer [transition:all_0.2s]">
                    <div style={{
                background: activeTab === i ? '#4f46e5' : 'rgba(255,255,255,0.05)',
                color: activeTab === i ? '#fff' : '#64748b'
              }} className="w-[44px] h-[44px] rounded-[50%] flex items-center justify-center">
                      {tabIcons[i]}
                    </div>
                    <span style={{
                color: activeTab === i ? '#fff' : '#475569'
              }} className="font-bold text-[16px]">{t.label}</span>
                    <span className="text-[11px] text-[#475569] font-medium">{tabSubs[i]}</span>
                  </button>)}
              </div>

              {/* Tab Content */}
              <div className="p-12 flex gap-16 items-center">
                <div className="flex-1">
                  <h3 className="text-[30px] font-black text-[#fff] mb-4 leading-[1.2]">{m.featureTabs[activeTab].title}</h3>
                  <p className="text-[16px] text-[#94a3b8] leading-[1.7] mb-8">{m.featureTabs[activeTab].desc}</p>
                  <ul className="[list-style:none] p-0 m-0 flex flex-col gap-3.5">
                    {m.featureTabs[activeTab].bulletPoints.map((b, i) => <li key={i} className="flex items-center gap-3 text-[14px] font-semibold text-[#cbd5e1]">
                        <CheckCircle2 size={17} color="#4ade80" className="[flex-shrink:0px]" /> {b}
                      </li>)}
                  </ul>
                </div>
                {/* Placeholder for screenshot */}
                <div className="w-[240px] [flex-shrink:0px] aspect-[9/16] [background:#1e293b] rounded-[28px] [border:6px_solid_#334155] flex flex-col items-center justify-center gap-3 [box-shadow:0_20px_60px_rgba(0,0,0,0.4)]">
                  <Smartphone size={44} color="#334155" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#475569] text-center py-0 px-3 leading-[1.5]">
                    📷 Add screenshot here
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>}

      {/* ── SCENARIOS ── */}
      {m.scenarios && <section className="[background:#f8fafc] py-24 px-0 [border-top:1px_solid_#f1f5f9]">
          <div className="max-w-[1200px] my-0 mx-auto py-0 px-8">
            <div className="text-center max-w-[680px] mt-0 mr-auto mb-16 ml-auto">
              <span className="[background:#dcfce7] text-[#16a34a] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">Real Scenarios</span>
              <h2 className="text-[44px] font-black text-[#0f172a] m-0 leading-[1.1] tracking-[-1.5px]">{m.scenariosHeadline}</h2>
            </div>
            <div className="grid [grid-template-columns:repeat(3,1fr)] gap-6 max-w-[1100px] my-0 mx-auto">
              {m.scenarios.map((s, i) => <div key={i} className="[background:#fff] p-7 rounded-[20px] [border:1px_solid_#f1f5f9] [box-shadow:0_2px_16px_rgba(0,0,0,0.02)] [transition:box-shadow_0.2s,transform_0.2s]">
                  <div className="w-[40px] h-[40px] [background:#f8fafc] rounded-[10px] flex items-center justify-center mb-5">
                    {getIcon(s.icon)}
                  </div>
                  <h3 className="text-[15px] font-extrabold text-[#0f172a] mb-2">{s.title}</h3>
                  <p className="text-[13px] text-[#64748b] leading-[1.65] m-0">{s.desc}</p>
                </div>)}
            </div>
          </div>
        </section>}

      {/* ── STEPS ── */}
      {m.steps && <section className="[background:#fff] py-24 px-0 [border-top:1px_solid_#f1f5f9]">
          <div className="max-w-[1200px] my-0 mx-auto py-0 px-8">
            <div className="text-center max-w-[680px] mt-0 mr-auto mb-16 ml-auto">
              <span className="[background:#ede9fe] text-[#7c3aed] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">For The Owner</span>
              <h2 className="text-[44px] font-black text-[#0f172a] m-0 leading-[1.1] tracking-[-1.5px]">{m.stepsHeadline}</h2>
            </div>
            <div className="grid [grid-template-columns:repeat(4,1fr)] gap-6 max-w-[1100px] mt-0 mr-auto mb-12 ml-auto">
              {m.steps.map((s, i) => <div key={i} className="[background:#fff] pt-8 pr-6 pb-7 pl-6 rounded-[20px] [border:1px_solid_#f1f5f9] [box-shadow:0_4px_20px_rgba(0,0,0,0.02)] relative mt-5">
                  <div className="absolute left-6 w-[36px] h-[36px] rounded-[50%] [background:#4f46e5] text-[#fff] flex items-center justify-center font-extrabold text-[14px] [box-shadow:0_4px_12px_rgba(79,70,229,0.3)] [border:3px_solid_#fff] -top-4.5">
                    {i + 1}
                  </div>
                  <h3 className="text-[16px] font-extrabold text-[#0f172a] mb-2.5 mt-2">{s.title}</h3>
                  <p className="text-[13px] text-[#64748b] leading-[1.65] m-0">{s.desc}</p>
                </div>)}
            </div>

            {/* QR Banner */}
            <div className="max-w-[1100px] my-0 mx-auto [background:linear-gradient(135deg,#7c3aed_0%,#6d28d9_100%)] rounded-[28px] py-12 px-14 flex items-center justify-between gap-12 [box-shadow:0_24px_64px_rgba(124,58,237,0.25)]">
              <div>
                <div className="inline-flex items-center gap-2 [background:rgba(255,255,255,0.12)] py-1.5 px-4 rounded-[100px] text-[11px] font-bold uppercase tracking-[0.1em] text-[#ddd6fe] mb-5">
                  <QrCode size={13} /> QR Poster Generator
                </div>
                <h3 className="text-[30px] font-black text-[#fff] mb-3 leading-[1.2]">Stick a poster. Watch leads roll in.</h3>
                <p className="text-[16px] text-[#ddd6fe] leading-[1.65] max-w-[540px] m-0">Generate a print-ready A4, A5 or 4x6 PDF poster with your QR code, logo and tagline. Pin it at the front desk, in changing rooms, on flyers.</p>
              </div>
              <div className="[background:#fff] p-5 rounded-[20px] [box-shadow:0_16px_48px_rgba(0,0,0,0.2)] [transform:rotate(3deg)] [flex-shrink:0px] [transition:transform_0.2s] cursor-pointer">
                <QrCode size={96} color="#4f46e5" />
              </div>
            </div>
          </div>
        </section>}

      {/* ── FAQ ── */}
      {m.faqs && <section className="[background:#f8fafc] py-24 px-0 [border-top:1px_solid_#f1f5f9]">
          <div className="max-w-[720px] my-0 mx-auto py-0 px-8">
            <h2 className="text-[44px] font-black text-[#0f172a] text-center mb-12 tracking-[-1.5px]">Frequently asked</h2>
            <div className="flex flex-col gap-3">
              {m.faqs.map((f, i) => <div key={i} className="[background:#fff] [border:1px_solid_#e2e8f0] rounded-[18px] overflow-hidden [box-shadow:0_2px_10px_rgba(0,0,0,0.02)]">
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
        </section>}

      {/* ── BOTTOM CTA ── */}
      <section className="[background:linear-gradient(135deg,#8b5cf6_0%,#6d28d9_100%)] py-24 px-8 text-center">
        <div className="max-w-[680px] my-0 mx-auto text-[#fff]">
          <div className="w-[64px] h-[64px] [background:rgba(255,255,255,0.12)] rounded-[50%] flex items-center justify-center mt-0 mr-auto mb-8 ml-auto">
            <TrendingUp size={30} color="#fff" />
          </div>
          <h2 className="text-[48px] font-black mb-5 leading-[1.1] tracking-[-1.5px]">Turn every quiet hour into a paying member.</h2>
          <p className="text-[18px] text-[#ddd6fe] leading-[1.7] mb-10">Spin up your gym's branded self-serve page in 15 minutes. The next walk-in lead at midnight could be paid before you wake up.</p>
          <div className="flex gap-4 justify-center flex-wrap mb-6">
            <button className="py-4 px-9 [background:#fff] text-[#7c3aed] [border:none] rounded-[14px] text-[15px] font-extrabold cursor-pointer [box-shadow:0_8px_32px_rgba(0,0,0,0.15)]">
              Start Free Trial <ArrowRight size={17} className="inline [vertical-align:middle] ml-1.5" />
            </button>
            <button className="py-4 px-9 [background:transparent] text-[#fff] [border:2px_solid_rgba(255,255,255,0.35)] rounded-[14px] text-[15px] font-bold cursor-pointer">
              Book a Demo
            </button>
          </div>
          <p className="text-[13px] text-[#c4b5fd] font-medium">No setup fees • Cancel anytime • Built for modern gyms</p>
        </div>
      </section>

      <Footer />
    </div>;
};
export default MemberManagement;