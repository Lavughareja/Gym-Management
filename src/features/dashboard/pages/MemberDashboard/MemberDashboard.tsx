import React from "react";
import { Menu } from "lucide-react";
import { Navigate } from "react-router-dom";
import UserProfileModal from "@/components/UserProfileModal/UserProfileModal";
import PurchaseAICreditsModal from "@/features/payments/components/PurchaseAICreditsModal/PurchaseAICreditsModal";
import WorkoutLibraryPage from "@/features/workouts/components/WorkoutLibraryPage/WorkoutLibraryPage";
import EventsViewPanel from "@/features/announcements/components/EventsViewPanel/EventsViewPanel";
import MemberPlanInvoicesPanel from "@/features/payments/components/MemberPlanInvoicesPanel/MemberPlanInvoicesPanel";
import { useMemberDashboard } from "./useMemberDashboard";
import { MemberDashboardContext } from "./MemberDashboardContext";
import { OverviewPanel } from "./panels/OverviewPanel";
import { WorkoutsPanel } from "./panels/WorkoutsPanel";
import { ReportsPanel } from "./panels/ReportsPanel";
import { PlansPanel } from "./panels/PlansPanel";
import { ChallengesPanel } from "./panels/ChallengesPanel";
import { Sidebar } from "./panels/Sidebar";
import { DietPanel } from "./panels/DietPanel";
import { PersonalTrainerPanel } from "./panels/PersonalTrainerPanel";
import { HealthMonitorPanel } from "./panels/HealthMonitorPanel";

export const MemberDashboard: React.FC = () => {
  const dashboard = useMemberDashboard();
  const {
    activeTab,
    showChangePassword,
    userName,
    user,
    profile,
    setShowChangePassword,
    showAiModal,
    setShowAiModal,
    setProfile,
    setSidebarOpen,
    branding,
    gymName,
  } = dashboard;

  const panels: Record<string, React.ReactNode> = {
    overview: <OverviewPanel />,
    health_monitor: <HealthMonitorPanel />,
    workouts: <WorkoutsPanel />,
    reports: <ReportsPanel />,
    plans: <PlansPanel />,
    my_plan: <MemberPlanInvoicesPanel profile={profile} gymName={gymName} />,
    diet: <DietPanel />,
    library: <WorkoutLibraryPage />,
    pt: <PersonalTrainerPanel />,
    challenges: <ChallengesPanel />,
    events: <EventsViewPanel />
  };
  if (activeTab === "not_found") {
    return <Navigate to="/404" replace />;
  }
  return <MemberDashboardContext.Provider value={dashboard}>
    <div className="app-container">
      {showChangePassword && <UserProfileModal user={{
      fullName: userName,
      email: user?.email as string || profile?.email || "",
      role: "member"
    }} onClose={() => setShowChangePassword(false)} />}
      {showAiModal && <PurchaseAICreditsModal userEmail={user?.email as string || profile?.email || ""} onClose={() => setShowAiModal(false)} onSuccess={newTotalCredits => setProfile((prev: any) => ({
      ...prev,
      aiCredits: newTotalCredits
    }))} />}
      <Sidebar />

      <div className="main-content">
        {/* Mobile header */}
        <header className="mobile-header">
          <button className="menu-toggle-btn" onClick={() => setSidebarOpen(true)} aria-label="Open menu">
            <Menu size={28} color="var(--text-primary)" />
          </button>
          <div className="flex items-center gap-2">
            {branding.logoUrl ? <img src={branding.logoUrl} alt={branding.gymName} className="w-[32px] h-[32px] object-contain rounded-lg" /> : <img src="/gym_logo.png" alt="Logo" className="w-[32px] h-[32px] object-contain rounded-lg" />}
            <span className="brand-name text-[1rem]">{branding.gymName.toUpperCase()}</span>
          </div>
          <div className="w-[40px]" />
        </header>

        {/* Active panel */}
        {panels[activeTab]}
      </div>
    </div>
    </MemberDashboardContext.Provider>;
};
export default MemberDashboard;
