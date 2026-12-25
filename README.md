# gstin-validator

Validate Indian GSTINs and PANs offline — structure, state code, embedded PAN, entity code and the **mod-36 checksum** that most libraries skip.

> **Scope:** this package validates *format and checksum only*. It never calls a government API and cannot tell you whether a GSTIN is active, cancelled or belongs to the business you think it does. For that, use the GST portal or an authorised GSP.

```bash
npm install gstin-validator
```

```ts
import { validateGstin, parseGstin, validatePan } from "gstin-validator";

validateGstin("27AAPFU0939F1ZV");
// { valid: true, reasons: [], parsed: { stateCode: "27", stateName: "Maharashtra", pan: "AAPFU0939F", entityNumber: "1", entityType: "Regular taxpayer", defaultFlag: true, checksum: "V" } }

validateGstin("27AAPFU0939F1ZX");
// { valid: false, reasons: ['Checksum "X" does not match the computed "V"'] }

validatePan("ABCPE1234F");
// { valid: true, reasons: [], holderType: "Individual" }
```

## Command line

```bash
# Example generated with buildGstin("29", "ABCPE1234F")
npx gstin-validator 29ABCPE1234F1Z7
```

Pass one GSTIN to print its parsed parts as a table. Invalid input prints the validation reasons to stderr and exits with status 1. The check runs offline.

## Why another validator

Most GSTIN validators are a regular expression. A regex cannot tell you that `29ABCDE1234F1Z5` fails the checksum, that state code `25` was never allotted, or that the 4th character of the embedded PAN says the holder is a company rather than an individual. This one checks all of it, in 15 characters, with no network call and no dependencies.

## API

| Export | What it does |
| --- | --- |
| `validateGstin(gstin)` | Full validation. Returns `{ valid, reasons[], parsed? }`. Every reason is a human-readable sentence. |
| `gstinChecksum(first14)` | The expected 15th character for the first 14 characters. |
| `parseGstin(gstin)` | Splits a 15-character GSTIN into parts. Never throws. |
| `buildGstin(stateCode, pan, entityNumber)` | Builds a structurally valid GSTIN — useful for test fixtures. |
| `validatePan(pan)` | PAN format plus the holder-type letter (4th character). |
| `STATE_CODES`, `ENTITY_TYPES`, `PAN_HOLDER_TYPES` | The lookup tables, exported so you can label your own UI. |

`validateGstin` reports **every** problem it finds, not just the first, so you can show a form field with all its errors at once.

## Checksum

The 15th character is a mod-36 (Luhn-style, base 36) checksum over the first 14. Characters are valued `0-9 → 0-9`, `A-Z → 10-35`. Factors alternate `1, 2, 1, 2…` left to right; each product is folded with `floor(p / 36) + (p % 36)` and summed; the check character is `(36 − sum mod 36) mod 36`.

The test suite reproduces `27AAPFU0939F1ZV` (a GSTIN published in the portal's own documentation) and proves that flipping any single one of the first 14 characters is caught.

## Requirements

- Node.js 23.6+ (the source and tests run directly through Node's built-in type stripping).
- For Node 20/22, add a bundler or use `tsx`.

## Development

```bash
npm test     # node --test, no dependencies
```

Run `npm install` before `npm pack`. The prepack step compiles the CLI and its imports to JavaScript because Node does not strip types inside `node_modules`. The package has no runtime dependencies.

## Licence

MIT © Vinay Kumar
