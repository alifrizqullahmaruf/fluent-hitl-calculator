import {
  Users,
  User,
  Database,
  Calculator as CalcIcon,
  TrendingUp,
  Percent,
} from "lucide-react";
import type { CalculatorResult } from "@/lib/calculator.types";
import { formatCurrencyWhole, formatPercent } from "@/lib/format";
import { SummaryCard } from "./SummaryCard";

export function SummaryCardsGrid({ result }: { result: CalculatorResult }) {
  const savingsTone = result.monthlySavings >= 0 ? "success" : "danger";
  const reductionTone = result.costReduction >= 0 ? "success" : "danger";

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <SummaryCard
        icon={Users}
        label="Current HITL Cost"
        value={formatCurrencyWhole(result.currentHitlCost)}
        sub="per month"
        tone="cost"
      />
      <SummaryCard
        icon={User}
        label="New HITL Cost with Fluent"
        value={formatCurrencyWhole(result.newHitlCost)}
        sub="per month"
        tone="cost"
      />
      <SummaryCard
        icon={Database}
        label="Fluent Usage Cost"
        value={formatCurrencyWhole(result.fluentUsageCost)}
        sub="per month"
        tone="cost"
      />
      <SummaryCard
        icon={CalcIcon}
        label="Total Cost with Fluent"
        value={formatCurrencyWhole(result.totalCostWithFluent)}
        sub="per month"
        tone="cost"
      />
      <SummaryCard
        icon={TrendingUp}
        label="Monthly Savings"
        value={formatCurrencyWhole(result.monthlySavings)}
        sub={result.monthlySavings >= 0 ? "per month" : "Fluent is more expensive"}
        tone={savingsTone}
      />
      <SummaryCard
        icon={Percent}
        label="Cost Reduction"
        value={formatPercent(result.costReduction, 0)}
        sub={result.costReduction >= 0 ? "per month" : "negative reduction"}
        tone={reductionTone}
      />
    </div>
  );
}
