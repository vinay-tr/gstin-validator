import test from "node:test";
import assert from "node:assert/strict";
import { STATE_CODES } from "../src/state-codes.ts";

const entries = Object.entries(STATE_CODES);

test("the state-code table uses two-digit codes", () => {
  assert.ok(entries.length > 0, "the table must not be empty");
  for (const [code] of entries) {
    assert.match(code, /^[0-9]{2}$/, `invalid state code: ${JSON.stringify(code)}`);
  }
});

test("each state code has a non-blank name", () => {
  for (const [code, name] of entries) {
    assert.ok(name.trim().length > 0, `missing name for state code ${code}`);
  }
});

test("state names are unique", () => {
  const codesByName = new Map<string, string>();
  for (const [code, name] of entries) {
    const key = name.trim().toLowerCase();
    const previous = codesByName.get(key);
    assert.equal(previous, undefined, `state codes ${previous} and ${code} both use "${name}"`);
    codesByName.set(key, code);
  }
});
