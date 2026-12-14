
import test from "node:test";
import assert from "node:assert/strict";

const BASE_URL = "http://localhost:3000";

test("GET /api/db-test should verify database connection", async () => {
  const response = await fetch(`${BASE_URL}/api/db-test`);
  const data = await response.json();

  assert.equal(response.status, 200);
  assert.equal(data.success, true);
});
