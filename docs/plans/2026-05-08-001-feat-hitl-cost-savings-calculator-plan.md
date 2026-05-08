---
title: HITL Cost Savings Calculator
type: feat
status: completed
date: 2026-05-08
---

# HITL Cost Savings Calculator

Bangun aplikasi single-page kalkulator interaktif yang menghitung estimasi penghematan biaya translation workflow ketika perusahaan memakai Globalizer (Current Process vs With Globalizer). Spesifikasi lengkap ada di [PRD.md](../../PRD.md); plan ini mengikat semua keputusan teknis dan menetapkan struktur file untuk eksekusi.

Pengguna utama (Localization Manager, Sales Team) cukup buka URL → ubah slider → hasil tampil real-time. URL berisi state input sehingga sales bisa share link parametrized ke prospek.

## Acceptance Criteria

### Core Functionality
- [x] Halaman root (`/`) menampilkan calculator menggantikan landing scaffold default
- [x] 5 input PRD §10 berfungsi: `monthlyTranslationVolume`, `currentHitlRate`, `costPerHitlWord`, `globalizerHitlReduction`, `globalizerPricePerWord`
- [x] Volume input punya 3 preset chips (100K / 1M / 10M) — klik mengisi field & re-calc (FR-010)
- [x] 4 slider memiliki range bound sesuai PRD §19.5 tabel (FR-011)
- [x] Setiap label input punya icon `(?)` dengan tooltip penjelasan (FR-014)
- [x] Hasil 10 metrik (PRD §11) di-recalculate real-time setiap input berubah (FR-006)
- [x] Hasil kalkulasi cocok dengan PRD §13 contoh: input default → savings = $5,500, cost reduction = 55%

### UI Components (Result Panel)
- [x] 6 summary card grid 3×2 (PRD §19.5): 4 cost cards purple-themed + 2 success cards green-themed (FR-007)
- [x] Cost Comparison Table dengan row Monthly Savings highlighted hijau muda (FR-008)
- [x] Workflow Impact Card dengan bar chart proporsional + reduction badge "You eliminate review on N words every month" (FR-009, FR-013)
- [x] Footer banner "Scale your savings as you scale" (FR-015)
- [x] How It Works info card di bawah Input Panel (FR-012)

### State & URL
- [x] State input di-encode ke URL search params; reload halaman atau buka link share = state ter-restore
- [x] Update URL pakai `router.replace` (no scroll, no history pollution)
- [x] URL kosong → fallback ke default values dari PRD §13

### Validation & Edge Cases (PRD §22)
- [x] Slider/input tidak bisa diatur ke nilai invalid (range bounded)
- [x] `currentHitlCost = 0` → `costReduction = 0` (no NaN dari division-by-zero)
- [x] Monthly savings negatif → tampilkan warna red + label "biaya baru lebih mahal"
- [x] `globalizerReduction = 100%` → newHitlWords = 0, bar pendek hilang/0-height handled

### Non-Functional (PRD §21)
- [x] Responsive: layout 2-kolom di desktop (≥1024px), 1-kolom stack di mobile/tablet
- [x] Pure-function calculator di `lib/` terpisah dari komponen UI (maintainability)
- [x] Unit test calculator passes terhadap PRD §13 example (accuracy gate)
- [ ] Lighthouse: tidak ada layout shift parah, slider focus visible (a11y) — _focus styles implemented; formal Lighthouse run pending manual verification_

### Tech Hygiene
- [x] `npm run lint` & `npm run build` green
- [x] Tidak ada `console.log`/dead code di production build
- [x] Reference Next 16 docs di `node_modules/next/dist/docs/01-app/` saat ada keraguan API (per AGENTS.md)

## Context

### Environment (sudah verified)
- **Next.js 16.2.6** — App Router, no `src/`. Per AGENTS.md ada breaking changes dari training-data; baca `node_modules/next/dist/docs/01-app/` jika ragu.
- **React 19.2.4** — bisa pakai `useActionState`, native `<form action>`, `use` API.
- **Tailwind v4** — config CSS-first via `@theme` block di `app/globals.css` (BUKAN `tailwind.config.ts`). Repo sudah set up benar.
- **TypeScript 5**, path alias `@/*` → root.
- **Geist Sans + Geist Mono** sudah loaded via `next/font/google` di `app/layout.tsx`.

