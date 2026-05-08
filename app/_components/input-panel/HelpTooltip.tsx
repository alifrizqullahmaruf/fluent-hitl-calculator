import { HelpCircle } from "lucide-react";

export function HelpTooltip({ text }: { text: string }) {
  return (
    <span className="group relative inline-flex">
      <HelpCircle
        className="h-4 w-4 cursor-help text-muted hover:text-brand-500"
        aria-label={text}
      />
      <span
        role="tooltip"
        className="pointer-events-none invisible absolute left-1/2 top-full z-10 mt-2 w-56 -translate-x-1/2 rounded-md bg-foreground px-3 py-2 text-xs leading-relaxed text-white opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100"
      >
        {text}
      </span>
    </span>
  );
}
