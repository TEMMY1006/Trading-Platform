
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { getMarketData } from "../services/marketApi";

import {
  formatMoney,
  formatCompact,
  formatPercent
} from "../utils/format";

export default function CryptoTable({ searchTerm = "" }) {
  const [markets, setMarkets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadMarkets() {
      try {
        setLoading(true);
        setError("");

        const data = await getMarketData();

        if (active) {
          setMarkets(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Unable to load markets.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadMarkets();

    return () => {
      active = false;
    };
  }, []);

  const filteredMarkets = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    if (!search) return markets;

    return markets.filter((coin) => {
      const name = String(coin.name || "").toLowerCase();
      const symbol = String(coin.symbol || "").toLowerCase();

      return name.includes(search) || symbol.includes(search);
    });
  }, [markets, searchTerm]);

  return (
    <div className="table-card">
      <div className="section-heading">
        <div>
          <h2>Cryptocurrency Markets</h2>
          <p>Sample market prices for demonstration</p>
        </div>

        <Link to="/markets" className="text-link">
          View markets
        </Link>
      </div>

      <div className="table-wrapper">
        <table className="crypto-table">
          <thead>
            <tr>
              <th>Asset</th>
              <th>Price</th>
              <th>24h Change</th>
              <th>Volume</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="4" className="empty-state">
                  Loading markets...
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan="4" className="empty-state">
                  {error}
                </td>
              </tr>
            ) : filteredMarkets.length > 0 ? (
              filteredMarkets.map((coin) => (
                <tr key={coin.id}>
                  <td>
                    <div className="coin-cell">
                      <span
                        className="coin-dot"
                        style={{ backgroundColor: coin.color }}
                      />

                      <div>
                        <strong>{coin.name}</strong>
                        <small>{coin.symbol}</small>
                      </div>
                    </div>
                  </td>

                  <td>{formatMoney(coin.price, "USD")}</td>

                  <td>
                    <span
                      className={
                        coin.change >= 0
                          ? "positive-text"
                          : "negative-text"
                      }
                    >
                      {formatPercent(coin.change)}
                    </span>
                  </td>

                  <td>{formatCompact(coin.volume)}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="empty-state">
                  No matching assets found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