### Key Tech Decisions
1. **`/` route** — replace `app/page.tsx` (single-purpose app)
2. **Sharable URL state** — pakai `useSearchParams()` + `useRouter().replace()` dari `next/navigation`. No `nuqs` library (cukup native).
3. **Charting** — `recharts` v3 (latest, supports React 19) untuk WorkflowImpactCard. Hanya BarChart sederhana, tapi extensible.
4. **Icons** — `lucide-react` (tree-shakeable, semua icon mockup tersedia: Users, User, Database, Calculator, TrendingUp, Percent, Lightbulb, Rocket, HelpCircle, Check)
5. **Sliders** — native `<input type="range">` + Tailwind class custom (no Radix dep). PRD ranges hard-coded per slider.
6. **Tooltips** — komponen sederhana dengan `title` attribute + custom hover popover (no `@radix-ui/react-tooltip` untuk MVP)
7. **State management** — React `useState` di komponen Calculator root; turun ke children via props. No Zustand/Context.
8. **Server vs Client** — `app/page.tsx` Server Component (await `searchParams`, derive initial values, render shell). `<Calculator />` Client Component yang handle interactivity.
9. **Testing** — Vitest + `@testing-library/react`. Hanya unit test untuk `lib/calculator.ts` di MVP (UI test optional).

### Color Tokens (extend Tailwind v4 `@theme` di globals.css)
```text
--color-brand-50  #EEF2FF
--color-brand-100 #E0E7FF
--color-brand-500 #6366F1   primary
--color-brand-600 #4F46E5
--color-success-50  #D1FAE5
--color-success-500 #10B981  success / savings
--color-surface     #F8FAFC
```

### Out of Scope (MVP)
- i18n — copy hard-coded English (per mockup)
- Dark mode — mockup light-only
- PDF export / email share — future enhancement
- Authentication / user accounts — N/A
- Backend API — kalkulasi murni client-side

## MVP

### Dependencies to Install
```text
recharts            # bar chart for workflow impact
lucide-react        # icon set
vitest              # dev: test runner
@testing-library/react  # dev: component testing (optional MVP)
@vitejs/plugin-react   # dev: vitest jsx support
jsdom              # dev: vitest dom env
```

### File Structure

```text
app/
├── layout.tsx                          # update metadata: title, description
├── globals.css                         # extend @theme with brand/success palette
├── page.tsx                            # Server: await searchParams → <Calculator initial={...} />
└── _components/
    ├── Calculator.tsx                  # 'use client' root; useState; URL sync; layout 2-col
    ├── input-panel/
    │   ├── HeaderBlock.tsx             # logo + title + tagline
    │   ├── MonthlyVolumeCard.tsx       # gradient card + number stepper + 3 preset chips
    │   ├── LabeledSlider.tsx           # generic slider w/ help tooltip + value pill
    │   ├── HowItWorksCard.tsx          # static info card w/ Lightbulb icon
    │   └── HelpTooltip.tsx             # `?` hover popover
    ├── result-panel/
    │   ├── ResultsHeader.tsx           # "YOUR RESULTS"
    │   ├── SummaryCard.tsx             # generic card: icon, label, value, sub
    │   ├── SummaryCardsGrid.tsx        # 3x2 grid composing 6 SummaryCards
    │   ├── CostComparisonTable.tsx     # 7-row metric table
    │   └── WorkflowImpactCard.tsx      # Recharts BarChart + reduction badge
    └── footer/
        └── ScaleSavingsBanner.tsx      # rocket icon + tagline + decorative bg

lib/
├── calculator.ts                       # pure function calculateHitlSavings()
├── calculator.types.ts                 # CalculatorInput, CalculatorResult
├── calculator.test.ts                  # Vitest: PRD §13 example + edge cases (§22)
├── url-state.ts                        # encode/decode CalculatorInput ↔ URLSearchParams
└── format.ts                           # formatCurrency, formatNumber, formatPercent (Intl)

docs/
└── plans/
    └── 2026-05-08-001-feat-hitl-cost-savings-calculator-plan.md   # this file

vitest.config.ts                         # vitest + jsx + jsdom
```

### Code Skeleton — Critical Modules

