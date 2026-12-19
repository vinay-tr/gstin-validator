# Notes

Working notes for maintainers. Not user documentation.

## Decisions

- **Zero dependencies, no build step.** The source is TypeScript executed by Node's built-in type stripping (node >= 23.6). Rationale: a validator this small should not drag a toolchain into a consumer's build, and `npm test` working from a fresh clone with no `npm install` is the strongest possible first-run experience.
- **Every reason, not the first reason.** `validateGstin` accumulates all problems so a form can show them at once. Callers who only want a boolean use `.valid`.
- **Reasons are sentences.** Each reason names the position or the fix (`Character 14 must be "Z"`), because these strings get shown to end users.
- **`buildGstin` is exported.** Test fixtures need valid GSTINs and publishing real businesses' numbers is not acceptable.

## Deviations from the original build plan

- The plan specified Vitest. Dropped: `node --test` gives the same assertions with no dependency, which keeps the zero-install promise. Tests are `.test.ts` under `test/`.
- Package `main` points at TypeScript source. For npm publishing, either ship source (consumers on Node 23.6+) or add a build step at publish time. Decision left open deliberately — see "Later".

## Later

- A `dist/` build for Node 18/20 consumers, produced at publish time only.
- CLI (`npx gstin-validator 27AAPFU0939F1ZV`) for shell use.
- Optional `strict` mode that rejects entity codes that are not valid for a given state (some codes are registration-type specific).
- Bulk CSV validation helper.
- Verify state-code table against the portal on each release; the table is data, and data rots.

## Open questions for Vinay

- Publish to npm under which account? Nothing is published yet.
- Keep the `vinay-tr` owner in badges/URLs, or switch to `vinayveo3`? Currently `vinay-tr`.
