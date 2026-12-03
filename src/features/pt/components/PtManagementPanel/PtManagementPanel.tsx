import React, { useState, useEffect } from "react";
import {
  UserCheck, Users, Plus, ChevronLeft, Trash2, Calendar,
  Dumbbell, Salad, Ruler, X, Loader, ChevronDown, ChevronUp, UserMinus, Mail, Eye
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import {
  fetchAllPtAssignmentsAction,
  fetchMyPtMembersAction,
  assignPtAction,
  removePtAssignmentAction,
  fetchPtWorkoutPlansAction,
  createPtWorkoutPlanAction,
  deletePtWorkoutPlanAction,
  fetchPtDietPlansAction,
  createPtDietPlanAction,
  deletePtDietPlanAction,
  fetchPtMeasurementsAction,
  createPtMeasurementAction,
  deletePtMeasurementAction,
  clearMemberPtData,
} from "@/features/pt/ptActions";

interface Props {
  role: string;
  userId?: string;
}

const TODAY = new Date().toISOString().split("T")[0];

const MEAL_TYPES = ["Breakfast", "Morning Snack", "Lunch", "Evening Snack", "Dinner", "Bedtime"];

// ─── Small reusable overlay ────────────────────────────────────────────────
const Overlay: React.FC<{ onClose: () => void; children: React.ReactNode }> = ({ onClose, children }) => (
  <div className="fixed inset-0 [background:rgba(0,0,0,0.55)] z-1100 flex items-center justify-center p-4" onClick={onClose}>
    <div className="[background:var(--bg-card)] rounded-2xl p-7 w-full max-w-[560px] max-h-[90vh] overflow-y-auto [box-shadow:0_20px_60px_rgba(0,0,0,0.4)]" onClick={e => e.stopPropagation()}>
      {children}
    </div>
  </div>
);

// ─── Confirmation Modal for Self Assignment ──────────────────────────────────
const ConfirmSelfAssignModal: React.FC<{
  member: any;
  onClose: () => void;
  onConfirm: () => Promise<void>;
}> = ({ member, onClose, onConfirm }) => {
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    setLoading(true);
    await onConfirm();
    setLoading(false);
    onClose();
  };

  return (
    <Overlay onClose={onClose}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="m-0 text-[17px] font-bold">Confirm Assignment</h3>
        <button className="[background:none] [border:none] cursor-pointer text-[color:var(--text-muted)]" onClick={onClose}><X size={20} /></button>
      </div>

      <div className="p-4 [background:rgba(99,102,241,0.08)] rounded-xl [border:1.5px_solid_rgba(99,102,241,0.2)] mb-6">
        <p className="m-0 text-[15px] text-[color:var(--text-primary)] leading-[1.5]">
          You will be assigned as the Personal Trainer for <strong>{member.name || member.fullName}</strong>.
        </p>
      </div>

      <div className="flex gap-3">
        <button className="flex-1 p-3 rounded-[10px] [border:1.5px_solid_var(--border-color)] [background:var(--bg-card)] text-[color:var(--text-primary)] font-semibold text-[14px] cursor-pointer" onClick={onClose} disabled={loading}>Cancel</button>
        <button className="flex-1 p-3 rounded-[10px] [border:none] [background:linear-gradient(135deg,#6366f1,#8b5cf6)] text-[#fff] font-semibold text-[14px] cursor-pointer flex items-center justify-center gap-2" onClick={handleConfirm} disabled={loading}>
          {loading ? <Loader size={16} className="spin" /> : <UserCheck size={16} />}
          {loading ? "Assigning..." : "Assign to Me"}
        </button>
      </div>
    </Overlay>
  );
};


