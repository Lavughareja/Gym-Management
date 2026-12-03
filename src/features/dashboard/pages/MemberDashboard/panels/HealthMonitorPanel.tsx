import { ClipboardList } from "lucide-react";
import BMICalculator from "@/features/health/components/BMICalculator/BMICalculator";
import CaloriesCalculator from "@/features/health/components/CaloriesCalculator/CaloriesCalculator";
import WaterReminder from "@/features/health/components/WaterReminder/WaterReminder";
import { useMemberDashboardContext } from "../MemberDashboardContext";

export function HealthMonitorPanel() {
  const {
    healthMonitorSection,
  } = useMemberDashboardContext();
  return (
    <div className="page-container py-4 px-6 max-w-[1200px] my-0 mx-auto">
      <header className="page-header mb-6">
        <div className="flex items-center gap-3">
          <div className="[background:var(--bg-card)] p-2.5 rounded-xl [border:1px_solid_var(--border-color)]">
            <ClipboardList size={24} className="text-[color:var(--primary)]" />
          </div>
          <div>
            <h2 className="page-title mb-0.5 text-[1.4rem] font-extrabold">Health Monitor</h2>
            <p className="page-subtitle text-[0.85rem] m-0">
              {healthMonitorSection === "bmi" && "Track your Body Mass Index."}
              {healthMonitorSection === "calories" && "Monitor your calorie intake and burn."}
              {healthMonitorSection === "water" && "Stay hydrated with water reminders."}
              {healthMonitorSection === "health_kit" && "Connect with your Health Kit."}
            </p>
          </div>
        </div>
      </header>

      {healthMonitorSection === "bmi" ? <BMICalculator /> : healthMonitorSection === "calories" ? <CaloriesCalculator /> : healthMonitorSection === "water" ? <WaterReminder /> : <div className="gym-card p-8 text-center min-h-[300px] flex items-center justify-center">
          <div>
            <ClipboardList size={48} className="text-[color:var(--border-color)] mt-0 mr-auto mb-4 ml-auto" />
            <h3 className="text-[1.2rem] font-bold mb-2">
              {healthMonitorSection === "health_kit" && "Health Kit Integration Coming Soon"}
            </h3>
            <p className="text-[color:var(--text-muted)]">This feature is currently under development.</p>
          </div>
        </div>}
    </div>
  );
}
