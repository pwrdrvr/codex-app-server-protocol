import assert from "node:assert/strict";
import test from "node:test";
import { matchesGenerator } from "./version.mjs";

test("packaging-only prereleases keep the released generator version", () => {
  assert.ok(matchesGenerator("0.177.3-next.1", "0.177.3"));
  assert.ok(!matchesGenerator("0.177.4-next.1", "0.177.3"));
  assert.ok(!matchesGenerator("0.177.3-next.01", "0.177.3"));
  assert.ok(!matchesGenerator("0.177.3-next.1.extra", "0.177.3"));
});

test("a generator prerelease must retain its exact suffix", () => {
  const alpha = "0.177.3-alpha.1";
  assert.ok(matchesGenerator(alpha, alpha));
  assert.ok(!matchesGenerator("0.177.3", alpha));
  assert.ok(!matchesGenerator(alpha, "0.177.3"));
  assert.ok(!matchesGenerator(alpha + "-next.1", alpha));
});
