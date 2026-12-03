import React, { useState, useEffect } from "react";
import { LogOut, Settings, Dumbbell, Users, ClipboardList, LayoutDashboard, UserCog, UserCheck, Megaphone, Target, UserPlus, HeartPulse, Wallet, CalendarCheck, Lock } from "lucide-react";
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
import AppTopbar from "@/components/AppTopbar/AppTopbar";
import UpgradePrompt from "@/components/UpgradePrompt/UpgradePrompt";
import { fetchSubscriptionAction } from "@/features/subscription/subscriptionSlice";
import type { Feature } from "@/config/plans";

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

  // Gym plan → which modules are unlocked
  useEffect(() => {
    dispatch(fetchSubscriptionAction());
  }, [dispatch]);
  const subscription = useAppSelector(state => state.subscription);
  const hasFeature = (feature?: Feature) => !feature || !subscription.loaded || subscription.features.includes(feature);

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
  type NavItem = { id: string; label: string; icon: LucideIcon; hide?: boolean; feature?: Feature };
  const navSections: { title: string; items: NavItem[] }[] = [{
    title: "Workspace",
    items: [{ id: "overview", label: "Overview", icon: LayoutDashboard }]
  }, {
    title: "Members",
    items: [
      { id: "members", label: "Members", icon: Users },
      { id: "crm", label: "Leads (CRM)", icon: Target, hide: !isOwner, feature: "crm" },
      { id: "trial_members", label: "Trial Members", icon: UserPlus, hide: !isOwner },
      { id: "attendance", label: "Attendance", icon: CalendarCheck },
      { id: "bmi", label: "BMI & Diet", icon: HeartPulse, feature: "health" }
    ]
  }, {
    title: "Team",
    items: [
      { id: "trainers", label: "Trainers", icon: Dumbbell, hide: role === "trainer" },
      { id: "managers", label: "Managers", icon: UserCog, hide: role === "gymmanager" || role === "trainer" },
      { id: "pt", label: "Personal Training", icon: UserCheck, feature: "pt" }
    ]
  }, {
    title: "Business",
    items: [
      { id: "plans", label: "Plans", icon: ClipboardList },
      { id: "expenses", label: "Expenses", icon: Wallet, hide: !isOwner, feature: "expenses" },
      { id: "events", label: "Announcements", icon: Megaphone, feature: "announcements" }
    ]
  }];
  const settingsItem: NavItem = { id: "settings", label: "Settings", icon: Settings, hide: role === "trainer" };
  // Locked modules stay visible (with a lock) so owners can see what an upgrade adds.
  const panelFeature = navSections.flatMap(s => s.items).find(i => i.id === activeTab)?.feature;
  const lockedFeature = panelFeature && !hasFeature(panelFeature) ? panelFeature : null;
  const renderNavItem = (item: NavItem) => <li key={item.id}>
      <button type="button" className={`sidebar-menu-item w-full ${activeTab === item.id ? "active" : ""}`} aria-current={activeTab === item.id ? "page" : undefined} onClick={() => goToPanel(item.id)}>
        <item.icon />
        <span>{item.label}</span>
        {!hasFeature(item.feature) && <Lock size={13} className="ml-auto opacity-60" aria-label="Upgrade required" />}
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
          <button type="button" className="sidebar-menu-item is-danger w-full" onClick={handleLogout}>
            <LogOut />
            <span>Log out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <AppTopbar
          brandName={branding.gymName}
          brandLogo={branding.logoUrl}
          isDarkMode={isDarkMode}
          onThemeChange={setIsDarkMode}
          user={{
            name: userObj?.name || "User",
            email: userObj?.email,
            roleLabel: role === "gymmanager" ? "Manager" : role ? role.charAt(0).toUpperCase() + role.slice(1) : "Admin",
            picture: userObj.profilePicture
          }}
          onOpenMenu={() => setSidebarOpen(true)}
          onEditProfile={() => setShowProfileModal(true)}
          onLogout={handleLogout}
        />

        {/* Trial countdown banner — only visible to unpaid admin/owner users */}
        <TrialBanner
          planEndDate={(user as any)?.planEndDate || localUser?.planEndDate || ''}
          paymentStatus={!!(user as any)?.paymentStatus || !!localUser?.paymentStatus}
          role={userObj.role || 'admin'}
        />

        {lockedFeature && <UpgradePrompt feature={lockedFeature} canUpgrade={isOwner} />}
        {!lockedFeature && <>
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
        </>}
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