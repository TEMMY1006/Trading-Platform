import pool from "../../config/database.js";

export const getPortfolio = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required."
      });
    }

    const result = await pool.query(
      `SELECT asset_symbol, quantity, average_price
       FROM portfolios
       WHERE user_id = $1
       ORDER BY asset_symbol`,
      [userId]
    );

    res.json({
      success: true,
      portfolio: result.rows
    });
  } catch (error) {
    console.error("Portfolio error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to retrieve portfolio."
    });
  }
};

export const getPortfolioAsset = async (req, res) => {
  try {
    const userId = req.user?.id;
    const symbol = req.params.symbol.toUpperCase();

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required."
      });
    }

    const result = await pool.query(
      `SELECT asset_symbol, quantity, average_price
       FROM portfolios
       WHERE user_id = $1 AND asset_symbol = $2`,
      [userId, symbol]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Asset not found in portfolio."
      });
    }

    res.json({
      success: true,
      asset: result.rows[0]
    });
  } catch (error) {
    console.error("Portfolio asset error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to retrieve portfolio asset."
    });
  }
};