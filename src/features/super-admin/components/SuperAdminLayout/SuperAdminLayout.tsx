import React from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { 
  LayoutDashboard, 
  Dumbbell, 
  LogOut, 
  BookOpen,
  MessageSquare
} from "lucide-react";
import type { AppDispatch } from "@/app/store";
import { saLogout } from "@/features/super-admin/superAdminSlice";
import { ROUTES, isSuperAdminTab } from "@/app/router/paths";
import type { SuperAdminTab } from "@/app/router/paths";

// ─────────────────────────────────────────────────────────────────────────────
// SuperAdminLayout — Sidebar + topbar shell for all super admin pages
// ─────────────────────────────────────────────────────────────────────────────

type NavTab = SuperAdminTab;

interface SuperAdminLayoutProps {
  children: (tab: NavTab) => React.ReactNode;
}

const NAV_ITEMS: { id: NavTab; label: string; icon: React.ReactNode }[] = [
  { id: "dashboard",       label: "Dashboard",        icon: <LayoutDashboard size={20} /> },
  { id: "gyms",            label: "All Gyms",          icon: <Dumbbell size={20} /> },
  { id: "workout-library", label: "Workout Videos",   icon: <BookOpen size={20} /> },
  { id: "faq",             label: "FAQ Management",   icon: <MessageSquare size={20} /> },
  { id: "blogs",           label: "Blog Management",  icon: <BookOpen size={20} /> },
  { id: "demo-requests",   label: "Demo Requests",    icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg> },
];

