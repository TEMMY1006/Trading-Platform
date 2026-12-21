
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import adminApi from "../../services/adminApi";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const response = await adminApi.getDashboard();
        setStats(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) {
    return <div className="admin-loading">Loading dashboard...</div>;
  }

  return (
    <section>
      <div className="admin-page-heading">
        <h1>Dashboard Overview</h1>
        <p>Monitor your CoinPulse platform and registered accounts.</p>
      </div>

      {error && (
        <div className="admin-message error">{error}</div>
      )}

      {stats && (
        <>
          <div className="admin-stats-grid">
            <div className="admin-stat-card">
              <div className="admin-stat-top">
                <div className="admin-stat-icon">♙</div>
                <span className="admin-badge role">USERS</span>
              </div>
              <h3>{stats.totalUsers ?? 0}</h3>
              <p>Total registered users</p>
            </div>

            <div className="admin-stat-card">
              <div className="admin-stat-top">
                <div className="admin-stat-icon">✓</div>
                <span className="admin-badge active">ACTIVE</span>
              </div>
              <h3>{stats.activeUsers ?? 0}</h3>
              <p>Active in the last 24 hours</p>
            </div>

            <div className="admin-stat-card">
              <div className="admin-stat-top">
                <div className="admin-stat-icon">!</div>
                <span className="admin-badge blocked">BLOCKED</span>
              </div>
              <h3>{stats.blockedUsers ?? 0}</h3>
              <p>Blocked accounts</p>
            </div>
          </div>

          <div className="admin-panel">
            <div className="admin-panel-heading">
              <h3>Platform Information</h3>
              <span className="admin-badge active">
                ONLINE
              </span>
            </div>

            <table className="admin-table">
              <tbody>
                <tr>
                  <td>Platform</td>
                  <td>CoinPulse</td>
                </tr>
                <tr>
                  <td>Operating mode</td>
                  <td>Paper Trading Demo</td>
                </tr>
                <tr>
                  <td>Trading funds</td>
                  <td>Virtual funds only</td>
                </tr>
                <tr>
                  <td>Trading status</td>
                  <td>Simulation only</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="admin-panel">
            <div className="admin-panel-heading">
              <h3>Quick Actions</h3>
            </div>

            <div className="admin-toolbar-actions">
              <Link
                to="/admin/users"
                className="admin-action-btn"
              >
                Manage Users
              </Link>

              <Link
                to="/admin/activity"
                className="admin-action-btn"
              >
                View Activities
              </Link>

              <Link
                to="/admin/audit-logs"
                className="admin-action-btn"
              >
                View Audit Logs
              </Link>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
