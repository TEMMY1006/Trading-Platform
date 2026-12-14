import pool from "../../config/database.js";

const Order = {
  async create({
    user_id,
    asset_symbol,
    order_type,
    quantity,
    execution_price,
    status = "COMPLETED"
  }) {
    const result = await pool.query(
      `INSERT INTO simulated_orders
        (user_id, asset_symbol, order_type, quantity,
         execution_price, status)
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

  async findById(orderId, userId) {
    const result = await pool.query(
      `SELECT *
       FROM simulated_orders
       WHERE id = $1 AND user_id = $2`,
      [orderId, userId]
    );

    return result.rows[0] || null;
  }
};

export default Order;