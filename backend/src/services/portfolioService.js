
import pool from "../../config/database.js";
import { getDemoPrice } from "./demoTradingService.js";

export const getUserPortfolio = async (userId) => {
  const result = await pool.query(
    `SELECT *
     FROM portfolios
     WHERE user_id = $1
     ORDER BY asset_symbol`,
    [userId]
  );

  return result.rows.map((asset) => {
    const price = getDemoPrice(asset.asset_symbol);
    const quantity = Number(asset.quantity);

    return {
      ...asset,
      current_price: price,
      current_value: Number(
        (price * quantity).toFixed(2)
      ),
      currency: "USD"
    };
  });
};

export const getPortfolioAsset = async (userId, symbol) => {
  const result = await pool.query(
    `SELECT *
     FROM portfolios
     WHERE user_id = $1
       AND asset_symbol = $2
     LIMIT 1`,
    [userId, String(symbol).toUpperCase()]
  );

  if (!result.rows.length) {
    throw new Error("Portfolio asset not found.");
  }

  const asset = result.rows[0];
  const price = getDemoPrice(asset.asset_symbol);
  const quantity = Number(asset.quantity);

  return {
    ...asset,
    current_price: price,
    current_value: Number((price * quantity).toFixed(2)),
    currency: "USD"
  };
};

export const calculateTotalPortfolioValue = async (userId) => {
  const assets = await getUserPortfolio(userId);

  return {
    total_value: Number(
      assets.reduce((sum, asset) => sum + asset.current_value, 0).toFixed(2)
    ),
    currency: "USD",
    assets,
    mode: "paper-trading"
  };
};

export default {
  getUserPortfolio,
  getPortfolioAsset,
  calculateTotalPortfolioValue
};
