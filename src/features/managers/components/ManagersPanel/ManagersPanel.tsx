import React, { useState } from "react";
import { Plus, X, UserCog, Loader } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { inviteManagerAction, resendManagerInviteAction, deleteManagerAction } from "@/features/managers/managerActions";

interface Props {
  role: string;
}

const overlayStyle: React.CSSProperties = {
  position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
  backgroundColor: "rgba(0,0,0,0.5)", zIndex: 1000,
  display: "flex", alignItems: "center", justifyContent: "center", padding: 20
};

const ManagersPanel: React.FC<Props> = ({ role }) => {
  const dispatch = useAppDispatch();
  const { managers, loading } = useAppSelector((state) => state.manager);

  const [showAddManager, setShowAddManager] = useState(false);
  const [newManager, setNewManager] = useState({ fullName: "", email: "", mobileNo: "", canAddMember: false, dateOfBirth: "" });
  const [inviteLoading, setInviteLoading] = useState(false);

  const handleInviteManager = async () => {
    if (!newManager.fullName || !newManager.email || !newManager.mobileNo) return;
    setInviteLoading(true);
    const success = await dispatch(inviteManagerAction(newManager));
    setInviteLoading(false);
    if (success) {
      setShowAddManager(false);
      setNewManager({ fullName: "", email: "", mobileNo: "", canAddMember: false, dateOfBirth: "" });
    }
  };

  return (
    <div className="page-container">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h2 className="page-title">Managers</h2>
          <p className="page-subtitle">Manage your gym branch managers and their access.</p>
        </div>
        <button className="btn-blue" onClick={() => setShowAddManager(true)}>
          <Plus size={16} /> Invite Manager
        </button>
      </div>

      {showAddManager && (
        <div style={overlayStyle}>
          <div className="gym-card max-w-[440px] w-full p-8">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-[1.1rem] font-bold">Invite New Manager</h3>
              <button className="[background:none] [border:none] cursor-pointer text-[color:var(--text-muted)]" onClick={() => setShowAddManager(false)}><X size={20} /></button>
            </div>
            <div className="flex flex-col gap-3.5">
              <div>
                <label className="form-label">Full Name</label>
                <input type="text" value={newManager.fullName} onChange={e => setNewManager({ ...newManager, fullName: e.target.value })} placeholder="John Doe" className="form-input" />
              </div>
              <div>
                <label className="form-label">Email Address</label>
                <input type="email" value={newManager.email} onChange={e => setNewManager({ ...newManager, email: e.target.value })} placeholder="john@example.com" className="form-input" />
              </div>
              <div>
                <label className="form-label">Mobile Number</label>
                <input type="tel" value={newManager.mobileNo} onChange={e => setNewManager({ ...newManager, mobileNo: e.target.value })} placeholder="1234567890" className="form-input" />
              </div>
              <div>
                <label className="form-label">Date of Birth</label>
                <input type="date" value={newManager.dateOfBirth} onChange={e => setNewManager({ ...newManager, dateOfBirth: e.target.value })} className="form-input" />
              </div>

              <div className="flex gap-2.5 mt-2">
                <button className="btn-blue flex-1 justify-center"
                  disabled={inviteLoading}
                  onClick={handleInviteManager}>
                  {inviteLoading ? <Loader size={16} style={{ animation: "spin 1s linear infinite" }} /> : "Send Invite"}
                </button>
                <button className="btn-blue-outline flex-1 justify-center" onClick={() => setShowAddManager(false)}>Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {loading ? (
        <div className="text-center p-10"><Loader size={32} style={{ animation: "spin 1s linear infinite", color: "var(--primary)" }} /></div>
      ) : managers.length === 0 ? (
        <div className="gym-card text-center py-15 px-8">
          <UserCog size={48} style={{ color: "var(--text-muted)", margin: "0 auto 16px" }} />
          <h3 className="text-[1.1rem] font-bold text-[color:var(--text-primary)] mb-2">No Managers Yet</h3>
          <p className="text-[color:var(--text-secondary)] text-[0.875rem] mb-6">Assign trusted staff as branch managers to help run operations.</p>
          <button className="btn-blue justify-center" onClick={() => setShowAddManager(true)}>
            <Plus size={16} /> Invite Manager
          </button>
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

                  <th className="py-3 px-4 text-left text-[0.75rem] font-bold text-[color:var(--text-muted)] uppercase tracking-[0.05em] whitespace-nowrap">Actions</th>
                </tr>
              </thead>
              <tbody>
                {managers.map((m: any) => (
                  <tr className="[border-bottom:1px_solid_var(--border-color)] [transition:background_0.1s]" key={m._id || m.id}
                    onMouseEnter={e => (e.currentTarget.style.background = "var(--bg-secondary)")}
                    onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>
                    <td className="py-3.5 px-4 font-semibold text-[0.875rem] text-[color:var(--text-primary)]">{m.fullName}</td>
                    <td className="py-3.5 px-4 text-[0.875rem] text-[color:var(--text-secondary)]">{m.email}</td>
                    <td className="py-3.5 px-4">
                      <span className={`checkin-status ${m.isActive || m.status === 'Active' ? "status-active" : "status-inactive"}`}>
                        {m.isActive || m.status === 'Active' ? "Active" : "Pending Setup"}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      {(!m.isActive && m.status !== 'Active') && (
                        <button className="btn-blue-outline text-[0.75rem] py-1 px-2"
                          onClick={() => dispatch(resendManagerInviteAction(m.email))}>
                          Resend Invite
                        </button>
                      )}
                      {(role === "admin" || role === "superadmin") && (
                        <button className="btn-blue-outline text-[0.75rem] py-1 px-2 [border-color:#ef4444] text-[#ef4444] ml-2"
                          onClick={() => {
                            if (window.confirm(`Are you sure you want to delete ${m.fullName}?`)) {
                              dispatch(deleteManagerAction(m._id || m.id));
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

export default ManagersPanel;
