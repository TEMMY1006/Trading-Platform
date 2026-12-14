import pool from "../../config/database.js";

export const getWallets = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required."
      });
    }

    const result = await pool.query(
      `SELECT id, currency, balance
       FROM wallets
       WHERE user_id = $1
       ORDER BY currency`,
      [userId]
    );

    res.json({
      success: true,
      mode: "virtual-funds",
      wallets: result.rows
    });
  } catch (error) {
    console.error("Wallet error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to retrieve wallets."
    });
  }
};

export const getWalletByCurrency = async (req, res) => {
  try {
    const userId = req.user?.id;
    const currency = req.params.currency.toUpperCase();

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required."
      });
    }

    const result = await pool.query(
      `SELECT id, currency, balance
       FROM wallets
       WHERE user_id = $1 AND currency = $2`,
      [userId, currency]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Wallet not found."
      });
    }

    res.json({
      success: true,
      mode: "virtual-funds",
      wallet: result.rows[0]
    });
  } catch (error) {
    console.error("Wallet lookup error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to retrieve wallet."
    });
  }
};