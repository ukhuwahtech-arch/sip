// src/features/dashboard/components/shared/rp/rph/form/RphFormMainContainMiddle.tsx
"use client";

import React from "react";

export type RphMiddleFieldKey =
  | "tema_bidang_tajuk"
  | "standard_kandungan"
  | "standard_pembelajaran"
  | "objektif_pembelajaran"
  | "aktiviti_pdpc";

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
  headerColor?: string;
}

export const RPH_MIDDLE_FIELDS: readonly RphMiddleFieldMeta[] = [
  {
    key: "tema_bidang_tajuk",
    label: "Tema/Bidang/\nTajuk",
    placeholder: "Masukkan tema, bidang atau tajuk...",
    rows: 2,
  },
  {
    key: "standard_kandungan",
    label: "Standard\nKandungan",
    placeholder: "Masukkan Standard Kandungan...",
    rows: 2,
  },
  {
    key: "standard_pembelajaran",
    label: "Standard\nPembelajaran",
    placeholder: "Masukkan Standard Pembelajaran...",
    rows: 2,
  },
  {
    key: "objektif_pembelajaran",
    label: "Objektif\nPembelajaran",
    placeholder: "Pada akhir PdPc, murid dapat...",
    rows: 3,
  },
  {
    key: "aktiviti_pdpc",
    label: "Aktiviti PdPc",
    placeholder: "Tuliskan langkah-langkah aktiviti PdPc...",
    rows: 4,
  },
] as const;

export function RphMiddleFieldInput({
  field,
  value,
  onChange,
  className = "",
}: RphMiddleInputProps) {
  const sharedClass = `block h-full w-full min-w-0 rounded-[0.25rem] border border-slate-300 bg-white px-[0.5rem] py-[0.25rem] text-[0.7rem] leading-tight text-slate-900 focus:border-slate-500 focus:outline-none sm:text-[1rem] ${className}`.trim();

  if (value !== undefined || onChange !== undefined) {
    return (
      <textarea
        name={field.key}
        rows={field.rows}
        aria-label={field.label.replace(/\n+/g, " ")}
        placeholder={field.placeholder}
        value={value ?? ""}
        onChange={(e) => onChange?.(e.target.value)}
        style={{ fontFamily: "var(--neu-font-family)" }}
        className={sharedClass}
      />
    );
  }

  return (
    <textarea
      name={field.key}
      rows={field.rows}
      aria-label={field.label.replace(/\n+/g, " ")}
      placeholder={field.placeholder}
      style={{ fontFamily: "var(--neu-font-family)" }}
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
  headerColor = "#f1f5f9",
}: RphFormMainContainMiddleProps) {
  return (
    <>
      {RPH_MIDDLE_FIELDS.map((field) => (
        <div
          key={field.key}
          style={{ fontFamily: "var(--neu-font-family)" }}
          className="grid min-w-0 grid-cols-[7.5rem_minmax(0,1fr)] items-stretch overflow-hidden rounded-none border border-purple-500 bg-white text-[0.7rem] sm:text-[1rem]"
        >
          <div
            style={{
              backgroundColor: headerColor,
              fontFamily: "var(--neu-font-family)",
            }}
            className="flex h-full min-w-0 items-start whitespace-pre-line border-r border-slate-300 px-[0.5rem] py-[0.25rem] text-[0.7rem] font-medium leading-tight text-slate-900 sm:text-[1rem]"
          >
            {field.label}
          </div>
          <div className="flex h-full min-w-0 items-stretch p-0 text-[0.7rem] text-slate-900 sm:text-[1rem] [&>*]:h-full [&>*]:w-full [&>*]:min-w-0 [&>*]:max-w-full">
            {renderMiddleFieldInput(field, renderFieldSlot)}
          </div>
        </div>
      ))}
    </>
  );
}

export default RphFormMainContainMiddle;