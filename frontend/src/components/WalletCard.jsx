
import { Wallet, TrendingUp } from "lucide-react";
import { formatMoney } from "../utils/format";

export default function WalletCard({ balance = 10000 }) {
  return (
    <section className="wallet-card">
      <div className="wallet-card-heading">
        <div>
          <p>Virtual Demo Balance</p>
          <h2>{formatMoney(balance, "USD")}</h2>
        </div>

        <span className="wallet-icon">
          <Wallet size={23} />
        </span>
      </div>

      <div className="wallet-card-bottom">
        <TrendingUp size={17} />
        <span>Practice with virtual funds only</span>
      </div>
    </section>
  );
}
