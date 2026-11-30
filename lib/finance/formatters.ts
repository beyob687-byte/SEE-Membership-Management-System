
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-ET", {
    style: "currency",
    currency: "ETB",
    maximumFractionDigits: 2
  }).format(amount);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-ET").format(value);
}

export function formatDate(date: string): string {
  if (!date) {
    return "—";
  }

  const parsedDate = new Date(`${date.slice(0, 10)}T00:00:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    return "—";
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(parsedDate);
}

export function formatMonth(month: string): string {
  const parsedDate = new Date(`${month}-01T00:00:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    return month;
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric"
  }).format(parsedDate);
}
