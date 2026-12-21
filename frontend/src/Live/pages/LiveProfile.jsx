
export default function LiveProfile() {
  const user = JSON.parse(
    sessionStorage.getItem("coinpulseUser") || "{}"
  );

  return (
    <div className="live-page">
      <div className="live-page-heading">
        <div>
          <span className="live-eyebrow">ACCOUNT SETTINGS</span>
          <h1>Profile</h1>
          <p>Live Account profile preview.</p>
        </div>
      </div>

      <div className="live-panel">
        <div className="live-profile-avatar">
          {user.full_name?.charAt(0)?.toUpperCase() || "U"}
        </div>

        <h2>{user.full_name || "CoinPulse User"}</h2>
        <p>{user.email || "No email available"}</p>

        <div className="live-profile-info">
          <div>
            <span>Account Type</span>
            <strong>Live Account Preview</strong>
          </div>

          <div>
            <span>Account Status</span>
            <strong>Preview Only</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
