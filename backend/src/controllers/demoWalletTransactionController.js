
import pool from "../../config/database.js";

export const getDemoWalletTransactions = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const result = await pool.query(
      `SELECT
        id,
        transaction_type,
        amount,
        currency,
        reference,
        status,
        description,
        created_at
       FROM demo_wallet_transactions
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [userId]
    );

    res.status(200).json({
      success: true,
      message: "Demo wallet transactions retrieved successfully.",
      transactions: result.rows
    });
  } catch (error) {
    next(error);
  }
};
