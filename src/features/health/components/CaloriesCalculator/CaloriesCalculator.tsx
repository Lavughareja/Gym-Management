import React, { useState } from 'react';
import { Download, Calculator, CheckCircle2, AlertCircle, ChevronDown, ChevronRight, Zap } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const ACTIVITY_MULTIPLIERS: Record<string, number> = {
  BMR: 1,
  Sedentary: 1.2,
  Light: 1.375,
  Moderate: 1.55,
  Active: 1.725,
  "Very Active": 1.9,
  "Extra Active": 2.375
};

const MACRO_COLORS = {
  protein: "#3b82f6", // Blue
  carbs: "#f97316",   // Orange
  fat: "#10b981",     // Green
};

const CaloriesCalculator: React.FC = () => {
  // Input states
  const [gender, setGender] = useState<"Male" | "Female">("Male");
  const [age, setAge] = useState<string>("");
  const [weight, setWeight] = useState<string>("");
  const [height, setHeight] = useState<string>("");
  const [heightFt, setHeightFt] = useState<string>("");
  const [heightIn, setHeightIn] = useState<string>("");
  const [activity, setActivity] = useState<string>("Sedentary");
  const [isActivityDropdownOpen, setIsActivityDropdownOpen] = useState(false);
  const [errors, setErrors] = useState<{age?: string; weight?: string; height?: string}>({});
  
  // Unit toggles
  const [weightUnit, setWeightUnit] = useState<"kg" | "lb">("kg");
  const [heightUnit, setHeightUnit] = useState<"cm" | "ft">("cm");

  // Output states
  const [showResults, setShowResults] = useState(false);
  const [tdee, setTdee] = useState<number | null>(null);
  const [showGain, setShowGain] = useState(false);
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  // PDF Export
  const [exportingPDF, setExportingPDF] = useState(false);

  const calculateResults = () => {
    const ageNum = Number(age);
    let weightKg = Number(weight);
    let heightCm = Number(height);

    if (weightUnit === "lb") weightKg = weightKg * 0.453592;
    if (heightUnit === "ft") {
      const ft = Number(heightFt) || 0;
      const inch = Number(heightIn) || 0;
      heightCm = (ft * 30.48) + (inch * 2.54);
    }

    const newErrors: {age?: string; weight?: string; height?: string} = {};
    if (!ageNum || ageNum < 15 || ageNum > 100) newErrors.age = "Enter a valid age (15-100).";
    if (!weightKg || weightKg < 20 || weightKg > 300) newErrors.weight = "Enter a valid weight (20-300kg).";
    if (!heightCm || heightCm < 50 || heightCm > 300) newErrors.height = "Enter a valid height (50-300cm).";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});

    // Mifflin-St Jeor BMR
    let bmr = (10 * weightKg) + (6.25 * heightCm) - (5 * ageNum);
    bmr += (gender === "Male") ? 5 : -161;

    let calcTdee = bmr;
    if (activity !== "BMR") {
      calcTdee = bmr * ACTIVITY_MULTIPLIERS[activity];
    }

    setTdee(calcTdee);
    setShowResults(true);
  };

  const handleExportPDF = async () => {
    setExportingPDF(true);
    const element = document.getElementById("calories-report-content");
    try {
      // Render with light theme tokens so the PDF is readable even in dark mode
      element?.classList.add("pdf-export");
      if (!element) return;

      const loadHtml2Pdf = () => new Promise((resolve) => {
        if ((window as any).html2pdf) return resolve((window as any).html2pdf);
        const script = document.createElement("script");
        script.src = "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
        script.onload = () => resolve((window as any).html2pdf);
        document.body.appendChild(script);
      });

      const html2pdf: any = await loadHtml2Pdf();

      const opt = {
        margin: 10,
        filename: 'calories_report.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };

      await html2pdf().set(opt).from(element).save();
    } catch (err) {
      console.error("PDF export failed:", err);
    } finally {
      element?.classList.remove("pdf-export");
      setExportingPDF(false);
    }
  };

  const formatNum = (num: number) => num.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const getMacros = (calories: number) => {
    return {
      protein: (calories * 0.3) / 4,
      carbs: (calories * 0.4) / 4,
      fat: (calories * 0.3) / 9
    };
  };

  const renderMacroBreakdown = (calories: number) => {
    const macros = getMacros(calories);
    const data = [
      { name: 'Protein', value: macros.protein, color: MACRO_COLORS.protein },
      { name: 'Carbs', value: macros.carbs, color: MACRO_COLORS.carbs },
      { name: 'Fat', value: macros.fat, color: MACRO_COLORS.fat }
    ];

    return (
      <div className="flex items-center gap-6 p-4 [background:rgba(0,0,0,0.02)] rounded-xl mt-3">
        <div className="w-[120px] h-[120px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={35}
                outerRadius={55}
                paddingAngle={2}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${Number(value ?? 0).toFixed(1)}g`} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-col gap-3 flex-1">
          <div className="text-[0.85rem] font-bold text-[color:var(--text-secondary)] mb-1">Recommended Macros (30/40/30)</div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-[12px] h-[12px] rounded-[3px]" style={{ background: MACRO_COLORS.protein }} />
              <span className="text-[0.9rem] font-semibold text-[color:var(--text-primary)]">Protein (30%)</span>
            </div>
            <span className="font-extrabold">{macros.protein.toFixed(0)}g</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-[12px] h-[12px] rounded-[3px]" style={{ background: MACRO_COLORS.carbs }} />
              <span className="text-[0.9rem] font-semibold text-[color:var(--text-primary)]">Carbs (40%)</span>
            </div>
            <span className="font-extrabold">{macros.carbs.toFixed(0)}g</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-[12px] h-[12px] rounded-[3px]" style={{ background: MACRO_COLORS.fat }} />
              <span className="text-[0.9rem] font-semibold text-[color:var(--text-primary)]">Fat (30%)</span>
            </div>
            <span className="font-extrabold">{macros.fat.toFixed(0)}g</span>
          </div>
        </div>
      </div>
    );
  };

  const renderCard = (title: string, subtext: string, value: number, isMaintain: boolean, id: string) => {
    if (!tdee) return null;
    const percentage = Math.round((value / tdee) * 100);
    const bgColor = isMaintain ? "#dcfce7" : "#ffedd5"; // Light green vs Light orange/peach
    const borderColor = "#f97316"; // Orange/red border
    const isExpanded = expandedCard === id;

    return (
      <div className="rounded-2xl mb-4 overflow-hidden cursor-pointer [transition:transform_0.2s,box-shadow_0.2s]" 
        key={id} 
        style={{ border: `1px solid ${borderColor}`, boxShadow: isExpanded ? "0 4px 12px rgba(249, 115, 22, 0.15)" : "0 2px 4px rgba(0,0,0,0.02)" }}
        onClick={() => setExpandedCard(isExpanded ? null : id)}
        onMouseOver={e => e.currentTarget.style.transform = "translateY(-2px)"}
        onMouseOut={e => e.currentTarget.style.transform = "translateY(0)"}
      >
        <div className="flex min-h-[80px] relative">
          
          {/* Left Side */}
          <div className="flex-1 [background:var(--bg-card)] py-4 px-5 flex flex-col justify-center">
            <div className="flex items-center gap-2">
              <h4 className="m-0 text-[1.1rem] font-extrabold text-[color:var(--text-primary)]">{title}</h4>
              {isMaintain && <CheckCircle2 size={18} color="#10b981" />}
            </div>
            {subtext && <p className="mt-1 mr-0 mb-0 ml-0 text-[0.85rem] text-[color:var(--text-secondary)] font-medium">{subtext}</p>}
          </div>

          {/* Arrow Divider */}
          <div className="absolute left-[50%] top-[50%] [transform:translate(-50%,-50%)] w-0 h-0 [border-top:15px_solid_transparent] [border-bottom:15px_solid_transparent] [border-left:15px_solid_#fff] z-10" />

          {/* Right Side */}
          <div className="flex-1 py-4 px-5 flex flex-col justify-center items-end" style={{ background: bgColor }}>
            <div className="flex items-center gap-2">
              <span className="text-[1.4rem] font-extrabold text-[color:var(--text-primary)] tracking-[-0.5px]">{formatNum(value)}</span>
              <span className="[background:rgba(0,0,0,0.06)] py-0.5 px-1.5 rounded-md text-[0.75rem] font-bold text-[color:var(--text-primary)]">{percentage}%</span>
            </div>
            <span className="text-[0.8rem] text-[color:var(--text-secondary)] font-semibold mt-0.5">Calories/day</span>
          </div>
        </div>

        {/* Expanded Macro Breakdown */}
        {isExpanded && (
          <div className="pt-0 pr-5 pb-5 pl-5 [background:var(--bg-card)] [border-top:1px_dashed_var(--border-color)]">
            {renderMacroBreakdown(value)}
          </div>
        )}
      </div>
    );
  };

  if (showResults && tdee) {
    return (
      <div className="[background:var(--bg-card)] [border:1px_solid_var(--border-color)] rounded-[20px] overflow-hidden [box-shadow:0_4px_12px_rgba(0,0,0,0.03)]">
        {/* Header */}
        <div className="flex justify-between items-center py-6 px-8 [background:var(--bg-secondary)] [border-bottom:1px_solid_var(--border-color)]">
          <div className="flex items-center gap-4">
            <button className="[background:var(--bg-hover)] [border:none] w-[40px] h-[40px] rounded-[10px] flex items-center justify-center cursor-pointer text-[color:var(--text-primary)]" 
              onClick={() => setShowResults(false)}
            >
              <ChevronRight size={20} style={{ transform: "rotate(180deg)" }} />
            </button>
            <h3 className="text-[1.3rem] font-extrabold text-[color:var(--text-primary)] m-0">Calories Result</h3>
          </div>
          <button className="flex items-center gap-2 [background:var(--primary)] text-white [border:none] py-2.5 px-4 rounded-[10px] font-semibold text-[0.9rem]" 
            onClick={handleExportPDF}
            disabled={exportingPDF}
            style={{ cursor: exportingPDF ? "not-allowed" : "pointer", opacity: exportingPDF ? 0.7 : 1 }}
          >
            <Download size={18} />
            {exportingPDF ? "Exporting..." : "Download PDF"}
          </button>
        </div>

        {/* Report Content */}
        <div className="p-8 max-w-[700px] my-0 mx-auto [background:var(--bg-card)]" id="calories-report-content">
          <p className="text-center text-[1.1rem] font-semibold text-[color:var(--text-secondary)] mb-8">
            The results show a number of daily calorie estimates.
          </p>

          <div className="flex flex-col">
            {renderCard("Maintain weight", "", tdee, true, "maintain")}
            {renderCard("Mild weight loss", "0.25 kg/week", tdee - 250, false, "mild_loss")}
            {renderCard("Weight loss", "0.5 kg/week", tdee - 500, false, "loss")}
            {renderCard("Extreme weight loss", "1 kg/week", tdee - 1000, false, "extreme_loss")}
            
            <button className="flex items-center justify-center gap-2 [background:transparent] [border:none] text-[color:var(--primary)] font-bold text-[1rem] cursor-pointer p-4 mt-2 [transition:all_0.2s] rounded-xl" 
              onClick={() => setShowGain(!showGain)}
              onMouseOver={e => e.currentTarget.style.background = "var(--bg-hover)"}
              onMouseOut={e => e.currentTarget.style.background = "transparent"}
            >
              Show info for weight gain
              <ChevronDown size={20} style={{ transform: showGain ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.3s" }} />
            </button>

            {showGain && (
              <div className="mt-4 [animation:fadeIn_0.3s_ease-out]">
                {renderCard("Mild weight gain", "0.25 kg/week", tdee + 250, false, "mild_gain")}
                {renderCard("Weight gain", "0.5 kg/week", tdee + 500, false, "gain")}
                {renderCard("Extreme weight gain", "1 kg/week", tdee + 1000, false, "extreme_gain")}
              </div>
            )}
          </div>

          <div className="mt-10 p-5 [background:rgba(249,115,22,0.05)] rounded-xl [border:1px_solid_rgba(249,115,22,0.1)] flex gap-3">
            <AlertCircle color="#f97316" size={24} style={{ flexShrink: 0 }} />
            <p className="m-0 text-[0.85rem] text-[color:var(--text-secondary)] leading-[1.6]">
              <strong>Disclaimer:</strong> This is an estimate based on standard formulas (Mifflin-St Jeor) and is not medical advice. Consult a nutritionist or doctor for personalized plans, especially if you have health conditions.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="[background:var(--bg-card)] [border:1px_solid_var(--border-color)] rounded-[20px] overflow-hidden [box-shadow:0_4px_12px_rgba(0,0,0,0.03)]">
      {/* Header */}
      <div className="flex justify-between items-center py-6 px-8 [background:var(--bg-secondary)] [border-bottom:1px_solid_var(--border-color)]">
        <div className="flex items-center gap-4">
          <div className="[background:rgba(249,115,22,0.1)] text-[#f97316] p-3 rounded-xl">
            <Zap size={24} />
          </div>
          <h3 className="text-[1.3rem] font-extrabold text-[color:var(--text-primary)] m-0">Calories Calculator</h3>
        </div>
      </div>

      {/* Form Content */}
      <div className="p-8 flex flex-col gap-6 max-w-[600px]">
        
        {/* Activity Level */}
        <div>
          <label className="block text-[0.9rem] font-bold text-[color:var(--text-primary)] mb-2">Activity Level</label>
          <div className="relative">
            <div className="w-full py-3.5 px-4 rounded-xl [border:1px_solid_var(--border-color)] [background:var(--bg-secondary)] text-[color:var(--text-primary)] text-[0.95rem] cursor-pointer font-medium flex justify-between items-center" 
              onClick={() => setIsActivityDropdownOpen(!isActivityDropdownOpen)}
            >
              {activity === "BMR" ? "Basal Metabolic Rate (BMR)" : 
               activity === "Sedentary" ? "Sedentary: little or no exercise" :
               activity === "Light" ? "Light: exercise 1-3 times/week" :
               activity === "Moderate" ? "Moderate: exercise 4-5 times/week" :
               activity === "Active" ? "Active: daily exercise or intense exercise 3-4 times/week" :
               activity === "Very Active" ? "Very Active: intense exercise 6-7 times/week" :
               "Extra Active: very intense exercise daily, or physical job"}
              <ChevronDown size={18} color="var(--text-muted)" style={{ transform: isActivityDropdownOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }} />
            </div>
            
            {isActivityDropdownOpen && (
              <div className="absolute top-full left-0 right-0 mt-2 [background:var(--bg-card)] [border:1px_solid_var(--border-color)] rounded-xl [box-shadow:0_10px_25px_rgba(0,0,0,0.1)] z-50 overflow-hidden">
                {[
                  { id: "BMR", label: "Basal Metabolic Rate (BMR)" },
                  { id: "Sedentary", label: "Sedentary: little or no exercise" },
                  { id: "Light", label: "Light: exercise 1-3 times/week" },
                  { id: "Moderate", label: "Moderate: exercise 4-5 times/week" },
                  { id: "Active", label: "Active: daily exercise or intense exercise 3-4 times/week" },
                  { id: "Very Active", label: "Very Active: intense exercise 6-7 times/week" },
                  { id: "Extra Active", label: "Extra Active: very intense exercise daily, or physical job" }
                ].map((item) => (
                  <div className="py-3 px-4 text-[0.95rem] cursor-pointer" 
                    key={item.id}
                    onClick={() => { setActivity(item.id); setIsActivityDropdownOpen(false); }}
                    style={{ background: activity === item.id ? "rgba(99, 102, 241, 0.1)" : "transparent", color: activity === item.id ? "var(--primary)" : "var(--text-primary)", fontWeight: activity === item.id ? 700 : 500 }}
                    onMouseOver={(e) => { if(activity !== item.id) e.currentTarget.style.background = "var(--bg-hover)"; }}
                    onMouseOut={(e) => { if(activity !== item.id) e.currentTarget.style.background = "transparent"; }}
                  >
                    {item.label}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Gender Toggle */}
        <div>
          <label className="block text-[0.9rem] font-bold text-[color:var(--text-primary)] mb-2">Gender</label>
          <div className="flex gap-3 [background:var(--bg-secondary)] p-1.5 rounded-[14px] [border:1px_solid_var(--border-color)]">
            {(["Male", "Female"] as const).map(g => (
              <button className="flex-1 p-2.5 rounded-[10px] [border:none] cursor-pointer [transition:all_0.2s]"
                key={g}
                onClick={() => setGender(g)}
                style={{ background: gender === g ? "var(--bg-card)" : "transparent", color: gender === g ? "var(--text-primary)" : "var(--text-secondary)", fontWeight: gender === g ? 700 : 500, boxShadow: gender === g ? "0 2px 8px rgba(0,0,0,0.05)" : "none" }}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-5">
          {/* Age */}
          <div className="flex-1">
            <label className="block text-[0.9rem] font-bold text-[color:var(--text-primary)] mb-2">Age (years)</label>
            <input className="w-full py-3.5 px-4 rounded-xl [background:var(--bg-secondary)] text-[color:var(--text-primary)] text-[0.95rem] [outline:none] box-border" 
              type="number" 
              value={age}
              onChange={(e) => { setAge(e.target.value); setErrors({ ...errors, age: undefined }); }}
              placeholder="e.g. 25"
              style={{ border: errors.age ? "1px solid #ef4444" : "1px solid var(--border-color)" }}
            />
            {errors.age && <span className="text-[#ef4444] text-[0.75rem] font-semibold block mt-1.5">{errors.age}</span>}
            {Number(age) > 0 && Number(age) < 18 && (
              <span className="text-[0.75rem] text-[#f97316] block mt-1.5 font-medium">* Results may be less accurate for growing teens.</span>
            )}
          </div>

          {/* Weight */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-2">
              <label className="text-[0.9rem] font-bold text-[color:var(--text-primary)]">Weight</label>
              <div className="flex [background:var(--bg-secondary)] rounded-md [border:1px_solid_var(--border-color)] overflow-hidden">
                <button className="[border:none] py-1 px-2 text-[0.75rem] font-semibold cursor-pointer" onClick={() => setWeightUnit("kg")} style={{ background: weightUnit === "kg" ? "var(--border-color)" : "transparent", color: weightUnit === "kg" ? "var(--text-primary)" : "var(--text-muted)" }}>kg</button>
                <button className="[border:none] py-1 px-2 text-[0.75rem] font-semibold cursor-pointer" onClick={() => setWeightUnit("lb")} style={{ background: weightUnit === "lb" ? "var(--border-color)" : "transparent", color: weightUnit === "lb" ? "var(--text-primary)" : "var(--text-muted)" }}>lb</button>
              </div>
            </div>
            <input className="w-full py-3.5 px-4 rounded-xl [background:var(--bg-secondary)] text-[color:var(--text-primary)] text-[0.95rem] [outline:none] box-border" 
              type="number" 
              value={weight}
              onChange={(e) => { setWeight(e.target.value); setErrors({ ...errors, weight: undefined }); }}
              placeholder={`e.g. ${weightUnit === "kg" ? "70" : "154"}`}
              style={{ border: errors.weight ? "1px solid #ef4444" : "1px solid var(--border-color)" }}
            />
            {errors.weight && <span className="text-[#ef4444] text-[0.75rem] font-semibold block mt-1.5">{errors.weight}</span>}
          </div>
        </div>

        {/* Height */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-[0.9rem] font-bold text-[color:var(--text-primary)]">Height</label>
            <div className="flex [background:var(--bg-secondary)] rounded-md [border:1px_solid_var(--border-color)] overflow-hidden">
              <button className="[border:none] py-1 px-2 text-[0.75rem] font-semibold cursor-pointer" onClick={() => setHeightUnit("cm")} style={{ background: heightUnit === "cm" ? "var(--border-color)" : "transparent", color: heightUnit === "cm" ? "var(--text-primary)" : "var(--text-muted)" }}>cm</button>
              <button className="[border:none] py-1 px-2 text-[0.75rem] font-semibold cursor-pointer" onClick={() => setHeightUnit("ft")} style={{ background: heightUnit === "ft" ? "var(--border-color)" : "transparent", color: heightUnit === "ft" ? "var(--text-primary)" : "var(--text-muted)" }}>ft/in</button>
            </div>
          </div>
          {heightUnit === "cm" ? (
            <input className="w-full py-3.5 px-4 rounded-xl [background:var(--bg-secondary)] text-[color:var(--text-primary)] text-[0.95rem] [outline:none] box-border" 
              type="number" 
              value={height}
              onChange={(e) => { setHeight(e.target.value); setErrors({ ...errors, height: undefined }); }}
              placeholder="e.g. 175"
              style={{ border: errors.height ? "1px solid #ef4444" : "1px solid var(--border-color)" }}
            />
          ) : (
            <div className="flex gap-3">
              <div className="flex-1 flex items-center [background:var(--bg-secondary)] rounded-xl pr-4" style={{ border: errors.height ? "1px solid #ef4444" : "1px solid var(--border-color)" }}>
                <input className="w-full [background:transparent] [border:none] py-3.5 px-4 [outline:none] text-[color:var(--text-primary)] text-[0.95rem]" 
                  type="number" 
                  min="0" 
                  placeholder="ft" 
                  value={heightFt} 
                  onChange={e => { setHeightFt(e.target.value); setErrors({ ...errors, height: undefined }); }} 
                />
                <span className="text-[color:var(--text-muted)] text-[0.85rem] font-semibold">ft</span>
              </div>
              <div className="flex-1 flex items-center [background:var(--bg-secondary)] rounded-xl pr-4" style={{ border: errors.height ? "1px solid #ef4444" : "1px solid var(--border-color)" }}>
                <input className="w-full [background:transparent] [border:none] py-3.5 px-4 [outline:none] text-[color:var(--text-primary)] text-[0.95rem]" 
                  type="number" 
                  min="0" 
                  max="11" 
                  placeholder="in" 
                  value={heightIn} 
                  onChange={e => { setHeightIn(e.target.value); setErrors({ ...errors, height: undefined }); }} 
                />
                <span className="text-[color:var(--text-muted)] text-[0.85rem] font-semibold">in</span>
              </div>
            </div>
          )}
          {errors.height && <span className="text-[#ef4444] text-[0.75rem] font-semibold block mt-1.5">{errors.height}</span>}
        </div>

        {/* Action Button */}
        <button className="[background:var(--primary)] text-white p-4 rounded-xl [border:none] text-[1.05rem] font-bold cursor-pointer flex items-center justify-center gap-2 mt-2 [box-shadow:0_4px_12px_rgba(99,102,241,0.2)]" 
          onClick={calculateResults}
        >
          <Calculator size={20} />
          Calculate
        </button>

      </div>
    </div>
  );
};

export default CaloriesCalculator;
