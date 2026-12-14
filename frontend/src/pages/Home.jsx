
import { Link } from "react-router-dom";
import MarketOverview from "../components/MarketOverview";
import PriceChart from "../components/PriceChart";
import CryptoTable from "../components/CryptoTable";

export default function Home() {
  return (
    <div className="page-container">
      <section className="hero-section">
        <div>
          <span className="eyebrow">WELCOME TO COINPULSE</span>
          <h1>Understand the market. Practise your strategy.</h1>
          <p>
            Explore cryptocurrency market concepts, view sample price charts
            and practise trading with virtual funds.
          </p>

          <div className="hero-actions">
            <Link to="/dashboard" className="primary-button">
              Open Dashboard
            </Link>

            <Link to="/markets" className="secondary-button">
              Explore Markets
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-coin">₿</div>
          <div className="hero-label">Learn · Analyse · Practise</div>
        </div>
      </section>

      <MarketOverview />

      <PriceChart />

      <CryptoTable />
    </div>
  );
}
