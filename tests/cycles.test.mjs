import test from "node:test";
import assert from "node:assert/strict";
import * as d from "../src/domain/cycles.ts";
test("cycles rules", () => {
  const session = d.start("work", 2, 1000);
  assert.equal(d.remaining(session.end, 1000), 120);
  assert.equal(d.remaining(session.end, 123000), 0);
  assert.throws(() => d.start("x", 0, 0));
});
