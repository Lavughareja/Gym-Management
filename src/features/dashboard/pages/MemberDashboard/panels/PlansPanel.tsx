import { Loader, CreditCard, CheckCircle2 } from "lucide-react";
import { showSnackbar } from "@/components/GlobalSnackbar/snackbarSlice";
import { useMemberDashboardContext } from "../MemberDashboardContext";

export function PlansPanel() {
  const {
    loadingPlans,
    plans,
    dispatch,
  } = useMemberDashboardContext();
  return (
    <div className="page-container">
      <header className="page-header">
        <h2 className="page-title">Available Gym Plans</h2>
        <p className="page-subtitle">Discover memberships crafted for your goals.</p>
      </header>

      {loadingPlans ? <div className="flex justify-center p-10">
          <Loader size={32} className="[animation:spin_1s_linear_infinite] text-[color:var(--primary)]" />
        </div> : plans.length === 0 ? <div className="gym-card text-center py-15 px-5">
          <CreditCard size={48} className="text-[color:var(--border-color)] mt-0 mr-auto mb-4 ml-auto" />
          <h3 className="text-[1.2rem] font-bold mb-2">No plans available</h3>
          <p className="text-[color:var(--text-muted)]">The gym owner hasn't created any plans yet.</p>
        </div> : <div className="grid [grid-template-columns:repeat(auto-fill,minmax(300px,1fr))] gap-6">
          {plans.map(p => <div key={p._id} className="gym-card flex flex-col p-0 overflow-hidden [border:1px_solid_var(--border-color)]">
              <div className="p-6 [background:var(--bg-secondary)] [border-bottom:1px_solid_var(--border-color)] text-center">
                <h3 className="text-[1.5rem] font-extrabold text-[color:var(--text-primary)] mb-2">{p.name}</h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-[2rem] font-extrabold text-[color:var(--primary)]">₹{p.basePrice}</span>
                  <span className="text-[color:var(--text-muted)] font-medium">/ {p.durationMonths} mo</span>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex-1">
                  <h4 className="text-[0.85rem] uppercase tracking-[0.5px] font-bold text-[color:var(--text-muted)] mb-4">Includes</h4>
                  <ul className="[list-style:none] p-0 m-0 flex flex-col gap-3">
                    {(Array.isArray(p.features) ? p.features.join(",").split(/[\n,]/) : (p.features || "").split(/[\n,]/)).filter((f: string) => f.trim() && !f.trim().toLowerCase().startsWith('features:')).map((f: string, i: number) => <li key={i} className="flex items-start gap-2.5 text-[0.95rem] text-[color:var(--text-primary)]">
                        <CheckCircle2 size={16} className="text-[#10b981] [flex-shrink:0px] mt-0.5" />
                        <span className="leading-[1.4]">{f.trim()}</span>
                      </li>)}
                  </ul>
                </div>
                <button className="btn-blue-outline w-full mt-6 justify-center" onClick={() => dispatch(showSnackbar({
            message: "Contact gym admin to enroll in this plan.",
            type: "info"
          }))}>
                  Inquire Now
                </button>
              </div>
            </div>)}
        </div>}
    </div>
  );
}
