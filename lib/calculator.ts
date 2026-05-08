import type { CalculatorInput, CalculatorResult } from "./calculator.types";

export function calculateHitlSavings(input: CalculatorInput): CalculatorResult {
  const {
    monthlyTranslationVolume,
    currentHitlRate,
    costPerHitlWord,
    fluentHitlReduction,
    fluentPricePerWord,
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
  if (fluentHitlReduction < 0 || fluentHitlReduction > 100) {
    throw new Error("Fluent HITL reduction must be between 0 and 100");
  }
  if (fluentPricePerWord < 0) {
    throw new Error("Fluent price per word cannot be negative");
  }

  const currentHitlRateDecimal = currentHitlRate / 100;
  const fluentHitlReductionDecimal = fluentHitlReduction / 100;

  const currentHitlWords =
    monthlyTranslationVolume * currentHitlRateDecimal;
  const currentHitlCost = currentHitlWords * costPerHitlWord;

  const reducedHitlWords = currentHitlWords * fluentHitlReductionDecimal;
  const newHitlWords = currentHitlWords - reducedHitlWords;

  const newHitlCost = newHitlWords * costPerHitlWord;
  const fluentUsageCost = monthlyTranslationVolume * fluentPricePerWord;

  const totalCostWithFluent = newHitlCost + fluentUsageCost;
  const monthlySavings = currentHitlCost - totalCostWithFluent;

  const costReduction =
    currentHitlCost > 0 ? (monthlySavings / currentHitlCost) * 100 : 0;

  const newHitlRate = currentHitlRate * (1 - fluentHitlReductionDecimal);

  return {
    currentHitlWords,
    currentHitlCost,
    reducedHitlWords,
    newHitlWords,
    newHitlCost,
    fluentUsageCost,
    totalCostWithFluent,
    monthlySavings,
    costReduction,
    newHitlRate,
  };
}
