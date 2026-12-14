
export const formatCurrency = (
  amount,
  currency = "USD"
) => {
  const supportedCurrencies = ["NGN", "USD", "EUR"];

  if (!supportedCurrencies.includes(currency)) {
    throw new Error("Unsupported currency.");
  }

  if (!Number.isFinite(Number(amount))) {
    throw new Error("Invalid amount.");
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency
  }).format(Number(amount));
};

export default formatCurrency;