// ─── Workout Plan Form ─────────────────────────────────────────────────────
const WorkoutPlanForm: React.FC<{
  memberId: string; date: string;
  onSave: (data: any) => Promise<boolean>;
  onClose: () => void;
}> = ({ memberId, date, onSave, onClose }) => {
  const [exercises, setExercises] = useState([{ name: "", sets: 3, reps: "10", weight: "", notes: "" }]);
  const [generalNotes, setGeneralNotes] = useState("");
  const [loading, setLoading] = useState(false);

  const addExercise = () => setExercises([...exercises, { name: "", sets: 3, reps: "10", weight: "", notes: "" }]);
  const removeExercise = (i: number) => setExercises(exercises.filter((_, idx) => idx !== i));
  const updateExercise = (i: number, field: string, val: any) => {
    const updated = [...exercises];
    updated[i] = { ...updated[i], [field]: val };
    setExercises(updated);
  };

  const handleSubmit = async () => {
    const valid = exercises.every(e => e.name.trim());
    if (!valid) return;
    setLoading(true);
    const ok = await onSave({ memberId, date, exercises, generalNotes });
    setLoading(false);
    if (ok) onClose();
  };

  return (
    <Overlay onClose={onClose}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="m-0 text-[17px] font-bold flex items-center gap-2">
          <Dumbbell size={20} color="#6366f1" /> Add Workout Plan — {date}
        </h3>
        <button className="[background:none] [border:none] cursor-pointer text-[color:var(--text-muted)]" onClick={onClose}><X size={20} /></button>
      </div>

      {exercises.map((ex, i) => (
        <div className="[background:var(--bg-hover)] rounded-[10px] p-3.5 mb-3" key={i}>
          <div className="flex justify-between mb-2.5">
            <span className="font-semibold text-[13px] text-[color:var(--text-muted)]">Exercise {i + 1}</span>
            {exercises.length > 1 && (
              <button className="[background:none] [border:none] cursor-pointer text-[#f87171]" onClick={() => removeExercise(i)}><X size={16} /></button>
            )}
          </div>
          <div className="grid [grid-template-columns:1fr_80px_80px] gap-2 mb-2">
            <input className="py-2 px-3 rounded-lg [border:1.5px_solid_var(--border-color)] [background:var(--bg-card)] text-[color:var(--text-primary)] text-[13px]" placeholder="Exercise name *" value={ex.name} onChange={e => updateExercise(i, "name", e.target.value)} />
            <input className="py-2 px-3 rounded-lg [border:1.5px_solid_var(--border-color)] [background:var(--bg-card)] text-[color:var(--text-primary)] text-[13px]" type="number" placeholder="Sets" value={ex.sets} onChange={e => updateExercise(i, "sets", Number(e.target.value))} />
            <input className="py-2 px-3 rounded-lg [border:1.5px_solid_var(--border-color)] [background:var(--bg-card)] text-[color:var(--text-primary)] text-[13px]" placeholder="Reps" value={ex.reps} onChange={e => updateExercise(i, "reps", e.target.value)} />
          </div>
          <div className="grid [grid-template-columns:1fr_1fr] gap-2">
            <input className="py-2 px-3 rounded-lg [border:1.5px_solid_var(--border-color)] [background:var(--bg-card)] text-[color:var(--text-primary)] text-[13px]" placeholder="Weight (e.g. 20kg)" value={ex.weight} onChange={e => updateExercise(i, "weight", e.target.value)} />
            <input className="py-2 px-3 rounded-lg [border:1.5px_solid_var(--border-color)] [background:var(--bg-card)] text-[color:var(--text-primary)] text-[13px]" placeholder="Notes" value={ex.notes} onChange={e => updateExercise(i, "notes", e.target.value)} />
          </div>
        </div>
      ))}

      <button className="w-full p-2.5 rounded-[10px] [border:2px_dashed_var(--border-color)] [background:none] text-[color:var(--text-muted)] cursor-pointer mb-3.5 text-[13px] flex items-center justify-center gap-1.5" onClick={addExercise}>
        <Plus size={16} /> Add Another Exercise
      </button>

      <textarea className="w-full py-2.5 px-3 rounded-lg [border:1.5px_solid_var(--border-color)] [background:var(--bg-card)] text-[color:var(--text-primary)] text-[13px] [resize:vertical] mb-3.5 box-border" placeholder="General notes (optional)" value={generalNotes} onChange={e => setGeneralNotes(e.target.value)}
        rows={2} />

      <button className="w-full py-3 px-0 rounded-[10px] [border:none] [background:linear-gradient(135deg,#6366f1,#8b5cf6)] text-[#fff] font-bold text-[15px] cursor-pointer flex items-center justify-center gap-2" onClick={handleSubmit} disabled={loading}>
        {loading ? <Loader size={18} className="spin" /> : <Dumbbell size={18} />}
        {loading ? "Saving..." : "Save Workout Plan"}
      </button>
    </Overlay>
  );
};

