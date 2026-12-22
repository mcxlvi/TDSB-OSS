export function normalizeBirthDate(value: string | null): string {
  return value === "0001-01-01T00:00:00" ? "" : (value ?? "");
}

export function stripLeadingZeros(value: string): string {
  return value.replace(/^0+/, "");
}
