
import pool from "../../config/database.js";
import { randomUUID } from "node:crypto";

const DemoWallet = {
  // Validate monetary amounts
  validateAmount(amount) {
    const value = String(amount ?? "").trim();

    if (!/^\d{1,12}(\.\d{1,2})?$/.test(value)) {
      throw new Error("Enter a valid amount with up to 2 decimal places.");
    }

    if (Number(value) <= 0) {
      throw new Error("Amount must be greater than zero.");
    }

    return value;
  },

  // Create a wallet if the user does not have one
  async getOrCreate(userId) {
    await pool.query(
      `INSERT INTO demo_wallets (user_id)
       VALUES ($1)
       ON CONFLICT (user_id) DO NOTHING`,
      [userId]
    );

    const result = await pool.query(
      `SELECT id, user_id, currency, balance, created_at
       FROM demo_wallets
       WHERE user_id = $1`,
      [userId]
    );

    return result.rows[0];
  },

  // Get wallet balance
  async getBalance(userId) {
    return this.getOrCreate(userId);
  },

  // Simulate a deposit
  async deposit(userId, amount) {
    const validAmount = this.validateAmount(amount);
    const client = await pool.connect();

    try {
      await client.query("BEGIN");

      await client.query(
        `INSERT INTO demo_wallets (user_id)
         VALUES ($1)
         ON CONFLICT (user_id) DO NOTHING`,
        [userId]
      );

      const walletResult = await client.query(
        `SELECT id, balance, currency
         FROM demo_wallets
         WHERE user_id = $1
         FOR UPDATE`,
        [userId]
      );

      const wallet = walletResult.rows[0];

      const updatedWallet = await client.query(
        `UPDATE demo_wallets
         SET balance = balance + $1,
             updated_at = CURRENT_TIMESTAMP
         WHERE id = $2
         RETURNING id, balance, currency`,
        [validAmount, wallet.id]
      );

      const reference = `DEMO-DEP-${randomUUID()}`;

      const transaction = await client.query(
        `INSERT INTO demo_wallet_transactions
         (user_id, wallet_id, transaction_type,
          amount, currency, reference, status, description)
         VALUES ($1, $2, 'deposit', $3, $4, $5,
                 'completed', 'Simulated demo deposit')
         RETURNING *`,
        [
          userId,
          wallet.id,
          validAmount,
          wallet.currency,
          reference
        ]
      );

      await client.query("COMMIT");

      return {
        wallet: updatedWallet.rows[0],
        transaction: transaction.rows[0]
      };
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  },

  // Simulate a withdrawal
  async withdraw(userId, amount) {
    const validAmount = this.validateAmount(amount);
    const client = await pool.connect();

    try {
      await client.query("BEGIN");

      await client.query(
        `INSERT INTO demo_wallets (user_id)
         VALUES ($1)
         ON CONFLICT (user_id) DO NOTHING`,
        [userId]
      );

      const walletResult = await client.query(
        `SELECT id, balance, currency
         FROM demo_wallets
         WHERE user_id = $1
         FOR UPDATE`,
        [userId]
      );

      const wallet = walletResult.rows[0];

      if (Number(wallet.balance) < Number(validAmount)) {
        throw new Error("Insufficient demo wallet balance.");
      }

      const updatedWallet = await client.query(
        `UPDATE demo_wallets
         SET balance = balance - $1,
             updated_at = CURRENT_TIMESTAMP
         WHERE id = $2
         RETURNING id, balance, currency`,
        [validAmount, wallet.id]
      );

      const reference = `DEMO-WDR-${randomUUID()}`;

      const transaction = await client.query(
        `INSERT INTO demo_wallet_transactions
         (user_id, wallet_id, transaction_type,
          amount, currency, reference, status, description)
         VALUES ($1, $2, 'withdrawal', $3, $4, $5,
                 'completed', 'Simulated demo withdrawal')
         RETURNING *`,
        [
          userId,
          wallet.id,
          validAmount,
          wallet.currency,
          reference
        ]
      );

      await client.query("COMMIT");

      return {
        wallet: updatedWallet.rows[0],
        transaction: transaction.rows[0]
      };
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }
};

export default DemoWallet;
