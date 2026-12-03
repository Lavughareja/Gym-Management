import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, Shield, Users, Key, Lock, Settings, UserCog, UserX, AlertTriangle, EyeOff, Search, Edit3 } from 'lucide-react';
import { Navbar, Footer } from '@/features/marketing/pages/Home/Home';
const painPoints = [{
  icon: <UserX size={22} color="#f87171" />,
  title: "Staff deleting data intentionally",
  desc: "A disgruntled trainer leaves and deletes 50 member profiles before you notice. Since everyone shares the admin password, you don't even know who did it."
}, {
  icon: <EyeOff size={22} color="#f87171" />,
  title: "Front desk sees your financial data",
  desc: "Your receptionist needs to mark attendance, but because they have full access, they can also see your total revenue, profit margins, and owner payouts."
}, {
  icon: <AlertTriangle size={22} color="#f87171" />,
  title: "Accidental plan price modifications",
  desc: "A new staff member accidentally changes the annual plan from ₹12,000 to ₹1,200. Three members buy it online before you spot the error."
}, {
  icon: <Lock size={22} color="#f87171" />,
  title: "Account sharing risk",
  desc: "Staff share the admin login credentials on WhatsApp. Former employees still have access to your gym's data months after leaving."
}];
const tabs = [{
  label: "Access Roles",
  sub: "Manager, Trainer, Desk",
  title: "Give them what they need. Nothing more.",
  desc: "Create unlimited custom roles. Want the front desk to only see check-ins? Done. Want trainers to only see their own PT clients? Done. Want managers to see sales but not delete members? Done. Granular control at the click of a toggle.",
  bullets: ["Pre-built roles: Admin, Manager, Trainer, Desk", "Custom role creation builder", "Module-level read/write toggles"]
}, {
  label: "Audit Logs",
  sub: "Track every single action",
  title: "Know exactly who did what, and when.",
  desc: "Every action in GymInvite is logged. If a member's expiry date is extended, the audit log shows exactly which staff member did it and at what exact time. Total accountability, zero finger-pointing.",
  bullets: ["Timestamped action tracking", "Filter logs by staff member", "Undelete / Restore capabilities"]
}, {
  label: "Data Masking",
  sub: "Hide sensitive financials",
  title: "Keep your money your business.",
  desc: "Restrict the billing and reports modules entirely. Mask member contact numbers so staff can WhatsApp them through the app without actually seeing or copying their phone number to their personal device.",
  bullets: ["Financial reporting locks", "Member phone number masking", "Export/Download restrictions"]
}];
const scenarios = [{
  icon: <Settings size={22} color="#0f766e" />,
  title: "Front desk logs in",
  desc: "They see the attendance scanner, member list (masked numbers), and daily walk-ins. The 'Reports' and 'Billing' tabs literally don't exist on their screen."
}, {
  icon: <Search size={22} color="#0369a1" />,
  title: "Investigating a deleted invoice",
  desc: "You open the Audit Log, filter by 'Deleted Invoices', and see exactly which staff account deleted it at 4:12 PM yesterday."
}, {
  icon: <UserCog size={22} color="#6d28d9" />,
  title: "Trainer sees only their PT clients",
  desc: "When a trainer opens the app, they only see members assigned to them. They cannot browse the entire gym database or poach clients."
}, {
  icon: <Edit3 size={22} color="#b45309" />,
  title: "Price edits are locked",
  desc: "A manager tries to offer a custom discount to a friend. The system blocks it because they don't have 'Override Pricing' permission. They must request your approval."
}, {
  icon: <Key size={22} color="#be185d" />,
  title: "Staff member quits",
  desc: "One click on 'Deactivate Account'. They instantly lose access to the app, web panel, and all member data. Secure in 2 seconds."
}, {
  icon: <Users size={22} color="#4338ca" />,
  title: "Multi-branch manager",
  desc: "Assign a manager access to Branch A and Branch B, but not Branch C. They can pull consolidated reports only for the branches they manage."
}];
const faqs = [{
  q: "Can I create a custom role from scratch?",
  a: "Yes. You can create a role (e.g., 'Weekend Receptionist') and manually toggle read, write, edit, and delete permissions for every single module in the system."
}, {
  q: "What happens if a staff member tries to access a blocked page via URL?",
  a: "The server verifies permissions on every request. If they try to force-navigate to an unauthorized URL, they will hit a hard 'Access Denied' screen, and the attempt is logged."
}, {
  q: "Can trainers export the member list?",
  a: "By default, no. The 'Export CSV/Excel' permission is disabled for all roles except Super Admin. You can choose to grant it if needed."
}, {
  q: "How does phone number masking work?",
  a: "Staff can click a 'WhatsApp' or 'Call' button in the app to contact the member, but the actual 10-digit number is replaced with asterisks (e.g., 98****4321) on their screen."
}];
export const RolePermissions: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const tabIcons = [<Shield size={20} />, <Search size={20} />, <EyeOff size={20} />];
  return <div className="[background:#fff] min-h-screen [font-family:Inter,Segoe_UI,sans-serif]">
      <Navbar onLogin={() => {}} />

      {/* ══ HERO — Slate / Teal gradient ══ */}
      <section className="[background:linear-gradient(135deg,#0f172a_0%,#115e59_55%,#0f766e_100%)] text-[#fff] pt-35 pb-25 relative overflow-hidden">
        <div className="absolute top-[-25%] right-[-8%] w-[560px] h-[560px] rounded-[50%] [background:rgba(20,184,166,0.2)] [filter:blur(100px)] pointer-events-none" />
        <div className="absolute bottom-[-15%] left-[8%] w-[380px] h-[380px] rounded-[50%] [background:rgba(16,185,129,0.15)] [filter:blur(80px)] pointer-events-none" />

        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8 relative z-1">
          <div className="grid [grid-template-columns:1fr_1fr] gap-20 items-center">

            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 [background:rgba(255,255,255,0.1)] [border:1px_solid_rgba(255,255,255,0.18)] py-1.5 px-4 rounded-[100px] text-[11px] font-bold uppercase tracking-[0.1em] mb-6 text-[#99f6e4]">
                <span className="w-[7px] h-[7px] rounded-[50%] [background:#2dd4bf] inline-block" />
                Role Permissions
              </div>

              <h1 className="text-[60px] font-black leading-[1.08] mt-0 mr-0 mb-6 ml-0 text-[#fff] tracking-[-2px]">
                Your data.{' '}
                <span className="[background:linear-gradient(90deg,#5eead4,#99f6e4)] [webkit-background-clip:text] [webkit-text-fill-color:transparent]">
                  Your rules.
                </span>
              </h1>

              <p className="text-[18px] leading-[1.7] text-[#ccfbf1] mb-10 max-w-[480px]">
                Stop sharing the admin password. Give your staff individual logins with granular access control. Hide financials, block data exports, and track every action in the audit log.
              </p>

              <div className="flex gap-4 mb-9 flex-wrap">
                <button className="py-3.5 px-8 [background:#0d9488] text-[#fff] [border:none] rounded-[14px] text-[15px] font-bold cursor-pointer flex items-center gap-2 [box-shadow:0_8px_32px_rgba(13,148,136,0.4)]">
                  Start Free Trial <ArrowRight size={18} />
                </button>
                <button className="py-3.5 px-8 [background:transparent] text-[#fff] [border:1.5px_solid_rgba(255,255,255,0.28)] rounded-[14px] text-[15px] font-bold cursor-pointer">
                  Book a Demo
                </button>
              </div>

              <div className="flex gap-6 flex-wrap">
                {['Granular toggles', 'Audit logging', 'Number masking'].map(t => <span key={t} className="flex items-center gap-1.5 text-[13px] font-semibold text-[#99f6e4]">
                    <CheckCircle2 size={14} color="#2dd4bf" /> {t}
                  </span>)}
              </div>
            </div>

            {/* Right — Permissions Mockup */}
            <div className="flex justify-center relative">
              <div className="w-full max-w-[400px] [background:#fff] rounded-3xl [box-shadow:0_40px_80px_rgba(0,0,0,0.4)] overflow-hidden">
                
                {/* Header */}
                <div className="[background:linear-gradient(135deg,#0f766e,#065f46)] p-6">
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-[40px] h-[40px] rounded-[50%] [background:rgba(255,255,255,0.2)] flex items-center justify-center">
                        <Shield size={20} color="#fff" />
                      </div>
                      <div>
                        <div className="font-extrabold text-[18px] text-[#fff]">Edit Role</div>
                        <div className="text-[12px] text-[rgba(255,255,255,0.8)]">Front Desk Executive</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Toggles */}
                <div className="py-3 px-6">
                  <div className="text-[11px] font-bold text-[#64748b] uppercase tracking-[0.08em] mb-3 mt-3">Members Module</div>
                  
                  {[{
                  label: 'View Member Profiles',
                  on: true
                }, {
                  label: 'Add New Members',
                  on: true
                }, {
                  label: 'Edit Member Details',
                  on: false
                }, {
                  label: 'Delete Members',
                  on: false,
                  danger: true
                }].map((p, i) => <div key={i} className="flex justify-between items-center py-3 px-0 [border-bottom:1px_solid_#f1f5f9]">
                      <span style={{
                    color: p.danger ? '#ef4444' : '#334155'
                  }} className="text-[14px] font-semibold">{p.label}</span>
                      <div style={{
                    background: p.on ? '#0d9488' : '#e2e8f0'
                  }} className="w-[44px] h-[24px] rounded-[100px] relative cursor-pointer [transition:0.2s]">
                        <div style={{
                      left: p.on ? 22 : 2
                    }} className="absolute top-0.5 w-[20px] h-[20px] rounded-[50%] [background:#fff] [box-shadow:0_2px_4px_rgba(0,0,0,0.1)] [transition:0.2s]" />
                      </div>
                    </div>)}

                  <div className="text-[11px] font-bold text-[#64748b] uppercase tracking-[0.08em] mb-3 mt-6">Financials & Reports</div>
                  
                  {[{
                  label: 'View Total Revenue',
                  on: false
                }, {
                  label: 'Export Data (Excel/CSV)',
                  on: false,
                  danger: true
                }].map((p, i) => <div key={i} style={{
                  borderBottom: i === 0 ? '1px solid #f1f5f9' : 'none'
                }} className="flex justify-between items-center py-3 px-0">
                      <span style={{
                    color: p.danger ? '#ef4444' : '#334155'
                  }} className="text-[14px] font-semibold">{p.label}</span>
                      <div style={{
                    background: p.on ? '#0d9488' : '#e2e8f0'
                  }} className="w-[44px] h-[24px] rounded-[100px] relative cursor-pointer [transition:0.2s]">
                        <div style={{
                      left: p.on ? 22 : 2
                    }} className="absolute top-0.5 w-[20px] h-[20px] rounded-[50%] [background:#fff] [box-shadow:0_2px_4px_rgba(0,0,0,0.1)] [transition:0.2s]" />
                      </div>
                    </div>)}
                </div>
                
                <div className="pt-4 pr-6 pb-6 pl-6 [background:#f8fafc] [border-top:1px_solid_#f1f5f9]">
                  <button className="w-full p-3 [background:#0d9488] text-[#fff] [border:none] rounded-xl font-bold text-[14px] cursor-pointer">
                    Save Role Permissions
                  </button>
                </div>
              </div>

              <div className="absolute top-[20%] w-[130px] h-[130px] rounded-[50%] [background:#14b8a6] [filter:blur(50px)] opacity-30 -z-1 -right-10" />
              <div className="absolute w-[160px] h-[160px] rounded-[50%] [background:#047857] [filter:blur(60px)] opacity-20 -z-1 -left-7.5 -bottom-5" />
            </div>
          </div>
        </div>
      </section>

      {/* ══ STAT ROW ══ */}
      <div className="[background:#fff] [border-bottom:1px_solid_#f1f5f9]">
        <div className="max-w-[1100px] my-0 mx-auto py-0 px-8 grid [grid-template-columns:repeat(4,1fr)] gap-0">
          {[{
          val: 'Unlimited',
          label: 'Custom staff roles'
        }, {
          val: '100%',
          label: 'Actions audit logged'
        }, {
          val: 'Masked',
          label: 'Member phone numbers'
        }, {
          val: '0',
          label: 'Data leak anxiety'
        }].map((s, i) => <div key={i} style={{
          borderRight: i < 3 ? '1px solid #f1f5f9' : 'none'
        }} className="py-8 px-6 text-center">
              <div className="text-[34px] font-black text-[#0d9488] tracking-[-1px]">{s.val}</div>
              <div className="text-[13px] text-[#64748b] font-semibold mt-1">{s.label}</div>
            </div>)}
        </div>
      </div>

      {/* ══ PAIN POINTS ══ */}
      <section className="[background:#f8fafc] py-24 px-0">
        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8">
          <div className="text-center max-w-[680px] mt-0 mr-auto mb-16 ml-auto">
            <span className="[background:#fee2e2] text-[#dc2626] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">The Problem</span>
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">One password for everyone is dangerous.</h2>
            <p className="text-[18px] text-[#64748b] leading-[1.7]">When all staff use the same admin login, you can't protect your financials, you can't stop data theft, and you can't prove who made a mistake.</p>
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
            <span className="[background:#ccfbf1] text-[#0d9488] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">How It Works</span>
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">Total control over your gym's brain.</h2>
          </div>

          <div className="[background:#0f172a] rounded-[32px] overflow-hidden max-w-[960px] my-0 mx-auto [box-shadow:0_40px_80px_rgba(0,0,0,0.3)]">
            <div className="flex gap-2 [border-bottom:1px_solid_rgba(255,255,255,0.08)] p-4">
              {tabs.map((t, i) => <button key={i} onClick={() => setActiveTab(i)} style={{
              border: `1px solid ${activeTab === i ? 'rgba(255,255,255,0.12)' : 'transparent'}`,
              background: activeTab === i ? 'rgba(255,255,255,0.08)' : 'transparent'
            }} className="flex-1 flex flex-col items-center gap-2 py-5 px-3 rounded-2xl cursor-pointer [transition:all_0.2s]">
                  <div style={{
                background: activeTab === i ? '#0d9488' : 'rgba(255,255,255,0.05)',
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
                      <CheckCircle2 size={17} color="#2dd4bf" className="[flex-shrink:0px]" /> {b}
                    </li>)}
                </ul>
              </div>
              <div className="w-[240px] [flex-shrink:0px] aspect-[4/3] [background:#1e293b] rounded-[20px] [border:5px_solid_#334155] flex flex-col items-center justify-center gap-3 [box-shadow:0_20px_60px_rgba(0,0,0,0.4)]">
                <Lock size={40} color="#334155" />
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
            <span className="[background:#ccfbf1] text-[#0d9488] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">Real Scenarios</span>
            <h2 className="text-[44px] font-black text-[#0f172a] m-0 leading-[1.1] tracking-[-1.5px]">Peace of mind, finally.</h2>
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
      <section className="[background:linear-gradient(135deg,#0f766e_0%,#065f46_100%)] py-24 px-8 text-center">
        <div className="max-w-[680px] my-0 mx-auto text-[#fff]">
          <div className="w-[64px] h-[64px] [background:rgba(255,255,255,0.12)] rounded-[50%] flex items-center justify-center mt-0 mr-auto mb-8 ml-auto">
            <Shield size={30} color="#fff" />
          </div>
          <h2 className="text-[48px] font-black mb-5 leading-[1.1] tracking-[-1.5px]">Lock down your gym's data today.</h2>
          <p className="text-[18px] text-[#ccfbf1] leading-[1.7] mb-10">Stop sharing passwords. Give every staff member exactly the access they need, and track every move they make.</p>
          <div className="flex gap-4 justify-center flex-wrap mb-6">
            <button className="py-4 px-9 [background:#fff] text-[#0d9488] [border:none] rounded-[14px] text-[15px] font-extrabold cursor-pointer [box-shadow:0_8px_32px_rgba(0,0,0,0.15)]">
              Start Free Trial <ArrowRight size={17} className="inline [vertical-align:middle] ml-1.5" />
            </button>
            <button className="py-4 px-9 [background:transparent] text-[#fff] [border:2px_solid_rgba(255,255,255,0.35)] rounded-[14px] text-[15px] font-bold cursor-pointer">Book a Demo</button>
          </div>
          <p className="text-[13px] text-[#ccfbf1] font-medium">No setup fees • Cancel anytime • Bank-grade security</p>
        </div>
      </section>

      <Footer />
    </div>;
};
export default RolePermissions;