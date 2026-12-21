
export default function LiveTransactions() {
  return (
    <div className="live-page">
      <div className="live-page-heading">
        <div>
          <span className="live-eyebrow">ACCOUNT RECORDS</span>
          <h1>Transactions</h1>
          <p>Transaction history interface preview.</p>
        </div>
      </div>

      <div className="live-notice">
        Real deposits and withdrawals are not available.
      </div>

      <div className="live-panel live-empty-state">
        <div className="live-empty-icon">↔</div>
        <h3>No transactions available</h3>
        <p>
          No real-money transaction records are connected to this
          preview.
        </p>
      </div>
    </div>
  );
}
