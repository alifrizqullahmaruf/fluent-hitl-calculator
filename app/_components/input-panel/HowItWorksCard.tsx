import { Lightbulb } from "lucide-react";

export function HowItWorksCard() {
  return (
    <div className="flex gap-3 rounded-xl bg-brand-50 p-4 ring-1 ring-brand-100">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white">
        <Lightbulb className="h-4 w-4" />
      </span>
      <div className="text-xs leading-relaxed text-foreground">
        <p className="mb-1 font-semibold">How it works</p>
        <p className="text-muted">
          We calculate your current human-in-the-loop (HITL) costs and compare
          them to costs with Globalizer, which reduces the need for manual
          review and correction.
        </p>
      </div>
    </div>
  );
}
