
export default function LiveMarkets() {
  const markets = [
    { name: "Bitcoin", symbol: "BTC", price: "$95,000" },
    { name: "Ethereum", symbol: "ETH", price: "$3,400" },
    { name: "Solana", symbol: "SOL", price: "$180" },
    { name: "BNB", symbol: "BNB", price: "$650" }
  ];

  return (
    <div className="live-page">
      <div className="live-page-heading">
        <div>
          <span className="live-eyebrow">MARKET EXPLORER</span>
          <h1>Markets</h1>
          <p>Illustrative market data for interface preview.</p>
        </div>
      </div>

      <div className="live-notice">
        Displayed prices are sample values, not executable quotes.
      </div>

      <div className="live-panel">
        <div className="live-panel-heading">
          <h3>Market Overview</h3>
          <span>Sample data</span>
        </div>

        <div className="live-market-list">
          {markets.map((coin) => (
            <div className="live-market-row" key={coin.symbol}>
              <div>
                <strong>{coin.name}</strong>
                <span>{coin.symbol}</span>
              </div>
              <strong>{coin.price}</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
