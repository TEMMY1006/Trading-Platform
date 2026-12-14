
const asks = [
  { price: "67,320.00", amount: "0.42" },
  { price: "67,310.00", amount: "0.31" },
  { price: "67,300.00", amount: "0.58" },
  { price: "67,290.00", amount: "0.25" }
];

const bids = [
  { price: "67,280.00", amount: "0.36" },
  { price: "67,270.00", amount: "0.62" },
  { price: "67,260.00", amount: "0.45" },
  { price: "67,250.00", amount: "0.73" }
];

export default function OrderBook() {
  return (
    <section className="order-book-card">
      <div className="section-heading">
        <div>
          <h2>Order Book</h2>
          <p>Simulated BTC orders</p>
        </div>
      </div>

      <div className="order-book-header">
        <span>Price (USD)</span>
        <span>Amount (BTC)</span>
      </div>

      <div className="order-list">
        {asks.map((order, index) => (
          <div className="order-row ask-row" key={`ask-${index}`}>
            <span>{order.price}</span>
            <span>{order.amount}</span>
          </div>
        ))}
      </div>

      <div className="order-book-middle">
        $67,280.00
        <small>Illustrative price</small>
      </div>

      <div className="order-list">
        {bids.map((order, index) => (
          <div className="order-row bid-row" key={`bid-${index}`}>
            <span>{order.price}</span>
            <span>{order.amount}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
