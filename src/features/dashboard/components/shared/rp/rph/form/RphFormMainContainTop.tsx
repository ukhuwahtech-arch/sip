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
  headerColor?: string;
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
  const sharedClass = `block h-auto w-full min-w-0 rounded-[0.25rem] border border-black bg-white px-[0.35rem] py-[0.125rem] text-[0.7rem] leading-tight text-slate-900 focus:border-black focus:outline-none sm:px-[0.5rem] sm:py-[0.1875rem] sm:text-[1rem] ${className}`.trim();

  if (value !== undefined || onChange !== undefined) {
    return (
      <input
        type={field.inputType}
        name={field.key}
        aria-label={field.label}
        placeholder={field.placeholder}
        value={value ?? ""}
        onChange={(e) => onChange?.(e.target.value)}
        style={{ fontFamily: "var(--neu-font-family)" }}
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
      style={{ fontFamily: "var(--neu-font-family)" }}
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
  headerColor = "#f1f5f9",
}: RphFormMainContainTopProps) {
  const namaField = RPH_TOP_FIELDS[0]!;
  const subjekField = RPH_TOP_FIELDS[1]!;
  const kelasField = RPH_TOP_FIELDS[2]!;
  const hariField = RPH_TOP_FIELDS[3]!;
  const tarikhField = RPH_TOP_FIELDS[4]!;
  const masaField = RPH_TOP_FIELDS[5]!;
  const hinggaField = RPH_TOP_FIELDS[6]!;

  const headerRowClass = "h-auto min-h-[1.5rem] sm:min-h-[2rem]";
  const labelCellClass =
    "h-full min-w-0 border border-black px-[0.35rem] py-[0.125rem] text-left align-middle text-[0.7rem] font-medium leading-tight text-slate-900 sm:px-[0.5rem] sm:py-[0.1875rem] sm:text-[1rem]";
  const valueCellClass =
    "h-full min-w-0 border border-black bg-white p-[0.125rem] align-middle text-[0.7rem] text-slate-900 sm:p-[0.1875rem] sm:text-[1rem]";
  const headerCellStyle: React.CSSProperties = {
    backgroundColor: headerColor,
    fontFamily: "var(--neu-font-family)",
  };

  return (
    <div
      style={{ fontFamily: "var(--neu-font-family)" }}
      className="w-full min-w-0 overflow-x-auto text-[0.7rem] sm:text-[1rem]"
    >
      <table
        aria-label="Maklumat Utama RPH"
        className="w-full min-w-0 table-fixed border-collapse border border-black bg-white text-[0.7rem] text-slate-900 sm:text-[1rem]"
      >
        <colgroup>
          <col className="w-[4.25rem] sm:w-[11rem]" />
          <col />
          <col className="w-[3.75rem] sm:w-[8rem]" />
          <col />
        </colgroup>
        <tbody>
          <tr className={headerRowClass}>
            <th scope="row" style={headerCellStyle} className={labelCellClass}>
              {namaField.label}
            </th>
            <td colSpan={3} className={valueCellClass}>
              <div className="min-w-0">
                {renderTopFieldInput(namaField, renderFieldSlot)}
              </div>
            </td>
          </tr>
          <tr className={headerRowClass}>
            <th scope="row" style={headerCellStyle} className={labelCellClass}>
              {subjekField.label}
            </th>
            <td className={valueCellClass}>
              <div className="min-w-0">
                {renderTopFieldInput(subjekField, renderFieldSlot)}
              </div>
            </td>
            <th scope="row" style={headerCellStyle} className={labelCellClass}>
              {kelasField.label}
            </th>
            <td className={valueCellClass}>
              <div className="min-w-0">
                {renderTopFieldInput(kelasField, renderFieldSlot)}
              </div>
            </td>
          </tr>
          <tr className={headerRowClass}>
            <th scope="row" style={headerCellStyle} className={labelCellClass}>
              {hariField.label}
            </th>
            <td className={valueCellClass}>
              <div className="min-w-0">
                {renderTopFieldInput(hariField, renderFieldSlot)}
              </div>
            </td>
            <th scope="row" style={headerCellStyle} className={labelCellClass}>
              {tarikhField.label}
            </th>
            <td className={valueCellClass}>
              <div className="min-w-0">
                {renderTopFieldInput(tarikhField, renderFieldSlot)}
              </div>
            </td>
          </tr>
          <tr className={headerRowClass}>
            <th scope="row" style={headerCellStyle} className={labelCellClass}>
              {masaField.label}
            </th>
            <td className={valueCellClass}>
              <div className="min-w-0">
                {renderTopFieldInput(masaField, renderFieldSlot)}
              </div>
            </td>
            <th scope="row" style={headerCellStyle} className={labelCellClass}>
              {hinggaField.label}
            </th>
            <td className={valueCellClass}>
              <div className="min-w-0">
                {renderTopFieldInput(hinggaField, renderFieldSlot)}
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default RphFormMainContainTop;