
import { UserRound, ShieldCheck } from "lucide-react";

export default function Profile() {
  return (
    <div className="page-container">
      <div className="page-heading">
        <h1>Profile</h1>
        <p>Demo user profile preview.</p>
      </div>

      <section className="profile-card">
        <div className="profile-avatar">
          <UserRound size={42} />
        </div>

        <h2>CoinPulse Demo User</h2>
        <p>demo@example.com</p>

        <div className="profile-detail">
          <span>Account Type</span>
          <strong>Educational Demo</strong>
        </div>

        <div className="profile-detail">
          <span>Account Status</span>
          <strong className="positive-text">Demo Active</strong>
        </div>

        <div className="profile-detail">
          <span>Security</span>
          <strong>
            <ShieldCheck size={16} /> Authentication not connected
          </strong>
        </div>
      </section>
    </div>
  );
}
