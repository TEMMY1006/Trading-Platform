
export default function Footer() {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} CoinPulse. All rights reserved.
      </p>

      <p>
        Educational market dashboard. Prices and trading activity are
        simulated where indicated.
      </p>
    </footer>
  );
}
