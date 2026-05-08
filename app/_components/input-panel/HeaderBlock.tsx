import { Globe } from "lucide-react";

export function HeaderBlock() {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500 text-white">
          <Globe className="h-5 w-5" strokeWidth={2.5} />
        </span>
        <span className="text-base font-semibold tracking-tight text-foreground">
          Globalizer
        </span>
      </div>
      <h1 className="text-xl font-bold tracking-tight text-foreground">
        HITL Cost Savings Calculator
      </h1>
      <p className="text-sm text-muted">
        See how much translation rework Globalizer can eliminate.
      </p>
    </div>
  );
}
