// src/features/dashboard/components/shared/rp/rph/form/RphFormMainContainMiddle.tsx
"use client";

import React from "react";

export type RphMiddleFieldKey =
  | "temaBidangTajuk"
  | "standardKandungan"
  | "standardPembelajaran"
  | "objektifPembelajaran"
  | "aktivitiPdpc";

export interface RphMiddleFieldMeta {
  key: RphMiddleFieldKey;
  label: string;
  placeholder: string;
  rows: number;
}

export interface RphMiddleInputProps {
  field: RphMiddleFieldMeta;
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
}

export interface RphMiddleSlotProps {
  field: RphMiddleFieldMeta;
}

export interface RphFormMainContainMiddleProps {
  renderFieldSlot?: (props: RphMiddleSlotProps) => React.ReactNode;
}

export const RPH_MIDDLE_FIELDS: readonly RphMiddleFieldMeta[] = [
  {
    key: "temaBidangTajuk",
    label: "Tema/Bidang/Tajuk",
    placeholder: "Masukkan tema, bidang atau tajuk...",
    rows: 2,
  },
  {
    key: "standardKandungan",
    label: "Standard Kandungan",
    placeholder: "Masukkan Standard Kandungan (SK)...",
    rows: 2,
  },
  {
    key: "standardPembelajaran",
    label: "Standard Pembelajaran",
    placeholder: "Masukkan Standard Pembelajaran (SP)...",
    rows: 2,
  },
  {
    key: "objektifPembelajaran",
    label: "Objektif Pembelajaran",
    placeholder: "Pada akhir PdPc, murid dapat...",
    rows: 3,
  },
  {
    key: "aktivitiPdpc",
    label: "Aktiviti PdPc",
    placeholder: "Masukkan langkah / aktiviti PdPc...",
    rows: 5,
  },
] as const;

export function RphMiddleFieldInput({
  field,
  value,
  onChange,
  className = "",
}: RphMiddleInputProps) {
  const sharedClass = `w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-900 focus:border-slate-500 focus:outline-none ${className}`.trim();

  if (value !== undefined || onChange !== undefined) {
    return (
      <textarea
        name={field.key}
        rows={field.rows}
        aria-label={field.label}
        placeholder={field.placeholder}
        value={value ?? ""}
        onChange={(e) => onChange?.(e.target.value)}
        className={sharedClass}
      />
    );
  }

  return (
    <textarea
      name={field.key}
      rows={field.rows}
      aria-label={field.label}
      placeholder={field.placeholder}
      className={sharedClass}
    />
  );
}

export function renderMiddleFieldInput(
  field: RphMiddleFieldMeta,
  renderFieldSlot?: (props: RphMiddleSlotProps) => React.ReactNode,
): React.ReactNode {
  if (renderFieldSlot) {
    return renderFieldSlot({ field });
  }
  return <RphMiddleFieldInput field={field} />;
}

export function RphFormMainContainMiddle({
  renderFieldSlot,
}: RphFormMainContainMiddleProps) {
  return (
    <>
      {RPH_MIDDLE_FIELDS.map((field) => (
        <React.Fragment key={field.key}>
          {renderMiddleFieldInput(field, renderFieldSlot)}
        </React.Fragment>
      ))}
    </>
  );
}

export default RphFormMainContainMiddle;