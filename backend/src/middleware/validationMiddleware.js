
export const validateRegistration = (req, res, next) => {
  const { full_name, email, password } = req.body;

  if (
    !full_name ||
    typeof full_name !== "string" ||
    full_name.trim().length < 2
  ) {
    return res.status(400).json({
      success: false,
      message: "Enter a valid full name."
    });
  }

  if (
    !email ||
    typeof email !== "string" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return res.status(400).json({
      success: false,
      message: "Enter a valid email address."
    });
  }

  if (
    !password ||
    typeof password !== "string" ||
    password.length < 8
  ) {
    return res.status(400).json({
      success: false,
      message: "Password must contain at least 8 characters."
    });
  }

  next();
};

export const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  if (
    !email ||
    typeof email !== "string" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return res.status(400).json({
      success: false,
      message: "Enter a valid email address."
    });
  }

  if (!password || typeof password !== "string") {
    return res.status(400).json({
      success: false,
      message: "Password is required."
    });
  }

  next();
};

export const validateOrder = (req, res, next) => {
  const { asset_symbol, order_type, quantity } = req.body;

  const supportedAssets = ["BTC", "ETH", "SOL", "BNB", "XRP"];

  const symbol =
    typeof asset_symbol === "string"
      ? asset_symbol.toUpperCase()
      : "";

  const type =
    typeof order_type === "string"
      ? order_type.toUpperCase()
      : "";

  const amount = Number(quantity);

  if (!supportedAssets.includes(symbol)) {
    return res.status(400).json({
      success: false,
      message: "Unsupported cryptocurrency."
    });
  }

  if (!["BUY", "SELL"].includes(type)) {
    return res.status(400).json({
      success: false,
      message: "Order type must be BUY or SELL."
    });
  }

  if (
    !Number.isFinite(amount) ||
    amount <= 0 ||
    amount > 1000000
  ) {
    return res.status(400).json({
      success: false,
      message: "Enter a valid order quantity."
    });
  }

  req.body.asset_symbol = symbol;
  req.body.order_type = type;
  req.body.quantity = amount;

  next();
};

export const validateProfileUpdate = (req, res, next) => {
  const { full_name } = req.body;

  if (
    !full_name ||
    typeof full_name !== "string" ||
    full_name.trim().length < 2 ||
    full_name.trim().length > 100
  ) {
    return res.status(400).json({
      success: false,
      message: "Full name must be between 2 and 100 characters."
    });
  }

  req.body.full_name = full_name.trim();

  next();
};

export const validateCurrencyConversion = (req, res, next) => {
  const { amount, from, to } = req.query;

  const supportedCurrencies = ["NGN", "USD", "EUR"];
  const value = Number(amount);

  if (
    amount === undefined ||
    !Number.isFinite(value) ||
    value < 0
  ) {
    return res.status(400).json({
      success: false,
      message: "Enter a valid conversion amount."
    });
  }

  if (
    !supportedCurrencies.includes(String(from).toUpperCase()) ||
    !supportedCurrencies.includes(String(to).toUpperCase())
  ) {
    return res.status(400).json({
      success: false,
      message: "Supported currencies are NGN, USD and EUR."
    });
  }

  next();
};
