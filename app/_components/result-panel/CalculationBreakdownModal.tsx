"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import type {
  CalculatorInput,
  CalculatorResult,
} from "@/lib/calculator.types";
import {
  formatCurrencyCents,
  formatCurrencyPrecise,
  formatCurrencyWhole,
  formatInteger,
  formatPercent,
} from "@/lib/format";

export function CalculationBreakdownModal({
  input,
  result,
  open,
  onClose,
}: {
  input: CalculatorInput;
  result: CalculatorResult;
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="breakdown-title"
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/55 p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative my-auto w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2
              id="breakdown-title"
              className="text-lg font-bold tracking-tight text-foreground"
            >
              How is this calculated?
            </h2>
            <p className="mt-1 text-xs text-muted">
              Every step uses your current inputs. Numbers update live as you
              adjust the sliders.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted transition hover:bg-brand-50 hover:text-brand-600"
          >
            <X className="h-4 w-4" />
          </button>
        </header>

        <section className="mb-6 rounded-xl bg-brand-50 p-4 ring-1 ring-brand-100">
          <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-brand-700">
            Your inputs
          </h3>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <InputRow
              letter="V"
              name="Monthly volume"
              value={`${formatInteger(input.monthlyTranslationVolume)} words`}
            />
            <InputRow
              letter="R"
              name="Current HITL rate"
              value={formatPercent(input.currentHitlRate)}
            />
            <InputRow
              letter="C"
              name="Cost per HITL word"
              value={formatCurrencyCents(input.costPerHitlWord)}
            />
            <InputRow
              letter="F"
              name="Fluent reduction"
              value={formatPercent(input.fluentHitlReduction)}
            />
            <InputRow
              letter="P"
              name="Fluent price / word"
              value={formatCurrencyPrecise(input.fluentPricePerWord)}
            />
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <FormulaStep
            n={1}
            title="Words humans review today"
            formula="V × R"
            calc={`${formatInteger(input.monthlyTranslationVolume)} × ${formatPercent(input.currentHitlRate)}`}
            result={`${formatInteger(result.currentHitlWords)} words`}
          />
          <FormulaStep
            n={2}
            title="Current HITL cost"
            formula="(V × R) × C"
            calc={`${formatInteger(result.currentHitlWords)} × ${formatCurrencyCents(input.costPerHitlWord)}`}
            result={formatCurrencyWhole(result.currentHitlCost)}
          />
          <FormulaStep
            n={3}
            title="Words eliminated by Fluent"
            formula="(V × R) × F"
            calc={`${formatInteger(result.currentHitlWords)} × ${formatPercent(input.fluentHitlReduction)}`}
            result={`${formatInteger(result.reducedHitlWords)} words`}
          />
          <FormulaStep
            n={4}
            title="Words still needing review"
            formula="(V × R) − reduced"
            calc={`${formatInteger(result.currentHitlWords)} − ${formatInteger(result.reducedHitlWords)}`}
            result={`${formatInteger(result.newHitlWords)} words`}
          />
          <FormulaStep
            n={5}
            title="New HITL cost"
            formula="newHitlWords × C"
            calc={`${formatInteger(result.newHitlWords)} × ${formatCurrencyCents(input.costPerHitlWord)}`}
            result={formatCurrencyWhole(result.newHitlCost)}
          />
          <FormulaStep
            n={6}
            title="Fluent usage cost"
            formula="V × P"
            calc={`${formatInteger(input.monthlyTranslationVolume)} × ${formatCurrencyPrecise(input.fluentPricePerWord)}`}
            result={formatCurrencyWhole(result.fluentUsageCost)}
          />
          <FormulaStep
            n={7}
            title="Total cost with Fluent"
            formula="newCost + usageCost"
            calc={`${formatCurrencyWhole(result.newHitlCost)} + ${formatCurrencyWhole(result.fluentUsageCost)}`}
            result={formatCurrencyWhole(result.totalCostWithFluent)}
          />
          <FormulaStep
            n={8}
            title="Monthly savings"
            formula="currentCost − totalCost"
            calc={`${formatCurrencyWhole(result.currentHitlCost)} − ${formatCurrencyWhole(result.totalCostWithFluent)}`}
            result={formatCurrencyWhole(result.monthlySavings)}
            highlight
          />
          <FormulaStep
            n={9}
            title="Cost reduction"
            formula="savings ÷ currentCost × 100"
            calc={
              result.currentHitlCost > 0
                ? `${formatCurrencyWhole(result.monthlySavings)} ÷ ${formatCurrencyWhole(result.currentHitlCost)} × 100`
                : "no current HITL cost → defaults to 0"
            }
            result={formatPercent(result.costReduction, 1)}
            highlight
          />
        </section>

        <p className="mt-6 text-[11px] leading-relaxed text-muted">
          All math runs client-side using formulas from{" "}
          <span className="font-medium">PRD §12</span>. Nothing is sent to a
          server.
        </p>
      </div>
    </div>
  );
}

function InputRow({
  letter,
  name,
  value,
}: {
  letter: string;
  name: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-brand-500 text-[10px] font-bold text-white">
        {letter}
      </span>
      <span className="text-xs text-muted">{name}</span>
      <span className="ml-auto text-sm font-semibold tabular-nums text-foreground">
        {value}
      </span>
    </div>
  );
}

function FormulaStep({
  n,
  title,
  formula,
  calc,
  result,
  highlight = false,
}: {
  n: number;
  title: string;
  formula: string;
  calc: string;
  result: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-xl p-3 ring-1 ${
        highlight
          ? "bg-success-50 ring-success-100"
          : "bg-white ring-border/60"
      }`}
    >
      <div className="flex items-center gap-2">
        <span
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white ${
            highlight ? "bg-success-500" : "bg-brand-500"
          }`}
        >
          {n}
        </span>
        <h4 className="text-sm font-semibold text-foreground">{title}</h4>
      </div>
      <div className="ml-8 mt-2 flex flex-col gap-1 font-mono text-xs">
        <span className="text-muted">{formula}</span>
        <span className="tabular-nums text-foreground">= {calc}</span>
        <span
          className={`text-base font-bold tabular-nums ${highlight ? "text-success-600" : "text-brand-700"}`}
        >
          = {result}
        </span>
      </div>
    </div>
  );
}
