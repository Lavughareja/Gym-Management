import React, { useState, useEffect } from "react";
import { LogOut, Settings, Sun, Moon, Dumbbell, Users, ClipboardList, Activity, LayoutDashboard, UserCog, UserCheck, Menu, Bell } from "lucide-react";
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
  const navItems = [{
    id: "overview",
    label: "Overview",
    icon: LayoutDashboard
  }, {
    id: "crm",
    label: "CRM (Leads)",
    icon: Activity,
    hide: userObj?.role !== "admin" && userObj?.role !== "owner"
  }, {
    id: "trial_members",
    label: "Trial Members",
    icon: Users,
    hide: userObj?.role !== "admin" && userObj?.role !== "owner"
  }, {
    id: "members",
    label: "Members",
    icon: Users
  }, {
    id: "bmi",
    label: "BMI & Diet",
    icon: Activity
  }, {
    id: "trainers",
    label: "Trainers",
    icon: Dumbbell,
    hide: userObj?.role === "trainer"
  }, {
    id: "managers",
    label: "Managers",
    icon: UserCog,
    hide: userObj?.role === "gymmanager" || userObj?.role === "trainer"
  }, {
    id: "pt",
    label: "PT Management",
    icon: UserCheck
  }, {
    id: "events",
    label: "Announcements",
    icon: Bell
  }, {
    id: "plans",
    label: "Plans",
    icon: ClipboardList
  }, {
    id: "expenses",
    label: "Expense Tracker",
    icon: Activity,
    hide: userObj?.role !== "admin" && userObj?.role !== "owner"
  }, {
    id: "attendance",
    label: "Attendance",
    icon: Users
  }, {
    id: "settings",
    label: "Settings",
    icon: Settings,
    hide: userObj?.role === "trainer"
  }];
  return <div className="app-container">
      <div className={`sidebar-overlay ${sidebarOpen ? "show" : ""}`} onClick={() => setSidebarOpen(false)} />
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-icon-wrapper [background:none] [box-shadow:none] p-0">
            {branding.logoUrl ? <img src={branding.logoUrl} alt={branding.gymName} className="h-[48px] w-auto max-w-[80px] object-contain" /> : <img src="/gym_logo.png" alt="GymInvite" className="h-[48px] w-auto max-w-[80px] object-contain" />}
          </div>
          <div>
            <h1 className="brand-name">{branding.gymName.toUpperCase()}</h1>
            <p className="brand-subtitle">Gym Dashboard</p>
          </div>
        </div>

        <nav className="flex-1 flex flex-col min-h-0">
          <ul className="sidebar-menu">
            {navItems.filter(item => !item.hide).map(item => <li key={item.id}>
                <a className={`sidebar-menu-item ${activeTab === item.id ? "active" : ""} cursor-pointer`} onClick={() => goToPanel(item.id)}>
                  <item.icon size={20} />
                  <span>{item.label}</span>
                </a>
              </li>)}
          </ul>
        </nav>

        <div className="sidebar-footer">
          <div className="theme-switch-container">
            <span className="theme-switch-label">
              {isDarkMode ? <Moon size={16} /> : <Sun size={16} />}
              <span>{isDarkMode ? "Dark Mode" : "Light Mode"}</span>
            </span>
            <label className="switch">
              <input type="checkbox" checked={isDarkMode} onChange={() => setIsDarkMode(!isDarkMode)} />
              <span className="slider" />
            </label>
          </div>

          <div className="profile-card justify-between cursor-pointer" onClick={() => setShowProfileModal(true)}>
            <div className="flex items-center gap-2.5">
              <div className="profile-avatar overflow-hidden" style={{
              background: userObj.profilePicture ? "transparent" : "var(--primary)"
            }}>
                {userObj.profilePicture ? <img src={userObj.profilePicture} alt="Profile" className="w-full h-full object-cover" /> : userObj?.name?.slice(0, 2).toUpperCase() || "U"}
              </div>
              <div className="profile-info">
                <span className="profile-name">{userObj?.name || "User"}</span>
                <span className="profile-email capitalize">{userObj?.role || "Admin"}</span>
              </div>
            </div>
            <button onClick={e => {
            e.stopPropagation();
            handleLogout();
          }} title="Logout" className="[background:none] [border:none] cursor-pointer text-[color:var(--text-muted)] p-1 rounded-md [transition:color_0.15s]">
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Mobile header */}
        <header className="mobile-header">
          <button className="menu-toggle-btn" onClick={() => setSidebarOpen(true)} aria-label="Open menu">
            <Menu size={24} />
          </button>
          <div className="flex items-center gap-2">
            {branding.logoUrl ? <img src={branding.logoUrl} alt={branding.gymName} className="w-[32px] h-[32px] object-contain rounded-lg" /> : <img src="/gym_logo.png" alt="Logo" className="w-[32px] h-[32px] object-contain rounded-lg" />}
            <span className="brand-name text-[1rem]">{branding.gymName.toUpperCase()}</span>
          </div>
          <div className="w-[40px]" />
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