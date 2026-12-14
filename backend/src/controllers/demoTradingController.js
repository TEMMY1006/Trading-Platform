
const demoMarkets = {
  BTC: { name: "Bitcoin", price: 95000 },
  ETH: { name: "Ethereum", price: 3500 },
  SOL: { name: "Solana", price: 180 },
  BNB: { name: "BNB", price: 650 },
  XRP: { name: "XRP", price: 2.2 }
};

// Get a demo market price
export const getDemoPrice = (symbol) => {
  const asset = demoMarkets[String(symbol).toUpperCase()];

  if (!asset) {
    throw new Error("Unsupported demo asset.");
  }

  return asset.price;
};

// Get all demo market prices
export const getDemoMarkets = () => {
  return Object.entries(demoMarkets).map(([symbol, asset]) => ({
    symbol,
    name: asset.name,
    price: asset.price,
    currency: "USD",
    mode: "demo"
  }));
};

// Validate a simulated order
export const validateDemoOrder = ({
  asset_symbol,
  order_type,
  quantity
}) => {
  const symbol = String(asset_symbol || "").toUpperCase();
  const type = String(order_type || "").toUpperCase();
  const amount = Number(quantity);

  if (!demoMarkets[symbol]) {
    throw new Error("Unsupported demo asset.");
  }

  if (!["BUY", "SELL"].includes(type)) {
    throw new Error("Order type must be BUY or SELL.");
  }

  if (
    !Number.isFinite(amount) ||
    amount <= 0 ||
    amount > 1000000
  ) {
    throw new Error("Invalid order quantity.");
  }

  return {
    asset_symbol: symbol,
    order_type: type,
    quantity: amount,
    execution_price: demoMarkets[symbol].price,
    total: Number((amount * demoMarkets[symbol].price).toFixed(2)),
    currency: "USD",
    mode: "paper-trading"
  };
};

// Calculate simulated order value
export const calculateOrderTotal = (symbol, quantity) => {
  const price = getDemoPrice(symbol);
  const amount = Number(quantity);

  if (!Number.isFinite(amount) || amount <= 0) {
    throw new Error("Quantity must be positive.");
  }

  return Number((price * amount).toFixed(2));
};

export default {
  getDemoPrice,
  getDemoMarkets,
  validateDemoOrder,
  calculateOrderTotal
};
