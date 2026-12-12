// src/features/dashboard/components/shared/rp/rph/form/bot-helper/rphBotFields.ts

export type RphBotFieldKey =
  | "objektifPembelajaran"
  | "aktivitiPdpc"
  | "refleksi";

export interface RphBotFieldMeta {
  key: RphBotFieldKey;
  label: string;
  inputType: "textarea";
  placeholder: string;
}

export type RphBotValues = Record<RphBotFieldKey, string>;

export const RPH_BOT_FIELDS: readonly RphBotFieldMeta[] = [
  {
    key: "objektifPembelajaran",
    label: "Objektif\nPembelajaran",
    inputType: "textarea",
    placeholder: "Pada akhir PdPc, murid dapat...",
  },
  {
    key: "aktivitiPdpc",
    label: "Aktiviti PdPc",
    inputType: "textarea",
    placeholder: "Langkah-langkah PdPc / PAK-21 / KBAT",
  },
  {
    key: "refleksi",
    label: "Refleksi",
    inputType: "textarea",
    placeholder: "Catatan refleksi pengajaran",
  },
] as const;

export const INITIAL_RPH_BOT_VALUES: RphBotValues = {
  objektifPembelajaran: "",
  aktivitiPdpc: "",
  refleksi: "",
};

export function normalizeRphBotValues(
  partial?: Partial<RphBotValues> | null,
): RphBotValues {
  return {
    objektifPembelajaran:
      partial?.objektifPembelajaran?.trim() ??
      INITIAL_RPH_BOT_VALUES.objektifPembelajaran,
    aktivitiPdpc:
      partial?.aktivitiPdpc?.trim() ?? INITIAL_RPH_BOT_VALUES.aktivitiPdpc,
    refleksi: partial?.refleksi?.trim() ?? INITIAL_RPH_BOT_VALUES.refleksi,
  };
}