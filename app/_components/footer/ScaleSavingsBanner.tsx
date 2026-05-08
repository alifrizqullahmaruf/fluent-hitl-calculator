import { Rocket, BarChart3 } from "lucide-react";

export function ScaleSavingsBanner() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-white p-5 shadow-sm ring-1 ring-border/60">
      <div className="flex items-center gap-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white">
          <Rocket className="h-5 w-5" />
        </span>
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-foreground">
            Scale your savings as you scale
          </h3>
          <p className="text-xs text-muted">
            All savings scale linearly with your translation volume. The more
            you translate, the more you save.
          </p>
        </div>
        <BarChart3
          className="hidden h-16 w-16 shrink-0 text-brand-100 sm:block"
          aria-hidden
        />
      </div>
    </div>
  );
}
