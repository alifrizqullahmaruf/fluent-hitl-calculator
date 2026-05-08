import Image from "next/image";

export function HeaderBlock() {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <Image
          src="/logo.png"
          alt="Fluent logo"
          width={36}
          height={36}
          priority
          className="h-9 w-9 object-contain"
        />
        <span className="text-base font-semibold tracking-tight text-foreground">
          Fluent
        </span>
      </div>
      <h1 className="text-xl font-bold tracking-tight text-foreground">
        HITL Cost Savings Calculator
      </h1>
      <p className="text-sm text-muted">
        See how much translation rework Fluent can eliminate.
      </p>
    </div>
  );
}
