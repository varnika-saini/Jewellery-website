// Currency formatting in one place. To sell in a different currency, change
// the locale and currency code below (e.g. "en-US" / "USD").
export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
