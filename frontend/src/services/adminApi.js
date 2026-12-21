
const API_URL = "http://localhost:3000/api/admin";

const getToken = () => {
  return sessionStorage.getItem("coinpulseToken");
};

const adminRequest = async (endpoint, options = {}) => {
  const token = getToken();

  if (!token) {
    throw new Error("Please log in again.");
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...options.headers
    }
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Admin request failed.");
  }

  return data;
};

const adminApi = {
  getDashboard: () =>
    adminRequest("/dashboard"),

  getUsers: (search = "") =>
    adminRequest(`/users?search=${encodeURIComponent(search)}`),

  getUser: (id) =>
    adminRequest(`/users/${id}`),

  blockUser: (id) =>
    adminRequest(`/users/${id}/block`, {
      method: "PATCH"
    }),

  unblockUser: (id) =>
    adminRequest(`/users/${id}/unblock`, {
      method: "PATCH"
    }),

  getUserActivity: (id) =>
    adminRequest(`/users/${id}/activity`),

  getAuditLogs: () =>
    adminRequest("/audit-logs")
};

export default adminApi;
