"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Bar, BarChart, Cell, YAxis } from "recharts";
import type {
  CalculatorInput,
  CalculatorResult,
} from "@/lib/calculator.types";
import { formatInteger, formatPercent } from "@/lib/format";

const BAR_WIDTH = 64;
const BAR_HEIGHT = 132;

export function WorkflowImpactCard({
  input,
  result,
}: {
  input: CalculatorInput;
  result: CalculatorResult;
}) {
  const domainMax = Math.max(result.currentHitlWords, 1);

  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-border/60">
      <h3 className="text-[11px] font-semibold uppercase tracking-wider text-muted">
        Impact on Your Workflow
      </h3>

      <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-3">
        <div className="flex flex-col items-center gap-2">
          <BarChart
            width={BAR_WIDTH}
            height={BAR_HEIGHT}
            data={[{ value: result.currentHitlWords }]}
            margin={{ top: 4, right: 0, bottom: 0, left: 0 }}
          >
            <YAxis hide domain={[0, domainMax]} />
            <Bar dataKey="value" radius={[8, 8, 0, 0]}>
              <Cell fill="#6366F1" />
            </Bar>
          </BarChart>
          <p className="text-center text-lg font-bold tabular-nums text-foreground">
            {formatInteger(result.currentHitlWords)}
          </p>
          <p className="text-center text-[11px] leading-tight text-muted">
            words
            <br />
            Require human review today
          </p>
        </div>

        <div className="flex flex-col items-center gap-1 self-center">
          <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-600">
            {formatPercent(input.globalizerHitlReduction, 0)} reduction
          </span>
          <ArrowRight className="h-5 w-5 text-brand-500" />
        </div>

        <div className="flex flex-col items-center gap-2">
          <BarChart
            width={BAR_WIDTH}
            height={BAR_HEIGHT}
            data={[{ value: result.newHitlWords }]}
            margin={{ top: 4, right: 0, bottom: 0, left: 0 }}
          >
            <YAxis hide domain={[0, domainMax]} />
            <Bar dataKey="value" radius={[8, 8, 0, 0]}>
              <Cell fill="#10B981" />
            </Bar>
          </BarChart>
          <p className="text-center text-lg font-bold tabular-nums text-foreground">
            {formatInteger(result.newHitlWords)}
          </p>
          <p className="text-center text-[11px] leading-tight text-muted">
            words
            <br />
            Require human review with Globalizer
          </p>
        </div>
      </div>

      <div className="flex items-start gap-2 rounded-xl bg-success-50 p-3 ring-1 ring-success-100">
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success-500" />
        <p className="text-xs leading-relaxed text-success-600">
          <span className="font-semibold">You eliminate review on </span>
          <span className="font-bold tabular-nums">
            {formatInteger(result.reducedHitlWords)} words
          </span>{" "}
          every month
        </p>
      </div>
    </div>
  );
}
