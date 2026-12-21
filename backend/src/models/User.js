
import pool from "../../config/database.js";

const User = {
  // Create a regular user account
  async create({ full_name, email, password_hash }) {
    const result = await pool.query(
      `INSERT INTO users (full_name, email, password_hash, role)
       VALUES ($1, $2, $3, 'user')
       RETURNING id, full_name, email, role, is_blocked, created_at`,
      [full_name, email, password_hash]
    );

    return result.rows[0];
  },

  // Find user by email
  async findByEmail(email) {
    const result = await pool.query(
      `SELECT *
       FROM users
       WHERE email = $1`,
      [email]
    );

    return result.rows[0] || null;
  },

  // Find user by ID without exposing password hash
  async findById(id) {
    const result = await pool.query(
      `SELECT id, full_name, email, role, is_blocked,
              last_login_at, created_at
       FROM users
       WHERE id = $1`,
      [id]
    );

    return result.rows[0] || null;
  },

  // Update user profile
  async updateProfile(id, full_name) {
    const result = await pool.query(
      `UPDATE users
       SET full_name = $1,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $2
       RETURNING id, full_name, email, role, created_at`,
      [full_name, id]
    );

    return result.rows[0] || null;
  },

  // Record successful login
  async updateLastLogin(id) {
    const result = await pool.query(
      `UPDATE users
       SET last_login_at = CURRENT_TIMESTAMP
       WHERE id = $1
       RETURNING last_login_at`,
      [id]
    );

    return result.rows[0] || null;
  }
};

export default User;
