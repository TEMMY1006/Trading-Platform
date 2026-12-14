
import {
  getDemoMarkets,
  getDemoPrice,
  getSupportedAssets
} from "./demoTradingService.js";

export const getAllMarkets = () => {
  return getDemoMarkets();
};

export const getMarketBySymbol = (symbol) => {
  const normalized = String(symbol).toUpperCase();

  if (!getSupportedAssets().includes(normalized)) {
    throw new Error("Market not found.");
  }

  return getDemoMarkets().find(
    (market) => market.symbol === normalized
  );
};

export const getMarketPrice = (symbol) => {
  return getDemoPrice(symbol);
};

export default {
  getAllMarkets,
  getMarketBySymbol,
  getMarketPrice
};
