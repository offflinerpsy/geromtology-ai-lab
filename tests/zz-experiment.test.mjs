import assert from "node:assert/strict";
import test from "node:test";

test("intentional host-pipeline validation failure", () => {
  assert.fail("Intentional failure for the host-pipeline validation experiment");
});
