
import { Link } from "react-router-dom";
import {
  Activity,
  Bell,
  Search,
  UserRound
} from "lucide-react";

export default function Navbar({ searchQuery, onSearch }) {
  return (
    <header className="navbar">
      <Link to="/" className="brand">
        <span className="brand-icon">
          <Activity size={22} />
        </span>
        <span>CoinPulse</span>
      </Link>

      <div className="navbar-search">
        <Search size={17} />

        <input
          type="text"
          placeholder="Search markets..."
          aria-label="Search markets"
          value={searchQuery}
          onChange={(event) => onSearch(event.target.value)}
        />
      </div>

      <div className="navbar-actions">
        <button className="icon-button" aria-label="Notifications">
          <Bell size={19} />
        </button>

        <Link to="/profile" className="profile-link">
          <UserRound size={18} />
          <span>Profile</span>
        </Link>
      </div>
    </header>
  );
}
