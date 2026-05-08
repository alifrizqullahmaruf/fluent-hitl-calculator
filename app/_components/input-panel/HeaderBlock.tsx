import Image from "next/image";

export function HeaderBlock() {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-3">
        <Image
          src="/logo.png"
          alt="Fluent logo"
          width={1024}
          height={461}
          priority
          className="h-12 w-auto object-contain"
        />
        <span className="text-2xl font-bold tracking-tight text-foreground">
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
