// src/features/dashboard/components/shared/rp/rph/form/rphTopSchema.ts
import { z } from "zod";
import { normalizeRphTopValues, type RphTopValues } from "./rphTopFields";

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
      (val) => val === "" || /^([01]\d|2[0-3]):[0-5]\d$/.test(val),
      "Format masa tidak sah (HH:MM)",
    ),
  hingga: z
    .string()
    .trim()
    .refine(
      (val) => val === "" || /^([01]\d|2[0-3]):[0-5]\d$/.test(val),
      "Format masa tamat tidak sah (HH:MM)",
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