**lib/calculator.types.ts** — types from PRD §17:
```ts
export type CalculatorInput = {
  monthlyTranslationVolume: number;
  currentHitlRate: number;          // %
  costPerHitlWord: number;          // $
  globalizerHitlReduction: number;  // %
  globalizerPricePerWord: number;   // $
};

export type CalculatorResult = {
  currentHitlWords: number;
  currentHitlCost: number;
  reducedHitlWords: number;
  newHitlWords: number;
  newHitlCost: number;
  globalizerUsageCost: number;
  totalCostWithGlobalizer: number;
  monthlySavings: number;
  costReduction: number;            // %
  newHitlRate: number;              // %
};

export const DEFAULT_INPUT: CalculatorInput = {
  monthlyTranslationVolume: 1_000_000,
  currentHitlRate: 20,
  costPerHitlWord: 0.05,
  globalizerHitlReduction: 85,
  globalizerPricePerWord: 0.003,
};

export const SLIDER_BOUNDS = {
  currentHitlRate:        { min: 5,     max: 70,   step: 1     },
  costPerHitlWord:        { min: 0.02,  max: 0.15, step: 0.01  },
  globalizerHitlReduction:{ min: 25,    max: 90,   step: 1     },
  globalizerPricePerWord: { min: 0.001, max: 0.01, step: 0.001 },
} as const;

export const VOLUME_PRESETS = [
  { value: 100_000,    label: '100K', persona: 'Small Team' },
  { value: 1_000_000,  label: '1M',   persona: 'Mid Market' },
  { value: 10_000_000, label: '10M',  persona: 'Enterprise' },
] as const;
```

**lib/calculator.ts** — port langsung dari PRD §17 (logic terpisah dari UI per non-functional req):
```ts
import type { CalculatorInput, CalculatorResult } from './calculator.types';

export function calculateHitlSavings(input: CalculatorInput): CalculatorResult {
  // throws on invalid input — UI prevents this via slider bounds, but defense-in-depth
  // (mirror PRD §17 validation block)
  // ...returns CalculatorResult
}
```

**lib/url-state.ts**:
```ts
import { CalculatorInput, DEFAULT_INPUT } from './calculator.types';

export function inputToSearchParams(input: CalculatorInput): URLSearchParams { /* ... */ }
export function searchParamsToInput(params: URLSearchParams | { [k: string]: string | string[] | undefined }): CalculatorInput { /* fallback to DEFAULT_INPUT per field */ }
```

**app/page.tsx** (Server Component — Next 16 makes searchParams async):
```tsx
import { Calculator } from './_components/Calculator';
import { searchParamsToInput } from '@/lib/url-state';

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const initial = searchParamsToInput(params);
  return <Calculator initial={initial} />;
}
```

**app/_components/Calculator.tsx**:
```tsx
'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { CalculatorInput } from '@/lib/calculator.types';
import { calculateHitlSavings } from '@/lib/calculator';
import { inputToSearchParams } from '@/lib/url-state';

export function Calculator({ initial }: { initial: CalculatorInput }) {
  const [input, setInput] = useState(initial);
  const result = calculateHitlSavings(input);  // recompute on every render — cheap
  const router = useRouter();

  useEffect(() => {
    const qs = inputToSearchParams(input).toString();
    router.replace(qs ? `/?${qs}` : '/', { scroll: false });
  }, [input, router]);

  return (
    <div className="min-h-screen bg-surface p-6">
      <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-6 max-w-7xl mx-auto">
        {/* InputPanel — pass input + setInput */}
        {/* ResultPanel — pass result */}
      </div>
      {/* ScaleSavingsBanner full-width below */}
    </div>
  );
}
```

**lib/calculator.test.ts** — PRD §13 example as accuracy gate:
```ts
import { describe, it, expect } from 'vitest';
import { calculateHitlSavings } from './calculator';
import { DEFAULT_INPUT } from './calculator.types';

describe('calculateHitlSavings — PRD §13 example', () => {
  it('matches expected savings of $5,500 (55% reduction)', () => {
    const r = calculateHitlSavings(DEFAULT_INPUT);
    expect(r.currentHitlWords).toBe(200_000);
    expect(r.currentHitlCost).toBe(10_000);
    expect(r.reducedHitlWords).toBe(170_000);
    expect(r.newHitlWords).toBe(30_000);
    expect(r.newHitlCost).toBe(1_500);
    expect(r.globalizerUsageCost).toBe(3_000);
    expect(r.totalCostWithGlobalizer).toBe(4_500);
    expect(r.monthlySavings).toBe(5_500);
    expect(r.costReduction).toBeCloseTo(55, 5);
    expect(r.newHitlRate).toBeCloseTo(3, 5);
  });

  // edge cases per PRD §22:
  it('handles currentHitlCost = 0 without NaN', () => { /* ... */ });
  it('handles 100% globalizer reduction → newHitlWords = 0', () => { /* ... */ });
  it('returns negative monthlySavings if Globalizer is more expensive', () => { /* ... */ });
});
```

