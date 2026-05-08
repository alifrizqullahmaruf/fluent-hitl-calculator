"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { VOLUME_BOUNDS, VOLUME_PRESETS } from "@/lib/calculator.types";
import { formatInteger } from "@/lib/format";

const STEP = 1000;

function clamp(n: number) {
  return Math.min(Math.max(n, VOLUME_BOUNDS.min), VOLUME_BOUNDS.max);
}

export function MonthlyVolumeCard({
  value,
  onChange,
}: {
  value: number;
  onChange: (next: number) => void;
}) {
  const handleInput = (raw: string) => {
    const sanitized = raw.replace(/[^0-9]/g, "");
    if (sanitized === "") {
      onChange(VOLUME_BOUNDS.min);
      return;
    }
    onChange(clamp(Number(sanitized)));
  };

  return (
    <div className="rounded-2xl bg-gradient-to-br from-brand-500 to-brand-600 p-5 text-white shadow-md">
      <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-white/85">
        1. Monthly Translation Volume (Word Count)
      </p>

      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <input
            type="text"
            inputMode="numeric"
            value={formatInteger(value)}
            onChange={(e) => handleInput(e.target.value)}
            className="w-full rounded-lg bg-white px-3 py-2 pr-10 text-2xl font-bold text-brand-700 shadow-inner outline-none focus:ring-2 focus:ring-white"
            aria-label="Monthly translation volume"
          />
          <div className="absolute inset-y-1 right-1 flex flex-col">
            <button
              type="button"
              onClick={() => onChange(clamp(value + STEP))}
              className="flex h-1/2 w-7 items-center justify-center rounded-t text-brand-500 transition hover:bg-brand-50"
              aria-label="Increase volume"
            >
              <ChevronUp className="h-3.5 w-3.5" strokeWidth={3} />
            </button>
            <button
              type="button"
              onClick={() => onChange(clamp(value - STEP))}
              className="flex h-1/2 w-7 items-center justify-center rounded-b text-brand-500 transition hover:bg-brand-50"
              aria-label="Decrease volume"
            >
              <ChevronDown className="h-3.5 w-3.5" strokeWidth={3} />
            </button>
          </div>
        </div>
        <span className="text-sm font-medium text-white/90">words / month</span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {VOLUME_PRESETS.map((preset) => {
          const active = value === preset.value;
          return (
            <button
              key={preset.value}
              type="button"
              onClick={() => onChange(preset.value)}
              className={`flex flex-col items-center justify-center rounded-lg px-2 py-2 text-center transition ${
                active
                  ? "bg-white text-brand-600 shadow"
                  : "bg-white/10 text-white ring-1 ring-white/30 hover:bg-white/20"
              }`}
              aria-pressed={active}
            >
              <span className="text-sm font-bold leading-none">{preset.label}</span>
              <span
                className={`mt-1 text-[10px] leading-none ${active ? "text-brand-500/80" : "text-white/80"}`}
              >
                {preset.persona}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
