
import { useCallback, useEffect, useState } from "react";
import adminApi from "../../services/adminApi";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [workingId, setWorkingId] = useState(null);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await adminApi.getUsers(search);
      setUsers(response.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleStatusChange = async (user) => {
    const action = user.is_blocked ? "unblock" : "block";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} ${user.full_name}?`
    );

    if (!confirmed) return;

    setWorkingId(user.id);
    setMessage("");
    setError("");

    try {
      if (user.is_blocked) {
        await adminApi.unblockUser(user.id);
        setMessage("User account unblocked successfully.");
      } else {
        await adminApi.blockUser(user.id);
        setMessage("User account blocked successfully.");
      }

      await loadUsers();
    } catch (err) {
      setError(err.message);
    } finally {
      setWorkingId(null);
    }
  };

  return (
    <section>
      <div className="admin-page-heading">
        <h1>User Management</h1>
        <p>View and manage registered CoinPulse accounts.</p>
      </div>

      <div className="admin-page-toolbar">
        <input
          className="admin-search"
          type="search"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="admin-toolbar-actions">
          <button
            className="admin-action-btn"
            onClick={loadUsers}
          >
            Refresh Users
          </button>
        </div>
      </div>

      {message && (
        <div className="admin-message success">{message}</div>
      )}

      {error && (
        <div className="admin-message error">{error}</div>
      )}

      <div className="admin-panel">
        <div className="admin-panel-heading">
          <h3>Registered Users</h3>
          <span className="admin-detail">
            {users.length} result(s)
          </span>
        </div>

        {loading ? (
          <div className="admin-loading">Loading users...</div>
        ) : users.length === 0 ? (
          <div className="admin-empty">No users found.</div>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>FULL NAME</th>
                  <th>EMAIL</th>
                  <th>ROLE</th>
                  <th>STATUS</th>
                  <th>JOINED</th>
                  <th>ACTION</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>#{user.id}</td>
                    <td>{user.full_name}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className="admin-badge role">
                        {user.role}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`admin-badge ${
                          user.is_blocked ? "blocked" : "active"
                        }`}
                      >
                        {user.is_blocked ? "Blocked" : "Active"}
                      </span>
                    </td>
                    <td>
                      {user.created_at
                        ? new Date(user.created_at).toLocaleDateString()
                        : "—"}
                    </td>
                    <td>
                      {user.role === "admin" ? (
                        <span className="admin-detail">
                          Protected
                        </span>
                      ) : (
                        <button
                          className={`admin-action-btn ${
                            user.is_blocked ? "" : "danger"
                          }`}
                          disabled={workingId === user.id}
                          onClick={() => handleStatusChange(user)}
                        >
                          {workingId === user.id
                            ? "Please wait..."
                            : user.is_blocked
                            ? "Unblock"
                            : "Block"}
                        </button>
                      )}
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
