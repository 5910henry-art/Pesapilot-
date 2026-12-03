import { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate, useOutletContext } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ClipboardList,
  BriefcaseBusiness,
  Wallet,
  Landmark,
  BookOpen,
  Menu,
  X,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  ShieldCheck,
  CircleUserRound,
  Settings,
} from "lucide-react";
import { useAuth } from "../context/useAuth";
import { platformOwnerApi } from "../api/client";
import SessionExpiryGuard from "../components/SessionExpiryGuard";

const navigation = [
  { label: "Overview", icon: LayoutDashboard, path: "/platform-owner", end: true, permission: "overview.view" },
  { label: "Loan Products", icon: Package, path: "/platform-owner/products", permission: "products.view" },
  { label: "Applications", icon: ClipboardList, path: "/platform-owner/applications", badgeKey: "applications", permission: "applications.view" },
  { label: "Loan Portfolio", icon: BriefcaseBusiness, path: "/platform-owner/loans", badgeKey: "loans", permission: "loans.view" },
  { label: "Collections", icon: Wallet, path: "/platform-owner/collections", badgeKey: "collections", permission: "collections.view" },
  { label: "User verification", icon: ShieldCheck, path: "/platform-owner/user-verification", badgeKey: "verification", permission: "verification.view" },
  { label: "Funding & Investors", icon: Landmark, path: "/platform-owner/funding", permission: "funding.view" },
  { label: "Accounting", icon: BookOpen, path: "/platform-owner/accounting", permission: "accounting.view" },
  { label: "Administration", icon: Settings, path: "/platform-owner/administration", ownerOnly: true },
];

const roleLabels = {
  owner: "Platform owner",
  super_admin: "Super admin",
  finance_admin: "Finance admin",
  support_admin: "Support admin",
  compliance_admin: "Compliance admin",
};

export default function PlatformOwnerLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [notificationCounts, setNotificationCounts] = useState({
    applications: 0,
    collections: 0,
    loans: 0,
    verification: 0,
  });
  const { user, profile, logout } = useAuth();
  const navigate = useNavigate();
  const access = useOutletContext() || {};
  const roleLabel = roleLabels[access.role] || "Platform administrator";

  useEffect(() => {
    let active = true;

    async function refreshNotificationCounts() {
      try {
        const response = await platformOwnerApi.getNotificationCounts();
        if (active && response?.success) {
          setNotificationCounts({
            applications: Number(response.counts?.applications || 0),
            collections: Number(response.counts?.collections || 0),
            loans: Number(response.counts?.loans || 0),
            verification: Number(response.counts?.verification || 0),
          });
        }
      } catch {
        // Keep the last known counts if the request temporarily fails.
      }
    }

    refreshNotificationCounts();
    const intervalId = window.setInterval(refreshNotificationCounts, 30000);

    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, []);

  async function handleNavigationClick(badgeKey) {
    setMenuOpen(false);

    if (!badgeKey) return;

    try {
      if (badgeKey === "applications" || badgeKey === "collections") {
        await platformOwnerApi.markPageNotificationsRead(badgeKey);
      }
      const response = await platformOwnerApi.getNotificationCounts();

      if (response?.success) {
        setNotificationCounts({
          applications: Number(response.counts?.applications || 0),
          collections: Number(response.counts?.collections || 0),
          loans: Number(response.counts?.loans || 0),
          verification: Number(response.counts?.verification || 0),
        });
      }
    } catch {
      // Keep existing counts if marking notifications read fails.
    }
  }

  const fullName = [profile?.first_name, profile?.last_name]
    .filter(Boolean)
    .join(" ") || user?.email || "Platform administrator";

  async function handleLogout() {
    if (loggingOut) return;

    setLoggingOut(true);
    try {
      await logout();
      navigate("/login", { replace: true });
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <div className={`app-shell platform-owner-shell ${sidebarCollapsed ? "sidebar-is-collapsed" : ""}`}>
      <SessionExpiryGuard />

      {menuOpen && (
        <button
          className="mobile-overlay"
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""} ${sidebarCollapsed ? "sidebar-collapsed" : ""}`}>
        <div className="brand">
          <div className="brand-icon">P</div>
          <div>
            <strong>PesaPilot</strong>
            <span>PLATFORM ADMINISTRATION</span>
          </div>

          <button
            className="mobile-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>

          <button
            type="button"
            className="sidebar-collapse-button"
            onClick={() => setSidebarCollapsed((value) => !value)}
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {sidebarCollapsed
              ? <PanelLeftOpen size={19} />
              : <PanelLeftClose size={19} />}
          </button>
        </div>

        <div className="workspace-label">ADMINISTRATION</div>

        <div className="workspace-switcher">
          <div className="workspace-avatar">
            <ShieldCheck size={19} />
          </div>
          <div className="workspace-info">
            <strong>{roleLabel}</strong>
            <span>PesaPilot Lending Business</span>
          </div>
        </div>

        <div className="nav-label">MANAGEMENT</div>

        <nav className="navigation">
          {navigation
            .filter(({ permission, ownerOnly }) =>
              ownerOnly
                ? access.is_owner === true
                : access.is_owner === true || access.permissions?.includes(permission)
            )
            .map(({ label, icon: Icon, path, end, badgeKey }) => {
            const count = badgeKey ? Number(notificationCounts[badgeKey] || 0) : 0;

            return (
            <NavLink
              key={path}
              to={path}
              end={Boolean(end)}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
              onClick={() => handleNavigationClick(badgeKey)}
              title={label}
            >
              <Icon size={19} strokeWidth={1.8} />
              <span>{label}</span>
              {count > 0 && (
                <span
                  className="nav-link-badge"
                  aria-label={`${count} items requiring attention`}
                >
                  {count > 99 ? "99+" : count}
                </span>
              )}
            </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-profile">
            <div className="profile-avatar">
              {fullName.charAt(0).toUpperCase()}
            </div>

            <div className="profile-info">
              <strong>{fullName}</strong>
              <span>{user?.email || "Owner account"}</span>
            </div>

            <button
              type="button"
              className="profile-logout"
              onClick={handleLogout}
              disabled={loggingOut}
              aria-label="Sign out"
              title="Sign out"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation"
          >
            <Menu size={22} />
          </button>

          <div className="breadcrumb">
            <span>Platform</span>
            <span className="breadcrumb-separator">/</span>
            <strong>Administration</strong>
          </div>

          <div className="topbar-actions">
            <div className="topbar-user">
              <CircleUserRound size={22} />
              <span>{fullName}</span>
            </div>
          </div>
        </header>

        <div className="page-content">
          <Outlet context={access} />
        </div>
      </main>
    </div>
  );
}
