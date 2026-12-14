
import pool from "../../config/database.js";

import {
  validateDemoOrder
} from "../services/demoTradingService.js";

export const createOrder = async (req, res) => {
  const userId = req.user?.id;

  if (!userId) {
    return res.status(401).json({
      success: false,
      message: "Authentication required."
    });
  }

  let order;

  try {
    order = validateDemoOrder(req.body);
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message
    });
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const walletResult = await client.query(
      `SELECT id, balance
       FROM wallets
       WHERE user_id = $1 AND currency = 'USD'
       FOR UPDATE`,
      [userId]
    );

    if (walletResult.rows.length === 0) {
      await client.query("ROLLBACK");

      return res.status(404).json({
        success: false,
        message: "Virtual USD wallet not found."
      });
    }

    const wallet = walletResult.rows[0];
    const balance = Number(wallet.balance);

    const total = order.total;

    if (order.order_type === "BUY") {
      if (balance < total) {
        await client.query("ROLLBACK");

        return res.status(400).json({
          success: false,
          message: "Insufficient virtual funds."
        });
      }

      await client.query(
        `UPDATE wallets
         SET balance = balance - $1
         WHERE id = $2`,
        [total, wallet.id]
      );

      await client.query(
        `INSERT INTO portfolios
          (user_id, asset_symbol, quantity, average_price)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (user_id, asset_symbol)
         DO UPDATE SET
           average_price = (
             (portfolios.quantity * portfolios.average_price)
             + (EXCLUDED.quantity * EXCLUDED.average_price)
           ) / (portfolios.quantity + EXCLUDED.quantity),
           quantity = portfolios.quantity + EXCLUDED.quantity`,
        [
          userId,
          order.asset_symbol,
          order.quantity,
          order.execution_price
        ]
      );
    }

    if (order.order_type === "SELL") {
      const assetResult = await client.query(
        `SELECT quantity
         FROM portfolios
         WHERE user_id = $1
         AND asset_symbol = $2
         FOR UPDATE`,
        [userId, order.asset_symbol]
      );

      if (
        assetResult.rows.length === 0 ||
        Number(assetResult.rows[0].quantity) < order.quantity
      ) {
        await client.query("ROLLBACK");

        return res.status(400).json({
          success: false,
          message: "Insufficient virtual asset quantity."
        });
      }

      await client.query(
        `UPDATE portfolios
         SET quantity = quantity - $1
         WHERE user_id = $2
         AND asset_symbol = $3`,
        [order.quantity, userId, order.asset_symbol]
      );

      await client.query(
        `UPDATE wallets
         SET balance = balance + $1
         WHERE id = $2`,
        [total, wallet.id]
      );

      await client.query(
        `DELETE FROM portfolios
         WHERE user_id = $1
         AND asset_symbol = $2
         AND quantity <= 0`,
        [userId, order.asset_symbol]
      );
    }

    const savedOrder = await client.query(
      `INSERT INTO simulated_orders
        (user_id, asset_symbol, order_type, quantity,
         execution_price, status)
       VALUES ($1, $2, $3, $4, $5, 'COMPLETED')
       RETURNING *`,
      [
        userId,
        order.asset_symbol,
        order.order_type,
        order.quantity,
        order.execution_price
      ]
    );

    await client.query("COMMIT");

    res.status(201).json({
      success: true,
      message: "Simulated order completed.",
      mode: "paper-trading",
      order: savedOrder.rows[0],
      total,
      currency: "USD"
    });

  } catch (error) {
    await client.query("ROLLBACK");

    console.error("Demo order error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to process simulated order."
    });

  } finally {
    client.release();
  }
};

export const getOrders = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required."
      });
    }

    const result = await pool.query(
      `SELECT *
       FROM simulated_orders
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [userId]
    );

    res.json({
      success: true,
      orders: result.rows
    });

  } catch (error) {
    console.error("Order history error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve orders."
    });
  }
};
