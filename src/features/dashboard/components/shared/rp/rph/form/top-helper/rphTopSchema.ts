// src/features/dashboard/components/shared/rp/rph/form/top-helper/rphTopSchema.ts
import { z } from "zod";
import { normalizeRphTopValues, type RphTopValues } from "./rphTopFields";

const SINGLE_TIME_PATTERN =
  "^(?:(?:[01]?\\d|2[0-3]):[0-5]\\d|(?:[01]?\\d|2[0-3])[0-5]\\d)$";
const RANGE_TIME_PATTERN =
  "^(?:(?:[01]?\\d|2[0-3]):[0-5]\\d|(?:[01]?\\d|2[0-3])[0-5]\\d)\\s*(?:-|–|—|hingga|to|sampai)\\s*(?:(?:[01]?\\d|2[0-3]):[0-5]\\d|(?:[01]?\\d|2[0-3])[0-5]\\d)$";

const TIME_OR_RANGE_REGEX = new RegExp(
  `(?:${SINGLE_TIME_PATTERN}|${RANGE_TIME_PATTERN})`,
  "i",
);

function isValidTimeOrRange(val: string): boolean {
  const trimmed = val.trim();
  if (trimmed === "") {
    return true;
  }
  return TIME_OR_RANGE_REGEX.test(trimmed);
}

export const rphTopValuesSchema = z.object({
  nama: z.string().trim().max(120, "Nama terlalu panjang"),
  subjek: z.string().trim().max(120, "Subjek terlalu panjang"),
  kelas: z.string().trim().max(80, "Kelas terlalu panjang"),
  hari: z.string().trim().max(30, "Hari terlalu panjang"),
  tarikh: z
    .string()
    .trim()
    .refine(
      (val) => val === "" || /^\d{4}-\d{2}-\d{2}$/.test(val),
      "Format tarikh tidak sah (YYYY-MM-DD)",
    ),
  masa: z
    .string()
    .trim()
    .refine(
      isValidTimeOrRange,
      "Format masa tidak sah (HH:MM, HHMM, atau julat masa)",
    ),
  hingga: z
    .string()
    .trim()
    .refine(
      isValidTimeOrRange,
      "Format masa tamat tidak sah (HH:MM, HHMM, atau julat masa)",
    ),
});

export type RphTopValidatedValues = z.infer<typeof rphTopValuesSchema>;

export function parseRphTopValues(input?: Partial<RphTopValues> | null): {
  ok: boolean;
  data: RphTopValues;
  errors: Partial<Record<keyof RphTopValues, string>>;
} {
  const normalized = normalizeRphTopValues(input);
  const parsed = rphTopValuesSchema.safeParse(normalized);

  if (parsed.success) {
    return {
      ok: true,
      data: parsed.data,
      errors: {},
    };
  }

  const errors: Partial<Record<keyof RphTopValues, string>> = {};
  for (const issue of parsed.error.issues) {
    const fieldKey = issue.path[0];
    if (
      fieldKey === "nama" ||
      fieldKey === "subjek" ||
      fieldKey === "kelas" ||
      fieldKey === "hari" ||
      fieldKey === "tarikh" ||
      fieldKey === "masa" ||
      fieldKey === "hingga"
    ) {
      if (!errors[fieldKey]) {
        errors[fieldKey] = issue.message;
      }
    }
  }

  return {
    ok: false,
    data: normalized,
    errors,
  };
}