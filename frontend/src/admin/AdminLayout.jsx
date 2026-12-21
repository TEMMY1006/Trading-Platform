
import { Navigate, Outlet } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import "./Admin.css";

export default function AdminLayout() {
  const token = sessionStorage.getItem("coinpulseToken");

  let user = null;

  try {
    user = JSON.parse(
      sessionStorage.getItem("coinpulseUser") || "null"
    );
  } catch {
    user = null;
  }

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (user?.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="admin-layout">
      <AdminSidebar />

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <span className="admin-topbar-label">
              COINPULSE CONTROL CENTER
            </span>
            <h2>Administration</h2>
          </div>

          <div className="admin-profile">
            <div className="admin-avatar">
              {user?.full_name?.charAt(0)?.toUpperCase() || "A"}
            </div>

            <div>
              <strong>{user?.full_name || "Administrator"}</strong>
              <span>Administrator</span>
            </div>
          </div>
        </header>

        <div className="admin-content">
          <div className="admin-demo-banner">
            <strong>PAPER TRADING DEMO</strong>
            <span>
              This platform uses virtual funds and simulated trading.
            </span>
          </div>

          <Outlet />
        </div>
      </main>
    </div>
  );
}
