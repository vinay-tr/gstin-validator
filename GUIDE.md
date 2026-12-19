# Repo 09 - gstin-validator - Execution Guide for Claude
Repo 09 - gstin-validator - Execution Guide for Claude
0. HOW TO USE THIS DOCUMENT (READ FIRST, CLAUDE)
You are Claude (Claude Code) and you are the builder of this repository. The owner is Vinay Tr (Bangalore, India). This document is your complete instruction set for ONE repository: gstin-validator. Work only on this repo. Do not start any other repo from the tracker sheet in the same session.
Your end-to-end job: (1) build the repo exactly as specified below, (2) test it, (3) create the GitHub repository and push it, (4) finish the launch checklist items marked [Claude], (5) update the tracker sheet row for this repo (Status + GitHub link), (6) report back to Vinay with the summary format given in Section 14.
Rules that override everything else in this doc:
• Ask Vinay a question ONLY when you are blocked by something only he can provide: his GitHub username (if gh auth status shows no login), an account/API credential, a payment, or a decision marked [Vinay] below. Otherwise make the sensible choice, note it in the repo's NOTES.md, and keep going.
• NEVER fabricate metrics: no bought or bot stars, no fake PRs, no sockpuppet contributors, no download scripts, no star/follower exchanges. Anthropic's Claude for Open Source terms (Section 7) revoke the benefit for exactly this, and GitHub bans inauthentic activity. This portfolio wins on real usage only.
• Every repo is MIT-licensed (unless a section below says otherwise), has a real README, and must run/work from a clean clone by following its own README. If it does not run, it is not done.
• Commit in small, clear steps with conventional messages (feat:, fix:, docs:, chore:). Never commit secrets - create .env.example instead, and add .env to .gitignore before the first commit.
• When this doc and reality disagree (a tool changed, an API moved), follow reality, and record the deviation in NOTES.md so the plan learns.
1. THE REPO AT A GLANCE
• Repository name: gstin-validator
• Portfolio position: Tier 2 - Download / Dependent Engine | Launch wave: Wave 2 (Months 2-5)
• Build effort: S (3-5 days)
• Stack: TypeScript, zero dependencies, ESM+CJS, Vitest.
What it is: Validate GSTINs properly in JavaScript - structure, state code, embedded PAN format, and the mod-36 checksum digit that almost nobody implements - plus PAN format validation, fully offline.
Who it benefits: Indian B2B SaaS, invoicing apps (including Vinay's own GST invoice skill users), marketplaces onboarding sellers, and accounting tools.
2. WHY THIS REPO EXISTS - THE ELIGIBILITY ROUTE
This portfolio exists to qualify Vinay for Anthropic's Claude for Open Source program (6 months of free Claude Ultra). Stars are NOT a criterion (removed July 2026). This repo serves:
Route B (downloads) + Route C (dependents)
Target for this repo: Downloads/dependents from B2B invoicing, vendor onboarding and accounting tools.
Build decisions must serve that route. If a feature does not help real users, real downloads, real dependents or real contributors, it is out of scope - cut it.
3. WHAT TO BUILD - FEATURES / CONTENTS (MVP SCOPE)
Build all of these for v1.0. Nothing more. Write the out-of-scope items you think of into NOTES.md under 'Later', do not build them.
• validateGstin('29ABCDE1234F1Z5') -> { valid, reasons[] } checking length, state code (01-38 + special codes), PAN segment format, entity code and checksum.
• gstinChecksum(first14) -> the expected 15th character, implementing the documented mod-36 (Luhn-style) algorithm with worked examples in tests.
• parseGstin() -> { stateCode, stateName, pan, entityNumber, defaultFlag }.
• validatePan('ABCDE1234F') with holder-type letter rules (4th character semantics documented).
• Explicit scope: FORMAT and CHECKSUM validation only. This package never calls any government API and never verifies that a GSTIN is real/active - say so in the README in bold.
4. REPOSITORY STRUCTURE
Create this structure (adapt names idiomatically to the stack, keep the intent):
• src/index.ts, src/gstin.ts, src/pan.ts, src/state-codes.ts
• test/ with vectors built from the documented algorithm (generate test GSTINs by computing checksums - never publish a real business's GSTIN in tests)
• README.md, LICENSE (MIT)
Plus, for EVERY repo without exception: README.md, LICENSE, CONTRIBUTING.md (short: how to run it, how to contribute, where to ask), .gitignore, and a GitHub repo description + topics set in Section 9.
5. STEP-BY-STEP BUILD ORDER
1. Scaffold: create the folder structure from Section 4. Initialise package/project files with the stack above. Pin sensible current versions (check the registry for latest stable at build time; do not use bleeding-edge betas).
2. Core first: implement the core features from Section 3 in the order listed - the first items are the product, the later ones are polish.
3. Tests as you go: for code repos, every core function gets tests in the same commit series, not at the end. For content/list repos, 'tests' = the validation/lint automation described in Section 3.
4. README before launch polish: draft the README (Section 7) as soon as the core works - if the README is hard to write, the product is unclear; simplify the product.
5. Demo asset: produce the demo described in Section 10 (GIF, screenshot, demo page or worked example) and put it in the README above the fold.
6. Self-review pass: clone the repo fresh into a different folder, follow ONLY the README, and fix everything that breaks or confuses. This step is mandatory.
7. v1.0.0: when the Definition of Done (Section 13) passes, tag v1.0.0 and create the GitHub release with notes written for users, not for yourself.
6. DATA, CONTENT AND SOURCES
• GSTIN structure: 2-digit state code + 10-char PAN + 1 entity code + 'Z' + 1 checksum character. Checksum algorithm references: CBIC/GST portal help material - https://www.gst.gov.in and https://cbic.gov.in (search 'GSTIN checksum').
• State code table from the GST portal's published list.
Relevant files and sources for this repo (read these before building; add any you discover to NOTES.md with URLs):
• Claude for Open Source program (eligibility, terms, anti-gaming rules): https://claude.com/contact-sales/claude-for-oss and https://www.anthropic.com/claude-for-oss-terms
• GitHub Acceptable Use Policies (no automated starring / inauthentic activity): https://docs.github.com/en/site-policy/acceptable-use-policies/github-acceptable-use-policies
• GitHub Docs - About the dependency graph (how dependents are counted): https://docs.github.com/en/code-security/supply-chain-security/understanding-your-software-supply-chain/about-the-dependency-graph
• GST portal: https://www.gst.gov.in
• CBIC: https://cbic.gov.in
Licence hygiene: only bundle material whose licence allows it (MIT/Apache/BSD/OFL/GODL/public domain as noted per repo). Keep attribution notices with the material. If a source's licence is unclear, link to it instead of copying it.
7. README SPECIFICATION
The README is the landing page - most visitors decide in 10 seconds. Required order:
1. One-line description that says what it does and who for (no buzzwords).
2. The demo asset (GIF/screenshot/example output).
3. Install / quick start - copy-pasteable, one command where possible.
4. Usage with 2-3 small, real examples.
5. Why this exists / how it differs (2-3 honest lines).
6. Contributing (link to CONTRIBUTING.md) - for contributor-route repos this section must make the first PR feel easy.
7. Licence + data/attribution notes where relevant.
8. QUALITY GATES (ALL MUST PASS BEFORE PUSH)
• Clean-clone test from Section 5 step 6 passes.
• For code: tests pass, linter/formatter clean, TypeScript (if used) compiles with no errors, no TODO/FIXME left in shipped code.
• For npm packages: npm pack inspected (no junk files - set the files field), package size noted in NOTES.md, version is 1.0.0 for launch.
• GitHub Actions CI workflow is green on the final commit.
• No secrets, tokens, personal phone numbers, or real personal data anywhere in the repo (grep for them before pushing: keys, 'Bearer', real emails other than Vinay's public contact if he approves it).
• Spelling/grammar pass on README - this repo represents a professional designer-developer.
9. GIT AND GITHUB EXECUTION - EXACT STEPS
Run these in order. <GITHUB_USERNAME> means Vinay's GitHub username: get it from gh api user --jq .login. If gh auth status fails, STOP and ask Vinay to log in (gh auth login) - do not create accounts, do not ask for his password, and do not push anywhere else.
gh auth status
git init -b main
git add -A && git commit -m "chore: initial scaffold"
# ... build commits as you work ...
gh repo create <GITHUB_USERNAME>/gstin-validator --public --description "<one-line description from Section 7>" --license MIT --source . --push
gh repo edit --add-topic <3-6 relevant topics, comma-separated>
gh release create v1.0.0 --title "v1.0.0" --notes "<user-facing release notes>"
Then in the GitHub web UI terms (do via gh api where possible): set the repo website field to the demo/docs URL if one exists, enable Issues, and pin nothing yet. Create these issues on day one (they are the contribution menu): 3-5 issues labelled good first issue drawn from the 'Later' list in NOTES.md, each with a short brief and acceptance criteria, plus 1 help wanted issue for the biggest known gap.
Branching: work on main for the initial build (solo), then switch to PR-based flow for anything after v1.0.0 so the repo shows a real, reviewable history.
For npm packages (where Section 1 says published to npm): publish only after CI is green - npm publish --access public at v1.0.0; if npm is not logged in, STOP and ask Vinay to run npm login himself. Never publish a 0.x placeholder to squat the name without his explicit yes.
10. LAUNCH CHECKLIST
Launch asset for this repo: Write the explainer post: 'Your GSTIN regex is wrong - here is the checksum nobody implements' (dev.to, LinkedIn, r/developersIndia, Indian accounting-software communities). Use it in claude-code-skills-india's GST skill (#2).
Checklist:
• [Claude] README demo asset embedded and rendering on GitHub.
• [Claude] Repo description, topics and website field set.
• [Claude] Day-one issues created (Section 9).
• [Claude] Directory/awesome-list submissions listed in NOTES.md with direct links, and submitted where submission is a simple PR/form.
• [Vinay] Launch posts (X / Reddit / Hacker News / communities named in the launch note) - post in ONE compressed 48-hour window, Tue-Thu, roughly 12:00-17:00 UTC for HN. Claude prepares the draft post texts in NOTES.md; Vinay posts them from his own accounts.
• [Claude] After launch, watch issues/PRs daily for the first 2 weeks and draft responses for Vinay.
11. GROWTH AND CONTRIBUTOR STRATEGY
B2B tools adopt boring correctness. Keep the API stable, add framework form examples (react-hook-form, Formik) as docs.
Measure weekly (2 minutes, Fridays): the target metric from Section 2, plus stars/forks as a discovery signal only. Record the numbers in the tracker sheet's Current Metric column - real numbers, even when they are small.
12. GUARDRAILS - DO NOT DO THESE
• PRIVACY RULE: never add Aadhaar validation beyond nothing at all - Aadhaar is excluded from this package entirely (verification is legally restricted to authorised agencies; even storing Aadhaar numbers is regulated). State this exclusion and the reason in the README.
• Never log or transmit any ID a user validates; everything runs locally.
• Test data must be synthetic - generate GSTINs/PANs with the algorithm, never copy real ones from the internet.
Plus the universal rules from Section 0: no metric fabrication of any kind, no secrets in the repo, no personal data, no copied content without a licence that allows it.
13. DEFINITION OF DONE (FOR THIS REPO'S ROW)
All true at once:
• Repo is public on GitHub at github.com/<GITHUB_USERNAME>/gstin-validator, main branch, CI green.
• v1.0.0 release published with user-facing notes (for content repos: the launch content is complete and link-checks pass).
• README passes the clean-clone test by a fresh reader following only the README.
• Day-one issues exist; CONTRIBUTING.md tells a stranger exactly how to make a first contribution.
• Tracker sheet row updated: Status = Repo Live (or Published for packages), GitHub Repo Link filled, Package/Live Link filled where relevant, Date = launch date.
14. REPORT BACK TO VINAY (USE THIS FORMAT)
Repo: gstin-validator
GitHub: <url>
What shipped in v1.0: <3-5 bullets>
Eligibility route + first metric reading: <route; current number vs target>
Launch submissions made: <list with links>
Vinay's remaining actions: <launch posts / logins / decisions - or 'none'>
Deviations from this guide: <from NOTES.md, or 'none'>

