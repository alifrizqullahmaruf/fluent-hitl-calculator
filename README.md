<div align="center">

<img src="public/logo.png" alt="Fluent Logo" width="96" />

# Fluent — HITL Cost Savings Calculator

**See how much translation rework Fluent can eliminate. Estimate your monthly HITL savings in seconds.**

[![Next.js](https://img.shields.io/badge/Next.js-16.2-000000?logo=nextdotjs)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-Internal-lightgrey)](#license)

</div>

---

![Calculator dashboard preview](public/daskboard.png)

## Overview

The **HITL Cost Savings Calculator** is a single-page interactive tool that compares translation workflow costs **before** and **after** adopting Fluent. It serves two audiences:

- **Localization Managers** — plug in real numbers, see live estimates
- **Sales Team** — share parametrized links with prospects so the deal math greets them on landing

All calculations run client-side. Nothing is sent to a server.

## Features

- **Five live inputs** — monthly volume input with presets (100K / 1M / 10M) plus four range sliders, all bound to validated min/max.
- **Six summary cards** with cost-themed and savings-themed tones, plus a side-by-side comparison table and a proportional bar chart showing review-volume impact.
- **"How is this calculated?" modal** — every one of the nine formulas expanded with your actual values. Built for sales-demo trust.
- **Sharable URL state** — every input is encoded into a short query string, so deep-links restore the exact scenario.
- **Negative-savings handling** — when Fluent ends up more expensive (extreme inputs), the savings card switches to a danger tone with an explicit warning.
- **Responsive layout** — 2-column on desktop (≥1024 px), stacked on mobile and tablet.
- **Accuracy-gated** — 12 unit tests pin the math to the worked example in PRD §13 and the edge cases in PRD §22.

## Tech stack

| Layer       | Choice                       | Why                                              |
| ----------- | ---------------------------- | ------------------------------------------------ |
| Framework   | Next.js 16 (App Router)      | Server shell + client interactivity, Turbopack   |
| Runtime     | React 19.2                   | Native async `searchParams`, modern hooks        |
| Styling     | Tailwind CSS v4              | CSS-first config via `@theme`                    |
| Charts      | Recharts v3                  | Bar comparison in Workflow Impact card           |
| Icons       | lucide-react                 | Tree-shakeable, consistent line set              |
| Tests       | Vitest v2                    | Pure-function unit tests on calculator logic     |
| Language    | TypeScript 5 (strict)        | End-to-end typed inputs/outputs                  |

## Getting started

### Prerequisites

- **Node.js 20.13+** recommended (Vitest v2 is pinned to support Node 20.10)
- npm / pnpm / yarn / bun

### Install & run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Available scripts

```bash
npm run dev          # Dev server (Turbopack, hot reload)
npm run build        # Production build
npm run start        # Serve the production build
npm run lint         # ESLint
npm test             # Vitest, single run
npm run test:watch   # Vitest in watch mode
```

## How it works

The calculator boils down to one comparison:

```
Current Cost      =  volume × HITL_rate × cost_per_word
Total with Fluent =  (volume × HITL_rate × (1 − reduction)) × cost_per_word
                  +   volume × fluent_price_per_word
Monthly Savings   =  Current Cost − Total with Fluent
Cost Reduction    =  Monthly Savings ÷ Current Cost × 100
```

Full formulas are in [PRD.md §12](PRD.md#12-formula--rumus-perhitungan). The pure-function implementation lives in [`lib/calculator.ts`](lib/calculator.ts) and is verified against [PRD.md §13](PRD.md#13-example-calculation) by [`lib/calculator.test.ts`](lib/calculator.test.ts).

### Default scenario (PRD §13)

| Input                  | Value             |
| ---------------------- | ----------------- |
| Monthly volume         | 1,000,000 words   |
| Current HITL rate      | 20 %              |
| Cost per HITL word     | $0.05             |
| Fluent reduction       | 85 %              |
| Fluent price per word  | $0.003            |

| Output                       | Value         |
| ---------------------------- | ------------- |
| **Monthly savings**          | **$5,500**    |
| **Cost reduction**           | **55 %**      |
| Words eliminated from review | 170,000 / mo  |

## URL state

Every input is encoded as a short query param so links round-trip cleanly:

| Param | Field                | Range                |
| ----- | -------------------- | -------------------- |
| `v`   | Monthly volume       | 1 – 100,000,000      |
| `r`   | Current HITL rate    | 5 – 70 (%)           |
| `c`   | Cost per HITL word   | 0.02 – 0.15 ($)      |
| `f`   | Fluent reduction     | 25 – 90 (%)          |
| `p`   | Fluent price / word  | 0.001 – 0.01 ($)     |

Example deep link:

```
http://localhost:3000/?v=5000000&r=40&f=80
```

Missing params fall back to defaults from PRD §13. Out-of-range values are silently clamped to the slider bounds.

## Project structure

```
calculator_work/
├── app/
│   ├── _components/
│   │   ├── Calculator.tsx              # Client root: state + URL sync + layout
│   │   ├── input-panel/                # HeaderBlock, MonthlyVolumeCard, LabeledSlider, …
│   │   ├── result-panel/               # SummaryCardsGrid, CostComparisonTable, BreakdownModal, …
│   │   └── footer/ScaleSavingsBanner.tsx
│   ├── globals.css                     # Tailwind v4 @theme tokens (brand / success / danger)
│   ├── layout.tsx                      # Root layout, metadata, fonts
│   └── page.tsx                        # Server: read async searchParams → seed initial state
├── lib/
│   ├── calculator.ts                   # Pure calculation function
│   ├── calculator.test.ts              # 12 cases — accuracy gate
│   ├── calculator.types.ts             # Shared types, DEFAULT_INPUT, SLIDER_BOUNDS, presets
│   ├── url-state.ts                    # CalculatorInput ↔ URLSearchParams
│   └── format.ts                       # Intl.NumberFormat helpers
├── public/
│   ├── logo.png                        # Brand mark (also used as favicon via metadata)
│   └── daskboard.png                   # Dashboard preview screenshot
├── docs/
│   └── plans/                          # /ce-plan output, living docs
├── PRD.md                              # Full product spec (Indonesian)
└── AGENTS.md                           # Repo conventions for AI agents
```

## Roadmap

- [ ] PDF / image export of the result snapshot for sales decks
- [ ] Multi-currency support (EUR, GBP, IDR) with live FX
- [ ] Lighthouse + accessibility pass with formal a11y audit
- [ ] Optional dark theme

## Documentation

- [PRD.md](PRD.md) — full product spec, formulas, edge cases, FRs, NFRs
- [docs/plans/](docs/plans/) — implementation plans authored via `/ce-plan`
- [AGENTS.md](AGENTS.md) — repo conventions and Next.js 16 caveats

## License

Internal — not licensed for public redistribution.

---

<div align="center">

Built for the Fluent team.

</div>
