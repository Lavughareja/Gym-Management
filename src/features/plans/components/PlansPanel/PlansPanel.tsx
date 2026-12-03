import React, { useState } from "react";
import { Plus, X, Loader } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { createPlanAction, deletePlanAction } from "@/features/plans/planActions";

interface Props {
  gymName: string;
}

const overlayStyle: React.CSSProperties = {
  position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
  backgroundColor: "rgba(0,0,0,0.5)", zIndex: 1000,
  display: "flex", alignItems: "center", justifyContent: "center", padding: 20
};

const PlansPanel: React.FC<Props> = ({ gymName }) => {
  const dispatch = useAppDispatch();
  const { plans, loading } = useAppSelector((state) => state.plan);
  const { user } = useAppSelector((state) => state.auth);
  
  const role = (user?.role as string)?.toLowerCase() || '';
  const canEdit = role === 'admin' || role === 'owner';

  const [showAddPlan, setShowAddPlan] = useState(false);
  const [newPlan, setNewPlan] = useState({ name: "", level: "", basePrice: "", durationMonths: "1", features: "" });
  const [addingPlan, setAddingPlan] = useState(false);

  const handleCreatePlan = async () => {
    if (!newPlan.name || !newPlan.level || !newPlan.basePrice) return;
    setAddingPlan(true);
    const success = await dispatch(createPlanAction({
      name: newPlan.name,
      level: newPlan.level,
      basePrice: Number(newPlan.basePrice),
      durationMonths: Number(newPlan.durationMonths) || 1,
      features: newPlan.features.split(',').map(f => f.trim()).filter(f => f)
    }));
    setAddingPlan(false);
    if (success) {
      setShowAddPlan(false);
      setNewPlan({ name: "", level: "", basePrice: "", durationMonths: "1", features: "" });
    }
  };

  return (
    <div className="page-container">
      <div className="flex justify-between items-center mb-6 flex-wrap gap-3">
        <div>
          <h2 className="page-title">Membership Plans</h2>
          <p className="page-subtitle">Plans currently active at {gymName}.</p>
        </div>
        {canEdit && (
          <button className="btn-blue" onClick={() => setShowAddPlan(true)}>
            <Plus size={16} /> Add Plan
          </button>
        )}
      </div>

      {showAddPlan && (
        <div style={overlayStyle}>
          <div className="gym-card max-w-[440px] w-full p-8">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-[1.1rem] font-bold">Add New Plan</h3>
              <button className="[background:none] [border:none] cursor-pointer text-[color:var(--text-muted)]" onClick={() => setShowAddPlan(false)}><X size={20} /></button>
            </div>
            <div className="flex flex-col gap-3.5">
              <div>
                <label className="form-label">Plan Name</label>
                <input type="text" value={newPlan.name} onChange={e => setNewPlan({ ...newPlan, name: e.target.value })} placeholder="e.g. Gold Plan" className="form-input" />
              </div>
              <div className="flex gap-2.5">
                <div className="flex-1">
                  <label className="form-label">Level</label>
                  <input type="text" value={newPlan.level} onChange={e => setNewPlan({ ...newPlan, level: e.target.value })} placeholder="e.g. Advanced" className="form-input" />
                </div>
                <div className="flex-1">
                  <label className="form-label">Base Price</label>
                  <input type="number" value={newPlan.basePrice} onChange={e => setNewPlan({ ...newPlan, basePrice: e.target.value })} placeholder="e.g. 1999" className="form-input" />
                </div>
                <div className="flex-1">
                  <label className="form-label">Duration</label>
                  <select value={newPlan.durationMonths} onChange={e => setNewPlan({ ...newPlan, durationMonths: e.target.value })} className="form-input">
                    <option value="1">1 Month</option>
                    <option value="3">3 Months</option>
                    <option value="6">6 Months</option>
                    <option value="12">12 Months</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="form-label">Features (comma separated)</label>
                <textarea
                  value={newPlan.features}
                  onChange={e => setNewPlan({ ...newPlan, features: e.target.value })}
                  placeholder="BMI Report, Personal Trainer..."
                  className="form-input [resize:vertical] [font-family:inherit]"
                  rows={3}
                />
              </div>
              <div className="flex gap-2.5 mt-2">
                <button className="btn-blue flex-1 justify-center"
                  disabled={addingPlan}
                  onClick={handleCreatePlan}>
                  {addingPlan ? <Loader size={16} style={{ animation: "spin 1s linear infinite" }} /> : "Create Plan"}
                </button>
                <button className="btn-blue-outline flex-1 justify-center" onClick={() => setShowAddPlan(false)}>Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {loading ? (
        <div className="text-center p-10"><Loader size={32} style={{ animation: "spin 1s linear infinite", color: "var(--primary)" }} /></div>
      ) : plans.length === 0 ? (
        <p className="text-[color:var(--text-muted)]">No plans created yet. Add one to get started!</p>
      ) : (
        <div className="pricing-grid">
          {plans.map((p: any) => (
            <div key={p._id || p.id} className="gym-card pricing-card [border-top:3px_solid_var(--primary)]">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="plan-name">{p.name}</h3>
                  <p className="text-[0.75rem] text-[color:var(--text-muted)]">Level: {p.level}</p>
                </div>
                {canEdit && (
                  <button className="[background:none] [border:none] text-[color:var(--danger)] cursor-pointer" onClick={() => {
                    if (window.confirm("Delete this plan?")) {
                      dispatch(deletePlanAction(p._id || p.id));
                    }
                  }}>
                    <X size={16} />
                  </button>
                )}
              </div>
              <div className="plan-price-wrapper">
                <span className="plan-price text-[color:var(--primary)]">₹{p.basePrice}</span>
                <span className="plan-period">/ {p.durationMonths} month(s)</span>
              </div>
              <ul className="pl-5 text-[0.875rem] text-[color:var(--text-secondary)] mt-2.5">
                {p.features?.map((f: string, i: number) => <li key={i}>{f}</li>)}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PlansPanel;
