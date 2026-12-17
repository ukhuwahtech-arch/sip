// src/features/dashboard/components/shared/rp/rph/form/rphWeekCalendar.ts

export interface RphWeekRange {
  week: number;
  start: string; // YYYY-MM-DD
  end: string; // YYYY-MM-DD
}

// Add school term week ranges here when updating for the 2027 calendar
export const ACTIVE_SCHOOL_WEEKS: readonly RphWeekRange[] = [];

const MALAY_DAYS: readonly string[] = [
  "Ahad",
  "Isnin",
  "Selasa",
  "Rabu",
  "Khamis",
  "Jumaat",
  "Sabtu",
];

export function formatIsoDateLocal(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function parseDateInput(dateInput?: Date | string): Date {
  if (dateInput instanceof Date) {
    return Number.isNaN(dateInput.getTime()) ? new Date() : dateInput;
  }

  if (typeof dateInput === "string") {
    const trimmed = dateInput.trim();
    if (trimmed.length > 0) {
      const isoMatch = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (isoMatch?.[1] && isoMatch[2] && isoMatch[3]) {
        const parsed = new Date(
          Number(isoMatch[1]),
          Number(isoMatch[2]) - 1,
          Number(isoMatch[3]),
        );
        if (!Number.isNaN(parsed.getTime())) {
          return parsed;
        }
      }

      const fallback = new Date(trimmed);
      if (!Number.isNaN(fallback.getTime())) {
        return fallback;
      }
    }
  }

  return new Date();
}

export function getMalayDayFromDate(dateInput?: Date | string): string {
  const date = parseDateInput(dateInput);
  return MALAY_DAYS[date.getDay()] ?? "Rabu";
}

export function getCalendarWeekNumber(dateInput?: Date | string): number {
  const date = parseDateInput(dateInput);
  const isoDay = formatIsoDateLocal(date);

  const matchedRange = ACTIVE_SCHOOL_WEEKS.find(
    (range) => isoDay >= range.start && isoDay <= range.end,
  );
  if (matchedRange) {
    return matchedRange.week;
  }

  const startOfYear = new Date(date.getFullYear(), 0, 1);
  const diffDays = Math.floor(
    (date.getTime() - startOfYear.getTime()) / (1000 * 60 * 60 * 24),
  );
  return Math.max(1, Math.floor((diffDays + startOfYear.getDay()) / 7) + 1);
}

export function resolveRphMinggu(
  minggu?: number | string,
  referenceDate?: Date | string,
): number | string {
  if (minggu !== undefined && minggu !== null) {
    const trimmed = String(minggu).trim();
    if (trimmed.length > 0 && trimmed.toUpperCase() !== "X") {
      const numeric = Number(trimmed);
      if (Number.isSafeInteger(numeric) && numeric > 0) {
        return numeric;
      }
      return trimmed;
    }
  }

  return getCalendarWeekNumber(referenceDate);
}