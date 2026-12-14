
import test from "node:test";
import assert from "node:assert/strict";

const BASE_URL = "http://localhost:3000";

test("GET /api/health should return healthy status", async () => {
  const response = await fetch(`${BASE_URL}/api/health`);
  const data = await response.json();

  assert.equal(response.status, 200);
  assert.equal(data.success, true);
  assert.equal(data.status, "Healthy");
  assert.equal(data.mode, "Paper Trading Demo");
});
