
import test from "node:test";
import assert from "node:assert/strict";

import {
  getDemoPrice,
  getDemoMarkets,
  validateDemoOrder,
  calculateOrderTotal,
  calculatePortfolioValue,
  getSupportedAssets
} from "../../src/services/demoTradingService.js";

test("should return the Bitcoin demo price", () => {
  assert.equal(getDemoPrice("BTC"), 95000);
});

test("should support lowercase asset symbols", () => {
  assert.equal(getDemoPrice("btc"), 95000);
});

test("should return all demo markets", () => {
  const markets = getDemoMarkets();

  assert.ok(Array.isArray(markets));
  assert.ok(markets.length > 0);
  assert.equal(markets[0].mode, "paper-trading");
});

test("should return supported assets", () => {
  const assets = getSupportedAssets();

  assert.ok(assets.includes("BTC"));
  assert.ok(assets.includes("ETH"));
});

test("should validate a simulated BUY order", () => {
  const order = validateDemoOrder({
    asset_symbol: "BTC",
    order_type: "BUY",
    quantity: 0.01
  });

  assert.equal(order.status, "SIMULATED");
  assert.equal(order.total, 950);
  assert.equal(order.mode, "paper-trading");
});

test("should reject an unsupported asset", () => {
  assert.throws(
    () => getDemoPrice("UNKNOWN"),
    /Unsupported demo asset/
  );
});

test("should reject an invalid order type", () => {
  assert.throws(
    () => validateDemoOrder({
      asset_symbol: "BTC",
      order_type: "INVALID",
      quantity: 1
    }),
    /Order type must be BUY or SELL/
  );
});

test("should reject zero quantity", () => {
  assert.throws(
    () => validateDemoOrder({
      asset_symbol: "BTC",
      order_type: "BUY",
      quantity: 0
    }),
    /Invalid order quantity/
  );
});

test("should calculate order total", () => {
  assert.equal(calculateOrderTotal("ETH", 2), 7000);
});

test("should calculate portfolio value", () => {
  const portfolio = calculatePortfolioValue("BTC", 0.5);

  assert.equal(portfolio.current_value, 47500);
  assert.equal(portfolio.currency, "USD");
});
