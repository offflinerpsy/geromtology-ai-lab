# Changelog

All notable changes to ProAge Atlas are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.1] - 2026-12-14

### Added

- Apache License 2.0 and a rights statement covering original source code and documentation, with third-party exclusions.
- Citation metadata for ProAge Atlas, a Contributor Covenant 2.1 code of conduct, a security policy with private vulnerability reporting, and GitHub issue forms.
- README in English and French with the project badge set, the public-benefit statement and the roadmap; social preview image.
- `docs/METHODS.md`: formulas, units, assumptions, limitations and sources of both calculators, with independent Python and SciPy fixtures (61 tests).
- `docs/qa/oss-readiness-audit-2026-12.md`: secret scan of the full history, dependency licences, link and live-route checks.
- `scripts/validate-pr.sh`: validates the merge result of a pull request in a temporary worktree and can report a `ci/validate-pr` commit status.

### Changed

- Validation runs without GitHub Actions: `pnpm build` runs typecheck, tests and lint before the application build, so Vercel validates every pull-request head and Cloudflare Workers Builds validates and deploys every push to `cloudflare/production`.
- The animation layer no longer depends on GSAP: scroll reveals, staggered intros, SVG path drawing and the canvas scene tweens use the Web Animations API and `requestAnimationFrame`; SVG path morphing uses the MIT-licensed `flubber` when command structures differ.
- The default branch of the repository is `cloudflare/production`; the description, homepage and topics describe the open-source project.

## [0.1.0] - 2026-10-29

### Added

- Curated scientific evidence library with linked sources.
- PhenoAge and study-power calculators with documented methods, units and assumptions.
- Evidence Copilot for scoped, source-linked research conversations.
- In-browser health check-ins and a private enquiry workflow.
- Cloudflare Workers deployment for `gerontology.app`.
