
import pool from "../../config/database.js";

export const getAllCurrencyRates = async () => {
  const result = await pool.query(
    `SELECT * FROM currency_rates
     ORDER BY base_currency, target_currency`
  );

  return result.rows;
};

export const getCurrencyRate = async (from, to) => {
  const base = String(from).toUpperCase();
  const target = String(to).toUpperCase();

  if (base === target) return 1;

  const result = await pool.query(
    `SELECT exchange_rate
     FROM currency_rates
     WHERE base_currency = $1
       AND target_currency = $2
     LIMIT 1`,
    [base, target]
  );

  if (!result.rows.length) {
    throw new Error("Currency rate not found.");
  }

  return Number(result.rows[0].exchange_rate);
};

export const convertCurrency = async (amount, from, to) => {
  const value = Number(amount);

  if (!Number.isFinite(value) || value < 0) {
    throw new Error("Invalid conversion amount.");
  }

  const rate = await getCurrencyRate(from, to);

  return {
    amount: value,
    from_currency: from.toUpperCase(),
    to_currency: to.toUpperCase(),
    exchange_rate: rate,
    converted_amount: Number((value * rate).toFixed(2)),
    mode: "stored-demo-rate"
  };
};

export default {
  getAllCurrencyRates,
  getCurrencyRate,
  convertCurrency
};
