
import test from "node:test";
import assert from "node:assert/strict";

import { formatCurrency } from "../../src/utils/formatCurrency.js";

test("should format Nigerian Naira", () => {
  const result = formatCurrency(35000, "NGN");

  assert.ok(result.includes("35,000"));
});

test("should format US Dollars", () => {
  const result = formatCurrency(100, "USD");

  assert.ok(result.includes("100"));
});

test("should format Euros", () => {
  const result = formatCurrency(200, "EUR");

  assert.ok(result.includes("200"));
});

test("should reject unsupported currencies", () => {
  assert.throws(
    () => formatCurrency(100, "XYZ"),
    /Unsupported currency/
  );
});
