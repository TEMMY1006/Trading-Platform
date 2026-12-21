
import pool from "../../config/database.js";

const Admin = {
  async getTotalUsers() {
    const result = await pool.query(
      `SELECT COUNT(*)::int AS total_users FROM users`
    );
    return result.rows[0].total_users;
  },

  async getBlockedUsers() {
    const result = await pool.query(
      `SELECT COUNT(*)::int AS blocked_users
       FROM users WHERE is_blocked = TRUE`
    );
    return result.rows[0].blocked_users;
  },

  async getAllUsers(search = "") {
    const result = await pool.query(
      `SELECT id, full_name, email, role, is_blocked,
              last_login_at, created_at
       FROM users
       WHERE full_name ILIKE $1 OR email ILIKE $1
       ORDER BY created_at DESC`,
      [`%${search}%`]
    );
    return result.rows;
  },

  async getUserById(id) {
    const result = await pool.query(
      `SELECT id, full_name, email, role, is_blocked,
              last_login_at, created_at
       FROM users WHERE id = $1`,
      [id]
    );
    return result.rows[0] || null;
  },

  async updateUserStatus(id, isBlocked) {
    const result = await pool.query(
      `UPDATE users SET is_blocked = $1
       WHERE id = $2
       RETURNING id, full_name, email, role, is_blocked`,
      [isBlocked, id]
    );
    return result.rows[0] || null;
  },

  async getActiveUsers() {
    const result = await pool.query(
      `SELECT COUNT(*)::int AS active_users
       FROM users
       WHERE last_login_at >= NOW() - INTERVAL '24 hours'
       AND is_blocked = FALSE`
    );
    return result.rows[0].active_users;
  }
};

export default Admin;