// ─── Diet Plan Form ────────────────────────────────────────────────────────
const DietPlanForm: React.FC<{
  memberId: string; date: string;
  onSave: (data: any) => Promise<boolean>;
  onClose: () => void;
}> = ({ memberId, date, onSave, onClose }) => {
  const [meals, setMeals] = useState([{ mealType: "Breakfast", foodItems: "", calories: "", notes: "" }]);
  const [waterIntake, setWaterIntake] = useState("");
  const [generalNotes, setGeneralNotes] = useState("");
  const [loading, setLoading] = useState(false);

  const addMeal = () => setMeals([...meals, { mealType: "Lunch", foodItems: "", calories: "", notes: "" }]);
  const removeMeal = (i: number) => setMeals(meals.filter((_, idx) => idx !== i));
  const updateMeal = (i: number, field: string, val: string) => {
    const updated = [...meals];
    updated[i] = { ...updated[i], [field]: val };
    setMeals(updated);
  };

  const handleSubmit = async () => {
    const valid = meals.every(m => m.foodItems.trim());
    if (!valid) return;
    setLoading(true);
    const ok = await onSave({
      memberId, date,
      meals: meals.map(m => ({ ...m, calories: m.calories ? Number(m.calories) : undefined })),
      waterIntake: waterIntake ? Number(waterIntake) : undefined,
      generalNotes,
    });
    setLoading(false);
    if (ok) onClose();
  };

  return (
    <Overlay onClose={onClose}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="m-0 text-[17px] font-bold flex items-center gap-2">
          <Salad size={20} color="#22c55e" /> Add Diet Plan — {date}
        </h3>
        <button className="[background:none] [border:none] cursor-pointer text-[color:var(--text-muted)]" onClick={onClose}><X size={20} /></button>
      </div>

      {meals.map((meal, i) => (
        <div className="[background:var(--bg-hover)] rounded-[10px] p-3.5 mb-3" key={i}>
          <div className="flex justify-between mb-2">
            <select className="py-1.75 px-3 rounded-lg [border:1.5px_solid_var(--border-color)] [background:var(--bg-card)] text-[color:var(--text-primary)] text-[13px]" value={meal.mealType} onChange={e => updateMeal(i, "mealType", e.target.value)}>
              {MEAL_TYPES.map(mt => <option key={mt} value={mt}>{mt}</option>)}
            </select>
            {meals.length > 1 && (
              <button className="[background:none] [border:none] cursor-pointer text-[#f87171]" onClick={() => removeMeal(i)}><X size={16} /></button>
            )}
          </div>
          <textarea className="w-full py-2 px-3 rounded-lg [border:1.5px_solid_var(--border-color)] [background:var(--bg-card)] text-[color:var(--text-primary)] text-[13px] [resize:vertical] mb-2 box-border" placeholder="Food items (e.g. 2 roti, 1 bowl dal, salad) *" value={meal.foodItems} onChange={e => updateMeal(i, "foodItems", e.target.value)}
            rows={2} />
          <div className="grid [grid-template-columns:1fr_1fr] gap-2">
            <input className="py-2 px-3 rounded-lg [border:1.5px_solid_var(--border-color)] [background:var(--bg-card)] text-[color:var(--text-primary)] text-[13px]" type="number" placeholder="Calories (optional)" value={meal.calories} onChange={e => updateMeal(i, "calories", e.target.value)} />
            <input className="py-2 px-3 rounded-lg [border:1.5px_solid_var(--border-color)] [background:var(--bg-card)] text-[color:var(--text-primary)] text-[13px]" placeholder="Notes" value={meal.notes} onChange={e => updateMeal(i, "notes", e.target.value)} />
          </div>
        </div>
      ))}

      <button className="w-full p-2.5 rounded-[10px] [border:2px_dashed_var(--border-color)] [background:none] text-[color:var(--text-muted)] cursor-pointer mb-3.5 text-[13px] flex items-center justify-center gap-1.5" onClick={addMeal}>
        <Plus size={16} /> Add Meal
      </button>

      <div className="grid [grid-template-columns:1fr_1fr] gap-2 mb-3.5">
        <input className="py-2.5 px-3 rounded-lg [border:1.5px_solid_var(--border-color)] [background:var(--bg-card)] text-[color:var(--text-primary)] text-[13px]" type="number" placeholder="Water intake (litres)" value={waterIntake} onChange={e => setWaterIntake(e.target.value)} />
        <input className="py-2.5 px-3 rounded-lg [border:1.5px_solid_var(--border-color)] [background:var(--bg-card)] text-[color:var(--text-primary)] text-[13px]" placeholder="General notes" value={generalNotes} onChange={e => setGeneralNotes(e.target.value)} />
      </div>

      <button className="w-full py-3 px-0 rounded-[10px] [border:none] [background:linear-gradient(135deg,#16a34a,#22c55e)] text-[#fff] font-bold text-[15px] cursor-pointer flex items-center justify-center gap-2" onClick={handleSubmit} disabled={loading}>
        {loading ? <Loader size={18} className="spin" /> : <Salad size={18} />}
        {loading ? "Saving..." : "Save Diet Plan"}
      </button>
    </Overlay>
  );
};

