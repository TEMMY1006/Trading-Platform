
import { useState } from "react";
import PriceChart from "../components/PriceChart";
import OrderBook from "../components/OrderBook";
import TradingPanel from "../components/TradingPanel";

export default function Trading() {
  const [orders, setOrders] = useState([]);

  function addOrder(order) {
    setOrders((currentOrders) => [order, ...currentOrders]);
  }

  return (
    <div className="page-container">
      <div className="page-heading">
        <h1>Paper Trading</h1>
        <p>Learn how orders work without using real money.</p>
      </div>

      <div className="trading-layout">
        <div className="trading-main">
          <PriceChart />
          <OrderBook />
        </div>

        <TradingPanel onSubmitOrder={addOrder} />
      </div>

      <section className="table-card">
        <div className="section-heading">
          <div>
            <h2>Demo Order History</h2>
            <p>Your simulated orders in this session</p>
          </div>
        </div>

        {orders.length === 0 ? (
          <p className="empty-state">No demo orders recorded yet.</p>
        ) : (
          <div className="table-wrapper">
            <table className="crypto-table">
              <thead>
                <tr>
                  <th>Side</th>
                  <th>Asset</th>
                  <th>Quantity</th>
                  <th>Sample Price</th>
                  <th>Order Value</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td>{order.side.toUpperCase()}</td>
                    <td>{order.symbol}</td>
                    <td>{order.quantity}</td>
                    <td>${order.price.toLocaleString("en-US")}</td>
                    <td>${order.total.toLocaleString("en-US", {
                      maximumFractionDigits: 2
                    })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
