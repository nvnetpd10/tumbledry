import { format } from "date-fns";

export function formatMonthYear(input?: string | Date | number): string {
  if (!input) return "-";

  // Already formatted like "Sep'24"
  if (typeof input === "string" && input.includes("'")) {
    return input;
  }

  // Handle "9/2024" or "09/2024"
  if (typeof input === "string" && input.includes("/")) {
    try {
      const [month, year] = input.split("/");
      const date = new Date(Number(year), Number(month) - 1);
      return format(date, "MMM''yy");
    } catch {
      return input;
    }
  }

  // Handle "2024-09" or "2024-09-01..."
  if (typeof input === "string" && /^\d{4}-\d{2}/.test(input)) {
    try {
      const date = new Date(input);
      return format(date, "MMM''yy");
    } catch {
      return input;
    }
  }

  // Handle numeric like 202409
  if (typeof input === "number" && String(input).length === 6) {
    const year = Math.floor(input / 100);
    const month = (input % 100) - 1;
    const date = new Date(year, month);
    return format(date, "MMM''yy");
  }

  // Handle Date object or valid ISO string
  const date = new Date(input);
  if (!isNaN(date.getTime())) {
    return format(date, "MMM''yy");
  }

  return String(input);
}
