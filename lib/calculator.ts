import type { CalculatorInput, CalculatorResult } from "./calculator.types";

export function calculateHitlSavings(input: CalculatorInput): CalculatorResult {
  const {
    monthlyTranslationVolume,
    currentHitlRate,
    costPerHitlWord,
    globalizerHitlReduction,
    globalizerPricePerWord,
  } = input;

  if (monthlyTranslationVolume <= 0) {
    throw new Error("Monthly translation volume must be greater than 0");
  }
  if (currentHitlRate < 0 || currentHitlRate > 100) {
    throw new Error("Current HITL rate must be between 0 and 100");
  }
  if (costPerHitlWord < 0) {
    throw new Error("Cost per HITL word cannot be negative");
  }
  if (globalizerHitlReduction < 0 || globalizerHitlReduction > 100) {
    throw new Error("Globalizer HITL reduction must be between 0 and 100");
  }
  if (globalizerPricePerWord < 0) {
    throw new Error("Globalizer price per word cannot be negative");
  }

  const currentHitlRateDecimal = currentHitlRate / 100;
  const globalizerHitlReductionDecimal = globalizerHitlReduction / 100;

  const currentHitlWords =
    monthlyTranslationVolume * currentHitlRateDecimal;
  const currentHitlCost = currentHitlWords * costPerHitlWord;

  const reducedHitlWords = currentHitlWords * globalizerHitlReductionDecimal;
  const newHitlWords = currentHitlWords - reducedHitlWords;

  const newHitlCost = newHitlWords * costPerHitlWord;
  const globalizerUsageCost = monthlyTranslationVolume * globalizerPricePerWord;

  const totalCostWithGlobalizer = newHitlCost + globalizerUsageCost;
  const monthlySavings = currentHitlCost - totalCostWithGlobalizer;

  const costReduction =
    currentHitlCost > 0 ? (monthlySavings / currentHitlCost) * 100 : 0;

  const newHitlRate = currentHitlRate * (1 - globalizerHitlReductionDecimal);

  return {
    currentHitlWords,
    currentHitlCost,
    reducedHitlWords,
    newHitlWords,
    newHitlCost,
    globalizerUsageCost,
    totalCostWithGlobalizer,
    monthlySavings,
    costReduction,
    newHitlRate,
  };
}
