
import pool from "../../config/database.js";

const DemoTransaction = {
  // Create a virtual transaction
  async create({
    user_id,
    wallet_id,
    transaction_type,
    currency,
    amount,
    description
  }) {
    const result = await pool.query(
      `INSERT INTO demo_transactions (
        user_id,
        wallet_id,
        transaction_type,
        currency,
        amount,
        description
      )
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *`,
      [
        user_id,
        wallet_id,
        transaction_type,
        currency,
        amount,
        description
      ]
    );

    return result.rows[0];
  },

  // Get all transactions for a user
  async findAllByUser(userId) {
    const result = await pool.query(
      `SELECT *
       FROM demo_transactions
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [userId]
    );

    return result.rows;
  },

  // Find one transaction
  async findById(transactionId, userId) {
    const result = await pool.query(
      `SELECT *
       FROM demo_transactions
       WHERE id = $1 AND user_id = $2`,
      [transactionId, userId]
    );

    return result.rows[0] || null;
  },

  // Get transactions by type
  async findByType(userId, type) {
    const result = await pool.query(
      `SELECT *
       FROM demo_transactions
       WHERE user_id = $1
       AND transaction_type = $2
       ORDER BY created_at DESC`,
      [userId, type]
    );

    return result.rows;
  },

  // Calculate total transaction count
  async countByUser(userId) {
    const result = await pool.query(
      `SELECT COUNT(*) AS total_transactions
       FROM demo_transactions
       WHERE user_id = $1`,
      [userId]
    );

    return Number(result.rows[0].total_transactions);
  }
};

export default DemoTransaction;
