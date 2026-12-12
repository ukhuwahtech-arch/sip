// src/features/dashboard/components/shared/rp/rph/form/mid-helper/rphMidFields.ts

export type RphMidFieldKey =
  | "temaBidangTajuk"
  | "standardKandungan"
  | "standardPembelajaran";

export interface RphMidFieldMeta {
  key: RphMidFieldKey;
  label: string;
  inputType: "text" | "textarea";
  placeholder: string;
}

export type RphMidValues = Record<RphMidFieldKey, string>;

export const RPH_MID_FIELDS: readonly RphMidFieldMeta[] = [
  {
    key: "temaBidangTajuk",
    label: "Tema/Bidang/\nTajuk",
    inputType: "text",
    placeholder: "Contoh: Tema 1 — Kekeluargaan",
  },
  {
    key: "standardKandungan",
    label: "Standard\nKandungan",
    inputType: "textarea",
    placeholder: "Masukkan Standard Kandungan",
  },
  {
    key: "standardPembelajaran",
    label: "Standard\nPembelajaran",
    inputType: "textarea",
    placeholder: "Masukkan Standard Pembelajaran",
  },
] as const;

export const INITIAL_RPH_MID_VALUES: RphMidValues = {
  temaBidangTajuk: "",
  standardKandungan: "",
  standardPembelajaran: "",
};

export function normalizeRphMidValues(
  partial?: Partial<RphMidValues> | null,
): RphMidValues {
  return {
    temaBidangTajuk:
      partial?.temaBidangTajuk?.trim() ?? INITIAL_RPH_MID_VALUES.temaBidangTajuk,
    standardKandungan:
      partial?.standardKandungan?.trim() ??
      INITIAL_RPH_MID_VALUES.standardKandungan,
    standardPembelajaran:
      partial?.standardPembelajaran?.trim() ??
      INITIAL_RPH_MID_VALUES.standardPembelajaran,
  };
}