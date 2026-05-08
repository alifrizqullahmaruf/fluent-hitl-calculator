import { describe, it, expect } from "vitest";
import { calculateHitlSavings } from "./calculator";
import { DEFAULT_INPUT } from "./calculator.types";

describe("calculateHitlSavings — PRD §13 example", () => {
  it("matches expected savings of $5,500 (55% reduction) on default input", () => {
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
});

describe("calculateHitlSavings — edge cases (PRD §22)", () => {
  it("handles currentHitlRate = 0 → currentHitlCost = 0, costReduction = 0 (no NaN)", () => {
    const r = calculateHitlSavings({ ...DEFAULT_INPUT, currentHitlRate: 0 });
    expect(r.currentHitlCost).toBe(0);
    expect(r.costReduction).toBe(0);
    expect(Number.isNaN(r.costReduction)).toBe(false);
  });

  it("handles currentHitlRate = 100 → all words go through HITL", () => {
    const r = calculateHitlSavings({
      ...DEFAULT_INPUT,
      currentHitlRate: 100,
    });
    expect(r.currentHitlWords).toBe(DEFAULT_INPUT.monthlyTranslationVolume);
  });

  it("handles globalizerHitlReduction = 0 → no HITL reduction", () => {
    const r = calculateHitlSavings({
      ...DEFAULT_INPUT,
      globalizerHitlReduction: 0,
    });
    expect(r.reducedHitlWords).toBe(0);
    expect(r.newHitlWords).toBe(r.currentHitlWords);
    expect(r.newHitlRate).toBeCloseTo(DEFAULT_INPUT.currentHitlRate, 5);
  });

  it("handles globalizerHitlReduction = 100 → newHitlWords = 0", () => {
    const r = calculateHitlSavings({
      ...DEFAULT_INPUT,
      globalizerHitlReduction: 100,
    });
    expect(r.newHitlWords).toBe(0);
    expect(r.newHitlCost).toBe(0);
    expect(r.newHitlRate).toBe(0);
  });

  it("handles globalizerPricePerWord = 0 → globalizerUsageCost = 0", () => {
    const r = calculateHitlSavings({
      ...DEFAULT_INPUT,
      globalizerPricePerWord: 0,
    });
    expect(r.globalizerUsageCost).toBe(0);
  });

  it("returns negative monthlySavings if Globalizer is more expensive", () => {
    const r = calculateHitlSavings({
      monthlyTranslationVolume: 1_000_000,
      currentHitlRate: 5,
      costPerHitlWord: 0.02,
      globalizerHitlReduction: 25,
      globalizerPricePerWord: 0.01,
    });
    expect(r.monthlySavings).toBeLessThan(0);
    expect(r.costReduction).toBeLessThan(0);
  });
});

describe("calculateHitlSavings — validation", () => {
  it("throws when monthly volume <= 0", () => {
    expect(() =>
      calculateHitlSavings({ ...DEFAULT_INPUT, monthlyTranslationVolume: 0 }),
    ).toThrow();
  });

  it("throws when currentHitlRate is out of range", () => {
    expect(() =>
      calculateHitlSavings({ ...DEFAULT_INPUT, currentHitlRate: -1 }),
    ).toThrow();
    expect(() =>
      calculateHitlSavings({ ...DEFAULT_INPUT, currentHitlRate: 101 }),
    ).toThrow();
  });

  it("throws when costPerHitlWord is negative", () => {
    expect(() =>
      calculateHitlSavings({ ...DEFAULT_INPUT, costPerHitlWord: -0.01 }),
    ).toThrow();
  });

  it("throws when globalizerHitlReduction is out of range", () => {
    expect(() =>
      calculateHitlSavings({ ...DEFAULT_INPUT, globalizerHitlReduction: -1 }),
    ).toThrow();
    expect(() =>
      calculateHitlSavings({ ...DEFAULT_INPUT, globalizerHitlReduction: 101 }),
    ).toThrow();
  });

  it("throws when globalizerPricePerWord is negative", () => {
    expect(() =>
      calculateHitlSavings({ ...DEFAULT_INPUT, globalizerPricePerWord: -0.001 }),
    ).toThrow();
  });
});
