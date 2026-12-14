
import { useState } from "react";
import { convertDisplayAmount } from "../services/currencyApi";
import { formatNumber } from "../utils/format";

export default function CurrencyConverter() {
  const [amount, setAmount] = useState("1000");
  const [from, setFrom] = useState("NGN");
  const [to, setTo] = useState("USD");

  const converted = convertDisplayAmount(amount, from, to);

  return (
    <section className="converter-card">
      <h2>Currency Converter</h2>
      <p>Illustrative conversion rates only; not a live exchange quote.</p>

      <label htmlFor="convert-amount">Amount</label>
      <input
        id="convert-amount"
        type="number"
        min="0"
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
      />

      <div className="converter-fields">
        <div>
          <label htmlFor="convert-from">From</label>
          <select
            id="convert-from"
            value={from}
            onChange={(event) => setFrom(event.target.value)}
          >
            <option value="NGN">NGN</option>
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
          </select>
        </div>

        <div>
          <label htmlFor="convert-to">To</label>
          <select
            id="convert-to"
            value={to}
            onChange={(event) => setTo(event.target.value)}
          >
            <option value="NGN">NGN</option>
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
          </select>
        </div>
      </div>

      <div className="conversion-result">
        <span>Converted amount</span>
        <strong>{formatNumber(converted)} {to}</strong>
      </div>
    </section>
  );
}
