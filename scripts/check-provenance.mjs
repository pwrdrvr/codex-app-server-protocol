// Verify the package and documentation agree after clean-room regeneration.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { matchesGenerator } from "./version.mjs";

const pkg = JSON.parse(readFileSync("package.json", "utf8"));
assert.ok(
  matchesGenerator(pkg.version, pkg.codexCliVersion),
  `Package ${pkg.version} does not match codex-cli ${pkg.codexCliVersion}`,
);
assert.equal(pkg.codexExperimental, true, "Expected the experimental protocol surface");

const count = readdirSync("src", { recursive: true }).filter(path => path.endsWith(".ts")).length;
const readme = readFileSync("README.md", "utf8");
const expected = `Current generated source: **\`codex-cli ${pkg.codexCliVersion}\`** (${count} generated \`.ts\` files`;
assert.ok(readme.includes(expected), `Update README.md to match: ${expected}`);
