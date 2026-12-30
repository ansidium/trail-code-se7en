import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";

test("SE7EN does not publish upstream packages or deploy the hosted relay", () => {
  const workflows = new URL("../.github/workflows/", import.meta.url);
  for (const name of ["release.yml", "relay.yml"]) {
    assert.equal(existsSync(new URL(name, workflows)), false, name);
  }
  for (const name of readdirSync(workflows)) {
    assert.doesNotMatch(readFileSync(new URL(name, workflows), "utf8"), /wrangler deploy|npm publish/);
  }
});
