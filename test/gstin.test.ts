import test from "node:test";
import assert from "node:assert/strict";
import {
  buildGstin,
  gstinChecksum,
  parseGstin,
  validateGstin,
  validatePan,
} from "../src/gstin.ts";

// A GSTIN that is public in the GST portal's own documentation examples.
const PUBLIC_EXAMPLE = "27AAPFU0939F1ZV";

test("checksum reproduces the documented example", () => {
  assert.equal(gstinChecksum(PUBLIC_EXAMPLE.slice(0, 14)), "V");
  assert.equal(validateGstin(PUBLIC_EXAMPLE).valid, true);
});

test("every generated GSTIN validates and round-trips through parseGstin", () => {
  const pans = ["ABCPE1234F", "AAACR5055K", "AAGCB7383J", "PANAB1234C"];
  for (const pan of pans) {
    for (const state of ["07", "27", "29", "33", "36"]) {
      for (const entity of ["1", "2", "4"]) {
        const gstin = buildGstin(state, pan, entity);
        assert.equal(gstin.length, 15);
        const result = validateGstin(gstin);
        assert.equal(result.valid, true, `${gstin} should be valid: ${result.reasons.join("; ")}`);
        assert.equal(result.parsed?.pan, pan);
        assert.equal(result.parsed?.stateCode, state);
        assert.equal(result.parsed?.entityNumber, entity);
      }
    }
  }
});

test("a single changed character is rejected by the checksum", () => {
  const good = buildGstin("29", "ABCPE1234F");
  for (let i = 0; i < 14; i++) {
    const char = good[i] === "0" ? "1" : "0";
    const mutated = good.slice(0, i) + char + good.slice(i + 1);
    const result = validateGstin(mutated);
    assert.equal(result.valid, false, `mutation at ${i} should fail`);
    assert.ok(
      result.reasons.some((r) => r.startsWith("Checksum")),
      `mutation at ${i} should be caught by the checksum, got: ${result.reasons.join("; ")}`,
    );
  }
});

test("length, whitespace and alphabet are reported separately", () => {
  assert.match(validateGstin("29ABCPE1234F1Z").reasons[0], /15 characters/);
  assert.ok(validateGstin(" 29ABCPE1234F1Z5").reasons.some((r) => /whitespace/.test(r)));
  assert.ok(validateGstin("29ABCPE1234F1Z$").reasons.some((r) => /not 0-9 or A-Z/.test(r)));
  assert.equal(validateGstin("").valid, false);
});

test("unknown state code and entity code are named in the reasons", () => {
  const gstin = buildGstin("24", "ABCPE1234F", "9");
  const result = validateGstin(gstin);
  assert.equal(result.valid, true, result.reasons.join("; "));
  assert.equal(result.parsed?.stateName, "Gujarat");

  // "25" is not an issued GST state code (it was never allotted).
  const badState = "25" + gstin.slice(2);
  assert.ok(validateGstin(badState).reasons.some((r) => /State code/.test(r)));

  const badEntity = gstin.slice(0, 12) + "Q" + gstin.slice(13);
  assert.ok(validateGstin(badEntity).reasons.some((r) => /Entity code/.test(r)));
});

test("the 14th character must be Z", () => {
  const good = buildGstin("29", "ABCPE1234F");
  const notZ = good.slice(0, 13) + "Y" + gstinChecksum(good.slice(0, 13) + "Y");
  assert.ok(validateGstin(notZ).reasons.some((r) => /must be "Z"/.test(r)));
});

test("PAN holder type is decoded from the 4th character", () => {
  assert.equal(validatePan("ABCFE1234F").holderType, "Firm / limited liability partnership");
  assert.equal(validatePan("ABCPE1234F").holderType, "Individual");
  assert.equal(validatePan("abcpe1234f").valid, true);
  assert.equal(validatePan("ABCD1234F").valid, false);
  assert.ok(validatePan("ABCDZ1234F").reasons[0].includes("holder type"));
});

test("parseGstin never throws on junk", () => {
  assert.equal(parseGstin("nope"), null);
  assert.equal(parseGstin(""), null);
  const parts = parseGstin(PUBLIC_EXAMPLE);
  assert.equal(parts?.stateName, "Maharashtra");
  assert.equal(parts?.defaultFlag, true);
});
