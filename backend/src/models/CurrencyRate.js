import pool from "../../config/database.js";

const CurrencyRate = {
  async findAll() {
    const result = await pool.query(
      `SELECT base_currency, target_currency, rate
       FROM currency_rates
       ORDER BY base_currency, target_currency`
    );

    return result.rows;
  },

  async findRate(baseCurrency, targetCurrency) {
    const result = await pool.query(
      `SELECT rate
       FROM currency_rates
       WHERE base_currency = $1
       AND target_currency = $2`,
      [baseCurrency, targetCurrency]
    );

    return result.rows[0] || null;
  },

  async saveRate(baseCurrency, targetCurrency, rate) {
    const result = await pool.query(
      `INSERT INTO currency_rates
        (base_currency, target_currency, rate)
       VALUES ($1, $2, $3)
       ON CONFLICT (base_currency, target_currency)
       DO UPDATE SET rate = EXCLUDED.rate
       RETURNING *`,
      [baseCurrency, targetCurrency, rate]
    );

    return result.rows[0];
  }
};

export default CurrencyRate;