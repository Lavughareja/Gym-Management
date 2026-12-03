import { useEffect, useRef, useState } from "react";
import { CalendarDays, ChevronDown, LogOut, Menu, Moon, Sun, UserRound } from "lucide-react";

interface AppTopbarProps {
  brandName: string;
  brandLogo?: string | null;
  isDarkMode: boolean;
  onThemeChange: (dark: boolean) => void;
  user: {
    name: string;
    email?: string;
    roleLabel: string;
    picture?: string;
  };
  onOpenMenu: () => void;
  onEditProfile: () => void;
  onLogout: () => void;
}

const initialsOf = (name: string) =>
  (name || "U").split(" ").filter(Boolean).map((p) => p[0]).join("").slice(0, 2).toUpperCase();

/** Sticky app header: date (desktop) / brand (mobile), theme switch, profile menu. */
const AppTopbar = ({
  brandName,
  brandLogo,
  isDarkMode,
  onThemeChange,
  user,
  onOpenMenu,
  onEditProfile,
  onLogout,
}: AppTopbarProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close the profile menu on outside click / Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const avatar = (size: number) => (
    <span
      className="topbar-avatar"
      style={{ width: size, height: size, background: user.picture ? "transparent" : "var(--primary)" }}
    >
      {user.picture ? <img src={user.picture} alt="" className="h-full w-full object-cover" /> : initialsOf(user.name)}
    </span>
  );

  const today = new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" });

  return (
    <header className="app-topbar">
      {/* Left */}
      <div className="flex min-w-0 items-center gap-3">
        <button type="button" className="menu-toggle-btn" onClick={onOpenMenu} aria-label="Open menu">
          <Menu />
        </button>
        <div className="app-topbar-brand min-w-0">
          <img src={brandLogo || "/gym_logo.png"} alt="" className="h-7 w-7 shrink-0 rounded-md object-contain" />
          <span className="truncate">{brandName}</span>
        </div>
        <p className="app-topbar-date">
          <CalendarDays size={15} />
          {today}
        </p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        <div className="theme-switch" role="radiogroup" aria-label="Color theme">
          <button
            type="button"
            role="radio"
            aria-checked={!isDarkMode}
            className={!isDarkMode ? "is-active" : ""}
            onClick={() => onThemeChange(false)}
            title="Light mode"
          >
            <Sun size={15} />
            <span className="theme-switch-text">Light</span>
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={isDarkMode}
            className={isDarkMode ? "is-active" : ""}
            onClick={() => onThemeChange(true)}
            title="Dark mode"
          >
            <Moon size={15} />
            <span className="theme-switch-text">Dark</span>
          </button>
        </div>

        <span className="topbar-divider" aria-hidden="true" />

        <div className="relative" ref={menuRef}>
          <button
            type="button"
            className="topbar-user"
            onClick={() => setMenuOpen((o) => !o)}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
          >
            {avatar(32)}
            <span className="topbar-user-text">
              <span className="topbar-user-name">{user.name}</span>
              <span className="topbar-user-role">{user.roleLabel}</span>
            </span>
            <ChevronDown size={15} className={`topbar-user-chevron ${menuOpen ? "rotate-180" : ""}`} />
          </button>

          {menuOpen && (
            <div className="topbar-menu" role="menu">
              <div className="topbar-menu-head">
                {avatar(36)}
                <div className="min-w-0">
                  <p className="topbar-user-name truncate">{user.name}</p>
                  {user.email && <p className="topbar-user-role truncate">{user.email}</p>}
                </div>
              </div>
              <button
                type="button"
                role="menuitem"
                className="topbar-menu-item"
                onClick={() => {
                  setMenuOpen(false);
                  onEditProfile();
                }}
              >
                <UserRound size={16} /> Edit profile
              </button>
              <button
                type="button"
                role="menuitem"
                className="topbar-menu-item is-danger"
                onClick={() => {
                  setMenuOpen(false);
                  onLogout();
                }}
              >
                <LogOut size={16} /> Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default AppTopbar;
