
import { NavLink } from "react-router-dom";

const links = [
  { name: "Overview", path: "/live", icon: "⌂" },
  { name: "Markets", path: "/live/markets", icon: "◈" },
  { name: "Portfolio", path: "/live/portfolio", icon: "▤" },
  { name: "Transactions", path: "/live/transactions", icon: "↔" },
  { name: "Profile", path: "/live/profile", icon: "◎" }
];

export default function LiveSidebar() {
  return (
    <aside className="live-sidebar">
      <div className="live-sidebar-title">ACCOUNT MENU</div>

      <nav>
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === "/live"}
            className={({ isActive }) =>
              `live-nav-link ${isActive ? "active" : ""}`
            }
          >
            <span>{link.icon}</span>
            {link.name}
          </NavLink>
        ))}
      </nav>

      <div className="live-sidebar-notice">
        <strong>Preview Mode</strong>
        <p>Real-money transactions are disabled.</p>
      </div>
    </aside>
  );
}
