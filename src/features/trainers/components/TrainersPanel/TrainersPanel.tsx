import React, { useState } from "react";
import { Plus, X, Dumbbell, Loader } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { inviteTrainerAction, resendTrainerInviteAction, deleteTrainerAction } from "@/features/trainers/trainerActions";

interface Props {
  role: string;
  showAddTrainer: boolean;
  setShowAddTrainer: (show: boolean) => void;
}

const overlayStyle: React.CSSProperties = {
  position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
  backgroundColor: "rgba(0,0,0,0.5)", zIndex: 1000,
  display: "flex", alignItems: "center", justifyContent: "center", padding: 20
};

const TrainersPanel: React.FC<Props> = ({ role, showAddTrainer, setShowAddTrainer }) => {
  const dispatch = useAppDispatch();
  const { trainers, loading } = useAppSelector((state) => state.trainer);

  const [newTrainer, setNewTrainer] = useState({ fullName: "", email: "", mobileNo: "", canAddMember: false, dateOfBirth: "" });
  const [inviteTrainerLoading, setInviteTrainerLoading] = useState(false);

  const handleInviteTrainer = async () => {
    if (!newTrainer.fullName || !newTrainer.email || !newTrainer.mobileNo) return;
    setInviteTrainerLoading(true);
    const success = await dispatch(inviteTrainerAction(newTrainer));
    setInviteTrainerLoading(false);
    if (success) {
      setShowAddTrainer(false);
      setNewTrainer({ fullName: "", email: "", mobileNo: "", canAddMember: false, dateOfBirth: "" });
    }
  };

  return (
    <div className="page-container">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h2 className="page-title">Trainers</h2>
          <p className="page-subtitle">{trainers.length} trainers on your team</p>
        </div>
        {role !== "trainer" && (
          <button className="btn-blue" onClick={() => setShowAddTrainer(true)}>
            <Plus size={16} /> Add Trainer
          </button>
        )}
      </div>

      {showAddTrainer && (
        <div style={overlayStyle}>
          <div className="gym-card max-w-[440px] w-full p-8">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-[1.1rem] font-bold">Add New Trainer</h3>
              <button className="[background:none] [border:none] cursor-pointer text-[color:var(--text-muted)]" onClick={() => setShowAddTrainer(false)}><X size={20} /></button>
            </div>
            <div className="flex flex-col gap-3.5">
              <div>
                <label className="form-label">Full Name</label>
                <input type="text" value={newTrainer.fullName} onChange={e => setNewTrainer({ ...newTrainer, fullName: e.target.value })} placeholder="Trainer Name" className="form-input" />
              </div>
              <div>
                <label className="form-label">Email Address</label>
                <input type="email" value={newTrainer.email} onChange={e => setNewTrainer({ ...newTrainer, email: e.target.value })} placeholder="trainer@example.com" className="form-input" />
              </div>
              <div>
                <label className="form-label">Mobile Number</label>
                <input type="tel" value={newTrainer.mobileNo} onChange={e => setNewTrainer({ ...newTrainer, mobileNo: e.target.value })} placeholder="1234567890" className="form-input" />
              </div>
              <div>
                <label className="form-label">Date of Birth</label>
                <input type="date" value={newTrainer.dateOfBirth} onChange={e => setNewTrainer({ ...newTrainer, dateOfBirth: e.target.value })} className="form-input" />
              </div>
              {/* <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 4, marginBottom: 8, padding: "8px 0" }}>
                <div>
                  <h4 style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--text-primary)" }}>Can Add Members</h4>
                  <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: 2 }}>Allow this trainer to register new members</p>
                </div>
                <div
                  onClick={() => setNewTrainer({ ...newTrainer, canAddMember: !newTrainer.canAddMember })}
                  style={{
                    width: 44, height: 24, borderRadius: 12, background: newTrainer.canAddMember ? "var(--primary)" : "var(--border)",
                    position: "relative", cursor: "pointer", transition: "all 0.3s ease"
                  }}
                >
                  <div style={{
                    width: 20, height: 20, background: "var(--bg-card)", borderRadius: "50%",
                    position: "absolute", top: 2, left: newTrainer.canAddMember ? 22 : 2,
                    transition: "all 0.3s ease", boxShadow: "0 2px 4px rgba(0,0,0,0.2)"
                  }} />
                </div>
              </div> */}
              <div className="flex gap-2.5 mt-2">
                <button className="btn-blue flex-1 justify-center"
                  disabled={inviteTrainerLoading}
                  onClick={handleInviteTrainer}>
                  {inviteTrainerLoading ? <Loader size={16} style={{ animation: "spin 1s linear infinite" }} /> : "Send Invite"}
                </button>
                <button className="btn-blue-outline flex-1 justify-center" onClick={() => setShowAddTrainer(false)}>Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {loading ? (
        <div className="text-center p-10"><Loader size={32} style={{ animation: "spin 1s linear infinite", color: "var(--primary)" }} /></div>
      ) : trainers.length === 0 ? (
        <div className="gym-card text-center py-15 px-8">
          <Dumbbell size={48} style={{ color: "var(--text-muted)", margin: "0 auto 16px" }} />
          <h3 className="text-[1.1rem] font-bold text-[color:var(--text-primary)] mb-2">No Trainers Yet</h3>
          <p className="text-[color:var(--text-secondary)] text-[0.875rem] mb-6">Add trainers to your team to start managing your members.</p>
          {role !== "trainer" && (
            <button className="btn-blue justify-center" onClick={() => setShowAddTrainer(true)}>
              <Plus size={16} /> Add Trainer
            </button>
          )}
        </div>
      ) : (
        <div className="gym-card p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full [border-collapse:collapse]">
              <thead>
                <tr className="[background:var(--bg-secondary)] [border-bottom:1px_solid_var(--border-color)]">
                  <th className="py-3 px-4 text-left text-[0.75rem] font-bold text-[color:var(--text-muted)] uppercase tracking-[0.05em] whitespace-nowrap">Name</th>
                  <th className="py-3 px-4 text-left text-[0.75rem] font-bold text-[color:var(--text-muted)] uppercase tracking-[0.05em] whitespace-nowrap">Email</th>
                  <th className="py-3 px-4 text-left text-[0.75rem] font-bold text-[color:var(--text-muted)] uppercase tracking-[0.05em] whitespace-nowrap">Status</th>
                  {/* {(role === "admin" || role === "superadmin" || role === "gymmanager") && (
                    <th style={{ padding: "12px 16px", textAlign: "left", fontSize: "0.75rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", whiteSpace: "nowrap" }}>Can Add Members</th>
                  )} */}
                  <th className="py-3 px-4 text-left text-[0.75rem] font-bold text-[color:var(--text-muted)] uppercase tracking-[0.05em] whitespace-nowrap">Actions</th>
                </tr>
              </thead>
              <tbody>
                {trainers.map((t: any) => (
                  <tr className="[border-bottom:1px_solid_var(--border-color)] [transition:background_0.1s]" key={t._id || t.id}
                    onMouseEnter={e => (e.currentTarget.style.background = "var(--bg-secondary)")}
                    onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>
                    <td className="py-3.5 px-4 font-semibold text-[0.875rem] text-[color:var(--text-primary)]">
                      <div className="flex items-center gap-3">
                        <div className="w-[32px] h-[32px] rounded-[50%] [background:rgba(245,158,11,0.1)] text-[#f59e0b] flex items-center justify-center text-[0.8rem] font-bold shrink-0">
                          {t.fullName?.slice(0, 2).toUpperCase() || t.name?.slice(0, 2).toUpperCase() || "??"}
                        </div>
                        {t.fullName || t.name}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-[0.875rem] text-[color:var(--text-secondary)]">{t.email}</td>
                    <td className="py-3.5 px-4">
                      <span className={`checkin-status ${t.isActive || t.status === 'Active' ? "status-active" : "status-inactive"}`}>
                        {t.isActive || t.status === 'Active' ? "Active" : "Pending Setup"}
                      </span>
                    </td>
                    {/* {(role === "admin" || role === "superadmin" || role === "gymmanager") && (
                      <td style={{ padding: "14px 16px" }}>
                        {(t.isActive || t.status === 'Active') && (
                          <label className="switch" style={{ transform: "scale(0.8)", margin: 0 }}>
                            <input
                              type="checkbox"
                              checked={!!t.canAddMember}
                              onChange={(e) => dispatch(updateTrainerPermissionAction(t._id || t.id, e.target.checked))}
                            />
                            <span className="slider" />
                          </label>
                        )}
                      </td>
                    )} */}
                    <td className="py-3.5 px-4">
                      {(!t.isActive && t.status !== 'Active') && (
                        <button className="btn-blue-outline text-[0.75rem] py-1 px-2"
                          onClick={() => dispatch(resendTrainerInviteAction(t.email))}>
                          Resend Invite
                        </button>
                      )}
                      {(role === "admin" || role === "superadmin" || role === "gymmanager") && (
                        <button className="btn-blue-outline text-[0.75rem] py-1 px-2 [border-color:#ef4444] text-[#ef4444] ml-2"
                          onClick={() => {
                            if (window.confirm(`Are you sure you want to delete ${t.fullName || t.name}?`)) {
                              dispatch(deleteTrainerAction(t._id || t.id));
                            }
                          }}>
                          Delete
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrainersPanel;
