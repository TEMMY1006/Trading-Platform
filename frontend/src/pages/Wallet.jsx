
import { useState } from "react";
import WalletCard from "../components/WalletCard";
import CurrencyConverter from "../components/CurrencyConverter";

export default function Wallet() {
  const [balance, setBalance] = useState(10000);

  function resetBalance() {
    setBalance(10000);
  }

  return (
    <div className="page-container">
      <div className="page-heading">
        <h1>Demo Wallet</h1>
        <p>Manage your virtual balance for practice.</p>
      </div>

      <WalletCard balance={balance} />

      <button
        type="button"
        className="secondary-button reset-button"
        onClick={resetBalance}
      >
        Reset Virtual Balance
      </button>

      <CurrencyConverter />

      <p className="small-note">
        This wallet has no deposit, withdrawal or payment functionality.
        Its balance is virtual and used only for learning.
      </p>
    </div>
  );
}
