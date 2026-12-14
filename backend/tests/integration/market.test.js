
import test from "node:test";
import assert from "node:assert/strict";

const BASE_URL = "http://localhost:3000";

test("GET /api/markets should return demo markets", async () => {
  const response = await fetch(`${BASE_URL}/api/markets`);
  const data = await response.json();

  assert.equal(response.status, 200);
  assert.equal(data.success, true);
  assert.ok(Array.isArray(data.markets));
});

test("GET /api/markets/BTC should return Bitcoin demo data", async () => {
  const response = await fetch(`${BASE_URL}/api/markets/BTC`);
  const data = await response.json();

  assert.equal(response.status, 200);
  assert.equal(data.success, true);
});
