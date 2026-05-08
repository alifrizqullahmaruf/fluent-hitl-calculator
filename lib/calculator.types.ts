export type CalculatorInput = {
  monthlyTranslationVolume: number;
  currentHitlRate: number;
  costPerHitlWord: number;
  globalizerHitlReduction: number;
  globalizerPricePerWord: number;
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
  costReduction: number;
  newHitlRate: number;
};

export const DEFAULT_INPUT: CalculatorInput = {
  monthlyTranslationVolume: 1_000_000,
  currentHitlRate: 20,
  costPerHitlWord: 0.05,
  globalizerHitlReduction: 85,
  globalizerPricePerWord: 0.003,
};

export type SliderBound = { min: number; max: number; step: number };

export const SLIDER_BOUNDS: Record<
  | "currentHitlRate"
  | "costPerHitlWord"
  | "globalizerHitlReduction"
  | "globalizerPricePerWord",
  SliderBound
> = {
  currentHitlRate: { min: 5, max: 70, step: 1 },
  costPerHitlWord: { min: 0.02, max: 0.15, step: 0.01 },
  globalizerHitlReduction: { min: 25, max: 90, step: 1 },
  globalizerPricePerWord: { min: 0.001, max: 0.01, step: 0.001 },
};

export const VOLUME_PRESETS = [
  { value: 100_000, label: "100K", persona: "Small Team" },
  { value: 1_000_000, label: "1M", persona: "Mid Market" },
  { value: 10_000_000, label: "10M", persona: "Enterprise" },
] as const;

export const VOLUME_BOUNDS = { min: 1, max: 100_000_000 } as const;
