
const demoMarkets = {
  BTC: {
    name: "Bitcoin",
    price: 95000
  },
  ETH: {
    name: "Ethereum",
    price: 3500
  },
  SOL: {
    name: "Solana",
    price: 180
  },
  BNB: {
    name: "BNB",
    price: 650
  },
  XRP: {
    name: "XRP",
    price: 2.2
  }
};

// Get one demo market price
export const getDemoPrice = (symbol) => {
  const asset = demoMarkets[String(symbol).toUpperCase()];

  if (!asset) {
    throw new Error("Unsupported demo asset.");
  }

  return asset.price;
};

// Get all demo markets
export const getDemoMarkets = () => {
  return Object.entries(demoMarkets).map(([symbol, asset]) => ({
    symbol,
    name: asset.name,
    price: asset.price,
    currency: "USD",
    mode: "paper-trading"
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

  const price = getDemoPrice(symbol);
  const total = Number((price * amount).toFixed(2));

  return {
    asset_symbol: symbol,
    asset_name: demoMarkets[symbol].name,
    order_type: type,
    quantity: amount,
    execution_price: price,
    total,
    currency: "USD",
    status: "SIMULATED",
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

// Calculate the value of a virtual portfolio asset
export const calculatePortfolioValue = (symbol, quantity) => {
  const price = getDemoPrice(symbol);
  const amount = Number(quantity);

  if (!Number.isFinite(amount) || amount < 0) {
    throw new Error("Invalid portfolio quantity.");
  }

  return {
    asset_symbol: String(symbol).toUpperCase(),
    quantity: amount,
    current_price: price,
    current_value: Number((price * amount).toFixed(2)),
    currency: "USD"
  };
};

// Get supported demo assets
export const getSupportedAssets = () => {
  return Object.keys(demoMarkets);
};

export default {
  getDemoPrice,
  getDemoMarkets,
  validateDemoOrder,
  calculateOrderTotal,
  calculatePortfolioValue,
  getSupportedAssets
};
