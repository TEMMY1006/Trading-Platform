import pool from "../../config/database.js";

export const getCurrencyRates = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT base_currency, target_currency, rate
       FROM currency_rates
       ORDER BY base_currency, target_currency`
    );

    res.json({
      success: true,
      message: "Stored currency rates retrieved.",
      rates: result.rows
    });
  } catch (error) {
    console.error("Currency rates error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve currency rates."
    });
  }
};

export const convertCurrency = async (req, res) => {
  try {
    const amount = Number(req.query.amount);
    const from = String(req.query.from || "").toUpperCase();
    const to = String(req.query.to || "").toUpperCase();

    const supportedCurrencies = ["NGN", "USD", "EUR"];

    if (
      !Number.isFinite(amount) ||
      amount < 0 ||
      amount > 1000000000000
    ) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid amount."
      });
    }

    if (
      !supportedCurrencies.includes(from) ||
      !supportedCurrencies.includes(to)
    ) {
      return res.status(400).json({
        success: false,
        message: "Supported currencies are NGN, USD and EUR."
      });
    }

    if (from === to) {
      return res.json({
        success: true,
        amount,
        from,
        to,
        convertedAmount: amount
      });
    }

    const result = await pool.query(
      `SELECT rate
       FROM currency_rates
       WHERE base_currency = $1
       AND target_currency = $2`,
      [from, to]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Conversion rate is not available."
      });
    }

    const rate = Number(result.rows[0].rate);

    res.json({
      success: true,
      amount,
      from,
      to,
      rate,
      convertedAmount: Number((amount * rate).toFixed(2)),
      note: "Conversion uses the rate stored in the demo database."
    });
  } catch (error) {
    console.error("Currency conversion error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to convert currency."
    });
  }
};