const SuperAdminLayout: React.FC<SuperAdminLayoutProps> = ({ children }) => {
  const { tab } = useParams<{ tab: string }>();
  const navigate = useNavigate();
  const sidebarOpen = true;
  const dispatch = useDispatch<AppDispatch>();

  // Active tab comes from the URL: /super-admin/:tab
  if (!isSuperAdminTab(tab)) return <Navigate to={ROUTES.superAdminHome} replace />;
  const activeTab: NavTab = tab;

  const handleLogout = () => {
    dispatch(saLogout());
    localStorage.removeItem("gym_auth_token");
    window.history.pushState({}, "", ROUTES.superAdmin);
    window.location.reload();
  };

  return (
    <div style={styles.root}>
      {/* Sidebar */}
      <aside style={{ ...styles.sidebar, width: sidebarOpen ? 240 : 68 }}>
        {/* Logo */}
        <div style={styles.logo}>
          <div style={styles.logoIcon}>
            <img className="h-[44px] w-auto max-w-[70px] object-contain block" src="/gym_logo.png" alt="Logo" />
          </div>
          {sidebarOpen && (
            <span style={styles.logoText}>
              Gym<span className="text-primary">Invite</span>
            </span>
          )}
        </div>

        {/* Nav */}
        <nav style={styles.nav}>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              id={`sa-nav-${item.id}`}
              style={{
                ...styles.navItem,
                background:
                  activeTab === item.id
                    ? "rgba(59, 130, 246, 0.1)"
                    : "transparent",
                borderLeft:
                  activeTab === item.id
                    ? "3px solid var(--primary)"
                    : "3px solid transparent",
                color: activeTab === item.id ? "var(--primary)" : "var(--text-secondary)",
              }}
              onClick={() => navigate(`${ROUTES.superAdmin}/${item.id}`)}
            >
              <span style={styles.navIcon}>{item.icon}</span>
              {sidebarOpen && <span style={styles.navLabel}>{item.label}</span>}
            </button>
          ))}
        </nav>

        {/* Bottom actions */}
        <div style={styles.sidebarBottom}>
          <button
            id="sa-logout-btn"
            style={{ ...styles.logoutBtn, justifyContent: sidebarOpen ? "flex-start" : "center" }}
            onClick={handleLogout}
          >
            <LogOut size={18} />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main area */}
      <div style={styles.main}>
        {/* Topbar */}
        <header style={styles.topbar}>
          <div style={styles.topbarLeft}>
            <span style={styles.pageTitle}>
              {NAV_ITEMS.find((n) => n.id === activeTab)?.icon}{" "}
              {NAV_ITEMS.find((n) => n.id === activeTab)?.label}
            </span>
            <span style={styles.superAdminBadge}>SUPER ADMIN</span>
          </div>
          <div style={styles.topbarRight}>
            <div style={styles.avatarWrap}>
              <div style={styles.avatar}>SA</div>
              <span style={styles.avatarName}>Super Admin</span>
            </div>
          </div>
        </header>

        {/* Content */}
        <main style={styles.content}>{children(activeTab)}</main>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  root: {
    display: "flex",
    height: "100vh",
    overflow: "hidden",
    background: "var(--bg-soft)",
    fontFamily: "'Inter', 'Outfit', sans-serif",
    color: "var(--text-primary)",
  },
  sidebar: {
    display: "flex",
    flexDirection: "column",
    background: "var(--bg-card)",
    borderRight: "1px solid var(--border-color)",
    transition: "width 0.25s ease",
    overflow: "hidden",
    flexShrink: 0,
    height: "100vh",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "0 24px",
    height: "72px",
    borderBottom: "1px solid var(--border-color)",
    flexShrink: 0,
  },
  logoIcon: {
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
  },
  logoText: {
    fontSize: 18,
    fontWeight: 800,
    color: "var(--text-primary)",
    whiteSpace: "nowrap",
    letterSpacing: "-0.02em",
  },
  nav: {
    display: "flex",
    flexDirection: "column",
    gap: 4,
    padding: "16px 10px",
    flex: 1,
    overflowY: "auto",
  },
  navItem: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "11px 12px",
    borderRadius: 10,
    border: "none",
    cursor: "pointer",
    fontSize: 14,
    fontWeight: 600,
    transition: "background 0.18s, color 0.18s",
    textAlign: "left",
    whiteSpace: "nowrap",
    overflow: "hidden",
  },
  navIcon: { display: "flex", alignItems: "center", flexShrink: 0 },
  navLabel: {},
  sidebarBottom: {
    padding: "12px 10px",
    borderTop: "1px solid var(--border-color)",
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  collapseBtn: {
    background: "transparent",
    border: "none",
    color: "var(--text-secondary)",
    cursor: "pointer",
    padding: "8px",
    borderRadius: 8,
    textAlign: "center",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  logoutBtn: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    background: "color-mix(in srgb, #ef4444 8%, transparent)",
    border: "1px solid color-mix(in srgb, #ef4444 28%, transparent)",
    borderRadius: 10,
    color: "#ef4444",
    fontSize: 13,
    fontWeight: 600,
    padding: "10px 12px",
    cursor: "pointer",
    overflow: "hidden",
    whiteSpace: "nowrap",
    transition: "background 0.18s",
  },
  main: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
    height: "100vh",
  },
  topbar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 28px",
    height: "72px",
    background: "var(--bg-card)",
    borderBottom: "1px solid var(--border-color)",
    flexShrink: 0,
  },
  topbarLeft: {
    display: "flex",
    alignItems: "center",
    gap: 14,
  },
  pageTitle: {
    fontSize: 17,
    fontWeight: 700,
    color: "var(--text-primary)",
    letterSpacing: "-0.01em",
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  superAdminBadge: {
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: "0.08em",
    background: "color-mix(in srgb, #6366f1 14%, transparent)",
    color: "#4f46e5",
    padding: "4px 8px",
    borderRadius: 6,
  },
  topbarRight: {
    display: "flex",
    alignItems: "center",
    gap: 12,
  },
  avatarWrap: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: "50%",
    background: "var(--primary)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    fontSize: 13,
    color: "#fff",
  },
  avatarName: {
    fontSize: 13,
    fontWeight: 600,
    color: "var(--text-secondary)",
  },
  content: {
    flex: 1,
    padding: "28px",
    overflowY: "auto",
  },
};

export default SuperAdminLayout;
