// src/features/dashboard/components/shared/rp/rph/form/bot-helper/rphBotSchema.ts
import { z } from "zod";
import { normalizeRphBotValues, type RphBotValues } from "./rphBotFields";

export const rphBotValuesSchema = z.object({
  objektifPembelajaran: z
    .string()
    .trim()
    .max(2000, "Objektif Pembelajaran terlalu panjang"),
  aktivitiPdpc: z.string().trim().max(4000, "Aktiviti PdPc terlalu panjang"),
  refleksi: z.string().trim().max(2000, "Refleksi terlalu panjang"),
});

export type RphBotValidatedValues = z.infer<typeof rphBotValuesSchema>;

export function parseRphBotValues(input?: Partial<RphBotValues> | null): {
  ok: boolean;
  data: RphBotValues;
  errors: Partial<Record<keyof RphBotValues, string>>;
} {
  const normalized = normalizeRphBotValues(input);
  const parsed = rphBotValuesSchema.safeParse(normalized);

  if (parsed.success) {
    return {
      ok: true,
      data: parsed.data,
      errors: {},
    };
  }

  const errors: Partial<Record<keyof RphBotValues, string>> = {};
  for (const issue of parsed.error.issues) {
    const fieldKey = issue.path[0];
    if (
      fieldKey === "objektifPembelajaran" ||
      fieldKey === "aktivitiPdpc" ||
      fieldKey === "refleksi"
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