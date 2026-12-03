import React, { useState, useEffect } from "react";
import { LogOut, Settings, Sun, Moon, Dumbbell, Users, ClipboardList, LayoutDashboard, UserCog, UserCheck, Menu, Megaphone, Target, UserPlus, HeartPulse, Wallet, CalendarCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useNavigate, useLocation, Navigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { useSelector } from "react-redux";
import type { RootState } from "@/app/store";
import { logoutAction } from "@/features/auth/authActions";
import { removeFcmToken } from "@/services/firebase";

// Dashboard Panels
import OverviewPanel from "@/features/dashboard/components/OverviewPanel/OverviewPanel";
import MembersPanel from "@/features/members/components/MembersPanel/MembersPanel";
import BmiPanel from "@/features/health/components/BmiPanel/BmiPanel";
import TrainersPanel from "@/features/trainers/components/TrainersPanel/TrainersPanel";
import ManagersPanel from "@/features/managers/components/ManagersPanel/ManagersPanel";
import PlansPanel from "@/features/plans/components/PlansPanel/PlansPanel";
import AttendancePanel from "@/features/attendance/components/AttendancePanel/AttendancePanel";
import SettingsPanel from "@/features/settings/components/SettingsPanel/SettingsPanel";
import PtManagementPanel from "@/features/pt/components/PtManagementPanel/PtManagementPanel";
import AnnouncementsPanel from "@/features/announcements/components/AnnouncementsPanel/AnnouncementsPanel";
import EventsViewPanel from "@/features/announcements/components/EventsViewPanel/EventsViewPanel";

// Actions
import { fetchMembersAction } from "@/features/members/memberActions";
import { fetchTrainersAction } from "@/features/trainers/trainerActions";
import { fetchManagersAction } from "@/features/managers/managerActions";
import { fetchPlansAction } from "@/features/plans/planActions";
import { updateUser } from "@/features/auth/authSlice";
import CrmPanel from "@/features/crm/components/CrmPanel/CrmPanel";
import TrialMembersPanel from "@/features/members/components/TrialMembersPanel/TrialMembersPanel.tsx";
import ExpenseTrackerPanel from "@/features/expenses/components/ExpenseTrackerPanel/ExpenseTrackerPanel";
import UserProfileModal from "@/components/UserProfileModal/UserProfileModal";
import TrialBanner from "@/components/TrialBanner/TrialBanner";

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// Route Map â€” maps URL segments to panel IDs
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const PANEL_ROUTE_MAP: Record<string, string> = {
  overview: "/dashboard/overview",
  crm: "/dashboard/crm",
  trial_members: "/dashboard/trial-members",
  members: "/dashboard/members",
  bmi: "/dashboard/bmi",
  trainers: "/dashboard/trainers",
  managers: "/dashboard/managers",
  pt: "/dashboard/pt",
  events: "/dashboard/announcements",
  plans: "/dashboard/plans",
  expenses: "/dashboard/expenses",
  attendance: "/dashboard/attendance",
  settings: "/dashboard/settings"
};

/** Derive the active panel id from the current pathname */
function getPanelFromPath(pathname: string): string {
  if (pathname === "/dashboard" || pathname === "/dashboard/") return "overview";
  const seg = pathname.replace("/dashboard/", "").replace("/dashboard", "");
  const found = Object.entries(PANEL_ROUTE_MAP).find(([, path]) => path === `/dashboard/${seg}` || path === pathname);
  return found ? found[0] : "not_found";
}

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// GymDashboard
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

interface GymDashboardProps {
  onLogout?: () => void;
}
const GymDashboard: React.FC<GymDashboardProps> = ({
  onLogout
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const {
    user
  } = useAppSelector(state => state.auth);
  const {
    branding
  } = useSelector((state: RootState) => state.whiteLabel);
  const localUserStr = localStorage.getItem("dashUser");
  const localUser = localUserStr ? JSON.parse(localUserStr) : null;
  const userObj = {
    name: (user as any)?.firstName || localUser?.firstName || (user as any)?.lastName || localUser?.lastName ? `${(user as any)?.firstName || localUser?.firstName || ''} ${(user as any)?.lastName || localUser?.lastName || ''}`.trim() : (user as any)?.fullName || localUser?.ownerName || localUser?.fullName,
    fullName: (user as any)?.fullName || localUser?.fullName || localUser?.ownerName,
    firstName: (user as any)?.firstName || localUser?.firstName,
    lastName: (user as any)?.lastName || localUser?.lastName,
    email: (user as any)?.email || localUser?.email,
    profilePicture: (user as any)?.profilePicture || localUser?.profilePicture,
    role: (user as any)?.role || localUser?.role,
    canAddMember: (user as any)?.canAddMember || localUser?.canAddMember,
    _id: (user as any)?._id || localUser?._id,
    gymId: (user as any)?.gymId || localUser?.gymId
  };

  // Derive active panel from URL â€” always in sync
  const activeTab = getPanelFromPath(location.pathname);
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem("theme") === "dark");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showAddMember, setShowAddMember] = useState(false);
  const [showAddTrainer, setShowAddTrainer] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);

  // Initial Fetch
  useEffect(() => {
    dispatch(fetchMembersAction());
    if (userObj?.role !== "trainer") {
      dispatch(fetchTrainersAction());
    }
    if (userObj?.role === "admin" || userObj?.role === "owner") {
      dispatch(fetchManagersAction());
    }
    dispatch(fetchPlansAction());
  }, [dispatch, userObj?.role]);

  // If at exactly /dashboard, redirect to /dashboard/overview
  useEffect(() => {
    if (location.pathname === "/dashboard" || location.pathname === "/dashboard/") {
      navigate("/dashboard/overview", {
        replace: true
      });
    }
  }, [location.pathname, navigate]);

  // Theme logic
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark-theme");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark-theme");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  // Update browser tab title with gym name
  useEffect(() => {
    document.title = branding.gymName;
  }, [branding.gymName]);
  if (activeTab === "not_found") {
    return <Navigate to="/404" replace />;
  }
  const handleLogout = async () => {
    await removeFcmToken().catch(() => {});
    await dispatch(logoutAction());
    localStorage.removeItem("dashUser");
    if (onLogout) {
      onLogout();
    } else {
      navigate("/login", {
        replace: true
      });
    }
  };

  /** Navigate to a panel by id */
  const goToPanel = (panelId: string) => {
    const path = PANEL_ROUTE_MAP[panelId] || "/dashboard/overview";
    navigate(path);
    setSidebarOpen(false);
  };
  const role = userObj?.role;
  const isOwner = role === "admin" || role === "owner";
  const navSections: { title: string; items: { id: string; label: string; icon: LucideIcon; hide?: boolean }[] }[] = [{
    title: "Workspace",
    items: [{ id: "overview", label: "Overview", icon: LayoutDashboard }]
  }, {
    title: "Members",
    items: [
      { id: "members", label: "Members", icon: Users },
      { id: "crm", label: "Leads (CRM)", icon: Target, hide: !isOwner },
      { id: "trial_members", label: "Trial Members", icon: UserPlus, hide: !isOwner },
      { id: "attendance", label: "Attendance", icon: CalendarCheck },
      { id: "bmi", label: "BMI & Diet", icon: HeartPulse }
    ]
  }, {
    title: "Team",
    items: [
      { id: "trainers", label: "Trainers", icon: Dumbbell, hide: role === "trainer" },
      { id: "managers", label: "Managers", icon: UserCog, hide: role === "gymmanager" || role === "trainer" },
      { id: "pt", label: "Personal Training", icon: UserCheck }
    ]
  }, {
    title: "Business",
    items: [
      { id: "plans", label: "Plans", icon: ClipboardList },
      { id: "expenses", label: "Expenses", icon: Wallet, hide: !isOwner },
      { id: "events", label: "Announcements", icon: Megaphone }
    ]
  }];
  const settingsItem = { id: "settings", label: "Settings", icon: Settings, hide: role === "trainer" };
  const activeLabel = [...navSections.flatMap(s => s.items), settingsItem].find(i => i.id === activeTab)?.label ?? "";
  const initials = (userObj?.name || "U").split(" ").map((p: string) => p[0]).join("").slice(0, 2).toUpperCase();
  const renderNavItem = (item: { id: string; label: string; icon: LucideIcon }) => <li key={item.id}>
      <button type="button" className={`sidebar-menu-item w-full ${activeTab === item.id ? "active" : ""}`} aria-current={activeTab === item.id ? "page" : undefined} onClick={() => goToPanel(item.id)}>
        <item.icon />
        <span>{item.label}</span>
      </button>
    </li>;
  return <div className="app-container">
      <div className={`sidebar-overlay ${sidebarOpen ? "show" : ""}`} onClick={() => setSidebarOpen(false)} />
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-brand">
          <img src={branding.logoUrl || "/gym_logo.png"} alt={branding.gymName} className="h-8 w-8 object-contain rounded-lg shrink-0" />
          <div className="min-w-0">
            <h1 className="brand-name truncate">{branding.gymName}</h1>
            <p className="brand-subtitle">Gym workspace</p>
          </div>
        </div>

        <nav className="sidebar-menu" aria-label="Dashboard">
          {navSections.map(section => {
          const items = section.items.filter(i => !i.hide);
          if (!items.length) return null;
          return <div key={section.title} className="sidebar-section">
                <p className="sidebar-section-label">{section.title}</p>
                <ul className="flex flex-col gap-0.5 list-none">{items.map(renderNavItem)}</ul>
              </div>;
        })}
        </nav>

        <div className="sidebar-footer">
          {!settingsItem.hide && <ul className="list-none">{renderNavItem(settingsItem)}</ul>}
          <div className="profile-card">
            <button type="button" className="flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer" onClick={() => setShowProfileModal(true)} title="Edit profile">
              <div className="profile-avatar overflow-hidden" style={{
              background: userObj.profilePicture ? "transparent" : "var(--primary)"
            }}>
                {userObj.profilePicture ? <img src={userObj.profilePicture} alt="" className="w-full h-full object-cover" /> : initials}
              </div>
              <div className="profile-info">
                <span className="profile-name">{userObj?.name || "User"}</span>
                <span className="profile-email capitalize">{role === "gymmanager" ? "Manager" : role || "Admin"}</span>
              </div>
            </button>
            <button type="button" onClick={handleLogout} title="Log out" aria-label="Log out" className="btn-icon shrink-0">
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="app-topbar">
          <div className="flex items-center gap-2 min-w-0">
            <button type="button" className="menu-toggle-btn" onClick={() => setSidebarOpen(true)} aria-label="Open menu">
              <Menu />
            </button>
            <div className="min-w-0">
              <p className="app-topbar-eyebrow truncate">{branding.gymName}</p>
              <h2 className="app-topbar-title truncate">{activeLabel}</h2>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button type="button" className="btn-icon" onClick={() => setIsDarkMode(!isDarkMode)} aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"} title={isDarkMode ? "Light mode" : "Dark mode"}>
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button type="button" className="app-topbar-avatar" onClick={() => setShowProfileModal(true)} aria-label="Edit profile" style={{
            background: userObj.profilePicture ? "transparent" : "var(--primary)"
          }}>
              {userObj.profilePicture ? <img src={userObj.profilePicture} alt="" className="w-full h-full object-cover" /> : initials}
            </button>
          </div>
        </header>

        {/* Trial countdown banner — only visible to unpaid admin/owner users */}
        <TrialBanner
          planEndDate={(user as any)?.planEndDate || localUser?.planEndDate || ''}
          paymentStatus={!!(user as any)?.paymentStatus || !!localUser?.paymentStatus}
          role={userObj.role || 'admin'}
        />

        {activeTab === "overview" && <OverviewPanel ownerName={userObj?.name || "Admin"} gymName={userObj?.gymId?.name || userObj?.name + "'s Gym" || "Your Gym"} role={userObj?.role || "admin"} canAddMember={!!userObj?.canAddMember} setActiveTab={(id: string) => goToPanel(id)} setShowAddMember={setShowAddMember} setShowAddTrainer={setShowAddTrainer} />}
        {activeTab === "crm" && <CrmPanel role={userObj?.role || "admin"} gymName={userObj?.gymId?.name || "Your Gym"} />}
        {activeTab === "trial_members" && <TrialMembersPanel />}
        {activeTab === "members" && <MembersPanel role={userObj?.role || "admin"} canAddMember={!!userObj?.canAddMember} showAddMember={showAddMember} setShowAddMember={setShowAddMember} />}
        {activeTab === "bmi" && <BmiPanel />}
        {activeTab === "trainers" && <TrainersPanel role={userObj?.role || "admin"} showAddTrainer={showAddTrainer} setShowAddTrainer={setShowAddTrainer} />}
        {activeTab === "managers" && <ManagersPanel role={userObj?.role || "admin"} />}
        {activeTab === "pt" && <PtManagementPanel role={userObj?.role || "admin"} userId={userObj?._id} />}
        {activeTab === "events" && (userObj?.role === "admin" || userObj?.role === "owner" ? <AnnouncementsPanel /> : <EventsViewPanel />)}
        {activeTab === "plans" && <PlansPanel gymName={userObj?.gymId?.name || "Your Gym"} />}
        {activeTab === "expenses" && <ExpenseTrackerPanel />}
        {activeTab === "attendance" && <AttendancePanel />}
        {activeTab === "settings" && (userObj?.role === "admin" || userObj?.role === "owner" ? <SettingsPanel gymName={userObj?.gymId?.name || "Your Gym"} /> : <div className="panel flex items-center justify-center h-full flex-col text-center">
              <h2 className="text-[24px] mb-2.5">Coming Soon</h2>
              <p className="text-[color:var(--text-secondary)]">Your profile settings will be available here shortly.</p>
            </div>)}
      </main>

      {showProfileModal && <UserProfileModal user={{
      id: userObj._id,
      fullName: userObj.fullName || "",
      firstName: userObj.firstName || "",
      lastName: userObj.lastName || "",
      email: userObj.email || "",
      role: userObj.role || "",
      profilePicture: userObj.profilePicture || ""
    }} onClose={() => setShowProfileModal(false)} onSuccess={updatedUser => {
      dispatch(updateUser(updatedUser));
      if (localUserStr) {
        const parsed = JSON.parse(localUserStr);
        const merged = {
          ...parsed,
          ...updatedUser
        };
        localStorage.setItem("dashUser", JSON.stringify(merged));
      }
    }} />}
    </div>;
};
export default GymDashboard;