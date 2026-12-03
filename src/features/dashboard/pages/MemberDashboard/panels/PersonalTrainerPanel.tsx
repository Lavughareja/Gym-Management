import { Dumbbell, Loader, X, UserCheck, Calendar, Salad, Ruler, CheckCircle, Bell } from "lucide-react";
import { acceptPtAssignmentAction, rejectPtAssignmentAction } from "@/features/pt/ptActions";
import { useMemberDashboardContext } from "../MemberDashboardContext";

export function PersonalTrainerPanel() {
  const {
    ptState,
    dispatch,
    ptDate,
    handlePtDateChange,
  } = useMemberDashboardContext();
  return (
    <div className="page-container">
      <header className="page-header mb-6">
        <div>
          <h2 className="page-title flex items-center gap-2.5">
            <UserCheck size={24} color="#6366f1" /> Personal Trainer
          </h2>
          <p className="page-subtitle">Plans and measurements created by your assigned trainer</p>
        </div>
      </header>

      {/* Conditional PT State Rendering */}
      {!ptState.memberPtInfo ? <div className="text-center py-15 px-5 text-[color:var(--text-muted)] [background:var(--bg-card)] rounded-2xl [border:1px_dashed_var(--border-color)] mb-6">
          <UserCheck size={48} className="opacity-30 my-0 mx-auto" />
          <h3 className="text-[18px] text-[color:var(--text-primary)] mb-2 font-bold">No Personal Trainer Assigned</h3>
          <p className="m-0 text-[14px]">You have not been assigned a Personal Trainer yet. Any incoming requests will appear here.</p>
        </div> : ptState.memberPtInfo.status === 'pending' ? <div className="text-center py-12.5 px-5 [background:rgba(245,158,11,0.05)] rounded-2xl [border:1.5px_dashed_rgba(245,158,11,0.4)] mb-6">
          <Bell size={48} className="text-[#f59e0b] my-0 mx-auto opacity-80" />
          <h3 className="text-[22px] text-[color:var(--text-primary)] mb-3 font-extrabold">Pending Training Request</h3>
          <p className="mt-0 mr-auto mb-6 ml-auto text-[15px] text-[color:var(--text-secondary)] max-w-[500px] leading-[1.6]">
            <strong>{ptState.memberPtInfo.trainerId?.fullName || "A trainer"}</strong> has sent you a request to be your Personal Trainer. Do you want to accept this assignment?
          </p>
          <div className="flex justify-center gap-4">
            <button onClick={() => dispatch(acceptPtAssignmentAction(ptState.memberPtInfo._id))} onMouseOver={e => {
          e.currentTarget.style.transform = "translateY(-2px)";
        }} onMouseOut={e => {
          e.currentTarget.style.transform = "translateY(0)";
        }} className="[background:#10b981] text-[#fff] py-3 px-7 rounded-xl font-bold [border:none] cursor-pointer flex items-center gap-2 [box-shadow:0_4px_12px_rgba(16,185,129,0.2)] [transition:all_0.2s]">
              <CheckCircle size={18} /> Accept
            </button>
            <button onClick={() => dispatch(rejectPtAssignmentAction(ptState.memberPtInfo._id))} onMouseOver={e => {
          e.currentTarget.style.background = "rgba(239,68,68,0.1)";
        }} onMouseOut={e => {
          e.currentTarget.style.background = "transparent";
        }} className="[background:transparent] text-[#ef4444] py-3 px-7 rounded-xl font-bold [border:1.5px_solid_#ef4444] cursor-pointer flex items-center gap-2 [transition:all_0.2s]">
              <X size={18} /> Reject
            </button>
          </div>
        </div> : <>
          {/* Trainer Info Card */}
          <div className="[background:linear-gradient(135deg,rgba(99,102,241,0.12),rgba(139,92,246,0.08))] [border:1.5px_solid_rgba(99,102,241,0.3)] rounded-2xl py-5 px-6 mb-6 flex items-center gap-4 flex-wrap">
            <div className="w-[56px] h-[56px] rounded-[50%] [background:linear-gradient(135deg,#6366f1,#8b5cf6)] flex items-center justify-center text-[#fff] font-extrabold text-[20px] [flex-shrink:0px]">
              {(ptState.memberPtInfo.trainerId?.fullName || "PT").slice(0, 2).toUpperCase()}
            </div>
            <div className="flex-1">
              <p className="m-0 text-[18px] font-extrabold">
                {ptState.memberPtInfo.trainerId?.fullName || "Your Trainer"}
              </p>
              <p className="m-0 text-[13px] text-[color:var(--text-muted)]">
                Your Personal Trainer · Assigned by {ptState.memberPtInfo.assignedBy?.fullName || "—"}
              </p>
            </div>
            <div className="py-1.5 px-3.5 [background:rgba(99,102,241,0.15)] rounded-[20px] text-[#6366f1] font-bold text-[13px]">
              Active PT
            </div>
          </div>

          {/* Date Picker */}
          <div className="flex items-center gap-2.5 mb-6">
            <div className="flex items-center gap-2 py-2.25 px-4 [background:var(--bg-card)] rounded-xl [border:1.5px_solid_var(--border-color)]">
              <Calendar size={16} color="var(--text-muted)" />
              <input type="date" value={ptDate} onChange={e => handlePtDateChange(e.target.value)} className="[border:none] [background:none] text-[color:var(--text-primary)] text-[14px] font-semibold cursor-pointer" />
            </div>
            {ptState.loading && <Loader size={18} className="[animation:spin_1s_linear_infinite] text-[color:var(--text-muted)]" />}
          </div>

          {/* Workout Plan Card */}
          <div className="gym-card mb-4">
            <h3 className="flex items-center gap-2 mb-4 text-[16px] font-bold">
              <Dumbbell size={18} color="#6366f1" /> Today's Workout Plan
            </h3>
            {ptState.workoutPlans.length === 0 ? <div className="text-center py-6 px-0 text-[color:var(--text-muted)]">
                <Dumbbell size={32} className="opacity-30 mb-2" />
                <p className="m-0 text-[14px]">No workout plan for {ptDate}</p>
              </div> : ptState.workoutPlans.map((plan: any) => <div key={plan._id} className="mb-3">
                <table className="w-full [border-collapse:collapse] text-[14px]">
                  <thead>
                    <tr className="text-[color:var(--text-muted)] text-[12px]">
                      <th className="text-left pb-2 font-semibold">Exercise</th>
                      <th className="text-center pb-2 font-semibold">Sets</th>
                      <th className="text-center pb-2 font-semibold">Reps</th>
                      <th className="text-center pb-2 font-semibold">Weight</th>
                    </tr>
                  </thead>
                  <tbody>
                    {plan.exercises?.map((ex: any, i: number) => <tr key={i} className="[border-top:1px_solid_var(--border-color)]">
                        <td className="py-2 px-0 font-semibold">{ex.name}</td>
                        <td className="text-center py-2 px-0">{ex.sets}</td>
                        <td className="text-center py-2 px-0">{ex.reps}</td>
                        <td className="text-center py-2 px-0 text-[color:var(--text-muted)]">{ex.weight || "—"}</td>
                      </tr>)}
                  </tbody>
                </table>
                {plan.generalNotes && <p className="mt-2.5 mr-0 mb-0 ml-0 text-[13px] text-[color:var(--text-muted)] italic">Note: {plan.generalNotes}</p>}
              </div>)}
          </div>

          {/* Diet Plan Card */}
          <div className="gym-card mb-4">
            <h3 className="flex items-center gap-2 mb-4 text-[16px] font-bold">
              <Salad size={18} color="#22c55e" /> Today's Diet Plan
            </h3>
            {ptState.dietPlans.length === 0 ? <div className="text-center py-6 px-0 text-[color:var(--text-muted)]">
                <Salad size={32} className="opacity-30 mb-2" />
                <p className="m-0 text-[14px]">No diet plan for {ptDate}</p>
              </div> : ptState.dietPlans.map((plan: any) => <div key={plan._id}>
                {plan.meals?.map((meal: any, i: number) => <div key={i} style={{
            borderTop: i === 0 ? "none" : "1px solid var(--border-color)"
          }} className="flex gap-3 py-2.5 px-0 flex-wrap">
                    <span className="min-w-[120px] font-bold text-[13px] text-[#22c55e]">{meal.mealType}</span>
                    <span className="flex-1 text-[14px] leading-[1.5]">{meal.foodItems}</span>
                    {meal.calories && <span className="text-[12px] text-[color:var(--text-muted)] whitespace-nowrap self-center">{meal.calories} kcal</span>}
                  </div>)}
                {plan.waterIntake && <p className="mt-2.5 mr-0 mb-0 ml-0 text-[13px] text-[#06b6d4]">💧 Water intake: {plan.waterIntake}L</p>}
                {plan.generalNotes && <p className="mt-2 mr-0 mb-0 ml-0 text-[13px] text-[color:var(--text-muted)] italic">Note: {plan.generalNotes}</p>}
              </div>)}
          </div>

          {/* Measurements Card */}
          <div className="gym-card">
            <h3 className="flex items-center gap-2 mb-4 text-[16px] font-bold">
              <Ruler size={18} color="#f59e0b" /> Measurements — {ptDate}
            </h3>
            {ptState.measurements.length === 0 ? <div className="text-center py-6 px-0 text-[color:var(--text-muted)]">
                <Ruler size={32} className="opacity-30 mb-2" />
                <p className="m-0 text-[14px]">No measurements recorded for {ptDate}</p>
              </div> : ptState.measurements.map((m: any) => <div key={m._id}>
                <div className="grid [grid-template-columns:repeat(auto-fill,minmax(140px,1fr))] gap-2.5 mb-3">
                  {[["Weight", m.weight, "kg"], ["Height", m.height, "cm"], ["Chest", m.chest, "cm"], ["Waist", m.waist, "cm"], ["Hips", m.hips, "cm"], ["Arms", m.arms, "cm"], ["Thighs", m.thighs, "cm"], ["Shoulders", m.shoulders, "cm"], ["Body Fat", m.bodyFat, "%"], ["BMI", m.bmi, ""]].filter(([, val]) => val != null).map(([label, val, unit]) => <div key={String(label)} className="[background:var(--bg-secondary)] rounded-[10px] py-2.5 px-3.5 [border:1px_solid_var(--border-color)]">
                      <p className="m-0 text-[11px] text-[color:var(--text-muted)] font-semibold uppercase tracking-[0.5px]">{label}</p>
                      <p className="mt-1 mr-0 mb-0 ml-0 text-[20px] font-extrabold">
                        {val}<span className="text-[12px] text-[color:var(--text-muted)] ml-0.5">{unit}</span>
                      </p>
                    </div>)}
                </div>
                {m.notes && <p className="m-0 text-[13px] text-[color:var(--text-muted)] italic">Note: {m.notes}</p>}
              </div>)}
          </div>
        </>}
    </div>
  );
}
