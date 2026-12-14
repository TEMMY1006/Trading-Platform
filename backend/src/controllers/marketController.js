
import {
  getDemoMarkets,
  getDemoPrice,
  getSupportedAssets
} from "../services/demoTradingService.js";

export const getAllMarkets = (req, res) => {
  res.json({
    success: true,
    mode: "paper-trading-demo",
    markets: getDemoMarkets()
  });
};

export const getMarketById = (req, res) => {
  try {
    const symbol = req.params.id.toUpperCase();

    const price = getDemoPrice(symbol);

    const market = getDemoMarkets().find(
      item => item.symbol === symbol
    );

    res.json({
      success: true,
      market: {
        ...market,
        price
      }
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
};
