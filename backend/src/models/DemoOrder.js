
import pool from "../../config/database.js";

const DemoOrder = {
  // Create a simulated order
  async create({
    user_id,
    asset_symbol,
    order_type,
    quantity,
    execution_price,
    status = "COMPLETED"
  }) {
    const result = await pool.query(
      `INSERT INTO simulated_orders (
        user_id,
        asset_symbol,
        order_type,
        quantity,
        execution_price,
        status
      )
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *`,
      [
        user_id,
        asset_symbol,
        order_type,
        quantity,
        execution_price,
        status
      ]
    );

    return result.rows[0];
  },

  // Get all orders belonging to a user
  async findAllByUser(userId) {
    const result = await pool.query(
      `SELECT *
       FROM simulated_orders
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [userId]
    );

    return result.rows;
  },

  // Find one order belonging to a user
  async findById(orderId, userId) {
    const result = await pool.query(
      `SELECT *
       FROM simulated_orders
       WHERE id = $1 AND user_id = $2`,
      [orderId, userId]
    );

    return result.rows[0] || null;
  },

  // Get orders by asset
  async findByAsset(userId, symbol) {
    const result = await pool.query(
      `SELECT *
       FROM simulated_orders
       WHERE user_id = $1
       AND asset_symbol = $2
       ORDER BY created_at DESC`,
      [userId, symbol]
    );

    return result.rows;
  },

  // Count a user's simulated orders
  async countByUser(userId) {
    const result = await pool.query(
      `SELECT COUNT(*) AS total_orders
       FROM simulated_orders
       WHERE user_id = $1`,
      [userId]
    );

    return Number(result.rows[0].total_orders);
  }
};

export default DemoOrder;