// ─── Measurement Form ──────────────────────────────────────────────────────
const MeasurementForm: React.FC<{
  memberId: string; date: string;
  onSave: (data: any) => Promise<boolean>;
  onClose: () => void;
}> = ({ memberId, date, onSave, onClose }) => {
  const [form, setForm] = useState({
    weight: "", height: "", chest: "", waist: "", hips: "",
    arms: "", thighs: "", shoulders: "", bodyFat: "", bmi: "", notes: ""
  });
  const [loading, setLoading] = useState(false);

  const update = (field: string, val: string) => setForm(prev => ({ ...prev, [field]: val }));

  const handleSubmit = async () => {
    setLoading(true);
    const payload: any = { memberId, date, notes: form.notes };
    const numFields = ["weight","height","chest","waist","hips","arms","thighs","shoulders","bodyFat","bmi"];
    numFields.forEach(f => { if ((form as any)[f]) payload[f] = Number((form as any)[f]); });
    const ok = await onSave(payload);
    setLoading(false);
    if (ok) onClose();
  };

  const fields = [
    { key: "weight", label: "Weight (kg)" },
    { key: "height", label: "Height (cm)" },
    { key: "chest", label: "Chest (cm)" },
    { key: "waist", label: "Waist (cm)" },
    { key: "hips", label: "Hips (cm)" },
    { key: "arms", label: "Arms (cm)" },
    { key: "thighs", label: "Thighs (cm)" },
    { key: "shoulders", label: "Shoulders (cm)" },
    { key: "bodyFat", label: "Body Fat (%)" },
    { key: "bmi", label: "BMI" },
  ];

  return (
    <Overlay onClose={onClose}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="m-0 text-[17px] font-bold flex items-center gap-2">
          <Ruler size={20} color="#f59e0b" /> Add Measurements — {date}
        </h3>
        <button className="[background:none] [border:none] cursor-pointer text-[color:var(--text-muted)]" onClick={onClose}><X size={20} /></button>
      </div>

      <div className="grid [grid-template-columns:1fr_1fr] gap-2.5 mb-3.5">
        {fields.map(f => (
          <div key={f.key}>
            <label className="text-[12px] text-[color:var(--text-muted)] block mb-1">{f.label}</label>
            <input className="w-full py-2 px-3 rounded-lg [border:1.5px_solid_var(--border-color)] [background:var(--bg-card)] text-[color:var(--text-primary)] text-[13px] box-border" type="number" step="0.1" placeholder="—" value={(form as any)[f.key]} onChange={e => update(f.key, e.target.value)} />
          </div>
        ))}
      </div>
      <textarea className="w-full py-2.5 px-3 rounded-lg [border:1.5px_solid_var(--border-color)] [background:var(--bg-card)] text-[color:var(--text-primary)] text-[13px] [resize:vertical] mb-3.5 box-border" placeholder="Notes (optional)" value={form.notes} onChange={e => update("notes", e.target.value)} rows={2} />

      <button className="w-full py-3 px-0 rounded-[10px] [border:none] [background:linear-gradient(135deg,#f59e0b,#f97316)] text-[#fff] font-bold text-[15px] cursor-pointer flex items-center justify-center gap-2" onClick={handleSubmit} disabled={loading}>
        {loading ? <Loader size={18} className="spin" /> : <Ruler size={18} />}
        {loading ? "Saving..." : "Save Measurements"}
      </button>
    </Overlay>
  );
};

// ─── Member Detail View ────────────────────────────────────────────────────
/** Collapsible section card used on the PT member detail view. */
const CardSection = ({ icon, title, color, expanded, toggle, onAdd, canEdit, children }: any) => (
  <div className="[background:var(--bg-card)] rounded-[14px] p-5 [border:1px_solid_var(--border-color)] mb-4">
    <div className="flex items-start gap-4">
      <div className="w-[56px] h-[56px] rounded-[50%] flex items-center justify-center shrink-0" style={{ background: `${color}15`, color: color }}>
        {React.cloneElement(icon, { size: 28, strokeWidth: 2 })}
      </div>
      
      <div className="flex-1 min-w-0 mt-1">
        <button className="[background:none] [border:none] cursor-pointer flex items-center gap-2 text-[color:var(--text-primary)] text-[18px] font-bold p-0 mb-2" onClick={toggle}>
          {title}
          {expanded ? <ChevronUp size={18} color="var(--text-muted)" /> : <ChevronDown size={18} color="var(--text-muted)" />}
        </button>
        
        <div>
          {children}
        </div>
      </div>

      {canEdit && onAdd && (
        <button className="flex items-center gap-1.5 py-2 px-4 mt-1 rounded-lg [background:transparent] font-semibold text-[14px] cursor-pointer [transition:background_0.2s]" onClick={onAdd} style={{ border: `1px solid ${color}`, color: color }}>
          <Plus size={16} /> Add
        </button>
      )}
    </div>
  </div>
);

