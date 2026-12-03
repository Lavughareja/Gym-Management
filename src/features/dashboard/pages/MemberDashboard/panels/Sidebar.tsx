import { LogOut, Moon, Sun, User, ChevronDown, ChevronUp } from "lucide-react";
import { useMemberDashboardContext } from "../MemberDashboardContext";

export function Sidebar() {
  const {
    sidebarOpen,
    setSidebarOpen,
    navItems,
    activeTab,
    setSidebarHealthExpanded,
    sidebarHealthExpanded,
    healthMonitorSection,
    goToPanel,
    setSidebarDietExpanded,
    sidebarDietExpanded,
    expandedMainSections,
    isDark,
    toggleTheme,
    setShowChangePassword,
    userName,
    handleLogout,
  } = useMemberDashboardContext();
  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && <div className="sidebar-overlay show block" onClick={() => setSidebarOpen(false)} />}

      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        {/* Brand */}
        <div className="sidebar-brand">
          <div className="brand-icon-wrapper [background:none] [box-shadow:none] p-0">
            <img src="/gym_logo.png" alt="GymInvite Logo" className="h-[48px] w-auto max-w-[80px] object-contain" />
          </div>
          <div>
            <h1 className="brand-name">GymInvite</h1>
            <p className="brand-subtitle">Member Portal</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 flex flex-col min-h-0">
          <ul className="sidebar-menu">
            {navItems.map(({
            id,
            label,
            icon: Icon
          }) => {
            if (id === "health_monitor") {
              return <li key={id} className="flex flex-col">
                    <a className={`sidebar-menu-item ${activeTab === id ? "active" : ""} justify-between cursor-pointer`} onClick={() => {
                  setSidebarHealthExpanded(!sidebarHealthExpanded);
                }}>
                      <div className="flex items-center gap-3">
                        <Icon size={20} />
                        <span>{label}</span>
                      </div>
                      {sidebarHealthExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </a>
                    {sidebarHealthExpanded && <div className="flex flex-col pl-10.5 gap-1 mt-1 mb-2">
                        {[{
                    key: "bmi",
                    label: "BMI",
                    path: "bmi"
                  }, {
                    key: "calories",
                    label: "Calories",
                    path: "calories"
                  }, {
                    key: "water",
                    label: "Water Reminder",
                    path: "water-reminder"
                  }, {
                    key: "health_kit",
                    label: "Health Kit",
                    path: "health-kit"
                  }].map(sub => <a key={sub.key} style={{
                    color: activeTab === "health_monitor" && healthMonitorSection === sub.key ? "var(--primary)" : "var(--text-secondary)",
                    background: activeTab === "health_monitor" && healthMonitorSection === sub.key ? "rgba(99, 102, 241, 0.1)" : "transparent"
                  }} onClick={() => {
                    goToPanel("health_monitor", sub.path);
                  }} onMouseOver={e => e.currentTarget.style.color = "var(--primary)"} onMouseOut={e => e.currentTarget.style.color = activeTab === "health_monitor" && healthMonitorSection === sub.key ? "var(--primary)" : "var(--text-secondary)"} className="py-2 px-3 rounded-lg cursor-pointer text-[0.9rem] font-semibold [transition:all_0.2s]">
                            {sub.label}
                          </a>)}
                      </div>}
                  </li>;
            }
            if (id === "diet") {
              return <li key={id} className="flex flex-col">
                    <a className={`sidebar-menu-item ${activeTab === id ? "active" : ""} justify-between cursor-pointer`} onClick={() => setSidebarDietExpanded(!sidebarDietExpanded)}>
                      <div className="flex items-center gap-3">
                        <Icon size={20} />
                        <span>{label}</span>
                      </div>
                      {sidebarDietExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </a>
                    {sidebarDietExpanded && <div className="flex flex-col pl-10.5 gap-1 mt-1 mb-2">
                        <a style={{
                    color: activeTab === "diet" && expandedMainSections.normalDiet ? "var(--primary)" : "var(--text-secondary)",
                    background: activeTab === "diet" && expandedMainSections.normalDiet ? "rgba(99, 102, 241, 0.1)" : "transparent"
                  }} onClick={() => {
                    goToPanel("diet", "normal");
                  }} onMouseOver={e => e.currentTarget.style.color = "var(--primary)"} onMouseOut={e => e.currentTarget.style.color = activeTab === "diet" && expandedMainSections.normalDiet ? "var(--primary)" : "var(--text-secondary)"} className="py-2 px-3 rounded-lg cursor-pointer text-[0.9rem] font-semibold [transition:all_0.2s]">
                          Normal Diet Plan
                        </a>
                        <a style={{
                    color: activeTab === "diet" && expandedMainSections.aiDiet ? "var(--primary)" : "var(--text-secondary)",
                    background: activeTab === "diet" && expandedMainSections.aiDiet ? "rgba(99, 102, 241, 0.1)" : "transparent"
                  }} onClick={() => {
                    goToPanel("diet", "premium");
                  }} onMouseOver={e => e.currentTarget.style.color = "var(--primary)"} onMouseOut={e => e.currentTarget.style.color = activeTab === "diet" && expandedMainSections.aiDiet ? "var(--primary)" : "var(--text-secondary)"} className="py-2 px-3 rounded-lg cursor-pointer text-[0.9rem] font-semibold [transition:all_0.2s]">
                          Premium Diet Plan
                        </a>
                      </div>}
                  </li>;
            }
            return <li key={id}>
                  <a className={`sidebar-menu-item ${activeTab === id ? "active" : ""} cursor-pointer`} onClick={() => goToPanel(id)}>
                    <Icon size={20} />
                    <span>{label}</span>
                  </a>
                </li>;
          })}
          </ul>
        </nav>

        {/* Footer */}
        <div className="sidebar-footer">
          {/* Theme */}
          <div className="theme-switch-container">
            <span className="theme-switch-label">
              {isDark ? <Moon size={16} /> : <Sun size={16} />}
              <span>{isDark ? "Dark Mode" : "Light Mode"}</span>
            </span>
            <label className="switch">
              <input type="checkbox" checked={isDark} onChange={toggleTheme} />
              <span className="slider" />
            </label>
          </div>

          {/* Profile */}
          <div className="profile-card justify-between">
            <div onClick={() => setShowChangePassword(true)} title="Click to change password" className="flex items-center gap-2.5 cursor-pointer">
              <div className="profile-avatar">
                {userName.slice(0, 2).toUpperCase()}
              </div>
              <div className="profile-info">
                <span className="profile-name">{userName}</span>
                <span className="profile-email flex items-center gap-1">
                  <User size={10} /> View Profile
                </span>
              </div>
            </div>
            <button onClick={handleLogout} title="Logout" className="[background:none] [border:none] cursor-pointer text-[color:var(--text-muted)] p-1 rounded-md [transition:color_0.15s]">
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
