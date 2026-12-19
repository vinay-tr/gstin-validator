# Contributing to gstin-validator

Thanks for being here. This is maintained by one person in Bengaluru, so small focused pull requests get merged fastest.

## Run it

```bash
git clone https://github.com/vinay-tr/gstin-validator.git
cd gstin-validator
npm test
```

There is no `npm install` step — the package has zero dependencies and runs its TypeScript directly on Node 23.6+.

## Before you open a PR

```bash
npm test
```

All tests must pass. CI runs the same command on every pull request.

## What gets merged quickly

- One change per PR, with the "why" in the description.
- A failing test first, then the fix, for any behaviour change.
- New state codes, entity types or PAN holder types **with a citation** — a link to the GST portal, CBIC, or the Income Tax PAN documentation.

## What gets closed

- Real GSTINs of real businesses pasted into tests or examples. Use `buildGstin()` to generate fixtures instead.
- Anything that turns this package into a network client. Format and checksum validation only, by design.
- Reformatting-only diffs across the whole repo.

## Questions

Open an issue. If you are unsure whether a change is welcome, ask first — it takes two minutes and saves us both a rewrite.
