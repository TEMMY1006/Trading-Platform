
import { NavLink, useNavigate } from "react-router-dom";

export default function AdminSidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem("coinpulseToken");
    sessionStorage.removeItem("coinpulseUser");
    navigate("/login", { replace: true });
  };

  const links = [
    {
      name: "Overview",
      path: "/admin",
      icon: "▦",
      end: true
    },
    {
      name: "User Management",
      path: "/admin/users",
      icon: "♙"
    },
    {
      name: "Activity Monitor",
      path: "/admin/activity",
      icon: "◷"
    },
    {
      name: "Audit Logs",
      path: "/admin/audit-logs",
      icon: "☷"
    }
  ];

  return (
    <aside className="admin-sidebar">
      <div className="admin-brand">
        <div className="admin-brand-icon">C</div>
        <div>
          <h2>Coin<span>Pulse</span></h2>
          <small>ADMIN PANEL</small>
        </div>
      </div>

      <div className="admin-nav-label">
        MAIN MENU
      </div>

      <nav className="admin-nav">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.end}
            className={({ isActive }) =>
              `admin-nav-link ${isActive ? "active" : ""}`
            }
          >
            <span className="admin-nav-icon">
              {link.icon}
            </span>

            {link.name}
          </NavLink>
        ))}
      </nav>

      <div className="admin-sidebar-bottom">
        <div className="admin-sidebar-status">
          <span className="admin-status-dot"></span>
          System Online
        </div>

        <button
          className="admin-logout"
          onClick={handleLogout}
        >
          <span>↪</span>
          Log Out
        </button>

        <div className="admin-sidebar-footer">
          CoinPulse Admin © 2026
        </div>
      </div>
    </aside>
  );
}
