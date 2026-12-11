// src/features/dashboard/components/shared/rp/rph/form/RphFormMainContainBottom.tsx
"use client";

import React from "react";

export type RphBottomFieldKey = "refleksi";

export interface RphBottomFieldMeta {
  key: RphBottomFieldKey;
  label: string;
  placeholder: string;
  rows: number;
}

export interface RphBottomInputProps {
  field: RphBottomFieldMeta;
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
}

export interface RphBottomSlotProps {
  field: RphBottomFieldMeta;
}

export interface RphFormMainContainBottomProps {
  renderFieldSlot?: (props: RphBottomSlotProps) => React.ReactNode;
}

export const RPH_BOTTOM_FIELDS: readonly RphBottomFieldMeta[] = [
  {
    key: "refleksi",
    label: "Refleksi",
    placeholder: "Catat refleksi PdPc...",
    rows: 3,
  },
] as const;

export function RphBottomFieldInput({
  field,
  value,
  onChange,
  className = "",
}: RphBottomInputProps) {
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

export function renderBottomFieldInput(
  field: RphBottomFieldMeta,
  renderFieldSlot?: (props: RphBottomSlotProps) => React.ReactNode,
): React.ReactNode {
  if (renderFieldSlot) {
    return renderFieldSlot({ field });
  }
  return <RphBottomFieldInput field={field} />;
}

export function RphFormMainContainBottom({
  renderFieldSlot,
}: RphFormMainContainBottomProps) {
  return (
    <>
      {RPH_BOTTOM_FIELDS.map((field) => (
        <React.Fragment key={field.key}>
          {renderBottomFieldInput(field, renderFieldSlot)}
        </React.Fragment>
      ))}
    </>
  );
}

export default RphFormMainContainBottom;