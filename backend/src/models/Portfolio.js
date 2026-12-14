import pool from "../../config/database.js";

const Portfolio = {
  async findAllByUser(userId) {
    const result = await pool.query(
      `SELECT asset_symbol, quantity, average_price
       FROM portfolios
       WHERE user_id = $1
       ORDER BY asset_symbol`,
      [userId]
    );

    return result.rows;
  },

  async findAsset(userId, symbol) {
    const result = await pool.query(
      `SELECT asset_symbol, quantity, average_price
       FROM portfolios
       WHERE user_id = $1 AND asset_symbol = $2`,
      [userId, symbol]
    );

    return result.rows[0] || null;
  },

  async addAsset(userId, symbol, quantity, price) {
    const result = await pool.query(
      `INSERT INTO portfolios
        (user_id, asset_symbol, quantity, average_price)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (user_id, asset_symbol)
       DO UPDATE SET
         average_price = (
           (portfolios.quantity * portfolios.average_price)
           + (EXCLUDED.quantity * EXCLUDED.average_price)
         ) / (portfolios.quantity + EXCLUDED.quantity),
         quantity = portfolios.quantity + EXCLUDED.quantity
       RETURNING *`,
      [userId, symbol, quantity, price]
    );

    return result.rows[0];
  }
};

export default Portfolio;