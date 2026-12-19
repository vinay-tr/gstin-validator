# Day-one issues

Paste-ready issue drafts. Labels in brackets.

## 1. [good first issue] Add a CLI so the validator runs without writing code
`npx gstin-validator 27AAPFU0939F1ZV` should print the parsed parts and exit non-zero when invalid. Small `bin/cli.ts`, read `process.argv`, reuse `validateGstin`, print a compact table. Add one test using `node:child_process`.

## 2. [good first issue] Document every state code with a test
`src/state-codes.ts` is data with no coverage. Add a test that asserts each key is two digits, each value is non-empty, and that the table has no duplicate names. Cheap, real, and it stops typos shipping.

## 3. [enhancement] Ship a `dist/` build for Node 18 and 20
Right now consumers need Node 23.6+. Add a publish-time `tsc` step and matching `exports` map so older Node projects can use the package. Keep the source-first workflow for development.

## 4. [enhancement] Bulk validation helper
`validateMany(gstins: string[])` returning rows with index + result, for CSV imports. Include a streaming variant for large files.

## 5. [question] Which entity codes are legal per state?
Some entity codes are registration-type specific rather than state specific. If someone can cite the portal documentation, a `strict` flag could reject combinations that do not exist in practice.

## 6. [docs] Add a worked example of the checksum by hand
Take one GSTIN, show the 14 character values, the alternating factors, the folded products and the final sum, in a table in the README. This is the single most-asked question about GSTIN validation.
