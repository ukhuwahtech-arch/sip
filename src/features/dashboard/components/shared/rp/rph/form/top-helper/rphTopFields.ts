// src/features/dashboard/components/shared/rp/rph/form/rphTopFields.ts

export type RphTopFieldKey =
  | "nama"
  | "subjek"
  | "kelas"
  | "hari"
  | "tarikh"
  | "masa"
  | "hingga";

export interface RphTopFieldMeta {
  key: RphTopFieldKey;
  label: string;
  inputType: "text" | "date" | "time";
  placeholder: string;
}

export type RphTopValues = Record<RphTopFieldKey, string>;

export const RPH_TOP_FIELDS: readonly RphTopFieldMeta[] = [
  { key: "nama", label: "Nama", inputType: "text", placeholder: "Nama guru" },
  {
    key: "subjek",
    label: "Subjek",
    inputType: "text",
    placeholder: "Contoh: Bahasa Melayu",
  },
  {
    key: "kelas",
    label: "Kelas",
    inputType: "text",
    placeholder: "Contoh: 5 Bestari",
  },
  {
    key: "hari",
    label: "Hari",
    inputType: "text",
    placeholder: "Contoh: Isnin",
  },
  { key: "tarikh", label: "Tarikh", inputType: "date", placeholder: "" },
  { key: "masa", label: "Masa", inputType: "time", placeholder: "" },
  { key: "hingga", label: "Hingga", inputType: "time", placeholder: "" },
] as const;

export const INITIAL_RPH_TOP_VALUES: RphTopValues = {
  nama: "",
  subjek: "",
  kelas: "",
  hari: "",
  tarikh: "",
  masa: "",
  hingga: "",
};

export function normalizeRphTopValues(
  partial?: Partial<RphTopValues> | null,
): RphTopValues {
  return {
    nama: partial?.nama?.trim() ?? INITIAL_RPH_TOP_VALUES.nama,
    subjek: partial?.subjek?.trim() ?? INITIAL_RPH_TOP_VALUES.subjek,
    kelas: partial?.kelas?.trim() ?? INITIAL_RPH_TOP_VALUES.kelas,
    hari: partial?.hari?.trim() ?? INITIAL_RPH_TOP_VALUES.hari,
    tarikh: partial?.tarikh?.trim() ?? INITIAL_RPH_TOP_VALUES.tarikh,
    masa: partial?.masa?.trim() ?? INITIAL_RPH_TOP_VALUES.masa,
    hingga: partial?.hingga?.trim() ?? INITIAL_RPH_TOP_VALUES.hingga,
  };
}