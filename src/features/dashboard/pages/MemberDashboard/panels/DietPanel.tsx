import { Activity, Dumbbell, Loader, Sparkles, ShoppingCart, FileText, PenLine, Eye, ChevronDown, ChevronUp, Upload, Download, CheckCircle } from "lucide-react";
import { genericDietPlan } from "../memberDashboardData";
import { useMemberDashboardContext } from "../MemberDashboardContext";

export function DietPanel() {
  const {
    expandedMainSections,
    profile,
    setShowAiModal,
    loadingDiet,
    selectedGenericDay,
    setSelectedGenericDay,
    expandedDietMeals,
    toggleDietMeal,
    latestBmiPhoto,
    uploadingBmi,
    handleUploadBmi,
    handleDownloadReport,
    dietGoal,
    setDietGoal,
    isGeneratingDiet,
    handleGenerateDiet,
    memberAge,
    setMemberAge,
    memberHeight,
    setMemberHeight,
    memberWeight,
    setMemberWeight,
    workoutDietGoal,
    setWorkoutDietGoal,
    isGeneratingWorkoutDiet,
    handleGenerateWorkoutDiet,
    dietPlans,
    downloadDietPDF,
    selectedDietDay,
    setSelectedDietDay,
  } = useMemberDashboardContext();
  return (
    <div className="page-container py-4 px-6 max-w-[1200px] my-0 mx-auto">
      {/* Header */}
      <header className="page-header flex justify-between flex-wrap gap-4 items-center mb-6">
        <div className="flex items-center gap-3">
          <div className="[background:var(--bg-card)] p-2.5 rounded-xl [box-shadow:0_2px_8px_rgba(0,0,0,0.05)] [border:1px_solid_var(--border-color)]">
            <Activity size={24} className="text-[#10b981]" />
          </div>
          <div>
            <h2 className="page-title mb-0.5 text-[1.4rem] font-extrabold text-[color:var(--text-primary)]">My Diet & Health</h2>
            <p className="page-subtitle text-[0.85rem] text-[color:var(--text-secondary)] m-0">Track your nutrition and physical progress.</p>
          </div>
        </div>
        {expandedMainSections.aiDiet && <div className="flex gap-3 items-center">
            <div className="[background:var(--bg-card)] [border:1px_solid_var(--border-color)] py-2 px-4 rounded-[10px] flex items-center gap-2.5 [box-shadow:0_2px_4px_rgba(0,0,0,0.02)]">
              <Sparkles size={18} className="text-[#f59e0b]" />
              <div className="flex flex-col leading-[1.2]">
                <span className="text-[0.7rem] text-[color:var(--primary)] font-bold">AI Credits</span>
                <span className="text-[0.85rem] font-semibold text-[color:var(--text-primary)]">{profile?.aiCredits || 0} credit{profile?.aiCredits !== 1 ? 's' : ''}</span>
              </div>
            </div>
            <button className="btn-blue flex items-center gap-2 py-2.5 px-5 rounded-[10px] [background:linear-gradient(135deg,#6366f1,#4f46e5)] text-white font-semibold [border:none] cursor-pointer [box-shadow:0_4px_10px_rgba(99,102,241,0.3)] text-[0.9rem]" onClick={() => setShowAiModal(true)}>
              <ShoppingCart size={16} /> Buy Credits
            </button>
          </div>}
      </header>

      {loadingDiet ? <div className="flex justify-center p-10"><Loader size={32} className="[animation:spin_1s_linear_infinite] text-[color:var(--primary)]" /></div> : <div className="flex flex-col gap-6">

          {expandedMainSections.normalDiet && <div className="[background:var(--bg-card)] [border:1px_solid_var(--border-color)] rounded-[20px] overflow-hidden [box-shadow:0_4px_12px_rgba(0,0,0,0.03)]">
              <div className="flex justify-between items-center py-6 px-8 [background:var(--bg-secondary)] [border-bottom:1px_solid_var(--border-color)]">
                <div className="flex items-center gap-4">
                  <div className="[background:rgba(16,185,129,0.1)] text-[#10b981] p-3 rounded-xl">
                    <CheckCircle size={24} />
                  </div>
                  <h3 className="text-[1.3rem] font-extrabold text-[color:var(--text-primary)] m-0">Normal Diet Plan (Free)</h3>
                </div>
                <button onClick={() => {
            const element = document.getElementById('normal-diet-plan-container');
            // Render with light theme tokens so the PDF is readable even in dark mode
            element?.classList.add("pdf-export");
            if (!element) return;
            const loadHtml2Pdf = () => new Promise(resolve => {
              if ((window as any).html2pdf) return resolve((window as any).html2pdf);
              const script = document.createElement("script");
              script.src = "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
              script.onload = () => resolve((window as any).html2pdf);
              document.body.appendChild(script);
            });
            loadHtml2Pdf().then((html2pdf: any) => {
              html2pdf().set({
                margin: 10,
                filename: 'My_Normal_Diet_Plan.pdf',
                image: {
                  type: 'jpeg',
                  quality: 0.98
                },
                html2canvas: {
                  scale: 2,
                  useCORS: true
                },
                jsPDF: {
                  unit: 'mm',
                  format: 'a4',
                  orientation: 'portrait'
                }
              }).from(element).save().then(() => element?.classList.remove("pdf-export"), () => element?.classList.remove("pdf-export"));
            });
          }} onMouseOver={e => e.currentTarget.style.background = "var(--bg-hover)"} onMouseOut={e => e.currentTarget.style.background = "var(--bg-card)"} className="[background:var(--bg-card)] [border:1px_solid_var(--border-color)] py-2 px-4 rounded-[10px] text-[color:var(--text-primary)] font-semibold cursor-pointer text-[0.85rem] [box-shadow:0_1px_2px_rgba(0,0,0,0.05)] [transition:all_0.2s]">
                  Download PDF
                </button>
              </div>
              <div id="normal-diet-plan-container" className="p-8">
                <div className="mb-6">
                  <div className="flex gap-2 overflow-x-auto mb-6 pb-2 [ms-overflow-style:none] [scrollbar-width:none]">
                    {genericDietPlan.map((day: any, i: number) => {
                const dayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
                const label = dayLabels[i];
                const isSelected = selectedGenericDay === day.dayNumber;
                return <button key={day.dayNumber} onClick={() => setSelectedGenericDay(day.dayNumber)} style={{
                  background: isSelected ? "#2d3748" : "var(--bg-secondary)",
                  color: isSelected ? "#fff" : "var(--text-primary)",
                  boxShadow: isSelected ? "0 4px 12px rgba(0,0,0,0.1)" : "none"
                }} className="py-3 px-6 rounded-2xl [border:none] font-bold cursor-pointer min-w-[80px] [transition:all_0.2s]">
                          {label}
                        </button>;
              })}
                  </div>

                  {genericDietPlan.filter((d: any) => d.dayNumber === selectedGenericDay).map((day: any) => <div key={day.dayNumber}>
                      {/* Macros */}
                      <div className="flex gap-3 mb-6 flex-wrap">
                        <div className="[background:var(--bg-secondary)] py-3 px-4 rounded-xl [border:1px_solid_var(--border-color)] flex flex-col flex-1 min-w-[120px]">
                          <span className="text-[0.75rem] text-[color:var(--text-muted)] font-bold mb-1">Calories</span>
                          <span className="text-[1.1rem] font-extrabold text-[#f59e0b]">🔥 {day.calories}</span>
                        </div>
                        <div className="[background:var(--bg-secondary)] py-3 px-4 rounded-xl [border:1px_solid_var(--border-color)] flex flex-col flex-1 min-w-[120px]">
                          <span className="text-[0.75rem] text-[color:var(--text-muted)] font-bold mb-1">Protein</span>
                          <span className="text-[1.1rem] font-extrabold text-[#3b82f6]">🥩 {day.protein}g</span>
                        </div>
                        <div className="[background:var(--bg-secondary)] py-3 px-4 rounded-xl [border:1px_solid_var(--border-color)] flex flex-col flex-1 min-w-[120px]">
                          <span className="text-[0.75rem] text-[color:var(--text-muted)] font-bold mb-1">Carbs</span>
                          <span className="text-[1.1rem] font-extrabold text-[#10b981]">🍞 {day.carbs}g</span>
                        </div>
                        <div className="[background:var(--bg-secondary)] py-3 px-4 rounded-xl [border:1px_solid_var(--border-color)] flex flex-col flex-1 min-w-[120px]">
                          <span className="text-[0.75rem] text-[color:var(--text-muted)] font-bold mb-1">Fats</span>
                          <span className="text-[1.1rem] font-extrabold text-[#8b5cf6]">🥑 {day.fats}g</span>
                        </div>
                      </div>

                      {/* Meals Accordion */}
                      <div className="flex flex-col gap-3">
                        {[{
                  key: "morningSnack",
                  label: "9:00 AM - Morning Snack",
                  icon: "🥣"
                }, {
                  key: "breakfast",
                  label: "10:15 AM - Breakfast",
                  icon: "🥛"
                }, {
                  key: "lunch",
                  label: "2:00 PM - Lunch",
                  icon: "🍛"
                }, {
                  key: "eveningSnack",
                  label: "5:30 PM - Evening Snack",
                  icon: "🥗"
                }, {
                  key: "preWorkout",
                  label: "6:00 PM - Pre-Workout",
                  icon: "🍌"
                }, {
                  key: "postWorkout",
                  label: "8:00 PM - Post-Workout",
                  icon: "💪"
                }, {
                  key: "dinner",
                  label: "9:00 PM - Dinner",
                  icon: "🍲"
                }, {
                  key: "bedtimeSnack",
                  label: "10:30 PM - Before Bed",
                  icon: "🥙"
                }].filter(meal => day[meal.key]).map(meal => {
                  const mealKey = `${day.dayNumber}-${meal.key}`;
                  const isExpanded = expandedDietMeals[mealKey];
                  return <div key={meal.key} className="[background:var(--bg-card)] [border:1px_solid_var(--border-color)] rounded-xl py-2.5 px-3.5 flex flex-col gap-1.5 [box-shadow:0_1px_3px_rgba(0,0,0,0.02)] [transition:all_0.2s_ease-in-out]">
                              <div onClick={() => toggleDietMeal(mealKey)} className="flex items-center justify-between cursor-pointer">
                                <div className="flex items-center gap-2.5">
                                  <div className="[background:var(--bg-secondary)] p-1.5 rounded-lg [box-shadow:0_1px_4px_rgba(0,0,0,0.05)]">
                                    <span className="text-[1.2rem] flex">{meal.icon}</span>
                                  </div>
                                  <span className="font-semibold text-[color:var(--text-primary)] text-[0.95rem]">{meal.label}</span>
                                </div>
                                <div className="flex items-center text-[color:var(--text-muted)] [transition:transform_0.2s]">
                                  {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                                </div>
                              </div>
                              {isExpanded && <div className="pl-10.5 text-[color:var(--text-secondary)] text-[0.9rem] leading-[1.4] mt-1 [animation:fadeIn_0.3s]">
                                  {day[meal.key]}
                                </div>}
                            </div>;
                })}
                      </div>
                    </div>)}
                </div>
              </div>
            </div>}

          {expandedMainSections.aiDiet && <div className="[background:var(--bg-card)] [border:1px_solid_var(--border-color)] rounded-[20px] overflow-hidden [box-shadow:0_4px_12px_rgba(0,0,0,0.03)]">
              <div className="flex justify-between items-center py-6 px-8 [background:var(--bg-secondary)] [border-bottom:1px_solid_var(--border-color)]">
                <div className="flex items-center gap-4">
                  <div className="[background:rgba(99,102,241,0.1)] text-[#6366f1] p-3 rounded-xl">
                    <Sparkles size={24} />
                  </div>
                  <h3 className="text-[1.3rem] font-extrabold text-[color:var(--text-primary)] m-0">AI Based Diet Plan (Premium)</h3>
                </div>
              </div>
              <div className="p-8 flex flex-col gap-6">

          {/* Hero Banner */}
          <div className="[background:var(--bg-card)] rounded-[20px] py-8 px-10 flex justify-between items-center relative overflow-hidden [border:1px_solid_var(--border-color)] [box-shadow:0_2px_10px_rgba(139,92,246,0.05)]">
            <div className="absolute inset-0 [background:linear-gradient(135deg,rgba(99,102,241,0.05)_0%,rgba(139,92,246,0.05)_100%)]" />
            <div className="absolute top-5 left-[60%] text-[#fcd34d] opacity-80 text-[1.2rem]">✨</div>
            <div className="absolute bottom-7.5 left-[55%] text-[#fcd34d] opacity-80 text-[1.5rem]">✨</div>
            <div className="absolute top-[10%] left-[75%] text-[#fcd34d] opacity-80 text-[1rem]">✨</div>

            <div className="z-1 flex-1 max-w-[60%]">
              <div className="flex items-center gap-3 mb-3">
                <div className="[background:linear-gradient(135deg,#6366f1,#4f46e5)] p-2.5 rounded-[50%] text-white flex items-center justify-center [box-shadow:0_4px_12px_rgba(99,102,241,0.3)]">
                  <Sparkles size={20} />
                </div>
                <h3 className="text-[1.6rem] font-extrabold text-[color:var(--text-primary)] m-0 tracking-[-0.5px]">Generate Your Diet Plan</h3>
              </div>
              <p className="text-[color:var(--text-secondary)] text-[0.9rem] mb-6 font-medium leading-[1.5]">Get a personalized 7-day diet plan tailored to your goals using your latest BMI report.</p>

              <div className="flex gap-4 flex-wrap items-start">
                <div className="flex flex-col gap-3">
                  <div className="flex gap-4">
                    {/* Latest BMI Report Card */}
                    <div className="[background:var(--bg-secondary)] py-3 px-4 rounded-xl flex items-center gap-3 [border:1px_solid_var(--border-color)] [box-shadow:0_2px_4px_rgba(0,0,0,0.02)] min-w-[320px] w-fit relative">
                      {latestBmiPhoto ? <div className="w-[36px] h-[36px] rounded-lg overflow-hidden [border:1px_solid_var(--border-color)] [flex-shrink:0px] flex items-center justify-center [background:var(--bg-card)]">
                          {latestBmiPhoto.reportImageUrl.toLowerCase().endsWith(".pdf") ? <FileText size={20} color="#ef4444" /> : latestBmiPhoto.reportImageUrl.toLowerCase().endsWith(".csv") || latestBmiPhoto.reportImageUrl.toLowerCase().includes(".xls") ? <FileText size={20} color="#10b981" /> : <img src={latestBmiPhoto.reportImageUrl.startsWith("http") ? latestBmiPhoto.reportImageUrl : `http://localhost:5000${latestBmiPhoto.reportImageUrl}`} alt="BMI Report" className="w-full h-full object-cover" />}
                        </div> : <div className="[background:rgba(16,185,129,0.15)] p-2 rounded-lg text-[#10b981] [flex-shrink:0px]">
                          <FileText size={20} />
                        </div>}
                      <div className="flex flex-col flex-1">
                        <span className="text-[0.75rem] font-bold text-[color:var(--text-primary)] mb-0.5 whitespace-nowrap">Latest BMI Report</span>
                        {latestBmiPhoto ? <span className="text-[0.7rem] text-[color:var(--text-muted)] font-medium">Uploaded on <strong className="text-[color:var(--text-secondary)]">{new Date(latestBmiPhoto.createdAt).toLocaleDateString("en-GB", {
                              day: "2-digit",
                              month: "2-digit",
                              year: "numeric"
                            })}</strong></span> : <span className="text-[0.7rem] text-[#ef4444] font-medium">No report uploaded</span>}
                      </div>
                      <div className="flex gap-2">
                        <label onMouseOver={e => e.currentTarget.style.background = "var(--border-color)"} onMouseOut={e => e.currentTarget.style.background = "var(--bg-hover)"} title="Upload Report (PDF, CSV, Excel, Image)" className="[background:var(--bg-hover)] [border:none] p-1.5 rounded-md text-[color:var(--text-muted)] cursor-pointer flex items-center justify-center [transition:background_0.2s]">
                          {uploadingBmi ? <Loader size={16} className="[animation:spin_1s_linear_infinite]" /> : <Upload size={16} />}
                          <input type="file" onChange={handleUploadBmi} accept=".pdf,.csv,.xls,.xlsx,image/*" className="hidden" />
                        </label>
                        {latestBmiPhoto && <button onClick={() => {
                          const url = latestBmiPhoto.reportImageUrl.startsWith("http") ? latestBmiPhoto.reportImageUrl : `http://localhost:5000${latestBmiPhoto.reportImageUrl}`;
                          // Cloudinary free tier blocks inline PDF viewing. By changing the extension to .jpg, Cloudinary automatically renders it as an image.
                          const finalUrl = url.toLowerCase().endsWith(".pdf") && url.includes("cloudinary.com") ? url.replace(/\.pdf$/i, ".jpg") : url;
                          window.open(finalUrl, "_blank");
                        }} onMouseOver={e => e.currentTarget.style.background = "var(--border-color)"} onMouseOut={e => e.currentTarget.style.background = "var(--bg-hover)"} title="View Report" className="[background:var(--bg-hover)] [border:none] p-1.5 rounded-md text-[color:var(--text-muted)] cursor-pointer flex items-center justify-center [transition:background_0.2s]">
                            <Eye size={16} />
                          </button>}
                        {latestBmiPhoto && <button onClick={() => handleDownloadReport(latestBmiPhoto.reportImageUrl.startsWith("http") ? latestBmiPhoto.reportImageUrl : `http://localhost:5000${latestBmiPhoto.reportImageUrl}`)} onMouseOver={e => e.currentTarget.style.background = "var(--border-color)"} onMouseOut={e => e.currentTarget.style.background = "var(--bg-hover)"} title="Download Report" className="[background:var(--bg-hover)] [border:none] p-1.5 rounded-md text-[color:var(--text-muted)] cursor-pointer flex items-center justify-center [transition:background_0.2s]">
                            <Download size={16} />
                          </button>}
                      </div>
                    </div>

                    {/* Goal Dropdown */}
                    <div className="[background:var(--bg-secondary)] py-2 px-4 rounded-xl [border:1px_solid_var(--border-color)] flex flex-col justify-center w-[160px] [box-shadow:0_2px_4px_rgba(0,0,0,0.02)]">
                      <span className="text-[0.65rem] text-[color:var(--text-muted)] mb-0.5 font-semibold">Your Goal</span>
                      <select value={dietGoal} onChange={e => setDietGoal(e.target.value)} className="[border:none] [background:transparent] text-[0.85rem] font-bold text-[color:var(--text-primary)] [outline:none] cursor-pointer p-0">
                        <option>Weight Loss</option>
                        <option>Weight Gain</option>
                        <option>Maintain Weight</option>
                      </select>
                    </div>
                  </div>

                  {/* Generate Button */}
                  <button disabled={isGeneratingDiet || !latestBmiPhoto} onClick={() => handleGenerateDiet(latestBmiPhoto?._id)} style={{
                    cursor: isGeneratingDiet || !latestBmiPhoto ? "not-allowed" : "pointer",
                    opacity: !latestBmiPhoto ? 0.6 : 1
                  }} onMouseOver={e => {
                    if (!isGeneratingDiet && latestBmiPhoto) e.currentTarget.style.transform = "translateY(-1px)";
                  }} onMouseOut={e => {
                    if (!isGeneratingDiet && latestBmiPhoto) e.currentTarget.style.transform = "translateY(0)";
                  }} className="[background:linear-gradient(135deg,#8b5cf6,#6366f1)] text-white [border:none] rounded-[20px] py-2 px-4 font-semibold text-[0.8rem] flex items-center gap-1.5 w-fit [box-shadow:0_4px_12px_rgba(139,92,246,0.3)] [transition:all_0.2s]">
                    {isGeneratingDiet ? <Loader size={14} className="[animation:spin_1s_linear_infinite]" /> : <><Sparkles size={14} /> Generate 7-Day Plan (1 Credit)</>}
                  </button>
                </div>
              </div>
            </div>

            <div className="z-1 w-[35%] flex justify-end pr-5">
              <img src="/hero_diet_illustration.png" alt="Diet Plan Illustration" className="w-full max-w-[250px] object-contain [filter:drop-shadow(0_10px_20px_rgba(0,0,0,0.1))]" />
            </div>
          </div>



          {/* Hero Banner 2 (Workout Diet) */}
          <div className="[background:var(--bg-card)] rounded-[20px] py-8 px-10 flex justify-between items-center relative overflow-hidden [border:1px_solid_var(--border-color)] [box-shadow:0_2px_10px_rgba(16,185,129,0.05)]">
            <div className="absolute inset-0 [background:linear-gradient(135deg,rgba(16,185,129,0.05)_0%,rgba(5,150,105,0.05)_100%)]" />
            <div className="absolute top-5 left-[60%] text-[#34d399] opacity-80 text-[1.2rem]">✨</div>
            <div className="absolute bottom-7.5 left-[55%] text-[#34d399] opacity-80 text-[1.5rem]">✨</div>

            <div className="z-1 flex-1 max-w-[60%]">
              <div className="flex items-center gap-3 mb-3">
                <div className="[background:linear-gradient(135deg,#10b981,#059669)] p-2.5 rounded-[50%] text-white flex items-center justify-center [box-shadow:0_4px_12px_rgba(16,185,129,0.3)]">
                  <Dumbbell size={20} />
                </div>
                <h3 className="text-[1.6rem] font-extrabold text-[color:var(--text-primary)] m-0 tracking-[-0.5px]">Post-Workout Diet Plan</h3>
              </div>
              <p className="text-[color:var(--text-secondary)] text-[0.9rem] mb-6 font-medium leading-[1.5]">Get a personalized 1-day diet plan tailored to today's logged workouts.</p>

              <div className="flex gap-4 flex-wrap items-end">
                <div className="flex gap-3 flex-col">
                  <div className="flex gap-3">
                    <div className="[background:var(--bg-secondary)] py-2 px-3 rounded-[10px] [border:1px_solid_var(--border-color)] w-[100px]">
                      <span className="text-[0.65rem] text-[color:var(--text-muted)] font-semibold block mb-0.5">Age</span>
                      <input type="number" placeholder="yrs" value={memberAge} onChange={e => setMemberAge(e.target.value ? Number(e.target.value) : "")} className="w-full [background:transparent] [border:none] [outline:none] text-[color:var(--text-primary)] font-bold text-[0.85rem]" />
                    </div>
                    <div className="[background:var(--bg-secondary)] py-2 px-3 rounded-[10px] [border:1px_solid_var(--border-color)] w-[100px]">
                      <span className="text-[0.65rem] text-[color:var(--text-muted)] font-semibold block mb-0.5">Height</span>
                      <input type="number" placeholder="cm" value={memberHeight} onChange={e => setMemberHeight(e.target.value ? Number(e.target.value) : "")} className="w-full [background:transparent] [border:none] [outline:none] text-[color:var(--text-primary)] font-bold text-[0.85rem]" />
                    </div>
                    <div className="[background:var(--bg-secondary)] py-2 px-3 rounded-[10px] [border:1px_solid_var(--border-color)] w-[100px]">
                      <span className="text-[0.65rem] text-[color:var(--text-muted)] font-semibold block mb-0.5">Weight</span>
                      <input type="number" placeholder="kg" value={memberWeight} onChange={e => setMemberWeight(e.target.value ? Number(e.target.value) : "")} className="w-full [background:transparent] [border:none] [outline:none] text-[color:var(--text-primary)] font-bold text-[0.85rem]" />
                    </div>
                    <div className="[background:var(--bg-secondary)] py-2 px-3 rounded-[10px] [border:1px_solid_var(--border-color)] w-[140px]">
                      <span className="text-[0.65rem] text-[color:var(--text-muted)] font-semibold block mb-0.5">Goal</span>
                      <select value={workoutDietGoal} onChange={e => setWorkoutDietGoal(e.target.value)} className="[border:none] [background:transparent] text-[0.85rem] font-bold text-[color:var(--text-primary)] [outline:none] cursor-pointer p-0 w-full">
                        <option>Weight Loss</option>
                        <option>Weight Gain</option>
                        <option>Maintain Weight</option>
                      </select>
                    </div>
                  </div>
                  <button disabled={isGeneratingWorkoutDiet} onClick={handleGenerateWorkoutDiet} style={{
                    cursor: isGeneratingWorkoutDiet ? "not-allowed" : "pointer"
                  }} className="[background:linear-gradient(135deg,#10b981,#059669)] text-white [border:none] rounded-[20px] py-2 px-4 font-semibold text-[0.8rem] flex items-center gap-1.5 w-fit [box-shadow:0_4px_12px_rgba(16,185,129,0.3)] [transition:all_0.2s]">
                    {isGeneratingWorkoutDiet ? <Loader size={14} className="[animation:spin_1s_linear_infinite]" /> : <><Sparkles size={14} /> Generate 1-Day Plan (1 Credit)</>}
                  </button>
                </div>
              </div>
            </div>
            
            <div className="z-1 w-[35%] flex justify-end pr-5">
              <img src="/hero_diet_illustration.png" alt="Workout Diet Illustration" className="w-full max-w-[220px] object-contain [filter:drop-shadow(0_10px_20px_rgba(0,0,0,0.1))]" />
            </div>
          </div>

          {/* Current Diet Plan Card */}
          <div className="[background:var(--bg-card)] [border:1px_solid_var(--border-color)] rounded-[20px] p-8 [box-shadow:0_4px_12px_rgba(0,0,0,0.03)]">
            <div className="flex justify-between items-center mb-6 [border-bottom:1px_solid_var(--border-color)] pb-4">
              <div className="flex items-center gap-3">
                <div className="[background:rgba(79,70,229,0.1)] text-[#4f46e5] p-2.5 rounded-[10px]"><PenLine size={20} /></div>
                <h3 className="text-[1.2rem] font-extrabold text-[color:var(--text-primary)] m-0">Current Diet Plan</h3>
              </div>
              {dietPlans.length > 0 && dietPlans[0].days && <button onClick={downloadDietPDF} onMouseOver={e => e.currentTarget.style.background = "var(--bg-hover)"} onMouseOut={e => e.currentTarget.style.background = "var(--bg-secondary)"} className="[background:var(--bg-secondary)] [border:1px_solid_var(--border-color)] py-2 px-4 rounded-[10px] text-[color:var(--text-primary)] font-semibold cursor-pointer text-[0.85rem] [box-shadow:0_1px_2px_rgba(0,0,0,0.05)] [transition:all_0.2s]">
                  Download PDF
                </button>}
            </div>

            {dietPlans.length > 0 && dietPlans[0].days ? <div id="diet-plan-container">
                {/* General Recommendations & Foods to Avoid */}
                <div className="flex gap-4 flex-wrap mb-6">
                  {dietPlans[0].foodsToAvoid?.length > 0 && <div className="flex-1 min-w-[280px] [background:color-mix(in_srgb,#ef4444_8%,transparent)] [border:1px_solid_color-mix(in_srgb,#ef4444_28%,transparent)] p-4 rounded-xl">
                      <h4 className="text-[#dc2626] font-extrabold mb-2 text-[0.95rem] flex items-center gap-1.5">🚫 Foods to Avoid</h4>
                      <ul className="pl-5 m-0 text-[0.85rem] text-[#7f1d1d] leading-[1.5]">
                        {dietPlans[0].foodsToAvoid.map((food: string, i: number) => <li key={i}>{food}</li>)}
                      </ul>
                    </div>}
                  {dietPlans[0].generalRecommendations?.length > 0 && <div className="flex-1 min-w-[280px] [background:color-mix(in_srgb,#10b981_8%,transparent)] [border:1px_solid_color-mix(in_srgb,#10b981_28%,transparent)] p-4 rounded-xl">
                      <h4 className="text-[#059669] font-extrabold mb-2 text-[0.95rem] flex items-center gap-1.5">💡 General Recommendations</h4>
                      <ul className="pl-5 m-0 text-[0.85rem] text-[#065f46] leading-[1.5]">
                        {dietPlans[0].generalRecommendations.map((rec: string, i: number) => <li key={i}>{rec}</li>)}
                      </ul>
                    </div>}
                </div>

                <div className="mb-6">
                  {dietPlans[0].days.length > 1 && <div className="flex gap-2 overflow-x-auto mb-6 pb-2 [ms-overflow-style:none] [scrollbar-width:none]">
                      {dietPlans[0].days.map((day: any, i: number) => {
                    const dayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
                    const label = dietPlans[0].days.length === 7 ? dayLabels[i] : `Day ${day.dayNumber}`;
                    const isSelected = selectedDietDay === day.dayNumber;
                    return <button key={day.dayNumber} onClick={() => setSelectedDietDay(day.dayNumber)} style={{
                      background: isSelected ? "#2d3748" : "var(--bg-secondary)",
                      color: isSelected ? "#fff" : "var(--text-primary)",
                      boxShadow: isSelected ? "0 4px 12px rgba(0,0,0,0.1)" : "none"
                    }} className="py-3 px-6 rounded-2xl [border:none] font-bold cursor-pointer min-w-[80px] [transition:all_0.2s]">
                            {label}
                          </button>;
                  })}
                    </div>}

                  {dietPlans[0].days.filter((d: any) => d.dayNumber === selectedDietDay).map((day: any) => <div key={day.dayNumber}>
                      {/* Macros */}
                      <div className="flex gap-3 mb-6 flex-wrap">
                        <div className="[background:var(--bg-secondary)] py-3 px-4 rounded-xl [border:1px_solid_var(--border-color)] flex flex-col flex-1 min-w-[120px]">
                          <span className="text-[0.75rem] text-[color:var(--text-muted)] font-bold mb-1">Calories</span>
                          <span className="text-[1.1rem] font-extrabold text-[#f59e0b]">🔥 {day.calories}</span>
                        </div>
                        <div className="[background:var(--bg-secondary)] py-3 px-4 rounded-xl [border:1px_solid_var(--border-color)] flex flex-col flex-1 min-w-[120px]">
                          <span className="text-[0.75rem] text-[color:var(--text-muted)] font-bold mb-1">Protein</span>
                          <span className="text-[1.1rem] font-extrabold text-[#3b82f6]">🥩 {day.protein}g</span>
                        </div>
                        <div className="[background:var(--bg-secondary)] py-3 px-4 rounded-xl [border:1px_solid_var(--border-color)] flex flex-col flex-1 min-w-[120px]">
                          <span className="text-[0.75rem] text-[color:var(--text-muted)] font-bold mb-1">Carbs</span>
                          <span className="text-[1.1rem] font-extrabold text-[#10b981]">🍞 {day.carbs}g</span>
                        </div>
                        <div className="[background:var(--bg-secondary)] py-3 px-4 rounded-xl [border:1px_solid_var(--border-color)] flex flex-col flex-1 min-w-[120px]">
                          <span className="text-[0.75rem] text-[color:var(--text-muted)] font-bold mb-1">Fats</span>
                          <span className="text-[1.1rem] font-extrabold text-[#8b5cf6]">🥑 {day.fats}g</span>
                        </div>
                      </div>

                      {/* Meals Accordion */}
                      <div className="flex flex-col gap-3">
                        {[{
                      key: "morningSnack",
                      label: "Morning Snacks",
                      icon: "🥣"
                    }, {
                      key: "breakfast",
                      label: "Breakfast",
                      icon: "🥛"
                    }, {
                      key: "lunch",
                      label: "Lunch",
                      icon: "🍛"
                    }, {
                      key: "eveningSnack",
                      label: "Evening Snack",
                      icon: "🥗"
                    }, {
                      key: "dinner",
                      label: "Dinner",
                      icon: "🍗"
                    }, {
                      key: "bedtimeSnack",
                      label: "Bedtime",
                      icon: "🥙"
                    }].filter(meal => day[meal.key]).map(meal => {
                      return <div key={meal.key} className="[background:var(--bg-card)] [border:1px_solid_var(--border-color)] rounded-2xl py-4 px-5 flex flex-col gap-2 [box-shadow:0_2px_4px_rgba(0,0,0,0.02)]">
                              <div className="flex items-center gap-3">
                                <div className="[background:var(--bg-secondary)] p-2.5 rounded-xl [box-shadow:0_2px_8px_rgba(0,0,0,0.05)]">
                                  <span className="text-[1.5rem] flex">{meal.icon}</span>
                                </div>
                                <span className="font-bold text-[color:var(--text-primary)] text-[1.1rem]">{meal.label}</span>
                              </div>
                              <div className="pl-14.5 text-[color:var(--text-secondary)] text-[0.95rem] leading-[1.5]">
                                {day[meal.key]}
                              </div>
                            </div>;
                    })}
                      </div>
                    </div>)}
                </div>
              </div> : <div className="flex flex-col items-center py-10 px-0">
                <img src="/empty_diet_plan_illustration.png" alt="No Diet Plan" className="w-[180px] mb-6 opacity-90 [filter:drop-shadow(0_10px_15px_rgba(0,0,0,0.05))]" />
                <h4 className="text-[1.3rem] font-extrabold text-[color:var(--text-primary)] m-0">No Diet Plan Yet</h4>
                <p className="text-[color:var(--text-secondary)] text-[0.95rem] mb-6 font-medium">Generate your first AI diet plan to view it here.</p>
                <div className="flex gap-3 flex-wrap justify-center">
                  <button onClick={() => window.scrollTo({
                  top: 0,
                  behavior: 'smooth'
                })} onMouseOver={e => {
                  e.currentTarget.style.background = "var(--bg-hover)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }} onMouseOut={e => {
                  e.currentTarget.style.background = "var(--bg-secondary)";
                  e.currentTarget.style.transform = "translateY(0)";
                }} className="[background:var(--bg-secondary)] [border:2px_solid_#6366f1] text-[#6366f1] py-2.5 px-6 rounded-xl font-bold cursor-pointer text-[0.9rem] [transition:all_0.2s] [box-shadow:0_4px_12px_rgba(99,102,241,0.1)]">
                    Generate Your Plan
                  </button>
                </div>
              </div>}
          </div>
        </div>
      </div>}

        </div>}
    </div>
  );
}