**app/globals.css** — extend `@theme` with brand palette:
```css
@import "tailwindcss";

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-surface: #F8FAFC;
  --color-brand-50: #EEF2FF;
  --color-brand-100: #E0E7FF;
  --color-brand-500: #6366F1;
  --color-brand-600: #4F46E5;
  --color-success-50: #D1FAE5;
  --color-success-500: #10B981;
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
}

/* slider thumb + track customization */
input[type="range"].brand-slider {
  /* Tailwind v4 doesn't fully cover ::-webkit-slider-thumb; use scoped CSS */
}
```

### Build Order (suggested execution sequence)

1. **Foundation** — install deps, set up `vitest.config.ts`, extend `globals.css` palette, update `app/layout.tsx` metadata
2. **Pure logic** — `lib/calculator.types.ts` → `lib/calculator.ts` → `lib/calculator.test.ts` → `lib/url-state.ts` → `lib/format.ts`. Run tests; gate continues only when green.
3. **Calculator shell** — `app/page.tsx` (server) + `app/_components/Calculator.tsx` (client) + skeleton InputPanel/ResultPanel divs. Verify URL round-trip via `?volume=...` in browser.
4. **InputPanel components** — HeaderBlock → MonthlyVolumeCard (with presets) → LabeledSlider × 4 → HelpTooltip → HowItWorksCard
5. **ResultPanel components** — SummaryCard → SummaryCardsGrid → CostComparisonTable → WorkflowImpactCard (Recharts) → ResultsHeader
6. **Footer** — ScaleSavingsBanner
7. **Polish** — responsive breakpoints, focus states, edge-case messaging (negative savings warning), Lighthouse pass

### Manual Test Scenarios (golden path + edges)
- Default load → values match PRD §13 (savings $5,500)
- Drag every slider → values update tanpa lag, URL berubah
- Click preset 100K / 10M → volume berubah, savings scale linearly
- Open `/?monthlyTranslationVolume=5000000&currentHitlRate=40` di tab baru → state ter-restore
- Set globalizerPricePerWord ke max ($0.01), reduction ke min (25%) → savings bisa negatif → UI menampilkan warning
- Resize ke 375px width → layout stack, semua kontrol tetap usable

## Sources

### Origin Spec
- **PRD:** [PRD.md](../../PRD.md) — single source of truth for behavior, formulas, validation, UI, FRs
  - Formulas: [PRD §12](../../PRD.md#L216-L299)
  - Example calc: [PRD §13](../../PRD.md#L303-L367)
  - TypeScript reference: [PRD §17](../../PRD.md#L487-L588)
  - Component spec: [PRD §19.5](../../PRD.md#L676-L767)
  - FRs (15 total): [PRD §20](../../PRD.md#L681-L900)
  - Edge cases: [PRD §22](../../PRD.md#L855-L867)

### Framework References (in repo, per AGENTS.md)
- Server vs Client Components: [01-app/01-getting-started/05-server-and-client-components.md](../../node_modules/next/dist/docs/01-app/01-getting-started/05-server-and-client-components.md)
- App Router CSS guide (Tailwind v4): [01-app/01-getting-started/11-css.md](../../node_modules/next/dist/docs/01-app/01-getting-started/11-css.md)
- `useSearchParams`: `node_modules/next/dist/docs/01-app/03-api-reference/04-functions/use-search-params.md`
- `useRouter`: `node_modules/next/dist/docs/01-app/03-api-reference/04-functions/use-router.md`

### External (verify version compat at install time)
- Recharts v3 — React 19 compatible: https://recharts.org/
- Lucide React — https://lucide.dev/icons/
- Vitest — https://vitest.dev/

### Project Conventions
- [AGENTS.md](../../AGENTS.md) — Next.js docs in `node_modules` are authoritative; heed deprecation notices
