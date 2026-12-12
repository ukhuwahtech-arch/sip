// src/features/dashboard/components/shared/rp/rph/form/mid-helper/rphMidSchema.ts
import { z } from "zod";
import { normalizeRphMidValues, type RphMidValues } from "./rphMidFields";

export const rphMidValuesSchema = z.object({
  temaBidangTajuk: z.string().trim().max(300, "Tema/Bidang/Tajuk terlalu panjang"),
  standardKandungan: z
    .string()
    .trim()
    .max(2000, "Standard Kandungan terlalu panjang"),
  standardPembelajaran: z
    .string()
    .trim()
    .max(2000, "Standard Pembelajaran terlalu panjang"),
});

export type RphMidValidatedValues = z.infer<typeof rphMidValuesSchema>;

export function parseRphMidValues(input?: Partial<RphMidValues> | null): {
  ok: boolean;
  data: RphMidValues;
  errors: Partial<Record<keyof RphMidValues, string>>;
} {
  const normalized = normalizeRphMidValues(input);
  const parsed = rphMidValuesSchema.safeParse(normalized);

  if (parsed.success) {
    return {
      ok: true,
      data: parsed.data,
      errors: {},
    };
  }

  const errors: Partial<Record<keyof RphMidValues, string>> = {};
  for (const issue of parsed.error.issues) {
    const fieldKey = issue.path[0];
    if (
      fieldKey === "temaBidangTajuk" ||
      fieldKey === "standardKandungan" ||
      fieldKey === "standardPembelajaran"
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