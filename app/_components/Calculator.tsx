"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Info } from "lucide-react";
import type { CalculatorInput } from "@/lib/calculator.types";
import { calculateHitlSavings } from "@/lib/calculator";
import { inputToSearchParams } from "@/lib/url-state";
import { HeaderBlock } from "./input-panel/HeaderBlock";
import { MonthlyVolumeCard } from "./input-panel/MonthlyVolumeCard";
import { LabeledSlider } from "./input-panel/LabeledSlider";
import { HowItWorksCard } from "./input-panel/HowItWorksCard";
import { ResultsHeader } from "./result-panel/ResultsHeader";
import { SummaryCardsGrid } from "./result-panel/SummaryCardsGrid";
import { CostComparisonTable } from "./result-panel/CostComparisonTable";
import { WorkflowImpactCard } from "./result-panel/WorkflowImpactCard";
import { CalculationBreakdownModal } from "./result-panel/CalculationBreakdownModal";
import { ScaleSavingsBanner } from "./footer/ScaleSavingsBanner";
import { SLIDER_BOUNDS } from "@/lib/calculator.types";

export function Calculator({ initial }: { initial: CalculatorInput }) {
  const [input, setInput] = useState<CalculatorInput>(initial);
  const [showBreakdown, setShowBreakdown] = useState(false);
  const result = useMemo(() => calculateHitlSavings(input), [input]);
  const router = useRouter();

  useEffect(() => {
    const qs = inputToSearchParams(input).toString();
    router.replace(qs ? `/?${qs}` : "/", { scroll: false });
  }, [input, router]);

  const update = <K extends keyof CalculatorInput>(
    key: K,
    value: CalculatorInput[K],
  ) => setInput((prev) => ({ ...prev, [key]: value }));

  return (
    <div className="flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 lg:grid-cols-[400px_minmax(0,1fr)]">
        {/* Input Panel */}
        <section className="flex flex-col gap-5 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-border/60">
          <HeaderBlock />
          <MonthlyVolumeCard
            value={input.monthlyTranslationVolume}
            onChange={(v) => update("monthlyTranslationVolume", v)}
          />
          <LabeledSlider
            stepNumber={2}
            label="Current HITL Rate"
            help="Percentage of translated words that currently require human review."
            value={input.currentHitlRate}
            onChange={(v) => update("currentHitlRate", v)}
            bounds={SLIDER_BOUNDS.currentHitlRate}
            format={(n) => `${n}%`}
          />
          <LabeledSlider
            stepNumber={3}
            label="Cost per HITL Word"
            help="Cost in USD to have a human reviewer process one word."
            value={input.costPerHitlWord}
            onChange={(v) => update("costPerHitlWord", v)}
            bounds={SLIDER_BOUNDS.costPerHitlWord}
            format={(n) => `$${n.toFixed(2)}`}
          />
          <LabeledSlider
            stepNumber={4}
            label="Fluent HITL Reduction"
            help="Percentage of HITL work Fluent is expected to eliminate."
            value={input.fluentHitlReduction}
            onChange={(v) => update("fluentHitlReduction", v)}
            bounds={SLIDER_BOUNDS.fluentHitlReduction}
            format={(n) => `${n}%`}
          />
          <LabeledSlider
            stepNumber={5}
            label="Fluent Price per Word"
            help="Fluent's per-word price applied to your full translation volume."
            value={input.fluentPricePerWord}
            onChange={(v) => update("fluentPricePerWord", v)}
            bounds={SLIDER_BOUNDS.fluentPricePerWord}
            format={(n) => `$${n.toFixed(3)}`}
          />
          <HowItWorksCard />
        </section>

        {/* Result Panel */}
        <section className="flex flex-col gap-6">
          <div className="flex items-center justify-between gap-3">
            <ResultsHeader />
            <button
              type="button"
              onClick={() => setShowBreakdown(true)}
              className="flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700 ring-1 ring-brand-100 transition hover:bg-brand-100"
            >
              <Info className="h-3.5 w-3.5" />
              How is this calculated?
            </button>
          </div>
          <SummaryCardsGrid result={result} />
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <CostComparisonTable input={input} result={result} />
            <WorkflowImpactCard
              input={input}
              result={result}
            />
          </div>
        </section>
      </div>

      <div className="mx-auto mt-6 max-w-7xl">
        <ScaleSavingsBanner />
      </div>

      <CalculationBreakdownModal
        input={input}
        result={result}
        open={showBreakdown}
        onClose={() => setShowBreakdown(false)}
      />
    </div>
  );
}
