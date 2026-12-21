
import { useEffect, useState } from "react";
import adminApi from "../../services/adminApi";

export default function AdminAuditLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadLogs = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await adminApi.getAuditLogs();
      setLogs(response.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLogs();
  }, []);

  return (
    <section>
      <div className="admin-page-heading">
        <h1>Administrator Audit Logs</h1>
        <p>Review administrative actions performed on CoinPulse.</p>
      </div>

      {error && (
        <div className="admin-message error">{error}</div>
      )}

      <div className="admin-panel">
        <div className="admin-panel-heading">
          <h3>Audit History</h3>

          <button
            className="admin-action-btn"
            onClick={loadLogs}
          >
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="admin-loading">
            Loading audit logs...
          </div>
        ) : logs.length === 0 ? (
          <div className="admin-empty">
            No administrator actions have been recorded yet.
          </div>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ACTION</th>
                  <th>ADMINISTRATOR</th>
                  <th>TARGET USER</th>
                  <th>DETAILS</th>
                  <th>DATE</th>
                </tr>
              </thead>

              <tbody>
                {logs.map((log) => (
                  <tr key={log.id}>
                    <td>
                      <span className="admin-badge role">
                        {log.action}
                      </span>
                    </td>
                    <td>{log.admin_name || "Unknown"}</td>
                    <td>{log.target_name || "Unknown"}</td>
                    <td>{log.details || "—"}</td>
                    <td>
                      {new Date(
                        log.created_at
                      ).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
