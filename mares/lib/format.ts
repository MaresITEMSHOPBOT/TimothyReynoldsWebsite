const priceFormatter = new Intl.NumberFormat("cs-CZ", {
  style: "currency",
  currency: "CZK",
  maximumFractionDigits: 0,
});

export function formatPrice(amountInCzk: number): string {
  return priceFormatter.format(amountInCzk);
}

export function formatPriceCompact(amountInCzk: number): string {
  return `${amountInCzk.toLocaleString("cs-CZ")} Kč`;
}

const dateFormatter = new Intl.DateTimeFormat("cs-CZ", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export function formatDate(input: string | Date): string {
  return dateFormatter.format(typeof input === "string" ? new Date(input) : input);
}
