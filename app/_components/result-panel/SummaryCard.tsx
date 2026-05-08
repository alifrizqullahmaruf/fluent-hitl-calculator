import type { LucideIcon } from "lucide-react";

type Tone = "cost" | "success" | "danger";

const TONE_STYLES: Record<Tone, { iconBg: string; iconColor: string; valueColor: string }> = {
  cost: {
    iconBg: "bg-brand-100",
    iconColor: "text-brand-600",
    valueColor: "text-foreground",
  },
  success: {
    iconBg: "bg-success-50",
    iconColor: "text-success-500",
    valueColor: "text-success-500",
  },
  danger: {
    iconBg: "bg-red-100",
    iconColor: "text-danger-500",
    valueColor: "text-danger-500",
  },
};

export function SummaryCard({
  icon: Icon,
  label,
  value,
  sub,
  tone = "cost",
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  sub?: string;
  tone?: Tone;
}) {
  const styles = TONE_STYLES[tone];
  return (
    <div className="flex flex-col gap-3 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-border/60">
      <div className="flex items-start gap-3">
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${styles.iconBg}`}
        >
          <Icon className={`h-5 w-5 ${styles.iconColor}`} strokeWidth={2} />
        </span>
        <p className="pt-1 text-[11px] font-semibold uppercase leading-tight tracking-wider text-muted">
          {label}
        </p>
      </div>
      <p className={`text-3xl font-bold tabular-nums ${styles.valueColor}`}>
        {value}
      </p>
      {sub && <p className="text-xs text-muted">{sub}</p>}
    </div>
  );
}
