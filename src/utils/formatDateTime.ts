const dateFormatter = new Intl.DateTimeFormat(undefined, {
  month: "short",
  day: "numeric",
  year: "numeric",
});

const timeFormatter = new Intl.DateTimeFormat(undefined, {
  hour: "numeric",
  minute: "2-digit",
});

export function formatDateTime(date: Date): string {
  return `${dateFormatter.format(date)} · ${timeFormatter.format(date)}`;
}

export function formatTripType(tripType: "one-way" | "round-trip"): string {
  return tripType === "one-way" ? "One-way" : "Round trip";
}
