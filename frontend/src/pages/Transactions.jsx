
const transactions = [
  {
    id: "DEMO-001",
    type: "Demo Buy",
    asset: "BTC",
    amount: "0.01 BTC",
    status: "Simulated"
  },
  {
    id: "DEMO-002",
    type: "Demo Buy",
    asset: "ETH",
    amount: "0.20 ETH",
    status: "Simulated"
  },
  {
    id: "DEMO-003",
    type: "Demo Sell",
    asset: "SOL",
    amount: "1.00 SOL",
    status: "Simulated"
  }
];

export default function Transactions() {
  return (
    <div className="page-container">
      <div className="page-heading">
        <h1>Transactions</h1>
        <p>Example transaction records for the demo application.</p>
      </div>

      <section className="table-card">
        <div className="table-wrapper">
          <table className="crypto-table">
            <thead>
              <tr>
                <th>Reference</th>
                <th>Type</th>
                <th>Asset</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction.id}>
                  <td>{transaction.id}</td>
                  <td>{transaction.type}</td>
                  <td>{transaction.asset}</td>
                  <td>{transaction.amount}</td>
                  <td>
                    <span className="status-label">
                      {transaction.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
