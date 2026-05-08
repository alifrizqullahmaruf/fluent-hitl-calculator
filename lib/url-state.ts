import {
  CalculatorInput,
  DEFAULT_INPUT,
  SLIDER_BOUNDS,
  VOLUME_BOUNDS,
} from "./calculator.types";

type RawParams =
  | URLSearchParams
  | Record<string, string | string[] | undefined>;

const KEY_MAP: Record<keyof CalculatorInput, string> = {
  monthlyTranslationVolume: "v",
  currentHitlRate: "r",
  costPerHitlWord: "c",
  globalizerHitlReduction: "g",
  globalizerPricePerWord: "p",
};

function readKey(params: RawParams, key: string): string | undefined {
  if (params instanceof URLSearchParams) {
    return params.get(key) ?? undefined;
  }
  const v = params[key];
  return Array.isArray(v) ? v[0] : v;
}

function clamp(n: number, min: number, max: number): number {
  return Math.min(Math.max(n, min), max);
}

function parseNumber(
  raw: string | undefined,
  fallback: number,
  min: number,
  max: number,
): number {
  if (raw == null) return fallback;
  const n = Number(raw);
  if (!Number.isFinite(n)) return fallback;
  return clamp(n, min, max);
}

export function searchParamsToInput(params: RawParams): CalculatorInput {
  return {
    monthlyTranslationVolume: parseNumber(
      readKey(params, KEY_MAP.monthlyTranslationVolume),
      DEFAULT_INPUT.monthlyTranslationVolume,
      VOLUME_BOUNDS.min,
      VOLUME_BOUNDS.max,
    ),
    currentHitlRate: parseNumber(
      readKey(params, KEY_MAP.currentHitlRate),
      DEFAULT_INPUT.currentHitlRate,
      SLIDER_BOUNDS.currentHitlRate.min,
      SLIDER_BOUNDS.currentHitlRate.max,
    ),
    costPerHitlWord: parseNumber(
      readKey(params, KEY_MAP.costPerHitlWord),
      DEFAULT_INPUT.costPerHitlWord,
      SLIDER_BOUNDS.costPerHitlWord.min,
      SLIDER_BOUNDS.costPerHitlWord.max,
    ),
    globalizerHitlReduction: parseNumber(
      readKey(params, KEY_MAP.globalizerHitlReduction),
      DEFAULT_INPUT.globalizerHitlReduction,
      SLIDER_BOUNDS.globalizerHitlReduction.min,
      SLIDER_BOUNDS.globalizerHitlReduction.max,
    ),
    globalizerPricePerWord: parseNumber(
      readKey(params, KEY_MAP.globalizerPricePerWord),
      DEFAULT_INPUT.globalizerPricePerWord,
      SLIDER_BOUNDS.globalizerPricePerWord.min,
      SLIDER_BOUNDS.globalizerPricePerWord.max,
    ),
  };
}

export function inputToSearchParams(input: CalculatorInput): URLSearchParams {
  const params = new URLSearchParams();
  (Object.keys(KEY_MAP) as (keyof CalculatorInput)[]).forEach((field) => {
    if (input[field] !== DEFAULT_INPUT[field]) {
      params.set(KEY_MAP[field], String(input[field]));
    }
  });
  return params;
}
