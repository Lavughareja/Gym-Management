import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, BrainCircuit, Utensils, Carrot, Settings2, Activity, Heart, Beef } from 'lucide-react';
import { Navbar, Footer } from '@/features/marketing/pages/Home/Home';
const painPoints = [{
  icon: <Utensils size={22} color="#f87171" />,
  title: "Manual diet plans take hours",
  desc: "Your trainers spend 2 hours in Excel calculating macros and picking recipes for a single client, wasting valuable time they could spend on the floor."
}, {
  icon: <Heart size={22} color="#f87171" />,
  title: "Generic 'cookie-cutter' diets",
  desc: "Giving the exact same chicken and rice diet to a 20-year-old male and a 45-year-old female. Members know it's not personalized and ignore it."
}, {
  icon: <Carrot size={22} color="#f87171" />,
  title: "Ignoring dietary preferences",
  desc: "A vegetarian member gets assigned a diet with fish, gets frustrated, and assumes your gym doesn't care about their specific needs."
}];
const tabs = [{
  label: "Instant Generation",
  sub: "Powered by AI",
  title: "A full week of meals in 10 seconds.",
  desc: "Input the member's age, weight, goal (e.g., lose 5kg), and dietary preferences. Our AI engine instantly generates a 7-day meal plan perfectly balanced for their macro targets.",
  bullets: ["Uses scientifically backed formulas", "Accounts for allergies", "Zero manual calculation needed"]
}, {
  label: "Smart Food Swaps",
  sub: "Ultimate flexibility",
  title: "Don't like broccoli? Swap it.",
  desc: "If a member dislikes a specific meal, they can tap 'Swap' in their app. The AI instantly finds a replacement meal that exactly matches the protein, carb, and fat profile of the original.",
  bullets: ["Maintains daily macro goals", "Hundreds of recipe options", "Reduces diet abandonment"]
}, {
  label: "Grocery List Export",
  sub: "Convenience is key",
  title: "From the app to the supermarket.",
  desc: "The app automatically aggregates all the ingredients needed for the week's diet plan and generates a clean, checkable grocery list for the member.",
  bullets: ["Categorized by aisle", "Exact portion sizes", "1-tap PDF export"]
}];
const scenarios = [{
  icon: <Beef size={22} color="#f43f5e" />,
  title: "The High-Protein Vegan",
  desc: "A member wants 150g of protein daily but eats strictly vegan. The AI builds a complex meal plan using seitan, tempeh, and lentils that hits the exact macro target."
}, {
  icon: <Activity size={22} color="#10b981" />,
  title: "Adjusting for a Cut",
  desc: "A member shifts from a bulk to a cut. With one click, the trainer drops the target calories by 500, and the AI regenerates the entire meal plan instantly."
}, {
  icon: <Settings2 size={22} color="#3b82f6" />,
  title: "Trainer Oversight",
  desc: "The AI generates the base diet, but the trainer manually overrides Tuesday's dinner to include the client's favorite cheat meal while keeping macros balanced."
}];
const faqs = [{
  q: "Is the AI giving medical advice?",
  a: "No. The AI generates meal suggestions based on standard fitness nutrition formulas (like Harris-Benedict) for macronutrient distribution. It does not provide clinical dietetics."
}, {
  q: "Can trainers edit the AI-generated plans?",
  a: "Yes! The AI does the heavy lifting, but trainers have full manual control to edit meals, adjust macros, or completely rewrite specific days before sending it to the client."
}, {
  q: "What cuisines does the AI support?",
  a: "The AI is localized. If your gym is in India, it will prioritize local diets (roti, dal, paneer). If you're in the US, it adapts to standard western diets, along with keto, paleo, etc."
}, {
  q: "How do members track what they actually ate?",
  a: "Members simply open their daily plan in the app and check off the meals they ate. If they went off-plan, they can log custom calories which updates their daily progress bar."
}];
export const AIDietGeneration: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const tabIcons = [<BrainCircuit size={20} />, <Settings2 size={20} />, <Utensils size={20} />];
  return <div className="[background:#fff] min-h-screen [font-family:Inter,Segoe_UI,sans-serif]">
      <Navbar onLogin={() => {}} />

      {/* ══ HERO — Emerald / Teal gradient ══ */}
      <section className="[background:linear-gradient(135deg,#064e3b_0%,#059669_50%,#10b981_100%)] text-[#fff] pt-35 pb-25 relative overflow-hidden">
        <div className="absolute top-[-20%] right-[-5%] w-[600px] h-[600px] rounded-[50%] [background:rgba(167,243,208,0.15)] [filter:blur(120px)] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[5%] w-[400px] h-[400px] rounded-[50%] [background:rgba(52,211,153,0.2)] [filter:blur(90px)] pointer-events-none" />

        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8 relative z-1">
          <div className="grid [grid-template-columns:1fr_1fr] gap-20 items-center">

            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 [background:rgba(255,255,255,0.1)] [border:1px_solid_rgba(255,255,255,0.18)] py-1.5 px-4 rounded-[100px] text-[11px] font-bold uppercase tracking-[0.1em] mb-6 text-[#d1fae5]">
                <span className="w-[7px] h-[7px] rounded-[50%] [background:#6ee7b7] inline-block" />
                AI Diet Generation
              </div>

              <h1 className="text-[60px] font-black leading-[1.08] mt-0 mr-0 mb-6 ml-0 text-[#fff] tracking-[-2px]">
                Custom diets.{' '}
                <span className="[background:linear-gradient(90deg,#6ee7b7,#ecfdf5)] [webkit-background-clip:text] [webkit-text-fill-color:transparent]">
                  In 10 seconds.
                </span>
              </h1>

              <p className="text-[18px] leading-[1.7] text-[#ecfdf5] mb-10 max-w-[480px]">
                Stop wasting hours on Excel. Let our AI engine generate hyper-personalized meal plans based on macros, allergies, and local cuisine preferences instantly.
              </p>

              <div className="flex gap-4 mb-9 flex-wrap">
                <button className="py-3.5 px-8 [background:#059669] text-[#fff] [border:none] rounded-[14px] text-[15px] font-bold cursor-pointer flex items-center gap-2 [box-shadow:0_8px_32px_rgba(5,150,105,0.4)]">
                  Start Free Trial <ArrowRight size={18} />
                </button>
                <button className="py-3.5 px-8 [background:transparent] text-[#fff] [border:1.5px_solid_rgba(255,255,255,0.28)] rounded-[14px] text-[15px] font-bold cursor-pointer">
                  See a sample diet
                </button>
              </div>

              <div className="flex gap-6 flex-wrap">
                {['Precise Macro Splitting', 'Smart Food Swaps', 'Grocery Lists'].map(t => <span key={t} className="flex items-center gap-1.5 text-[13px] font-semibold text-[#d1fae5]">
                    <CheckCircle2 size={14} color="#6ee7b7" /> {t}
                  </span>)}
              </div>
            </div>

            {/* Right — App Mockup for Diet */}
            <div className="flex justify-center relative">
              <div className="w-[280px] [background:#1e293b] rounded-[40px] p-2 [box-shadow:0_40px_80px_rgba(0,0,0,0.5)] relative [border:2px_solid_#334155]">
                <div className="absolute top-2 left-[50%] [transform:translateX(-50%)] w-[100px] h-[24px] [background:#000] [border-bottom-left-radius:16px] [border-bottom-right-radius:16px] z-10"></div>
                
                <div className="[background:#f8fafc] rounded-[32px] overflow-hidden h-[580px] relative flex flex-col">
                  {/* Header */}
                  <div className="[background:#059669] pt-12 pr-5 pb-6 pl-5 text-[#fff]">
                    <div className="text-[12px] font-semibold text-[rgba(255,255,255,0.8)] mb-1">Today's Target</div>
                    <div className="flex items-baseline gap-1 mb-4">
                      <div className="text-[32px] font-extrabold">2,200</div>
                      <div className="text-[14px] text-[rgba(255,255,255,0.8)]">kcal</div>
                    </div>
                    
                    {/* Macros */}
                    <div className="grid [grid-template-columns:repeat(3,1fr)] gap-2">
                       <div className="[background:rgba(255,255,255,0.15)] p-2 rounded-lg text-center">
                         <div className="text-[10px] uppercase text-[#a7f3d0]">Protein</div>
                         <div className="text-[14px] font-bold">150g</div>
                       </div>
                       <div className="[background:rgba(255,255,255,0.15)] p-2 rounded-lg text-center">
                         <div className="text-[10px] uppercase text-[#a7f3d0]">Carbs</div>
                         <div className="text-[14px] font-bold">220g</div>
                       </div>
                       <div className="[background:rgba(255,255,255,0.15)] p-2 rounded-lg text-center">
                         <div className="text-[10px] uppercase text-[#a7f3d0]">Fat</div>
                         <div className="text-[14px] font-bold">80g</div>
                       </div>
                    </div>
                  </div>

                  {/* Meals Area */}
                  <div className="p-5 flex-1 overflow-y-auto">
                    
                    {/* Meal 1 */}
                    <div className="[background:#fff] p-4 rounded-2xl [border:1px_solid_#e2e8f0] mb-3 relative">
                      <div className="text-[11px] font-bold text-[#059669] mb-1 uppercase tracking-[0.05em]">Breakfast</div>
                      <div className="text-[14px] font-extrabold text-[#0f172a] mb-1">Oatmeal & Whey</div>
                      <div className="text-[12px] text-[#64748b] mb-3">50g Oats, 1 scoop Whey, 10g Almonds</div>
                      <div className="flex justify-between items-center">
                        <div className="text-[12px] font-bold text-[#0f172a]">380 kcal</div>
                        <button className="text-[11px] font-bold text-[#3b82f6] [background:#eff6ff] [border:none] py-1 px-2.5 rounded-[100px]">Swap</button>
                      </div>
                    </div>

                    {/* Meal 2 */}
                    <div className="[background:#fff] p-4 rounded-2xl [border:1px_solid_#10b981] [box-shadow:0_4px_12px_rgba(16,185,129,0.1)] mb-3 relative">
                      <div className="absolute top-3 right-3 text-[#10b981]"><CheckCircle2 size={20} /></div>
                      <div className="text-[11px] font-bold text-[#059669] mb-1 uppercase tracking-[0.05em]">Lunch</div>
                      <div className="text-[14px] font-extrabold text-[#0f172a] mb-1">Grilled Chicken Salad</div>
                      <div className="text-[12px] text-[#64748b] mb-3">150g Breast, Mixed greens, Olive oil</div>
                      <div className="text-[12px] font-bold text-[#0f172a]">420 kcal</div>
                    </div>

                    {/* Meal 3 */}
                    <div className="[background:#fff] p-4 rounded-2xl [border:1px_solid_#e2e8f0] mb-3 relative">
                      <div className="text-[11px] font-bold text-[#059669] mb-1 uppercase tracking-[0.05em]">Dinner</div>
                      <div className="text-[14px] font-extrabold text-[#0f172a] mb-1">Salmon & Quinoa</div>
                      <div className="text-[12px] text-[#64748b] mb-3">120g Salmon, 100g Quinoa, Asparagus</div>
                      <div className="flex justify-between items-center">
                        <div className="text-[12px] font-bold text-[#0f172a]">550 kcal</div>
                        <button className="text-[11px] font-bold text-[#3b82f6] [background:#eff6ff] [border:none] py-1 px-2.5 rounded-[100px]">Swap</button>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
              <div className="absolute right-5 top-[20%] w-[160px] h-[160px] rounded-[50%] [background:#10b981] [filter:blur(60px)] opacity-40 -z-1" />
              <div className="absolute left-0 bottom-5 w-[200px] h-[200px] rounded-[50%] [background:#059669] [filter:blur(70px)] opacity-30 -z-1" />
            </div>
          </div>
        </div>
      </section>

      {/* ══ STAT ROW ══ */}
      <div className="[background:#fff] [border-bottom:1px_solid_#f1f5f9]">
        <div className="max-w-[1100px] my-0 mx-auto py-0 px-8 grid [grid-template-columns:repeat(4,1fr)] gap-0">
          {[{
          val: '10s',
          label: 'To generate a weekly plan'
        }, {
          val: '100%',
          label: 'Macro accurate'
        }, {
          val: 'Auto',
          label: 'Grocery list export'
        }, {
          val: 'Zero',
          label: 'Math required'
        }].map((s, i) => <div key={i} style={{
          borderRight: i < 3 ? '1px solid #f1f5f9' : 'none'
        }} className="py-8 px-6 text-center">
              <div className="text-[34px] font-black text-[#10b981] tracking-[-1px]">{s.val}</div>
              <div className="text-[13px] text-[#64748b] font-semibold mt-1">{s.label}</div>
            </div>)}
        </div>
      </div>

      {/* ══ PAIN POINTS ══ */}
      <section className="[background:#f8fafc] py-24 px-0">
        <div className="max-w-[1200px] my-0 mx-auto py-0 px-8">
          <div className="text-center max-w-[680px] mt-0 mr-auto mb-16 ml-auto">
            <span className="[background:#fee2e2] text-[#dc2626] text-[10px] font-bold py-1 px-3.5 rounded-[100px] uppercase tracking-[0.12em] inline-block mb-4">The Problem</span>
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">Nutrition is the bottleneck.</h2>
            <p className="text-[18px] text-[#64748b] leading-[1.7]">Diet is 70% of the result, but writing custom meal plans for 100 different members is a mathematical nightmare for your trainers. So they give up and hand out generic PDFs.</p>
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
            <h2 className="text-[44px] font-black text-[#0f172a] mt-0 mr-0 mb-4 ml-0 leading-[1.1] tracking-[-1.5px]">Let the machine do the math.</h2>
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
                      <CheckCircle2 size={17} color="#6ee7b7" className="[flex-shrink:0px]" /> {b}
                    </li>)}
                </ul>
              </div>
              <div className="w-[240px] [flex-shrink:0px] aspect-[4/3] [background:#1e293b] rounded-[20px] [border:5px_solid_#334155] flex flex-col items-center justify-center gap-3 [box-shadow:0_20px_60px_rgba(0,0,0,0.4)]">
                <BrainCircuit size={40} color="#334155" />
                <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#475569] text-center py-0 px-3 leading-[1.5]">📷 App Diet Plan</span>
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
            <h2 className="text-[44px] font-black text-[#0f172a] m-0 leading-[1.1] tracking-[-1.5px]">Built for real life.</h2>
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
      <section className="[background:linear-gradient(135deg,#064e3b_0%,#065f46_100%)] py-24 px-8 text-center">
        <div className="max-w-[680px] my-0 mx-auto text-[#fff]">
          <div className="w-[64px] h-[64px] [background:rgba(255,255,255,0.12)] rounded-[50%] flex items-center justify-center mt-0 mr-auto mb-8 ml-auto">
            <BrainCircuit size={30} color="#fff" />
          </div>
          <h2 className="text-[48px] font-black mb-5 leading-[1.1] tracking-[-1.5px]">Scale your PT business.</h2>
          <p className="text-[18px] text-[#a7f3d0] leading-[1.7] mb-10">Deliver high-quality, customized nutrition plans to hundreds of members without spending your entire weekend in Excel.</p>
          <div className="flex gap-4 justify-center flex-wrap mb-6">
            <button className="py-4 px-9 [background:#fff] text-[#064e3b] [border:none] rounded-[14px] text-[15px] font-extrabold cursor-pointer [box-shadow:0_8px_32px_rgba(0,0,0,0.15)]">
              Start Free Trial <ArrowRight size={17} className="inline [vertical-align:middle] ml-1.5" />
            </button>
            <button className="py-4 px-9 [background:transparent] text-[#fff] [border:2px_solid_rgba(255,255,255,0.35)] rounded-[14px] text-[15px] font-bold cursor-pointer">See a Demo</button>
          </div>
        </div>
      </section>

      <Footer />
    </div>;
};
export default AIDietGeneration;