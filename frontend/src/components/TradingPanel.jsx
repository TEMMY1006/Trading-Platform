
import { useState } from "react";
import { formatMoney } from "../utils/format";

const samplePrices = {
  BTC: 67250.42,
  ETH: 3520.18,
  SOL: 148.62
};

export default function TradingPanel({ onSubmitOrder }) {
  const [side, setSide] = useState("buy");
  const [symbol, setSymbol] = useState("BTC");
  const [quantity, setQuantity] = useState("0.01");
  const [message, setMessage] = useState("");

  const price = samplePrices[symbol];
  const total = price * (Number(quantity) || 0);

  function handleSubmit(event) {
    event.preventDefault();

    const amount = Number(quantity);

    if (!Number.isFinite(amount) || amount <= 0) {
      setMessage("Enter a valid quantity greater than zero.");
      return;
    }

    const order = {
      id: crypto.randomUUID(),
      side,
      symbol,
      quantity: amount,
      price,
      total,
      createdAt: new Date().toISOString(),
      status: "Simulated"
    };

    onSubmitOrder?.(order);
    setMessage(
      `Demo ${side} order recorded: ${amount} ${symbol}.`
    );
  }

  return (
    <section className="trading-panel">
      <h2>Paper Trading</h2>
      <p>Practise with simulated orders and virtual funds.</p>

      <div className="trade-tabs">
        <button
          type="button"
          className={side === "buy" ? "active buy-tab" : ""}
          onClick={() => {
            setSide("buy");
            setMessage("");
          }}
        >
          Buy
        </button>

        <button
          type="button"
          className={side === "sell" ? "active sell-tab" : ""}
          onClick={() => {
            setSide("sell");
            setMessage("");
          }}
        >
          Sell
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <label htmlFor="trade-asset">Asset</label>
        <select
          id="trade-asset"
          value={symbol}
          onChange={(event) => setSymbol(event.target.value)}
        >
          <option value="BTC">Bitcoin (BTC)</option>
          <option value="ETH">Ethereum (ETH)</option>
          <option value="SOL">Solana (SOL)</option>
        </select>

        <label htmlFor="trade-quantity">Quantity</label>
        <input
          id="trade-quantity"
          type="number"
          min="0.000001"
          step="any"
          value={quantity}
          onChange={(event) => setQuantity(event.target.value)}
        />

        <div className="trade-summary">
          <span>Sample price</span>
          <strong>{formatMoney(price, "USD")}</strong>
        </div>

        <div className="trade-summary">
          <span>Estimated order value</span>
          <strong>{formatMoney(total, "USD")}</strong>
        </div>

        <button
          type="submit"
          className={`trade-submit ${side === "buy" ? "buy-button" : "sell-button"}`}
        >
          Record Demo {side === "buy" ? "Buy" : "Sell"} Order
        </button>
      </form>

      {message && <p className="trade-message">{message}</p>}
    </section>
  );
}
