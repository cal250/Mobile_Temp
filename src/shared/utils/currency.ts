/** Formats a numeric value as a concise GBP amount. */
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-GB', { currency: 'GBP', style: 'currency' }).format(value);
}
