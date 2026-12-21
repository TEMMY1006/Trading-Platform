
import { useEffect, useState } from "react";
import adminApi from "../../services/adminApi";

export default function AdminActivity() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState("");
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const response = await adminApi.getUsers();
        setUsers(response.data || []);
      } catch (err) {
        setError(err.message);
      }
    };

    loadUsers();
  }, []);

  const loadActivity = async (userId) => {
    setSelectedUser(userId);
    setActivities([]);
    setError("");

    if (!userId) return;

    setLoading(true);

    try {
      const response = await adminApi.getUserActivity(userId);
      setActivities(response.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <div className="admin-page-heading">
        <h1>Activity Monitor</h1>
        <p>Review recorded activity for registered users.</p>
      </div>

      {error && (
        <div className="admin-message error">{error}</div>
      )}

      <div className="admin-panel">
        <div className="admin-panel-heading">
          <h3>Select User</h3>
        </div>

        <select
          className="admin-select"
          value={selectedUser}
          onChange={(e) => loadActivity(e.target.value)}
        >
          <option value="">Choose a registered user</option>

          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.full_name} — {user.email}
            </option>
          ))}
        </select>
      </div>

      <div className="admin-panel">
        <div className="admin-panel-heading">
          <h3>User Activity History</h3>
          <span className="admin-detail">
            Maximum 100 records
          </span>
        </div>

        {loading ? (
          <div className="admin-loading">
            Loading activity...
          </div>
        ) : !selectedUser ? (
          <div className="admin-empty">
            Select a user to view their activity.
          </div>
        ) : activities.length === 0 ? (
          <div className="admin-empty">
            No recorded activity found for this user.
          </div>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>EVENT</th>
                  <th>PAGE</th>
                  <th>DATE</th>
                </tr>
              </thead>

              <tbody>
                {activities.map((activity) => (
                  <tr key={activity.id}>
                    <td>{activity.event_type}</td>
                    <td>{activity.page || "—"}</td>
                    <td>
                      {new Date(
                        activity.created_at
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
