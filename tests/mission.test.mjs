import assert from "node:assert/strict";
import test from "node:test";
import { dashboardTotals } from "../src/components/dashboard/mission.mjs";

test("the initial dashboard shows the sample totals until a mission succeeds", () => {
  for (const result of [null, "false", ""]) {
    assert.deepEqual(dashboardTotals(result), { trees: 2450, co2: 35.2 });
  }
});

test("a successful mission adds its impact once, including fractional tonnes", () => {
  for (let render = 0; render < 2; render++) {
    assert.deepEqual(dashboardTotals("true"), { trees: 2700, co2: 39.4 });
  }
});
