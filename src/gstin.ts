/**
 * GSTIN checksum: the mod-36 algorithm published with the GST returns schema.
 *
 * Character values are 0-9 then A-Z (base 36). Working left to right over the
 * first 14 characters, each character value is multiplied by a factor that
 * alternates 1, 2, 1, 2 ... starting at 1. Each product is folded into
 * `floor(p / 36) + (p % 36)` and the products are summed. The check character
 * is `(36 - sum % 36) % 36`, mapped back through the same alphabet.
 *
 * This is the same shape as a Luhn checksum, in base 36.
 */
import { ENTITY_TYPES, STATE_CODES } from "./state-codes.ts";

export const ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

/**
 * The expected 15th character for the first 14 characters of a GSTIN.
 * @param first14 the first fourteen characters of a GSTIN
 */
export function gstinChecksum(first14: string): string {
  if (first14.length !== 14) {
    throw new RangeError(`gstinChecksum expects 14 characters, received ${first14.length}`);
  }
  const upper = first14.toUpperCase();
  let sum = 0;
  for (let i = 0; i < 14; i++) {
    const value = ALPHABET.indexOf(upper[i]);
    if (value === -1) {
      throw new RangeError(`Invalid GSTIN character "${first14[i]}" at position ${i + 1}`);
    }
    const factor = i % 2 === 0 ? 1 : 2;
    const product = value * factor;
    sum += Math.floor(product / 36) + (product % 36);
  }
  return ALPHABET[(36 - (sum % 36)) % 36];
}

/** PAN layout: five letters, four digits, one letter. */
export const PAN_PATTERN = /^[A-Z]{5}[0-9]{4}[A-Z]$/;

/** Holder types encoded in the 4th character of a PAN. */
export const PAN_HOLDER_TYPES: Record<string, string> = {
  A: "Association of persons (AOP)",
  B: "Body of individuals (BOI)",
  C: "Company",
  F: "Firm / limited liability partnership",
  G: "Government agency",
  H: "Hindu undivided family (HUF)",
  L: "Local authority",
  J: "Artificial juridical person",
  P: "Individual",
  T: "Trust",
};

export interface PanResult {
  valid: boolean;
  reasons: string[];
  holderType?: string;
}

/**
 * Validate a PAN's format. This checks structure only - it does not confirm
 * that the PAN exists in the income tax database.
 */
export function validatePan(pan: string): PanResult {
  const reasons: string[] = [];
  if (typeof pan !== "string" || pan.length === 0) {
    return { valid: false, reasons: ["PAN is empty"] };
  }
  const upper = pan.toUpperCase();
  if (!PAN_PATTERN.test(upper)) {
    reasons.push("PAN must be five letters, four digits, one letter (e.g. ABCDE1234F)");
    return { valid: false, reasons };
  }
  const holderType = PAN_HOLDER_TYPES[upper[3]];
  if (!holderType) {
    reasons.push(`PAN 4th character "${upper[3]}" is not a known holder type`);
    return { valid: false, reasons };
  }
  return { valid: true, reasons: [], holderType };
}

export interface GstinResult {
  valid: boolean;
  reasons: string[];
  parsed?: GstinParts;
}

export interface GstinParts {
  stateCode: string;
  stateName: string;
  pan: string;
  entityNumber: string;
  entityType: string;
  defaultFlag: boolean;
  checksum: string;
}

/**
 * Validate a GSTIN: length, alphabet, state code, embedded PAN, entity code and
 * the mod-36 checksum. Format only - this never calls a government API and does
 * not prove the GSTIN is active.
 */
export function validateGstin(gstin: string): GstinResult {
  const reasons: string[] = [];
  if (typeof gstin !== "string" || gstin.length === 0) {
    return { valid: false, reasons: ["GSTIN is empty"] };
  }
  if (gstin !== gstin.trim()) {
    reasons.push("GSTIN contains leading or trailing whitespace");
  }
  if (gstin.length !== 15) {
    reasons.push(`GSTIN must be exactly 15 characters, received ${gstin.length}`);
    return { valid: false, reasons };
  }
  const upper = gstin.toUpperCase();
  for (let i = 0; i < 15; i++) {
    if (ALPHABET.indexOf(upper[i]) === -1) {
      reasons.push(`Character "${gstin[i]}" at position ${i + 1} is not 0-9 or A-Z`);
    }
  }
  if (reasons.length) return { valid: false, reasons };

  const stateCode = upper.slice(0, 2);
  for (let i = 0; i < 2; i++) {
    if (!/[0-9]/.test(stateCode[i])) {
      reasons.push("First two characters must be a numeric state code");
    }
  }
  const stateName = STATE_CODES[stateCode];
  if (!stateName) reasons.push(`State code "${stateCode}" is not an issued GST state code`);

  const pan = upper.slice(2, 12);
  const panResult = validatePan(pan);
  if (!panResult.valid) reasons.push(...panResult.reasons.map((r) => `Embedded PAN: ${r}`));

  const entityNumber = upper[12];
  const entityType = ENTITY_TYPES[entityNumber];
  if (!entityType) reasons.push(`Entity code "${entityNumber}" at position 13 is not recognised`);

  const defaultFlag = upper[13] === "Z";
  if (!defaultFlag) reasons.push('Character 14 must be "Z" (the default registration flag)');

  const checksum = upper[14];
  const expected = gstinChecksum(upper.slice(0, 14));
  if (checksum !== expected) {
    reasons.push(`Checksum "${checksum}" does not match the computed "${expected}"`);
  }

  if (reasons.length) return { valid: false, reasons };
  return {
    valid: true,
    reasons: [],
    parsed: {
      stateCode,
      stateName,
      pan,
      entityNumber,
      entityType,
      defaultFlag,
      checksum,
    },
  };
}

/** Split a GSTIN into its parts without judging validity. */
export function parseGstin(gstin: string): GstinParts | null {
  if (typeof gstin !== "string" || gstin.length !== 15) return null;
  const upper = gstin.toUpperCase();
  const stateCode = upper.slice(0, 2);
  const entityNumber = upper[12];
  return {
    stateCode,
    stateName: STATE_CODES[stateCode] ?? "Unknown",
    pan: upper.slice(2, 12),
    entityNumber,
    entityType: ENTITY_TYPES[entityNumber] ?? "Unknown",
    defaultFlag: upper[13] === "Z",
    checksum: upper[14],
  };
}

/** Build a structurally valid GSTIN from a PAN and state code (see tests). */
export function buildGstin(stateCode: string, pan: string, entityNumber = "1"): string {
  const base = `${stateCode}${pan.toUpperCase()}${entityNumber}Z`;
  return base + gstinChecksum(base);
}
