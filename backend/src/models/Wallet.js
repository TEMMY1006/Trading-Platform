import pool from "../../config/database.js";

const Wallet = {
  async findAllByUser(userId) {
    const result = await pool.query(
      `SELECT id, currency, balance
       FROM wallets
       WHERE user_id = $1
       ORDER BY currency`,
      [userId]
    );

    return result.rows;
  },

  async findByCurrency(userId, currency) {
    const result = await pool.query(
      `SELECT id, currency, balance
       FROM wallets
       WHERE user_id = $1 AND currency = $2`,
      [userId, currency]
    );

    return result.rows[0] || null;
  },

  async create(userId, currency, balance = 0) {
    const result = await pool.query(
      `INSERT INTO wallets (user_id, currency, balance)
       VALUES ($1, $2, $3)
       RETURNING id, user_id, currency, balance`,
      [userId, currency, balance]
    );

    return result.rows[0];
  }
};

export default Wallet;