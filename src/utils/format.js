// Change CURRENCY here to localise amounts across the whole app.
export const CURRENCY = {
  code: "PKR",
  symbol: "Rs",
};

const numberFormatter = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** Format a numeric amount as "Rs 2,200.00" */
export function formatCurrency(amount) {
  const value = Number(amount) || 0;
  return `${CURRENCY.symbol} ${numberFormatter.format(value)}`;
}

/** Format an ISO date string (YYYY-MM-DD) as "12 Jun 2025" */
export function formatDate(isoDate) {
  if (!isoDate) return "";
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

/** Returns today's date as an ISO string (YYYY-MM-DD) in local time */
export function todayISO() {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const local = new Date(now.getTime() - offset * 60 * 1000);
  return local.toISOString().slice(0, 10);
}
