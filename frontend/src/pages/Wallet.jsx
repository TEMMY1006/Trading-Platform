
import { useCallback, useEffect, useState } from "react";
import CurrencyConverter from "../components/CurrencyConverter";

const API_URL = "http://localhost:3000/api/demo-wallet";

export default function Wallet() {
  const [wallet, setWallet] = useState(null);
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const getToken = () => sessionStorage.getItem("coinpulseToken");

  const loadWallet = useCallback(async () => {
    try {
      setError("");

      const response = await fetch(API_URL, {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to load wallet.");
      }

      setWallet(data.wallet);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadWallet();
  }, [loadWallet]);

  async function handleTransaction(type) {
    const numericAmount = Number(amount);

    if (!amount || !Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError("Enter a valid amount greater than zero.");
      return;
    }

    try {
      setProcessing(true);
      setError("");
      setMessage("");

      const response = await fetch(`${API_URL}/${type}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`
        },
        body: JSON.stringify({ amount })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Transaction failed.");
      }

      setWallet(data.wallet);
      setAmount("");

      setMessage(
        type === "deposit"
          ? "Demo deposit completed successfully!"
          : "Demo withdrawal completed successfully!"
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setProcessing(false);
    }
  }

  if (loading) {
    return (
      <div className="page-container">
        <h2>Loading your demo wallet...</h2>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-heading">
        <h1>Demo Wallet</h1>
        <p>Manage your virtual funds for practice.</p>
      </div>

      <div className="wallet-balance-card">
        <p>Available Demo Balance</p>

        <h1>
          {wallet
            ? `${wallet.currency} ${Number(wallet.balance).toFixed(2)}`
            : "USD 0.00"}
        </h1>

        <span>Virtual funds only — no real money.</span>
      </div>

      <div className="wallet-transaction-card">
        <h2>Deposit Virtual Funds</h2>

        <p>Add virtual money to your practice wallet.</p>

        <input
          type="number"
          min="0.01"
          step="0.01"
          placeholder="Enter deposit amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          disabled={processing}
        />

        <button
          type="button"
          onClick={() => handleTransaction("deposit")}
          disabled={processing}
        >
          {processing ? "Processing..." : "Deposit Demo Funds"}
        </button>
      </div>

      <div className="wallet-transaction-card">
        <h2>Withdraw Virtual Funds</h2>

        <p>Remove virtual money from your practice wallet.</p>

        <button
          type="button"
          className="secondary-button"
          onClick={() => handleTransaction("withdraw")}
          disabled={processing}
        >
          {processing ? "Processing..." : "Withdraw Demo Funds"}
        </button>
      </div>

      {message && (
        <div className="wallet-success-message">
          {message}
        </div>
      )}

      {error && (
        <div className="wallet-error-message">
          {error}
        </div>
      )}

      <button
        type="button"
        className="secondary-button"
        onClick={loadWallet}
      >
        Refresh Wallet
      </button>

      <CurrencyConverter />

      <p className="small-note">
        CoinPulse Demo Mode: all deposits and withdrawals are simulated.
        No actual money is transferred.
      </p>
    </div>
  );
}
