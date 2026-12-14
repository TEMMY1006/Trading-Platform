
import { Search } from "lucide-react";
import CryptoTable from "../components/CryptoTable";

export default function Markets({ searchQuery, onSearch }) {
  return (
    <div className="page-container">
      <div className="page-heading">
        <h1>Markets</h1>
        <p>Explore the sample cryptocurrency market list.</p>
      </div>

      <div className="market-search">
        <Search size={19} />

        <input
          type="search"
          placeholder="Search by coin name or symbol..."
          value={searchQuery}
          onChange={(event) => onSearch(event.target.value)}
        />
      </div>

      <CryptoTable searchTerm={searchQuery} />

      <p className="small-note">
        Prices and percentage changes are illustrative sample values, not
        live market quotes.
      </p>
    </div>
  );
}
