// src/features/dashboard/components/shared/rp/rph/form/RphFormMainContainTop.tsx
"use client";

import React from "react";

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

export interface RphTopInputProps {
  field: RphTopFieldMeta;
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
}

export interface RphTopSlotProps {
  field: RphTopFieldMeta;
}

export interface RphFormMainContainTopProps {
  renderFieldSlot?: (props: RphTopSlotProps) => React.ReactNode;
}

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

export function RphTopFieldInput({
  field,
  value,
  onChange,
  className = "",
}: RphTopInputProps) {
  const sharedClass = `w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-900 focus:border-slate-500 focus:outline-none ${className}`.trim();

  if (value !== undefined || onChange !== undefined) {
    return (
      <input
        type={field.inputType}
        name={field.key}
        aria-label={field.label}
        placeholder={field.placeholder}
        value={value ?? ""}
        onChange={(e) => onChange?.(e.target.value)}
        className={sharedClass}
      />
    );
  }

  return (
    <input
      type={field.inputType}
      name={field.key}
      aria-label={field.label}
      placeholder={field.placeholder}
      className={sharedClass}
    />
  );
}

export function renderTopFieldInput(
  field: RphTopFieldMeta,
  renderFieldSlot?: (props: RphTopSlotProps) => React.ReactNode,
): React.ReactNode {
  if (renderFieldSlot) {
    return renderFieldSlot({ field });
  }
  return <RphTopFieldInput field={field} />;
}

export function RphFormMainContainTop({
  renderFieldSlot,
}: RphFormMainContainTopProps) {
  return (
    <>
      {RPH_TOP_FIELDS.map((field) => (
        <React.Fragment key={field.key}>
          {renderTopFieldInput(field, renderFieldSlot)}
        </React.Fragment>
      ))}
    </>
  );
}

export default RphFormMainContainTop;