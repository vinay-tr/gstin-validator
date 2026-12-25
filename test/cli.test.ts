import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { buildGstin } from "../src/index.ts";

const cli = fileURLToPath(new URL("../bin/cli.ts", import.meta.url));

test("the CLI prints the parsed parts of a valid GSTIN", () => {
  const gstin = buildGstin("29", "ABCPE1234F");
  const result = spawnSync(process.execPath, [cli, gstin], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Karnataka/);
  assert.match(result.stdout, /ABCPE1234F/);
  assert.match(result.stdout, /checksum/);
});

test("the CLI reports invalid input on stderr and exits unsuccessfully", () => {
  const gstin = buildGstin("29", "ABCPE1234F");
  const invalid = gstin.slice(0, -1) + (gstin.endsWith("0") ? "1" : "0");
  const result = spawnSync(process.execPath, [cli, invalid], { encoding: "utf8" });
  assert.equal(result.status, 1);
  assert.equal(result.stdout, "");
  assert.match(result.stderr, /Checksum/);
});

test("the CLI requires exactly one GSTIN", () => {
  const gstin = buildGstin("29", "ABCPE1234F");
  for (const args of [[], [gstin, gstin]]) {
    const result = spawnSync(process.execPath, [cli, ...args], { encoding: "utf8" });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /Usage: gstin-validator/);
  }
});
