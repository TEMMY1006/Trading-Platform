
import { formatMoney } from "../utils/format";

const holdings = [
  { name: "Bitcoin", symbol: "BTC", quantity: 0.05, price: 67250.42 },
  { name: "Ethereum", symbol: "ETH", quantity: 0.8, price: 3520.18 },
  { name: "Solana", symbol: "SOL", quantity: 5, price: 148.62 }
];

export default function Portfolio() {
  const totalValue = holdings.reduce(
    (total, coin) => total + coin.quantity * coin.price,
    0
  );

  return (
    <div className="page-container">
      <div className="page-heading">
        <h1>Portfolio</h1>
        <p>Example holdings for learning portfolio tracking.</p>
      </div>

      <section className="portfolio-summary">
        <span>Illustrative Portfolio Value</span>
        <h2>{formatMoney(totalValue, "USD")}</h2>
      </section>

      <div className="table-card">
        <h2>Your Sample Holdings</h2>

        <div className="table-wrapper">
          <table className="crypto-table">
            <thead>
              <tr>
                <th>Asset</th>
                <th>Quantity</th>
                <th>Sample Price</th>
                <th>Total Value</th>
              </tr>
            </thead>

            <tbody>
              {holdings.map((coin) => (
                <tr key={coin.symbol}>
                  <td>
                    <strong>{coin.name}</strong>
                    <small className="table-subtitle">{coin.symbol}</small>
                  </td>
                  <td>{coin.quantity}</td>
                  <td>{formatMoney(coin.price, "USD")}</td>
                  <td>
                    {formatMoney(coin.quantity * coin.price, "USD")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
