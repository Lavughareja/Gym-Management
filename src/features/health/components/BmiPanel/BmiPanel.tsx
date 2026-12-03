import React, { useState, useEffect } from "react";
import { Search, X, Loader } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { fetchHealthDataAction, uploadBmiReportAction } from "@/features/health/healthActions";

const overlayStyle: React.CSSProperties = {
  position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
  backgroundColor: "rgba(0,0,0,0.5)", zIndex: 1000,
  display: "flex", alignItems: "center", justifyContent: "center", padding: 20
};

const BmiPanel: React.FC = () => {
  const dispatch = useAppDispatch();
  const { members, loading: isMembersLoading } = useAppSelector((state) => state.member);
  const { bmiPhotos, dietPlans, loading: isHealthLoading } = useAppSelector((state) => state.health);

  const [bmiMemberSearch, setBmiMemberSearch] = useState("");
  const [selectedBmiMember, setSelectedBmiMember] = useState<any>(null);
  const [selectedPhotoFile, setSelectedPhotoFile] = useState<File | null>(null);
  const selectedGoal = "Weight Loss";
  const [isUploadingBmi, setIsUploadingBmi] = useState(false);

  const filteredBmiMembers = members.filter((m: any) =>
    m.name.toLowerCase().includes(bmiMemberSearch.toLowerCase()) ||
    m.email?.toLowerCase().includes(bmiMemberSearch.toLowerCase()) ||
    m.mobileNo?.includes(bmiMemberSearch)
  );

  useEffect(() => {
    if (selectedBmiMember) {
      dispatch(fetchHealthDataAction(selectedBmiMember.id.toString()));
    }
  }, [selectedBmiMember, dispatch]);

  const handleUploadBmi = async () => {
    if (!selectedPhotoFile || !selectedBmiMember) return;
    setIsUploadingBmi(true);
    const formData = new FormData();
    formData.append("image", selectedPhotoFile);
    formData.append("memberId", selectedBmiMember.id.toString());
    formData.append("goal", selectedGoal);

    const success = await dispatch(uploadBmiReportAction(formData, selectedBmiMember.id.toString()));
    if (success) {
      setSelectedPhotoFile(null);
    }
    setIsUploadingBmi(false);
  };

  return (
    <div className="page-container">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h2 className="page-title">BMI & Diet Reports</h2>
          <p className="page-subtitle">Manage health reports and AI diet plans for your members</p>
        </div>
      </div>

      <div className="gym-card py-3 px-4 mb-5 flex items-center gap-2.5">
        <Search size={16} style={{ color: "var(--text-muted)", flexShrink: 0 }} />
        <input className="[border:none] [outline:none] [background:transparent] text-[0.9rem] text-[color:var(--text-primary)] w-full"
          value={bmiMemberSearch}
          onChange={e => setBmiMemberSearch(e.target.value)}
          placeholder="Search members by name, email, or phone…"
        />
      </div>

      {selectedBmiMember && (
        <div style={overlayStyle}>
          <div className="gym-card max-w-[600px] w-full p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-[1.1rem] font-bold">Health & Diet: {selectedBmiMember.name}</h3>
              <button className="[background:none] [border:none] cursor-pointer text-[color:var(--text-muted)]" onClick={() => setSelectedBmiMember(null)}><X size={20} /></button>
            </div>

            <div>
              {isHealthLoading ? (
                <div className="flex justify-center p-10"><Loader size={32} style={{ animation: "spin 1s linear infinite", color: "var(--primary)" }} /></div>
              ) : (
                <div className="flex flex-col gap-6">
                  <div className="[border:1px_dashed_var(--border-color)] p-4 rounded-lg">
                    <h4 className="text-[1rem] font-semibold mb-3">Upload New BMI Report</h4>
                    <div className="flex gap-3 items-center">
                      <input className="flex-1 text-[0.85rem]" type="file" accept="image/*" onChange={e => setSelectedPhotoFile(e.target.files?.[0] || null)} />
                      <button className="btn-blue py-1.5 px-3" disabled={isUploadingBmi || !selectedPhotoFile} onClick={handleUploadBmi}>
                        {isUploadingBmi ? <Loader size={16} style={{ animation: "spin 1s linear infinite" }} /> : "Upload"}
                      </button>
                    </div>
                  </div>

                  {bmiPhotos.length > 0 && (
                    <div>
                      <h4 className="text-[1rem] font-semibold mb-3">Latest BMI Report</h4>
                      <div className="flex gap-4 items-start flex-wrap">
                        <img className="w-[200px] h-auto rounded-lg [border:1px_solid_var(--border-color)]" src={bmiPhotos[0].reportImageUrl.startsWith("http") ? bmiPhotos[0].reportImageUrl : `http://localhost:5000${bmiPhotos[0].reportImageUrl}`} alt="BMI Report" />
                        <div className="flex-1 min-w-[200px]">
                          <p className="text-[0.85rem] text-[color:var(--text-secondary)] mb-2">Uploaded on: {new Date(bmiPhotos[0].createdAt).toLocaleDateString("en-GB", { day: "2-digit", month: "2-digit", year: "numeric" })}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {dietPlans.length > 0 && (
                    <div>
                      <h4 className="text-[1rem] font-semibold mb-3">Current Diet Plan</h4>
                      <div className="[background:var(--bg-secondary)] p-4 rounded-lg [border:1px_solid_var(--border-color)]">
                        <div className="flex gap-4 mb-4">
                          <div className="flex-1"><strong className="text-[color:var(--primary)]">Calories:</strong> {dietPlans[0].macros?.calories || "N/A"}</div>
                          <div className="flex-1"><strong className="text-[color:var(--primary)]">Protein:</strong> {dietPlans[0].macros?.protein || "N/A"}</div>
                          <div className="flex-1"><strong className="text-[color:var(--primary)]">Carbs:</strong> {dietPlans[0].macros?.carbs || "N/A"}</div>
                        </div>
                        <div className="text-[0.85rem] flex flex-col gap-2">
                          <div><strong className="text-[color:var(--primary)]">Breakfast:</strong> {dietPlans[0].breakfast || "N/A"}</div>
                          <div><strong className="text-[color:var(--primary)]">Lunch:</strong> {dietPlans[0].lunch || "N/A"}</div>
                          <div><strong className="text-[color:var(--primary)]">Dinner:</strong> {dietPlans[0].dinner || "N/A"}</div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
            <button className="btn-blue w-full justify-center mt-5" onClick={() => setSelectedBmiMember(null)}>Close</button>
          </div>
        </div>
      )}

      <div className="gym-card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full [border-collapse:collapse]">
            <thead>
              <tr className="[background:var(--bg-secondary)] [border-bottom:1px_solid_var(--border-color)]">
                <th className="py-3 px-4 text-left text-[0.75rem] font-bold text-[color:var(--text-muted)] uppercase tracking-[0.05em] whitespace-nowrap">Member</th>
                <th className="py-3 px-4 text-left text-[0.75rem] font-bold text-[color:var(--text-muted)] uppercase tracking-[0.05em] whitespace-nowrap">Plan</th>
                <th className="py-3 px-4 text-left text-[0.75rem] font-bold text-[color:var(--text-muted)] uppercase tracking-[0.05em] whitespace-nowrap">Status</th>
                <th className="py-3 px-4 text-left text-[0.75rem] font-bold text-[color:var(--text-muted)] uppercase tracking-[0.05em] whitespace-nowrap">Joined</th>
                <th className="py-3 px-4 text-right text-[0.75rem] font-bold text-[color:var(--text-muted)] uppercase tracking-[0.05em] whitespace-nowrap">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredBmiMembers.map((member: any) => (
                <tr className="[border-bottom:1px_solid_var(--border-color)]" key={member.id}>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="checkin-avatar [background:var(--primary-light)] text-[color:var(--primary)] text-[0.75rem] font-bold">
                        {member.avatar}
                      </div>
                      <div className="font-semibold text-[0.875rem] text-[color:var(--text-primary)]">
                        {member.name}
                        <div className="text-[0.75rem] text-[color:var(--text-muted)] font-normal">{member.email} | {member.mobileNo}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-[0.875rem] text-[color:var(--text-secondary)]">{member.plan}</td>
                  <td className="py-3.5 px-4">
                    {(() => {
                      let derivedStatus = member.status;
                      if (member.planEndDate) {
                        const today = new Date();
                        today.setHours(0,0,0,0);
                        const endDate = new Date(member.planEndDate);
                        derivedStatus = endDate >= today ? "Active" : "Inactive";
                      }
                      return (
                        <span className={`checkin-status ${derivedStatus === "Active" ? "status-active" : "status-inactive"}`}>{derivedStatus}</span>
                      );
                    })()}
                  </td>
                  <td className="py-3.5 px-4 text-[0.875rem] text-[color:var(--text-secondary)]">{member.joined}</td>
                  <td className="py-3.5 px-4 text-right">
                    <button className="btn-blue-outline text-[0.75rem] py-1 px-2.5" onClick={() => setSelectedBmiMember(member)}>Manage Health</button>
                  </td>
                </tr>
              ))}
              {filteredBmiMembers.length === 0 && !isMembersLoading && (
                <tr><td className="p-10 text-center text-[color:var(--text-muted)]" colSpan={5}>No members found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BmiPanel;
