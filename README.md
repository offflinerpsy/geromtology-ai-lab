<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/media/badges/hero-dark.svg">
  <img src="docs/media/badges/hero-light.svg" width="1280" alt="ProAge Atlas. Trace a research question back to its sources.">
</picture>

[English](README.md) · [Français](README.fr.md)

[![Apache-2.0](docs/media/badges/license.svg)](LICENSE) ![Built for geroscience](docs/media/badges/built-for.svg) [![React 19 · Next.js 16 · Cloudflare Workers](docs/media/badges/stack.svg)](package.json) [![Validation](docs/media/badges/validation.svg)](https://github.com/offflinerpsy/geromtology-ai-lab/commits/cloudflare/production) [![Release](https://img.shields.io/github/v/release/offflinerpsy/geromtology-ai-lab)](https://github.com/offflinerpsy/geromtology-ai-lab/releases) [![Last commit](https://img.shields.io/github/last-commit/offflinerpsy/geromtology-ai-lab/cloudflare/production)](https://github.com/offflinerpsy/geromtology-ai-lab/commits/cloudflare/production/) [![Roadmap](docs/media/badges/roadmap.svg)](https://github.com/offflinerpsy/geromtology-ai-lab/issues)

# ProAge Atlas

[ProAge Atlas](https://gerontology.app) is an independent, open-source workspace for small teams studying aging and longevity. This repository contains the public site and a working prototype. You can look up a measurement method, trace a claim to a paper, or explore how many participants a study might need.

[Product direction](https://gerontology.app/about) · [Investors](https://gerontology.app/investors) · [Product roadmap](https://gerontology.app/roadmap)

## Public benefit

The public instruments are free to use without an account. Calculator inputs and health check-in answers stay in your browser.

Each entry in the curated library links to its original source. Both calculators use published methods. You can follow a result from its units and assumptions through the [methods](docs/METHODS.md) to the open code and tests, then reproduce the calculation locally.

## What works today

| Instrument | Purpose | Boundaries |
| --- | --- | --- |
| Evidence library | Search selected references; filter by field, date and document type | A bounded curated collection, not a live literature search |
| PhenoAge Explorer | Calculate the published clinical biomarker model; inspect terms and export units/version | Clinical PhenoAge, not a DNA-methylation assay or a pace-of-aging estimate |
| Study Planner | Explore two-group sample size, noncentral-t power, allocation and dropout | Independent observations, normally distributed outcomes and pooled variance |
| Evidence Copilot | Search PubMed-indexed abstracts via Europe PMC or selected Atlas notes; ask follow-ups and export a cited brief | Abstracts/notes only; not a systematic review. Public access without an account; topic checks and durable request limits |
| Health check-ins | Eleven English questionnaires, one question at a time, with local summary export | GAD-7, PHQ-9 and SARC-F use published scoring; eight reflections are unscored. Answers stay in browser memory |
| Enquiries | Submit research, pilot and investment enquiries | Stored in a private D1 inbox; owner notifications through Cloudflare Email Service |

Evidence Copilot checks the topic before synthesizing up to six PubMed-indexed abstracts retrieved through Europe PMC or working from selected Atlas notes. It checks citations against the sources used in the conversation. It does not retrieve full text.

The Open Institute of Age and Aging provides scientific and educational context. Its work is distinct from Atlas development. Atlas makes no claims of clinical validation, customers, funding or completed commercial pilots. Saved research packages and team collaboration are planned.

## Quick start

Use Node.js 22.19 or later and pnpm 11.25.0, pinned in [package.json](package.json). If pnpm is already available, you can skip `corepack enable`.

```sh
git clone --branch cloudflare/production https://github.com/offflinerpsy/geromtology-ai-lab.git
cd geromtology-ai-lab
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Start new work from `cloudflare/production`. Cloudflare Workers Builds automatically checks, builds and deploys each push to that branch. The earlier Vercel implementation stays on `main` to keep its deployment separate. Development, builds and deployment need no ChatGPT runtime or Sites helper.

## Architecture

React 19 and the Next.js 16 App Router API run with vinext and Vite. A Cloudflare Worker serves the application and static assets. Cloudflare Access protects the owner’s private D1 inbox. The public assistant requires no sign-in. Only the server calls the Azure Responses API.

```mermaid
flowchart TD
  G[GitHub production branch] --> B[Cloudflare Builds]
  B --> W[Worker and static assets]
  W --> D[Private D1 enquiries]
  W --> A[Azure scope check and synthesis]
  W --> E[Europe PMC abstracts]
  C[Cloudflare Access] --> W
```

See [Deployment](docs/DEPLOYMENT.md) for runtime configuration and [AI product direction](docs/product/ai-product-decision-20261025.md) for the assistant’s scope and limitations.

## Validation

```sh
pnpm typecheck
pnpm test
pnpm lint
pnpm build
```

This repository does not use GitHub Actions. Vercel builds each pull request’s head commit and reports its status on the pull request, while Cloudflare Workers Builds validates and deploys every push to `cloudflare/production`. The four checks above run at the start of `pnpm build`, and `scripts/validate-pr.sh` runs the same checks locally and can report a commit status.

Tests compare calculations with independent PhenoAge and SciPy power fixtures. They cover unit conversion, questionnaire scoring boundaries, source classification, retrieval normalization, citation checks, topic restrictions, failure handling, input limits, anonymous quotas and signed inbox access tokens.

A build cannot establish clinical validity, accessibility, visual quality or frame rate. For interface changes, test real interactions on desktop and mobile. Preserve the mineral background, blue-black text, editorial typography and original green WebGL hero. Transparent canvas scenes should loop gently, pause offscreen and respect reduced motion without visible playback controls.

## Roadmap

| Issue | Title | Goal |
| --- | --- | --- |
| [#8](https://github.com/offflinerpsy/geromtology-ai-lab/issues/8) | French interface for the research instruments | Offer the same calculations and questionnaires in French. |
| [#9](https://github.com/offflinerpsy/geromtology-ai-lab/issues/9) | Publish the curated evidence collection as a versioned dataset | Share CSV and JSON files with a schema and source links. |
| [#10](https://github.com/offflinerpsy/geromtology-ai-lab/issues/10) | Reproducible dev container for contributors | Set up a local development environment with one command. |
| [#11](https://github.com/offflinerpsy/geromtology-ai-lab/issues/11) | Machine-readable exports for the Study Planner and Evidence Copilot | Export power curves with assumptions and briefs with citation metadata. |
| [#12](https://github.com/offflinerpsy/geromtology-ai-lab/issues/12) | Study Planner sensitivity table | Compare power across effect sizes, sample sizes and dropout rates. |
| [#13](https://github.com/offflinerpsy/geromtology-ai-lab/issues/13) | Versioned releases archived with a DOI | Archive releases on Zenodo so researchers can cite the version they used. |
| [#21](https://github.com/offflinerpsy/geromtology-ai-lab/issues/21) | Cognitive tasks for research | Measure reaction time, digit span and Stroop interference in the browser. |
| [#22](https://github.com/offflinerpsy/geromtology-ai-lab/issues/22) | More study designs | Plan studies comparing two proportions, testing a correlation, analysing paired measurements or assessing non-inferiority. |
| [#23](https://github.com/offflinerpsy/geromtology-ai-lab/issues/23) | Effect sizes and multiple comparisons | Convert between effect measures and adjust p-values for multiple comparisons. |
| [#24](https://github.com/offflinerpsy/geromtology-ai-lab/issues/24) | Published geriatric instruments | Apply Fried’s frailty criteria and score anticholinergic burden using published rules. |
| [#25](https://github.com/offflinerpsy/geromtology-ai-lab/issues/25) | Routine laboratory calculators | Estimate glomerular filtration rate with the published CKD-EPI 2021 equation. |
| [#26](https://github.com/offflinerpsy/geromtology-ai-lab/issues/26) | Reusable research calculations | Publish PhenoAge and Study Planner calculations as a versioned package that other projects can install and cite. |
| [#27](https://github.com/offflinerpsy/geromtology-ai-lab/issues/27) | Automated browser tests | Test calculators, check-in exports, keyboard navigation and reduced motion without GitHub Actions. |

## Contribution and community

Alex Yarosh is the founder and sole maintainer. For a first contribution, look for the [good first issue](https://github.com/offflinerpsy/geromtology-ai-lab/labels/good%20first%20issue) and [help wanted](https://github.com/offflinerpsy/geromtology-ai-lab/labels/help%20wanted) labels. Read the [contribution guide](CONTRIBUTING.md), [project rules](AGENTS.md) and [code of conduct](CODE_OF_CONDUCT.md). Open a pull request against `cloudflare/production` and describe what changes for the user and how you checked it.

Follow the [security policy](SECURITY.md) to report a vulnerability. The [changelog](CHANGELOG.md) records changes and [CITATION.cff](CITATION.cff) provides citation metadata.

## Research scope

These tools support research and education. Interpret outputs within the method's population, assumptions and uncertainty. No tool provides diagnosis, treatment recommendations or a prediction of an individual's remaining lifespan. Conceptual laboratory imagery is illustrative; it is not a claim that Atlas operates the depicted facility.

## Licence

The code is available under the [Apache License 2.0](LICENSE). Alex Yarosh maintains the original branding. Font licences and third-party notices remain with the assets they cover. See [RIGHTS.md](RIGHTS.md).
