"use client";

import type { SliderBound } from "@/lib/calculator.types";
import { HelpTooltip } from "./HelpTooltip";

export function LabeledSlider({
  stepNumber,
  label,
  help,
  value,
  onChange,
  bounds,
  format,
}: {
  stepNumber: number;
  label: string;
  help: string;
  value: number;
  onChange: (next: number) => void;
  bounds: SliderBound;
  format: (n: number) => string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-foreground">
            {stepNumber}. {label}
          </span>
          <HelpTooltip text={help} />
        </div>
        <span className="rounded-md bg-brand-50 px-2 py-1 text-sm font-bold tabular-nums text-brand-700">
          {format(value)}
        </span>
      </div>

      <input
        type="range"
        min={bounds.min}
        max={bounds.max}
        step={bounds.step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="brand-slider"
        aria-label={label}
      />

      <div className="flex justify-between text-[11px] text-muted">
        <span>{format(bounds.min)}</span>
        <span>{format(bounds.max)}</span>
      </div>
    </div>
  );
}
