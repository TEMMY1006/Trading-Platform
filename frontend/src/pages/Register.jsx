
import { Link } from "react-router-dom";

export default function Register() {
  function handleSubmit(event) {
    event.preventDefault();
    alert("Demo registration form only. Account creation is not connected.");
  }

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Create Account</h1>
        <p>Preview the CoinPulse registration interface.</p>

        <label htmlFor="register-name">Full Name</label>
        <input
          id="register-name"
          type="text"
          placeholder="Enter your name"
          required
        />

        <label htmlFor="register-email">Email Address</label>
        <input
          id="register-email"
          type="email"
          placeholder="Enter your email"
          required
        />

        <label htmlFor="register-password">Password</label>
        <input
          id="register-password"
          type="password"
          placeholder="Password field preview"
          required
        />

        <button type="submit" className="primary-button auth-submit">
          Create Demo Account
        </button>

        <p className="auth-bottom">
          Already have an account? <Link to="/login">Login</Link>
        </p>

        <p className="small-note">
          This form does not create accounts or securely store credentials.
          Do not enter a real password.
        </p>
      </form>
    </div>
  );
}
