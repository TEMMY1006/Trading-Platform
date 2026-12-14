import pool from "../../config/database.js";

const User = {
  async create({ full_name, email, password_hash }) {
    const result = await pool.query(
      `INSERT INTO users (full_name, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, full_name, email, created_at`,
      [full_name, email, password_hash]
    );

    return result.rows[0];
  },

  async findByEmail(email) {
    const result = await pool.query(
      `SELECT * FROM users WHERE email = $1`,
      [email]
    );

    return result.rows[0] || null;
  },

  async findById(id) {
    const result = await pool.query(
      `SELECT id, full_name, email, created_at
       FROM users
       WHERE id = $1`,
      [id]
    );

    return result.rows[0] || null;
  },

  async updateProfile(id, full_name) {
    const result = await pool.query(
      `UPDATE users
       SET full_name = $1
       WHERE id = $2
       RETURNING id, full_name, email, created_at`,
      [full_name, id]
    );

    return result.rows[0] || null;
  }
};

export default User;