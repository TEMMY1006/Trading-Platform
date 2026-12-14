import pool from "../../config/database.js";

export const getTransactions = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required."
      });
    }

    const result = await pool.query(
      `SELECT
        id,
        asset_symbol,
        order_type,
        quantity,
        execution_price,
        status,
        created_at
       FROM simulated_orders
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [userId]
    );

    res.json({
      success: true,
      mode: "paper-trading",
      transactions: result.rows
    });
  } catch (error) {
    console.error("Transaction history error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve transaction history."
    });
  }
};