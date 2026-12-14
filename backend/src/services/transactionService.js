
import pool from "../../config/database.js";

export const getUserTransactions = async (userId) => {
  const result = await pool.query(
    `SELECT *
     FROM demo_transactions
     WHERE user_id = $1
     ORDER BY created_at DESC`,
    [userId]
  );

  return result.rows;
};

export const getTransactionById = async (userId, transactionId) => {
  const result = await pool.query(
    `SELECT *
     FROM demo_transactions
     WHERE user_id = $1
       AND id = $2
     LIMIT 1`,
    [userId, transactionId]
  );

  if (!result.rows.length) {
    throw new Error("Transaction not found.");
  }

  return result.rows[0];
};

export const getTransactionSummary = async (userId) => {
  const result = await pool.query(
    `SELECT
       transaction_type,
       COUNT(*) AS transaction_count,
       COALESCE(SUM(amount), 0) AS total_amount
     FROM demo_transactions
     WHERE user_id = $1
     GROUP BY transaction_type`,
    [userId]
  );

  return result.rows;
};

export default {
  getUserTransactions,
  getTransactionById,
  getTransactionSummary
};
