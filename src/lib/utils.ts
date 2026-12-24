export function normalizeBirthDate(value: string | null): string {
  return value === "0001-01-01T00:00:00" ? "" : (value ?? "");
}

export function stripLeadingZeros(value: string): string {
  return value.replace(/^0+/, "");
}

export function convertDateToDDMMYYYY(date: Date): string {
  const day = date.getDate().toString().padStart(2, "0");
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const year = date.getFullYear();
  return `${day}${month}${year}`;
}

export function convertDateToLocalHourMinute(date: Date, hour12: boolean): string {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12 });
}
