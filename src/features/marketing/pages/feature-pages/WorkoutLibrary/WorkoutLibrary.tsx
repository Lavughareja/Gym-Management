import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, PlayCircle, Dumbbell, MonitorPlay, HelpCircle, Video, ListVideo, Layers } from 'lucide-react';
import { Navbar, Footer } from '@/features/marketing/pages/Home/Home';
const painPoints = [{
  icon: <HelpCircle size={22} color="#f87171" />,
  title: "Endless 'How do I do this?'",
  desc: "Your trainers spend 80% of their floor time demonstrating basic movements like a bicep curl over and over to beginners."
}, {
  icon: <Video size={22} color="#f87171" />,
  title: "Bad form leading to injuries",
  desc: "Members looking up random exercises on YouTube, doing them wrong, and blaming the gym when they get hurt."
}, {
  icon: <Layers size={22} color="#f87171" />,
  title: "Paper workout cards",
  desc: "Members walking around with flimsy paper cards trying to figure out what a 'Bulgarian Split Squat' is."
}, {
  icon: <Dumbbell size={22} color="#f87171" />,
  title: "Intimidation for new members",
  desc: "Newcomers feel embarrassed to ask how to use a machine, so they just stick to the treadmill and eventually quit."
}];
const tabs = [{
  label: "500+ Built-in Exercises",
  sub: "Ready on day one",
  title: "A massive library out of the box.",
  desc: "GymInvite comes pre-loaded with over 500 high-quality exercise videos covering everything from weightlifting and machines to yoga and stretching. Assign them instantly.",
  bullets: ["Professionally shot videos", "Categorized by muscle group", "Clear written instructions"]
}, {
  label: "Add Custom Videos",
  sub: "Your brand, your trainers",
  title: "Upload your own exercise variations.",
  desc: "Have a unique workout flow? Record your own trainers demonstrating the exercises and upload them to the library. Members see your brand and your staff.",
  bullets: ["Upload custom MP4s", "Link YouTube videos", "Brand the experience"]
}, {
  label: "In-App Form Check",
  sub: "Detailed breakdowns",
  title: "Show them the right way to lift.",
  desc: "Each exercise page in the member app highlights the primary and secondary muscles targeted, along with key pointers to maintain perfect form and prevent injury.",
  bullets: ["Muscle group diagrams", "Common mistakes to avoid", "Breathing cues"]
}];
const scenarios = [{
  icon: <PlayCircle size={22} color="#f97316" />,
  title: "The 2 AM Workout",
  desc: "A member working out late at night when no trainers are around. They check their app, watch the 15-second loop of the exercise, and lift with confidence."
}, {
  icon: <ListVideo size={22} color="#10b981" />,
  title: "Remote Coaching",
  desc: "You sell an online training plan to a member traveling for work. They open the app in their hotel gym and follow the exact video tutorials you assigned."
}, {
  icon: <MonitorPlay size={22} color="#ef4444" />,
  title: "Unique Machine Instructions",
  desc: "You buy a complicated new glute machine. You film a 30-second tutorial on your phone, upload it, and attach a QR code to the machine. Members scan and learn."
}];
const faqs = [{
  q: "Is the video library included in all plans?",
  a: "Yes, the core library of 500+ exercises is included for free in all GymInvite plans."
}, {
  q: "Do the videos take up space on the member's phone?",
  a: "No. The videos stream dynamically from our servers, meaning the GymInvite app remains lightweight and fast."
}, {
  q: "Can I limit who sees my custom videos?",
  a: "Yes. Custom exercises can be assigned specifically to premium PT clients, keeping your proprietary workouts exclusive."
}, {
  q: "Can members log their weights directly from the video screen?",
  a: "Absolutely. While watching the form video, the member can enter their reps, sets, and weight below it to log their workout."
}];
export const WorkoutLibrary: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const tabIcons = [<Dumbbell size={20} />, <MonitorPlay size={20} />, <Video size={20} />];
  return <div className="[background:#fff] min-h-screen [font-family:Inter,Segoe_UI,sans-serif]">
      <Navbar onLogin={() => {}} />

      {/* ══ HERO — Orange / Red gradient ══ */}
      <section className="[background:linear-gradient(135deg,#7c2d12_0%,#ea580c_50%,#f97316_100%)] text-[#fff] pt-35 pb-25 relative overflow-hidden">
        <div className="absolute top-[-20%] right-[-5%] w-[600px] h-[600px] rounded-[50%] [background:rgba(253,186,116,0.15)] [filter:blur(120px)] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[5%] w-[400px] h-[400px] rounded-[50%] [background:rgba(239,68,68,0.2)] [filter:blur(90px)] pointer-events-none" />

        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8 relative z-1">
          <div className="grid [grid-template-columns:1fr_1fr] gap-20 items-center">

            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 [background:rgba(255,255,255,0.1)] [border:1px_solid_rgba(255,255,255,0.18)] py-1.5 px-4 rounded-[100px] text-[11px] font-bold uppercase tracking-[0.1em] mb-6 text-[#fed7aa]">
                <span className="w-[7px] h-[7px] rounded-[50%] [background:#fdba74] inline-block" />
                Workout Library
              </div>

              <h1 className="text-[60px] font-black leading-[1.08] mt-0 mr-0 mb-6 ml-0 text-[#fff] tracking-[-2px]">
                Perfect form.{' '}
                <span className="[background:linear-gradient(90deg,#fdba74,#ffedd5)] [webkit-background-clip:text] [webkit-text-fill-color:transparent]">
                  Every time.
                </span>
              </h1>

              <p className="text-[18px] leading-[1.7] text-[#ffedd5] mb-10 max-w-[480px]">
                Give your members a pocket personal trainer. A library of 500+ high-quality exercise videos with clear instructions, ready to stream instantly.
              </p>

              <div className="flex gap-4 mb-9 flex-wrap">
                <button className="py-3.5 px-8 [background:#f97316] text-[#fff] [border:none] rounded-[14px] text-[15px] font-bold cursor-pointer flex items-center gap-2 [box-shadow:0_8px_32px_rgba(249,115,22,0.4)]">
                  Start Free Trial <ArrowRight size={18} />
                </button>
                <button className="py-3.5 px-8 [background:transparent] text-[#fff] [border:1.5px_solid_rgba(255,255,255,0.28)] rounded-[14px] text-[15px] font-bold cursor-pointer">
                  Browse Exercises
                </button>
              </div>

              <div className="flex gap-6 flex-wrap">
                {['500+ HD Videos', 'Upload your own', 'Muscle group targets'].map(t => <span key={t} className="flex items-center gap-1.5 text-[13px] font-semibold text-[#fed7aa]">
                    <CheckCircle2 size={14} color="#fdba74" /> {t}
                  </span>)}
              </div>
            </div>

            {/* Right — App Mockup for Video */}
            <div className="flex justify-center relative">
              <div className="w-[280px] [background:#1e293b] rounded-[40px] p-2 [box-shadow:0_40px_80px_rgba(0,0,0,0.5)] relative [border:2px_solid_#334155]">
                <div className="absolute top-2 left-[50%] [transform:translateX(-50%)] w-[100px] h-[24px] [background:#000] [border-bottom-left-radius:16px] [border-bottom-right-radius:16px] z-10"></div>
                
                <div className="[background:#fff] rounded-[32px] overflow-hidden h-[580px] relative flex flex-col">
                  {/* Video Player Area */}
                  <div className="h-[260px] [background:#0f172a] relative flex items-center justify-center">
                    <div className="w-[64px] h-[64px] [background:rgba(255,255,255,0.2)] rounded-[50%] flex items-center justify-center [backdrop-filter:blur(4px)]">
                      <PlayCircle size={32} color="#fff" className="ml-1" />
                    </div>
                    {/* Dummy progress bar */}
                    <div className="absolute bottom-0 left-0 right-0 h-[4px] [background:rgba(255,255,255,0.2)]">
                      <div className="w-[45%] h-full [background:#f97316]" />
                    </div>
                  </div>

                  {/* Content Area */}
                  <div className="p-5 flex-1">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-[18px] font-extrabold mt-0 mr-0 mb-1 ml-0 text-[#0f172a]">Barbell Deadlift</h3>
                        <div className="text-[13px] text-[#64748b] font-medium">Hamstrings, Glutes, Back</div>
                      </div>
                      <div className="[background:#ffedd5] text-[#ea580c] py-1 px-2 rounded-md text-[11px] font-bold">Free Weight</div>
                    </div>

                    <div className="text-[13px] text-[#475569] leading-[1.6] mb-5">
                      Keep your back straight and core tight. Push through your heels to lift the bar, keeping it close to your shins.
                    </div>

                    <div className="[background:#f8fafc] p-4 rounded-2xl [border:1px_solid_#e2e8f0]">
                      <div className="text-[12px] font-bold text-[#0f172a] mb-3 uppercase tracking-[0.05em]">Log Set</div>
                      <div className="flex gap-2">
                        <input type="text" placeholder="10 reps" className="flex-1 py-2.5 px-3 [border:1px_solid_#cbd5e1] rounded-lg text-[13px] [background:#fff]" />
                        <input type="text" placeholder="60 kg" className="flex-1 py-2.5 px-3 [border:1px_solid_#cbd5e1] rounded-lg text-[13px] [background:#fff]" />
                      </div>
                      <button className="w-full p-2.5 [background:#f97316] text-[#fff] [border:none] rounded-lg text-[13px] font-bold mt-3">Save Set</button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute right-5 top-[20%] w-[160px] h-[160px] rounded-[50%] [background:#ea580c] [filter:blur(60px)] opacity-40 -z-1" />
              <div className="absolute left-0 bottom-5 w-[200px] h-[200px] rounded-[50%] [background:#f97316] [filter:blur(70px)] opacity-30 -z-1" />
            </div>
          </div>
        </div>
      </section>

      {/* ══ STAT ROW ══ */}
      <div className="[background:#fff] [border-bottom:1px_solid_#f1f5f9]">
        <div className="max-w-[1100px] my-0 mx-auto py-0 px-8 grid [grid-template-columns:repeat(4,1fr)] gap-0">
          {[{
          val: '500+',
          label: 'Pre-loaded HD Videos'
        }, {
          val: 'Unlimited',
          label: 'Custom Uploads'
        }, {
          val: '0 MB',
          label: 'Phone space used'
        }, {
          val: '100%',
          label: 'Form confidence'
        }].map((s, i) => <div key={i} style={{
          borderRight: i < 3 ? '1px solid #f1f5f9' : 'none'
        }} className="py-8 px-6 text-center">
              <div className="text-[34px] font-black text-[#ea580c] tracking-[-1px]">{s.val}</div>
              <div className="text-[13px] text-[#64748b] font-semibold mt-1">{s.label}</div>
            </div>)}
        </div>
      </div>

      {/* ══ PAIN POINTS ══ */}
      <section className="[background:#f8fafc] py-24 px-0">
        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8">
          <div className="text-center max-w-[680px] mt-0 mr-auto mb-16 ml-auto">
            <span className="[background:#fee2e2] text-[#dc2626] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">The Problem</span>
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">Gym intimidation is real.</h2>
            <p className="text-[18px] text-[#64748b] leading-[1.7]">Members quit when they don't know what to do. If they have to wait 10 minutes to ask a busy trainer how to use a machine, they'll just jump on the treadmill instead.</p>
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
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">A coach in every pocket.</h2>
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
                      <CheckCircle2 size={17} color="#fdba74" className="[flex-shrink:0px]" /> {b}
                    </li>)}
                </ul>
              </div>
              <div className="w-[240px] [flex-shrink:0px] aspect-[4/3] [background:#1e293b] rounded-[20px] [border:5px_solid_#334155] flex flex-col items-center justify-center gap-3 [box-shadow:0_20px_60px_rgba(0,0,0,0.4)]">
                <Video size={40} color="#334155" />
                <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#475569] text-center py-0 px-3 leading-[1.5]">📷 App Video Player</span>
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
            <h2 className="text-[44px] font-black text-[#0f172a] m-0 leading-[1.1] tracking-[-1.5px]">Workouts without friction.</h2>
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
      <section className="[background:linear-gradient(135deg,#c2410c_0%,#9a3412_100%)] py-24 px-8 text-center">
        <div className="max-w-[680px] my-0 mx-auto text-[#fff]">
          <div className="w-[64px] h-[64px] [background:rgba(255,255,255,0.12)] rounded-[50%] flex items-center justify-center mt-0 mr-auto mb-8 ml-auto">
            <PlayCircle size={30} color="#fff" />
          </div>
          <h2 className="text-[48px] font-black mb-5 leading-[1.1] tracking-[-1.5px]">Empower your members.</h2>
          <p className="text-[18px] text-[#fed7aa] leading-[1.7] mb-10">Give them the confidence to lift properly with 500+ HD video tutorials right in the GymInvite app.</p>
          <div className="flex gap-4 justify-center flex-wrap mb-6">
            <button className="py-4 px-9 [background:#fff] text-[#c2410c] [border:none] rounded-[14px] text-[15px] font-extrabold cursor-pointer [box-shadow:0_8px_32px_rgba(0,0,0,0.15)]">
              Start Free Trial <ArrowRight size={17} className="inline [vertical-align:middle] ml-1.5" />
            </button>
            <button className="py-4 px-9 [background:transparent] text-[#fff] [border:2px_solid_rgba(255,255,255,0.35)] rounded-[14px] text-[15px] font-bold cursor-pointer">Talk to Sales</button>
          </div>
          <p className="text-[13px] text-[#fed7aa] font-medium">Included free in all GymInvite plans</p>
        </div>
      </section>

      <Footer />
    </div>;
};
export default WorkoutLibrary;