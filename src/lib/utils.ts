export function normalizeBirthDate(value: string | null): string {
  return value === "0001-01-01T00:00:00" ? "" : (value ?? "");
}