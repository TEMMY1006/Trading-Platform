
import { useNavigate } from "react-router-dom";

export default function LiveNavbar() {
  const navigate = useNavigate();

  return (
    <header className="live-navbar">
      <div className="live-brand">
        <span className="live-brand-icon">C</span>
        <span>COINPULSE</span>
      </div>

      <div className="live-navbar-right">
        <span className="live-preview-badge">
          LIVE ACCOUNT PREVIEW
        </span>

        <button
          className="live-demo-btn"
          onClick={() => navigate("/dashboard")}
        >
          Demo Account
        </button>
      </div>
    </header>
  );
}
