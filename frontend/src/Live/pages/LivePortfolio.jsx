
export default function LivePortfolio() {
  return (
    <div className="live-page">
      <div className="live-page-heading">
        <div>
          <span className="live-eyebrow">ASSET OVERVIEW</span>
          <h1>Portfolio</h1>
          <p>Live portfolio interface preview.</p>
        </div>
      </div>

      <div className="live-panel live-empty-state">
        <div className="live-empty-icon">◈</div>
        <h3>No portfolio connected</h3>
        <p>
          Portfolio information will appear here when a supported
          read-only data source is connected.
        </p>
      </div>
    </div>
  );
}
