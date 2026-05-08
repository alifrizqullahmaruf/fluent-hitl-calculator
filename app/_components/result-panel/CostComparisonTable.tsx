import type {
  CalculatorInput,
  CalculatorResult,
} from "@/lib/calculator.types";
import {
  formatCurrencyWhole,
  formatInteger,
  formatPercent,
} from "@/lib/format";

export function CostComparisonTable({
  input,
  result,
}: {
  input: CalculatorInput;
  result: CalculatorResult;
}) {
  const rows: Array<{
    metric: string;
    current: string;
    withGlobalizer: string;
    highlight?: boolean;
  }> = [
    {
      metric: "Monthly Word Volume",
      current: formatInteger(input.monthlyTranslationVolume),
      withGlobalizer: formatInteger(input.monthlyTranslationVolume),
    },
    {
      metric: "HITL Rate",
      current: formatPercent(input.currentHitlRate, 0),
      withGlobalizer: formatPercent(result.newHitlRate, 0),
    },
    {
      metric: "Words Requiring HITL",
      current: formatInteger(result.currentHitlWords),
      withGlobalizer: formatInteger(result.newHitlWords),
    },
    {
      metric: "HITL Cost",
      current: formatCurrencyWhole(result.currentHitlCost),
      withGlobalizer: formatCurrencyWhole(result.newHitlCost),
    },
    {
      metric: "Globalizer Cost",
      current: "—",
      withGlobalizer: formatCurrencyWhole(result.globalizerUsageCost),
    },
    {
      metric: "Total Cost",
      current: formatCurrencyWhole(result.currentHitlCost),
      withGlobalizer: formatCurrencyWhole(result.totalCostWithGlobalizer),
    },
    {
      metric: "Monthly Savings",
      current: "—",
      withGlobalizer: formatCurrencyWhole(result.monthlySavings),
      highlight: true,
    },
  ];

  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-border/60">
      <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-wider text-muted">
        Cost Comparison
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-[11px] font-semibold uppercase tracking-wider text-muted">
              <th className="py-2 pr-3 text-left">Metric</th>
              <th className="py-2 pr-3 text-left">Current Process</th>
              <th className="py-2 pl-3 text-left">With Globalizer</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.metric}
                className={`border-b border-border/60 last:border-0 ${
                  row.highlight ? "bg-success-50/50" : ""
                }`}
              >
                <td
                  className={`py-3 pr-3 ${row.highlight ? "font-semibold text-success-600" : "text-foreground"}`}
                >
                  {row.metric}
                </td>
                <td className="py-3 pr-3 tabular-nums text-foreground">
                  {row.current}
                </td>
                <td
                  className={`py-3 pl-3 tabular-nums ${
                    row.highlight
                      ? "font-bold text-success-600"
                      : row.metric.includes("Cost") ||
                          row.metric === "Words Requiring HITL" ||
                          row.metric === "HITL Rate"
                        ? "text-success-600"
                        : "text-foreground"
                  }`}
                >
                  {row.withGlobalizer}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
