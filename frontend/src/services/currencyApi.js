
const displayRates = {
  NGN: 1,
  USD: 1400,
  EUR: 1515
};

export async function getDisplayRates() {
  return {
    rates: displayRates,
    updatedAt: new Date().toISOString(),
    illustrative: true
  };
}

export function convertDisplayAmount(amount, fromCurrency, toCurrency) {
  const value = Number(amount);

  if (!Number.isFinite(value)) {
    return 0;
  }

  const fromRate = displayRates[fromCurrency];
  const toRate = displayRates[toCurrency];

  if (!fromRate || !toRate) {
    return 0;
  }

  const amountInNaira = value * fromRate;

  return amountInNaira / toRate;
}
