
import { useState } from "react";

import MarketOverview from "../components/MarketOverview";
import PriceChart from "../components/PriceChart";
import CryptoTable from "../components/CryptoTable";
import WalletCard from "../components/WalletCard";
import CurrencySelector from "../components/CurrencySelector";

export default function Dashboard() {
  const [currency, setCurrency] = useState("USD");

  return (
    <div className="page-container">
      <div className="page-heading-row">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome to your CoinPulse learning dashboard.</p>
        </div>

        <CurrencySelector
          currency={currency}
          onChange={setCurrency}
        />
      </div>

      <WalletCard balance={10000} />

      <MarketOverview />

      <PriceChart />

      <CryptoTable />

      <p className="small-note">
        Currency selection is for display practice. Market values shown here
        are sample data.
      </p>
    </div>
  );
}
