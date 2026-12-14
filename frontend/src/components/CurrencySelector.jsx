
export default function CurrencySelector({ currency, onChange }) {
  return (
    <div className="currency-selector">
      <label htmlFor="display-currency">Display currency</label>

      <select
        id="display-currency"
        value={currency}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="NGN">NGN - Naira</option>
        <option value="USD">USD - US Dollar</option>
        <option value="EUR">EUR - Euro</option>
      </select>
    </div>
  );
}
