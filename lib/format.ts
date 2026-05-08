const usdWhole = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const usdCents = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const usdPrecise = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 3,
  maximumFractionDigits: 3,
});

const intFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
});

export function formatCurrencyWhole(n: number): string {
  return usdWhole.format(Math.round(n));
}

export function formatCurrencyCents(n: number): string {
  return usdCents.format(n);
}

export function formatCurrencyPrecise(n: number): string {
  return usdPrecise.format(n);
}

export function formatInteger(n: number): string {
  return intFormatter.format(Math.round(n));
}

export function formatPercent(n: number, decimals = 0): string {
  return `${n.toFixed(decimals)}%`;
}
