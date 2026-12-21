
export default function LiveOverview() {
  return (
    <div className="live-page">
      <div className="live-page-heading">
        <div>
          <span className="live-eyebrow">ACCOUNT OVERVIEW</span>
          <h1>Live Account</h1>
          <p>Explore your live-account interface preview.</p>
        </div>

        <span className="live-status">Preview</span>
      </div>

      <div className="live-notice">
        <strong>Live Account Preview</strong>
        <p>
          This interface is not connected to real-money services.
          Deposits, withdrawals and live trading are disabled.
        </p>
      </div>

      <div className="live-stat-grid">
        <div className="live-stat-card">
          <span>Account Balance</span>
          <h2>—</h2>
          <small>Not connected</small>
        </div>

        <div className="live-stat-card">
          <span>Portfolio Value</span>
          <h2>—</h2>
          <small>Not connected</small>
        </div>

        <div className="live-stat-card">
          <span>Open Positions</span>
          <h2>0</h2>
          <small>Preview only</small>
        </div>

        <div className="live-stat-card">
          <span>Account Status</span>
          <h2>Preview</h2>
          <small>Real-money features disabled</small>
        </div>
      </div>

      <div className="live-panel">
        <h3>Account Information</h3>
        <p>
          Your Live Account interface is separate from your
          CoinPulse Demo Account.
        </p>
        <p>
          No real funds or live financial transactions are
          processed through this preview.
        </p>
      </div>
    </div>
  );
}
