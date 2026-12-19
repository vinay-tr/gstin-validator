# BRIEF (from Hermes, for Claude Code) - Repo 09 gstin-validator

Read GUIDE.md in this folder: it is the full Execution Guide. Follow it, with these OVERRIDES (they win over the guide):

1. Work ONLY inside this folder (/home/hermes/projects/gstin-validator). Nothing outside it.
2. `gh` is NOT installed and there is no GitHub token. SKIP gh repo create/edit/release/issue and the tracker-sheet update (Hermes does the sheet). Do NOT git push. Do NOT publish to npm/PyPI or any registry, do NOT post/submit anywhere, no account sign-ups, no paid APIs.
3. GitHub owner is `vinay-tr` (use it in every URL, badge, package.json repository field and script). Author/copyright name is "Vinay Kumar". Git identity: `git -c user.name="Vinay Kumar" -c user.email="vinay-tr@users.noreply.github.com"` for every commit. Do not put any other personal email/phone in the repo.
4. DO everything else in the guide's build sections: build, test, seed content, README, CONTRIBUTING, LICENSE, .gitignore, CI workflow, NOTES.md, demo asset where feasible. Use WebSearch/WebFetch to verify any external facts, links, versions and licences; drop what you cannot verify. Never fabricate content or metrics.
5. `git init -b main`, small conventional commits.
6. Also write in the repo: ISSUES.md (day-one issue drafts, paste-ready), launch post drafts inside NOTES.md, repo description + 3-6 topics, and `publish.sh` (do NOT run it) that, with `gh` logged in as vinay-tr, creates the repo, pushes, sets topics, creates issues and the v1.0.0 release (and for npm/PyPI packages, a separate commented-out publish step).
7. Keep working files (BRIEF.md, GUIDE.md, CHANGE*.md, claude-run*) out of git: add them to .git/info/exclude, not .gitignore.
8. Clean-clone test: clone into a temp dir under /home/hermes/.hermes/cache/scratch/, follow only the README, run tests/lint/link-check, fix failures.
9. If the guide needs something only Vinay can give (login, credential, payment, decision), choose the sensible default, record it in NOTES.md under 'Decisions for Vinay', and continue. Never stop to ask.
10. STOP when built. Final message in the guide's Section 14 format plus: verified vs not verified, anything dropped, anything blocked. Keep it under 60 lines.
