import React, { useState } from 'react';
import { Download, Calculator, Info, CheckCircle2, X } from 'lucide-react';

const BMICalculator: React.FC = () => {
  // Input states
  const [gender, setGender] = useState<"Male" | "Female">("Male");
  const [age, setAge] = useState<number | "">("");
  const [weight, setWeight] = useState<number | "">("");
  const [height, setHeight] = useState<number | "">("");
  const [bodyFat, setBodyFat] = useState<number | "">("");

  // Toggles
  const [weightUnit, setWeightUnit] = useState<"kg" | "lb">("kg");
  const [heightUnit, setHeightUnit] = useState<"cm" | "ft">("cm");
  // For ft/in inputs
  const [heightFt, setHeightFt] = useState<number | "">("");
  const [heightIn, setHeightIn] = useState<number | "">("");

  // Modal states
  const [showEstimator, setShowEstimator] = useState(false);
  const [waist, setWaist] = useState<number | "">("");
  const [neck, setNeck] = useState<number | "">("");
  const [hip, setHip] = useState<number | "">("");
  const [estimatorError, setEstimatorError] = useState("");
  const [estimatedBf, setEstimatedBf] = useState<number | null>(null);

  // Result states
  const [report, setReport] = useState<any>(null);
  const [useAsianCutoff, setUseAsianCutoff] = useState(false);
  const [errors, setErrors] = useState<{age?: string; weight?: string; height?: string; bodyFat?: string}>({});

  const handleEstimateBF = () => {
    setEstimatorError("");
    setEstimatedBf(null);
    if (!waist || !neck || (gender === "Female" && !hip)) {
      setEstimatorError("Please fill all required measurements.");
      return;
    }
    if (neck >= waist) {
      setEstimatorError("Neck circumference must be less than waist circumference.");
      return;
    }

    let hCm = 0;
    if (heightUnit === "cm") {
      hCm = Number(height);
    } else {
      hCm = (Number(heightFt) * 30.48) + (Number(heightIn) * 2.54);
    }

    if (!hCm || hCm <= 0) {
      setEstimatorError("Please enter your height in the main form first.");
      return;
    }

    const w = Number(waist);
    const n = Number(neck);
    const h = Number(hip);

    let bf = 0;
    if (gender === "Male") {
      bf = 495 / (1.0324 - 0.19077 * Math.log10(w - n) + 0.15456 * Math.log10(hCm)) - 450;
    } else {
      bf = 495 / (1.29579 - 0.35004 * Math.log10(w + h - n) + 0.22100 * Math.log10(hCm)) - 450;
    }

    if (isNaN(bf) || bf < 2 || bf > 70) {
      setEstimatorError("Calculation resulted in out of range value. Check your inputs.");
      return;
    }

    setEstimatedBf(Math.round(bf * 10) / 10);
  };

  const applyEstimation = () => {
    if (estimatedBf !== null) {
      setBodyFat(estimatedBf);
      setShowEstimator(false);
    }
  };

  const handleCalculate = () => {
    const newErrors: {age?: string; weight?: string; height?: string; bodyFat?: string} = {};
    if (!bodyFat) newErrors.bodyFat = "Enter your Body Fat % or use the estimator.";
    if (!age || Number(age) < 18 || Number(age) > 100) newErrors.age = "Age must be between 18 and 100.";
    
    const wKg = weightUnit === "kg" ? Number(weight) : Number(weight) * 0.453592;
    const hCm = heightUnit === "cm" ? Number(height) : (Number(heightFt) * 30.48) + (Number(heightIn) * 2.54);

    if (!wKg || wKg < 20 || wKg > 300) newErrors.weight = "Enter a valid weight (20-300 kg).";
    if (!hCm || hCm < 100 || hCm > 250) newErrors.height = "Enter a valid height (100-250 cm).";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});

    const hM = hCm / 100;
    const bmiVal = wKg / (hM * hM);
    const bmi = Math.round(bmiVal * 10) / 10;

    let bmiCategory = "";
    let bmiColor = "";
    if (useAsianCutoff) {
      if (bmi < 18.5) { bmiCategory = "Underweight"; bmiColor = "#3b82f6"; }
      else if (bmi < 23) { bmiCategory = "Normal"; bmiColor = "#22c55e"; }
      else if (bmi < 25) { bmiCategory = "Overweight"; bmiColor = "#eab308"; }
      else { bmiCategory = "Obese"; bmiColor = "#ef4444"; }
    } else {
      if (bmi < 16) { bmiCategory = "Severe Thinness"; bmiColor = "#1d4ed8"; }
      else if (bmi < 17) { bmiCategory = "Moderate Thinness"; bmiColor = "#3b82f6"; }
      else if (bmi < 18.5) { bmiCategory = "Mild Thinness"; bmiColor = "#38bdf8"; }
      else if (bmi < 25) { bmiCategory = "Normal"; bmiColor = "#22c55e"; }
      else if (bmi < 30) { bmiCategory = "Overweight"; bmiColor = "#eab308"; }
      else if (bmi < 35) { bmiCategory = "Obese Class I"; bmiColor = "#f97316"; }
      else if (bmi < 40) { bmiCategory = "Obese Class II"; bmiColor = "#ef4444"; }
      else { bmiCategory = "Obese Class III"; bmiColor = "#dc2626"; }
    }

    let bfCategory = "";
    let bfColor = "";
    if (bodyFat) {
      const bf = Number(bodyFat);
      if (gender === "Male") {
        if (bf < 2) bfCategory = "Too Low";
        else if (bf <= 5) { bfCategory = "Essential Fat"; bfColor = "#3b82f6"; }
        else if (bf <= 13) { bfCategory = "Athletes"; bfColor = "#10b981"; }
        else if (bf <= 17) { bfCategory = "Fitness"; bfColor = "#84cc16"; }
        else if (bf <= 24) { bfCategory = "Average"; bfColor = "#f59e0b"; }
        else { bfCategory = "Obese"; bfColor = "#ef4444"; }
      } else {
        if (bf < 10) bfCategory = "Too Low";
        else if (bf <= 13) { bfCategory = "Essential Fat"; bfColor = "#3b82f6"; }
        else if (bf <= 20) { bfCategory = "Athletes"; bfColor = "#10b981"; }
        else if (bf <= 24) { bfCategory = "Fitness"; bfColor = "#84cc16"; }
        else if (bf <= 31) { bfCategory = "Average"; bfColor = "#f59e0b"; }
        else { bfCategory = "Obese"; bfColor = "#ef4444"; }
      }
      if (!bfColor) bfColor = "#ef4444";
    }

    const minWeight = 18.5 * (hM * hM);
    const maxWeight = (useAsianCutoff ? 22.9 : 24.9) * (hM * hM);
    
    const minWDisp = weightUnit === "kg" ? minWeight : minWeight * 2.20462;
    const maxWDisp = weightUnit === "kg" ? maxWeight : maxWeight * 2.20462;

    setReport({
      bmi,
      bmiCategory,
      bmiColor,
      bodyFat: bodyFat ? Number(bodyFat) : null,
      bfCategory,
      bfColor,
      idealMin: Math.round(minWDisp * 10) / 10,
      idealMax: Math.round(maxWDisp * 10) / 10,
      unit: weightUnit
    });
  };

  const downloadReport = () => {
    const element = document.getElementById('bmi-report-content');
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
    loadHtml2Pdf().then((html2pdf: any) => {
      html2pdf().set({
        margin: 10, filename: 'Health_Monitor_Report.pdf', image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true }, jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
      }).from(element).save().then(() => element?.classList.remove("pdf-export"), () => element?.classList.remove("pdf-export"));
    });
  };

  return (
    <div className="flex flex-col gap-6">
      
      {/* Input Form Card */}
      <div className="gym-card p-8 [border:1px_solid_var(--border-color)] rounded-[20px] [box-shadow:0_4px_12px_rgba(0,0,0,0.03)]">
        <h3 className="flex items-center gap-2 text-[1.2rem] font-bold mb-6 [border-bottom:1px_solid_var(--border-color)] pb-3">
          <Calculator size={20} color="var(--primary)" /> Calculator Inputs
        </h3>

        {/* Validation Errors are now inline below fields */}

        <div className="grid [grid-template-columns:repeat(auto-fit,minmax(240px,1fr))] gap-5">
          
          {/* Gender */}
          <div>
            <label className="form-label font-semibold">Gender</label>
            <div className="flex gap-3">
              <button className="flex-1 p-2.5 rounded-[10px] font-bold cursor-pointer [transition:all_0.2s]" onClick={() => setGender("Male")} style={{ border: `2px solid ${gender === "Male" ? "var(--primary)" : "var(--border-color)"}`, background: gender === "Male" ? "rgba(99, 102, 241, 0.1)" : "var(--bg-secondary)", color: gender === "Male" ? "var(--primary)" : "var(--text-primary)" }}>Male</button>
              <button className="flex-1 p-2.5 rounded-[10px] font-bold cursor-pointer [transition:all_0.2s]" onClick={() => setGender("Female")} style={{ border: `2px solid ${gender === "Female" ? "var(--primary)" : "var(--border-color)"}`, background: gender === "Female" ? "rgba(99, 102, 241, 0.1)" : "var(--bg-secondary)", color: gender === "Female" ? "var(--primary)" : "var(--text-primary)" }}>Female</button>
            </div>
          </div>

          {/* Age */}
          <div>
            <label className="form-label font-semibold">Age (years)</label>
            <input type="number" min="18" max="100" className="form-input [background:var(--bg-secondary)]" placeholder="e.g. 25" value={age} onChange={(e) => { setAge(e.target.value ? Number(e.target.value) : ""); setErrors({ ...errors, age: undefined }); }} style={{ border: errors.age ? "1px solid #ef4444" : "1px solid var(--border-color)" }} />
            {errors.age && <span className="text-[#ef4444] text-[0.75rem] font-semibold block mt-1.5">{errors.age}</span>}
          </div>

          {/* Weight */}
          <div>
            <div className="flex justify-between">
              <label className="form-label font-semibold">Weight</label>
              <div className="text-[0.8rem] flex gap-1 cursor-pointer">
                <span onClick={() => setWeightUnit("kg")} style={{ fontWeight: weightUnit === "kg" ? 800 : 500, color: weightUnit === "kg" ? "var(--primary)" : "var(--text-muted)" }}>kg</span>
                <span className="text-[color:var(--border-color)]">|</span>
                <span onClick={() => setWeightUnit("lb")} style={{ fontWeight: weightUnit === "lb" ? 800 : 500, color: weightUnit === "lb" ? "var(--primary)" : "var(--text-muted)" }}>lb</span>
              </div>
            </div>
            <input type="number" min="0" className="form-input [background:var(--bg-secondary)]" placeholder={weightUnit === "kg" ? "e.g. 70" : "e.g. 154"} value={weight} onChange={(e) => { setWeight(e.target.value ? Number(e.target.value) : ""); setErrors({ ...errors, weight: undefined }); }} style={{ border: errors.weight ? "1px solid #ef4444" : "1px solid var(--border-color)" }} />
            {errors.weight && <span className="text-[#ef4444] text-[0.75rem] font-semibold block mt-1.5">{errors.weight}</span>}
          </div>

          {/* Height */}
          <div>
            <div className="flex justify-between">
              <label className="form-label font-semibold">Height</label>
              <div className="text-[0.8rem] flex gap-1 cursor-pointer">
                <span onClick={() => setHeightUnit("cm")} style={{ fontWeight: heightUnit === "cm" ? 800 : 500, color: heightUnit === "cm" ? "var(--primary)" : "var(--text-muted)" }}>cm</span>
                <span className="text-[color:var(--border-color)]">|</span>
                <span onClick={() => setHeightUnit("ft")} style={{ fontWeight: heightUnit === "ft" ? 800 : 500, color: heightUnit === "ft" ? "var(--primary)" : "var(--text-muted)" }}>ft/in</span>
              </div>
            </div>
            {heightUnit === "cm" ? (
              <input type="number" min="0" className="form-input [background:var(--bg-secondary)]" placeholder="e.g. 175" value={height} onChange={(e) => { setHeight(e.target.value ? Number(e.target.value) : ""); setErrors({ ...errors, height: undefined }); }} style={{ border: errors.height ? "1px solid #ef4444" : "1px solid var(--border-color)" }} />
            ) : (
              <div className="flex gap-2">
                <div className="flex-1 flex items-center [background:var(--bg-secondary)] rounded-lg pr-3" style={{ border: errors.height ? '1px solid #ef4444' : '1px solid var(--border-color)' }}>
                  <input className="w-full [background:transparent] [border:none] py-2.5 px-3 [outline:none] text-[color:var(--text-primary)]" type="number" min="0" placeholder="ft" value={heightFt} onChange={e => { setHeightFt(e.target.value ? Number(e.target.value) : ""); setErrors({ ...errors, height: undefined }); }} />
                  <span className="text-[color:var(--text-muted)] text-[0.8rem] font-semibold">ft</span>
                </div>
                <div className="flex-1 flex items-center [background:var(--bg-secondary)] rounded-lg pr-3" style={{ border: errors.height ? '1px solid #ef4444' : '1px solid var(--border-color)' }}>
                  <input className="w-full [background:transparent] [border:none] py-2.5 px-3 [outline:none] text-[color:var(--text-primary)]" type="number" min="0" max="11" placeholder="in" value={heightIn} onChange={e => { setHeightIn(e.target.value ? Number(e.target.value) : ""); setErrors({ ...errors, height: undefined }); }} />
                  <span className="text-[color:var(--text-muted)] text-[0.8rem] font-semibold">in</span>
                </div>
              </div>
            )}
            {errors.height && <span className="text-[#ef4444] text-[0.75rem] font-semibold block mt-1.5">{errors.height}</span>}
          </div>

          {/* Body Fat % */}
          <div className="[grid-column:1_/_-1]">
            <label className="form-label font-semibold flex justify-between">
              Body Fat % (Required)
              <span className="text-[color:var(--primary)] text-[0.85rem] cursor-pointer font-bold" onClick={() => setShowEstimator(true)}>
                I don't know my body fat %
              </span>
            </label>
            <input type="number" min="0" max="100" className="form-input [background:var(--bg-secondary)] max-w-[240px]" placeholder="e.g. 15" value={bodyFat} onChange={(e) => { setBodyFat(e.target.value ? Number(e.target.value) : ""); setErrors({ ...errors, bodyFat: undefined }); }} style={{ border: errors.bodyFat ? "1px solid #ef4444" : "1px solid var(--border-color)" }} />
            {errors.bodyFat && <span className="text-[#ef4444] text-[0.75rem] font-semibold block mt-1.5">{errors.bodyFat}</span>}
          </div>

          {/* Options */}
          <div className="[grid-column:1_/_-1] flex items-center gap-2">
            <input className="w-[16px] h-[16px] cursor-pointer" type="checkbox" id="asian-cutoff" checked={useAsianCutoff} onChange={e => setUseAsianCutoff(e.target.checked)} />
            <label className="text-[0.9rem] cursor-pointer text-[color:var(--text-secondary)]" htmlFor="asian-cutoff">Use WHO Asian-specific BMI cutoffs (Normal &lt;23)</label>
          </div>
        </div>

        <button className="btn-blue mt-6 py-3 px-6 w-full justify-center text-[1rem]" onClick={handleCalculate}>
          Calculate Report
        </button>
      </div>

      {/* Estimator Modal */}
      {showEstimator && (
        <div className="fixed inset-0 z-9999 flex items-center justify-center p-5">
          <div className="absolute inset-0 [background:rgba(0,0,0,0.5)] [backdrop-filter:blur(4px)]" onClick={() => setShowEstimator(false)}></div>
          <div className="gym-card relative z-1 w-full max-w-[400px] p-6 [background:var(--bg-card)]">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-[1.2rem] font-extrabold m-0">Estimate Body Fat %</h3>
              <button className="[background:none] [border:none] cursor-pointer text-[color:var(--text-muted)]" onClick={() => setShowEstimator(false)}><X size={20} /></button>
            </div>
            
            <div className="mb-4 p-3 [background:var(--bg-secondary)] rounded-lg text-[0.85rem] text-[color:var(--text-secondary)]">
              <strong>Method:</strong> US Navy Body Fat Calculator.<br/>
              Pre-filled from main form:<br/>
              Gender: <strong>{gender}</strong> <br/>
              Height: <strong>{heightUnit === "cm" ? `${height} cm` : `${heightFt}'${heightIn}"`}</strong>
            </div>

            {estimatorError && (
              <div className="[background:color-mix(in_srgb,#ef4444_8%,transparent)] [border:1px_solid_color-mix(in_srgb,#ef4444_28%,transparent)] p-2 rounded-md text-[#dc2626] mb-4 text-[0.85rem]">
                {estimatorError}
              </div>
            )}

            <div className="flex flex-col gap-4 mb-6">
              <div>
                <label className="form-label">Neck circumference (cm)</label>
                <input type="number" min="0" className="form-input" value={neck} onChange={e => setNeck(e.target.value ? Number(e.target.value) : "")} />
              </div>
              <div>
                <label className="form-label">Waist circumference (cm)</label>
                <input type="number" min="0" className="form-input" placeholder="at narrowest point" value={waist} onChange={e => setWaist(e.target.value ? Number(e.target.value) : "")} />
              </div>
              {gender === "Female" && (
                <div>
                  <label className="form-label">Hip circumference (cm)</label>
                  <input type="number" min="0" className="form-input" placeholder="at widest point" value={hip} onChange={e => setHip(e.target.value ? Number(e.target.value) : "")} />
                </div>
              )}
            </div>

            {estimatedBf !== null ? (
              <div className="[background:rgba(16,185,129,0.1)] [border:1px_solid_#10b981] p-4 rounded-xl text-center mb-5">
                <span className="text-[0.85rem] text-[color:var(--text-secondary)]">Estimated Body Fat</span>
                <div className="text-[2rem] font-extrabold text-[#10b981] my-1 mx-0">{estimatedBf}%</div>
                <button className="btn-blue w-full justify-center mt-3" onClick={applyEstimation}>OK, Got it</button>
              </div>
            ) : (
              <button className="btn-blue w-full justify-center" onClick={handleEstimateBF}>Calculate Estimation</button>
            )}
          </div>
        </div>
      )}

      {/* Report Section */}
      {report && (
        <div className="flex flex-col gap-4">
          <div className="flex justify-end">
            <button className="btn-blue-outline flex items-center gap-2" onClick={downloadReport}>
              <Download size={16} /> Download Report as PDF
            </button>
          </div>

          <div id="bmi-report-content" className="gym-card p-10 [border:1px_solid_var(--border-color)] rounded-[20px] [box-shadow:0_4px_12px_rgba(0,0,0,0.03)] [background:var(--bg-card)]">
            {/* Using #fff for pdf export clarity if body is dark, but normally would use var(--bg-card) */}
            <div className="flex justify-between items-center [border-bottom:2px_solid_var(--border-color)] pb-5 mb-8">
              <h2 className="text-[1.8rem] font-extrabold m-0 text-[color:var(--text-primary)]">Health Report</h2>
              <img className="h-[40px] object-contain" src="/gym_logo.png" alt="GymInvite" />
            </div>

            <div className="grid [grid-template-columns:repeat(auto-fit,minmax(320px,1fr))] gap-8 mb-10">
              {/* BMI Widget */}
              <div className="[background:var(--bg-card)] p-6 rounded-2xl flex flex-col items-center">
                <h3 className="text-[1.2rem] font-bold mt-0 mr-0 mb-6 ml-0 text-[color:var(--text-primary)]">BMI Result</h3>
                
                {/* Visual Gauge */}
                <div className="w-full relative mb-8 py-0 px-2.5">
                  {/* Gauge Bar */}
                  <div className="flex w-full h-[24px] rounded-none overflow-hidden">
                    {!useAsianCutoff ? (
                      <>
                        <div className="flex-1 [background:#1d4ed8]"></div>
                        <div className="flex-1 [background:#3b82f6]"></div>
                        <div className="flex-1 [background:#38bdf8]"></div>
                        <div className="[flex:4] [background:#22c55e]"></div>
                        <div className="[flex:3] [background:#eab308]"></div>
                        <div className="[flex:3] [background:#f97316]"></div>
                        <div className="[flex:3] [background:#ef4444]"></div>
                        <div className="[flex:1.5] [background:#dc2626]"></div>
                      </>
                    ) : (
                      <>
                        <div className="[flex:2] [background:#3b82f6]"></div>
                        <div className="[flex:3] [background:#22c55e]"></div>
                        <div className="[flex:2] [background:#eab308]"></div>
                        <div className="[flex:3] [background:#ef4444]"></div>
                      </>
                    )}
                  </div>
                  
                  {/* Ticks */}
                  {!useAsianCutoff ? (
                    <div className="flex justify-between text-[0.75rem] text-[color:var(--text-secondary)] mt-2 py-0 px-[5%]">
                      <span>16</span>
                      <span>17</span>
                      <span>18.5</span>
                      <span>25</span>
                      <span>30</span>
                      <span>35</span>
                      <span>40</span>
                    </div>
                  ) : (
                    <div className="flex justify-between text-[0.75rem] text-[color:var(--text-secondary)] mt-2 py-0 px-[15%]">
                      <span>18.5</span>
                      <span>23</span>
                      <span>25</span>
                    </div>
                  )}

                  {/* Marker Pointer */}
                  <div className="absolute -top-3 [transform:translateX(-50%)] flex flex-col items-center" style={{ left: `${!useAsianCutoff 
                      ? Math.min(95, Math.max(5, (report.bmi <= 16 ? 5 : report.bmi >= 40 ? 95 : 
                        report.bmi < 17 ? 5 + ((report.bmi - 16)/1) * 5 :
                        report.bmi < 18.5 ? 10 + ((report.bmi - 17)/1.5) * 5 :
                        report.bmi < 25 ? 15 + ((report.bmi - 18.5)/6.5) * 25 :
                        report.bmi < 30 ? 40 + ((report.bmi - 25)/5) * 15 :
                        report.bmi < 35 ? 55 + ((report.bmi - 30)/5) * 15 :
                        70 + ((report.bmi - 35)/5) * 20
                      ))) 
                      : Math.min(95, Math.max(5, (report.bmi < 18.5 ? 10 : report.bmi >= 25 ? 85 : 
                        report.bmi < 23 ? 20 + ((report.bmi - 18.5)/4.5) * 35 :
                        55 + ((report.bmi - 23)/2) * 20
                      )))}%` }}>
                    <div className="w-0 h-0 [border-left:8px_solid_transparent] [border-right:8px_solid_transparent] [border-top:12px_solid_#4b5563]"></div>
                  </div>
                </div>

                <div className="text-center mb-6">
                  <span className="text-[1rem] text-[color:var(--text-secondary)] block mb-1">Your BMI is...</span>
                  <div className="text-[2.5rem] font-extrabold text-[color:var(--text-primary)] leading-[1]">{report.bmi.toFixed(2)}<span className="text-[1.2rem] font-bold">kg/m2</span></div>
                  <div className="font-semibold text-[1.1rem] mt-2" style={{ color: report.bmiColor }}>{report.bmiCategory}</div>
                </div>

                {/* BMI Table */}
                <div className="w-full [background:var(--bg-card)] [border:1px_solid_var(--border-color)] rounded-2xl p-5 [box-shadow:0_4px_6px_-1px_rgba(0,0,0,0.05)]">
                  <h4 className="mt-0 mr-0 mb-4 ml-0 text-[1.1rem] font-semibold text-[color:var(--text-primary)]">BMI table for adults</h4>
                  <div className="flex justify-between text-[color:var(--text-primary)] font-semibold mb-3 text-[0.9rem]">
                    <span>Category</span>
                    <span>BMI range -kg/m2</span>
                  </div>
                  
                  <div className="flex flex-col gap-3 text-[0.9rem]">
                    {!useAsianCutoff ? (
                      [
                        { label: "Severe Thinness", range: "<16" },
                        { label: "Moderate Thinness", range: "16-17" },
                        { label: "Mild Thinness", range: "17-18.5" },
                        { label: "Normal", range: "18.5-25" },
                        { label: "Overweight", range: "25-30" },
                        { label: "Obese Class I", range: "30-35" },
                        { label: "Obese Class II", range: "35-40" },
                        { label: "Obese Class III", range: ">40" }
                      ].map((item, i) => (
                        <div className="flex justify-between" key={i} style={{ color: report.bmiCategory === item.label ? report.bmiColor : 'var(--text-secondary)' }}>
                          <span className="flex items-center gap-1.5">
                            {report.bmiCategory === item.label ? <div className="w-0 h-0 [border-top:5px_solid_transparent] [border-bottom:5px_solid_transparent]" style={{ borderLeft: `6px solid ${report.bmiColor}` }}></div> : <div className="w-[6px]"></div>}
                            {item.label}
                          </span>
                          <span>{item.range}</span>
                        </div>
                      ))
                    ) : (
                      [
                        { label: "Underweight", range: "<18.5" },
                        { label: "Normal", range: "18.5-23" },
                        { label: "Overweight", range: "23-25" },
                        { label: "Obese", range: "≥25" }
                      ].map((item, i) => (
                        <div className="flex justify-between" key={i} style={{ color: report.bmiCategory === item.label ? report.bmiColor : 'var(--text-secondary)' }}>
                          <span className="flex items-center gap-1.5">
                            {report.bmiCategory === item.label ? <div className="w-0 h-0 [border-top:5px_solid_transparent] [border-bottom:5px_solid_transparent]" style={{ borderLeft: `6px solid ${report.bmiColor}` }}></div> : <div className="w-[6px]"></div>}
                            {item.label}
                          </span>
                          <span>{item.range}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>

              {/* Body Fat Widget */}
              <div className="[background:var(--bg-soft)] p-6 rounded-2xl [border:1px_solid_var(--border-color)] flex flex-col items-center text-center">
                <span className="text-[0.9rem] text-[color:var(--text-secondary)] font-bold uppercase tracking-[1px] mb-2">Body Fat %</span>
                {report.bodyFat !== null ? (
                  <>
                    <div className="text-[3.5rem] font-black leading-[1]" style={{ color: report.bfColor }}>{report.bodyFat}<span className="text-[1.5rem]">%</span></div>
                    <div className="py-1 px-3 rounded-[20px] font-extrabold text-[0.9rem] mt-3" style={{ background: `${report.bfColor}20`, color: report.bfColor }}>{report.bfCategory}</div>
                  </>
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center text-[color:var(--text-muted)]">
                    <Info size={32} style={{ marginBottom: '8px' }} />
                    <span className="text-[0.9rem]">Not Provided</span>
                  </div>
                )}
              </div>
            </div>

            {/* Ideal Weight */}
            <div className="[background:color-mix(in_srgb,#10b981_8%,transparent)] [border:1px_solid_color-mix(in_srgb,#10b981_28%,transparent)] rounded-2xl p-5 flex items-center gap-4 mb-8">
              <div className="[background:#10b981] text-white p-3 rounded-[50%]">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <h4 className="m-0 text-[1.1rem] text-[#065f46] font-extrabold">Ideal Weight Range</h4>
                <p className="mt-1 mr-0 mb-0 ml-0 text-[#047857] text-[0.95rem]">Based on your height, your healthy weight range is <strong>{report.idealMin} {report.unit} — {report.idealMax} {report.unit}</strong>.</p>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="text-[0.8rem] text-[color:var(--text-secondary)] leading-[1.5] [border-top:1px_solid_var(--border-color)] pt-5">
              <strong>Disclaimer:</strong> BMI and body fat estimates provided by this calculator are for informational purposes only and do not constitute a medical diagnosis. The standard BMI categories are intended for adults (18+). For a comprehensive health assessment, please consult a healthcare professional.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BMICalculator;