const MemberDetailView: React.FC<{
  assignment: any; role: string; onBack: () => void;
}> = ({ assignment, role, onBack }) => {
  const dispatch = useAppDispatch();
  const { workoutPlans, dietPlans, measurements, loading } = useAppSelector(s => s.pt);
  const memberId = assignment.memberId?._id || assignment.memberId;
  const memberName = assignment.memberId?.fullName || "Member";
  const trainerName = assignment.trainerId?.fullName || "Trainer";

  const [date, setDate] = useState(TODAY);
  const [showWorkoutForm, setShowWorkoutForm] = useState(false);
  const [showDietForm, setShowDietForm] = useState(false);
  const [showMeasurementForm, setShowMeasurementForm] = useState(false);
  const [expandWorkout, setExpandWorkout] = useState(true);
  const [expandDiet, setExpandDiet] = useState(true);
  const [expandMeasure, setExpandMeasure] = useState(true);

  useEffect(() => {
    dispatch(clearMemberPtData());
    dispatch(fetchPtWorkoutPlansAction(memberId, date));
    dispatch(fetchPtDietPlansAction(memberId, date));
    dispatch(fetchPtMeasurementsAction(memberId, date));
  }, [memberId, date]);

  const canEdit = role === "admin" || role === "gymmanager" || role === "trainer";

  return (
    <div className="page-container">
      {/* Header */}
      <div className="mb-6">
        <button className="[background:none] [border:none] cursor-pointer pt-0 pr-0 pb-4 pl-0 inline-flex items-center gap-1 text-[color:var(--text-muted)] font-semibold text-[14px]" onClick={onBack}>
          <ChevronLeft size={16} /> Back
        </button>
        <div>
          <h2 className="m-0 text-[24px] font-extrabold">{memberName}</h2>
          <p className="mt-1 mr-0 mb-0 ml-0 text-[14px] text-[color:var(--text-muted)]">
            PT: <strong className="text-[color:var(--text-primary)]">{trainerName}</strong>
            &nbsp;· Assigned by: {assignment.assignedBy?.fullName || "—"}
          </p>
        </div>
      </div>

      {/* Date Picker */}
      <div className="flex items-center gap-2.5 mb-6 flex-wrap">
        <div className="flex items-center gap-2 py-2 px-3.5 [background:var(--bg-hover)] rounded-[10px] [border:1.5px_solid_var(--border-color)] cursor-pointer" 
          onClick={() => {
            try {
              (document.getElementById('web-date-input-panel') as HTMLInputElement)?.showPicker?.();
            } catch (e) {}
          }}
        >
          <Calendar size={16} color="var(--text-muted)" />
          <input className="[border:none] [background:none] text-[color:var(--text-primary)] text-[14px] font-semibold cursor-pointer" 
            id="web-date-input-panel"
            type="date" 
            value={date} 
            onChange={e => setDate(e.target.value)} 
          />
        </div>
        {loading && <Loader size={18} className="spin" color="var(--text-muted)" />}
      </div>

      {/* Workout Plans */}
      <CardSection canEdit={canEdit} icon={<Dumbbell />} title="Workout Plan" color="#6366f1" expanded={expandWorkout} toggle={() => setExpandWorkout((p: boolean) => !p)} onAdd={() => setShowWorkoutForm(true)}>
        {workoutPlans.length === 0
          ? <p className="text-[color:var(--text-muted)] text-[14px] m-0">No workout plan for {date}.</p>
          : expandWorkout ? workoutPlans.map((plan: any) => (
            <div className="[background:var(--bg-hover)] rounded-[10px] p-3.5 mb-2.5" key={plan._id}>
                <div className="flex justify-between mb-2.5">
                  <span className="text-[13px] text-[color:var(--text-muted)]">Created by {plan.trainerId?.fullName || trainerName || "—"}</span>
                  {canEdit && (
                    <button className="[background:none] [border:none] cursor-pointer text-[#f87171]" onClick={() => dispatch(deletePtWorkoutPlanAction(plan._id))}><Trash2 size={15} /></button>
                  )}
                </div>
                <table className="w-full [border-collapse:collapse] text-[13px]">
                  <thead>
                    <tr className="text-[color:var(--text-muted)]">
                      <th className="text-left pb-1.5 font-semibold">Exercise</th>
                      <th className="text-center pb-1.5 font-semibold">Sets</th>
                      <th className="text-center pb-1.5 font-semibold">Reps</th>
                      <th className="text-center pb-1.5 font-semibold">Weight</th>
                    </tr>
                  </thead>
                  <tbody>
                    {plan.exercises?.map((ex: any, i: number) => (
                      <tr className="[border-top:1px_solid_var(--border-color)]" key={i}>
                        <td className="py-1.5 px-0">{ex.name}</td>
                        <td className="text-center py-1.5 px-0">{ex.sets}</td>
                        <td className="text-center py-1.5 px-0">{ex.reps}</td>
                        <td className="text-center py-1.5 px-0">{ex.weight || "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {plan.generalNotes && <p className="mt-2.5 mr-0 mb-0 ml-0 text-[12px] text-[color:var(--text-muted)] italic">Note: {plan.generalNotes}</p>}
              </div>
            )) : null}
      </CardSection>

      {/* Diet Plans */}
      <CardSection canEdit={canEdit} icon={<Salad />} title="Diet Plan" color="#22c55e" expanded={expandDiet} toggle={() => setExpandDiet((p: boolean) => !p)} onAdd={() => setShowDietForm(true)}>
        {dietPlans.length === 0
          ? <p className="text-[color:var(--text-muted)] text-[14px] m-0">No diet plan for {date}.</p>
          : expandDiet ? dietPlans.map((plan: any) => (
            <div className="[background:var(--bg-hover)] rounded-[10px] p-3.5 mb-2.5" key={plan._id}>
                <div className="flex justify-between mb-2.5">
                  <span className="text-[13px] text-[color:var(--text-muted)]">By {plan.trainerId?.fullName || trainerName || "—"}{plan.waterIntake ? ` · 💧 ${plan.waterIntake}L water` : ""}</span>
                  {canEdit && (
                    <button className="[background:none] [border:none] cursor-pointer text-[#f87171]" onClick={() => dispatch(deletePtDietPlanAction(plan._id))}><Trash2 size={15} /></button>
                  )}
                </div>
                {plan.meals?.map((meal: any, i: number) => (
                  <div className="flex gap-2.5 py-2 px-0 flex-wrap" key={i} style={{ borderTop: i === 0 ? "none" : "1px solid var(--border-color)" }}>
                    <span className="min-w-[120px] font-semibold text-[13px] text-[#22c55e]">{meal.mealType}</span>
                    <span className="flex-1 text-[13px]">{meal.foodItems}</span>
                    {meal.calories && <span className="text-[12px] text-[color:var(--text-muted)] whitespace-nowrap">{meal.calories} kcal</span>}
                  </div>
                ))}
                {plan.generalNotes && <p className="mt-2.5 mr-0 mb-0 ml-0 text-[12px] text-[color:var(--text-muted)] italic">Note: {plan.generalNotes}</p>}
              </div>
            )) : null}
      </CardSection>

      {/* Measurements */}
      <CardSection canEdit={canEdit} icon={<Ruler />} title="Measurements" color="#f59e0b" expanded={expandMeasure} toggle={() => setExpandMeasure((p: boolean) => !p)} onAdd={() => setShowMeasurementForm(true)}>
        {measurements.length === 0
          ? <p className="text-[color:var(--text-muted)] text-[14px] m-0">No measurements for {date}.</p>
          : expandMeasure ? measurements.map((m: any) => (
            <div className="[background:var(--bg-hover)] rounded-[10px] p-3.5 mb-2.5" key={m._id}>
                <div className="flex justify-between mb-2.5">
                  <span className="text-[13px] text-[color:var(--text-muted)]">By {m.trainerId?.fullName || trainerName || "—"}</span>
                  {canEdit && (
                    <button className="[background:none] [border:none] cursor-pointer text-[#f87171]" onClick={() => dispatch(deletePtMeasurementAction(m._id))}><Trash2 size={15} /></button>
                  )}
                </div>
                <div className="grid [grid-template-columns:repeat(auto-fill,minmax(130px,1fr))] gap-2">
                  {[
                    ["Weight", m.weight, "kg"], ["Height", m.height, "cm"], ["Chest", m.chest, "cm"],
                    ["Waist", m.waist, "cm"], ["Hips", m.hips, "cm"], ["Arms", m.arms, "cm"],
                    ["Thighs", m.thighs, "cm"], ["Shoulders", m.shoulders, "cm"],
                    ["Body Fat", m.bodyFat, "%"], ["BMI", m.bmi, ""]
                  ].filter(([, val]) => val != null).map(([label, val, unit]) => (
                    <div className="[background:var(--bg-card)] rounded-lg py-2 px-3" key={String(label)}>
                      <p className="m-0 text-[11px] text-[color:var(--text-muted)]">{label}</p>
                      <p className="m-0 text-[16px] font-bold">{val}<span className="text-[11px] text-[color:var(--text-muted)] ml-0.5">{unit}</span></p>
                    </div>
                  ))}
                </div>
                {m.notes && <p className="mt-2.5 mr-0 mb-0 ml-0 text-[12px] text-[color:var(--text-muted)] italic">Note: {m.notes}</p>}
              </div>
            )) : null}
      </CardSection>

      {/* Modals */}
      {showWorkoutForm && <WorkoutPlanForm memberId={memberId} date={date} onSave={data => dispatch(createPtWorkoutPlanAction(data)) as any} onClose={() => setShowWorkoutForm(false)} />}
      {showDietForm && <DietPlanForm memberId={memberId} date={date} onSave={data => dispatch(createPtDietPlanAction(data)) as any} onClose={() => setShowDietForm(false)} />}
      {showMeasurementForm && <MeasurementForm memberId={memberId} date={date} onSave={data => dispatch(createPtMeasurementAction(data)) as any} onClose={() => setShowMeasurementForm(false)} />}
    </div>
  );
};

// ─── MAIN PANEL ────────────────────────────────────────────────────────────
const PtManagementPanel: React.FC<Props> = ({ role, userId }) => {
  const dispatch = useAppDispatch();
  const { assignments, myMembers, loading } = useAppSelector(s => s.pt);
  const { members } = useAppSelector(s => s.member);

  const [selectedAssignment, setSelectedAssignment] = useState<any>(null);
  const [selectedMemberForAssign, setSelectedMemberForAssign] = useState<any>(null);
  const [memberWarningPtName, setMemberWarningPtName] = useState<{member: any, ptName: string} | null>(null);
  const [memberSearch, setMemberSearch] = useState("");
  const [viewTab, setViewTab] = useState<"all" | "assigned">("assigned");

  const isTrainer = role === "trainer";

  useEffect(() => {
    if (isTrainer) {
      dispatch(fetchMyPtMembersAction());
    } else {
      dispatch(fetchAllPtAssignmentsAction());
    }
  }, [role]);

  // List to show depends on role
  const assignmentList = isTrainer ? myMembers : assignments;

  const filteredMembers = members.filter((m: any) =>
    (m.name || m.fullName || "").toLowerCase().includes(memberSearch.toLowerCase()) ||
    (m.email || "").toLowerCase().includes(memberSearch.toLowerCase())
  );

  const getMemberCurrentPt = (memberId: string) => {
    const a = assignments.find((a: any) => (a.memberId?._id || a.memberId) === memberId && a.isActive);
    return a ? (a.trainerId?.fullName || "—") : null;
  };

  // If a member detail is selected, show detail view
  if (selectedAssignment) {
    return <MemberDetailView assignment={selectedAssignment} role={role} onBack={() => setSelectedAssignment(null)} />;
  }

  return (
    <div className="page-container">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h2 className="page-title">PT Management</h2>
          <p className="page-subtitle">
            {assignmentList.filter((a: any) => a.isActive).length} {isTrainer ? "members under your training" : "active PT assignments"}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-3 mb-6">
        {[
          ["assigned", isTrainer ? "My Members" : "Active Assignments", <Users size={16} />],
          ["all", "All Members", <Users size={16} />]
        ].map(([key, label, icon]) => (
          <button className="flex items-center gap-2 py-2 px-4 rounded-lg cursor-pointer font-semibold text-[14px] [background:transparent] [transition:all_0.2s]" key={key as string} onClick={() => setViewTab(key as any)}
            style={{ border: viewTab === key ? "1px solid color-mix(in srgb, #6366f1 28%, transparent)" : "1px solid var(--border-color)", color: viewTab === key ? "#6366f1" : "var(--text-muted)" }}>
            {icon}
            {label as string}
          </button>
        ))}
      </div>

      {/* ── Active Assignments / My Members tab ─────────────────────────────────────────────── */}
      {viewTab === "assigned" && (
        <div className="flex flex-col gap-2.5">
          {loading && <div className="text-center p-10"><Loader size={28} className="spin" /></div>}
          {!loading && assignmentList.filter((a: any) => a.isActive !== false).length === 0 && (
            <div className="text-center p-15 text-[color:var(--text-muted)]">
              <Users size={48} style={{ marginBottom: 12, opacity: 0.4 }} />
              <p className="text-[16px]">{isTrainer ? "No members assigned to you yet." : "No active PT assignments."}</p>
              <p className="text-[13px]">Go to "All Members" tab to assign PTs.</p>
            </div>
          )}
          {assignmentList.filter((a: any) => a.isActive !== false).map((assignment: any) => {
            const member = assignment.memberId;
            const trainer = assignment.trainerId;
            return (
              <div className="[background:var(--bg-card)] rounded-xl py-4 px-5 [border:1px_solid_var(--border-color)] flex items-center gap-4 cursor-pointer [transition:all_0.15s] flex-wrap"
                key={assignment._id}
                onClick={() => setSelectedAssignment(assignment)}
                onMouseEnter={e => (e.currentTarget.style.borderColor = "#6366f1")}
                onMouseLeave={e => (e.currentTarget.style.borderColor = "var(--border-color)")}
              >
                <div className="w-[48px] h-[48px] rounded-[50%] [background:#6366f1] flex items-center justify-center text-[#fff] font-bold text-[16px] shrink-0">
                  {(member?.fullName || "?").slice(0, 2).toUpperCase()}
                </div>
                
                <div className="flex-1 min-w-[200px]">
                  <p className="m-0 font-bold text-[16px]">{member?.fullName || "—"}</p>
                  <p className="mt-1 mr-0 mb-0 ml-0 text-[13px] text-[color:var(--text-muted)] flex items-center gap-1.5">
                     <Mail size={14} /> {member?.email || "—"}
                  </p>
                </div>

                {!isTrainer && (
                  <>
                    <div className="w-[1px] h-[40px] [background:var(--border-color)] my-0 mx-4"></div>
                    <div className="flex-1 min-w-[150px]">
                      <p className="m-0 text-[12px] text-[color:var(--text-muted)] mb-1">Trainer</p>
                      <p className="m-0 text-[14px] font-bold text-[color:var(--text-primary)]">{trainer?.fullName || "—"}</p>
                    </div>
                  </>
                )}

                <div className="shrink-0 flex gap-3 items-center">
                  <button className="py-2 px-4 rounded-lg [background:color-mix(in_srgb,#3b82f6_8%,transparent)] text-[#6366f1] [border:1px_solid_color-mix(in_srgb,#3b82f6_14%,transparent)] text-[13px] font-semibold flex items-center gap-1.5 cursor-pointer">
                    <Eye size={16} /> View Details
                  </button>
                  <button className="p-2 rounded-lg [border:1px_solid_color-mix(in_srgb,#ef4444_28%,transparent)] [background:none] text-[#f87171] cursor-pointer flex items-center"
                    onClick={e => { e.stopPropagation(); dispatch(removePtAssignmentAction(assignment._id)); }}>
                    <UserMinus size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── All Members tab ──────────────────────────────────────────── */}
      {viewTab === "all" && (
        <div>
          <input className="w-full py-2.5 px-4 rounded-xl [border:1.5px_solid_var(--border-color)] [background:var(--bg-card)] text-[color:var(--text-primary)] text-[14px] box-border mb-4"
            placeholder="Search members..."
            value={memberSearch}
            onChange={e => setMemberSearch(e.target.value)}
          />
          <div className="flex flex-col gap-2.5">
            {filteredMembers.map((member: any) => {
              const currentPt = getMemberCurrentPt(member._id || member.id);
              // Check if the current logged-in user is the PT for this member
              const isMine = assignmentList.some(a => 
                a.isActive && 
                (a.memberId?._id || a.memberId) === (member._id || member.id) && 
                (a.trainerId?._id || a.trainerId) === userId
              );
              
              return (
                <div className="[background:var(--bg-card)] rounded-[14px] py-3.5 px-4.5 [border:1.5px_solid_var(--border-color)] flex items-center gap-3.5 flex-wrap" key={member._id || member.id}>
                  <div className="w-[40px] h-[40px] rounded-[50%] [background:linear-gradient(135deg,#6366f1,#8b5cf6)] flex items-center justify-center text-[#fff] font-bold text-[15px] shrink-0">
                    {(member.name || member.fullName || "?").slice(0, 2).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-[120px]">
                    <p className="m-0 font-bold text-[14px]">{member.name || member.fullName}</p>
                    <p className="m-0 text-[12px] text-[color:var(--text-muted)]">{member.email}</p>
                  </div>
                  <div className="shrink-0">
                    {currentPt
                      ? <span className="text-[13px] font-semibold flex items-center gap-1" style={{ color: isMine ? "#22c55e" : "var(--text-muted)" }}><UserCheck size={14} /> {isMine ? "Under you" : `PT: ${currentPt}`}</span>
                      : <span className="text-[13px] text-[color:var(--text-muted)]">No PT assigned</span>}
                  </div>
                  <div className="flex gap-2 shrink-0">
                    {!isMine && (
                      <button className="py-1.75 px-3.5 rounded-lg [border:none] [background:linear-gradient(135deg,#6366f1,#8b5cf6)] text-[#fff] font-semibold text-[13px] cursor-pointer flex items-center gap-1.5"
                        onClick={() => {
                          if (currentPt) {
                            setMemberWarningPtName({ member, ptName: currentPt });
                          } else {
                            setSelectedMemberForAssign(member);
                          }
                        }}>
                        <UserCheck size={14} /> Assign to Me
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
            {filteredMembers.length === 0 && <p className="text-[color:var(--text-muted)] text-center p-8">No members found.</p>}
          </div>
        </div>
      )}

      {/* Confirmation Modal — shown when a member's "Assign to Me" is clicked */}
      {selectedMemberForAssign && (
        <ConfirmSelfAssignModal
          member={selectedMemberForAssign}
          onClose={() => setSelectedMemberForAssign(null)}
          onConfirm={async () => {
            await dispatch(assignPtAction(selectedMemberForAssign._id || selectedMemberForAssign.id, ""));
          }}
        />
      )}

      {/* Warning Modal — shown when trying to assign an already assigned member */}
      {memberWarningPtName && (
        <Overlay onClose={() => setMemberWarningPtName(null)}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="m-0 text-[17px] font-bold text-[#ef4444] flex items-center gap-2">
              Already Assigned
            </h3>
            <button className="[background:none] [border:none] cursor-pointer text-[color:var(--text-muted)]" onClick={() => setMemberWarningPtName(null)}><X size={20} /></button>
          </div>
          <div className="p-4 [background:rgba(239,68,68,0.08)] rounded-xl [border:1.5px_solid_rgba(239,68,68,0.2)] mb-6">
            <p className="m-0 text-[15px] text-[color:var(--text-primary)] leading-[1.5]">
              <strong>{memberWarningPtName.member.name || memberWarningPtName.member.fullName}</strong> is already assigned to trainer <strong>{memberWarningPtName.ptName}</strong>. 
              <br/><br/>
              Please remove the existing assignment from the "Active Assignments" tab first before assigning them to yourself.
            </p>
          </div>
          <div className="flex justify-end">
            <button className="py-2.5 px-6 rounded-[10px] [border:none] [background:#ef4444] text-[#fff] font-semibold text-[14px] cursor-pointer" onClick={() => setMemberWarningPtName(null)}>
              Understood
            </button>
          </div>
        </Overlay>
      )}
    </div>
  );
};

export default PtManagementPanel;

