// src/features/dashboard/components/shared/rp/rph/form/RphFormMainContain.tsx
"use client";

import React from "react";
import {
  RPH_TOP_FIELDS,
  renderTopFieldInput,
  type RphTopFieldKey,
  type RphTopFieldMeta,
  type RphTopSlotProps,
} from "./RphFormMainContainTop";
import {
  RPH_MIDDLE_FIELDS,
  renderMiddleFieldInput,
  type RphMiddleFieldKey,
  type RphMiddleFieldMeta,
  type RphMiddleSlotProps,
} from "./RphFormMainContainMiddle";
import {
  RPH_BOTTOM_FIELDS,
  renderBottomFieldInput,
  type RphBottomFieldKey,
  type RphBottomFieldMeta,
  type RphBottomSlotProps,
} from "./RphFormMainContainBottom";

export type {
  RphTopFieldKey,
  RphTopFieldMeta,
  RphTopSlotProps,
  RphMiddleFieldKey,
  RphMiddleFieldMeta,
  RphMiddleSlotProps,
  RphBottomFieldKey,
  RphBottomFieldMeta,
  RphBottomSlotProps,
};

export { RPH_TOP_FIELDS, RPH_MIDDLE_FIELDS, RPH_BOTTOM_FIELDS };

export type RphTableFieldKey =
  | RphTopFieldKey
  | RphMiddleFieldKey
  | RphBottomFieldKey;

export type RphTableFieldMeta =
  | RphTopFieldMeta
  | RphMiddleFieldMeta
  | RphBottomFieldMeta;

export interface RphTableSlotProps {
  field: RphTableFieldMeta;
}

export interface RphFormMainContainProps {
  className?: string;
  headerColor?: string;
  renderFieldSlot?: (props: RphTableSlotProps) => React.ReactNode;
  renderTopSlot?: (props: RphTopSlotProps) => React.ReactNode;
  renderMiddleSlot?: (props: RphMiddleSlotProps) => React.ReactNode;
  renderBottomSlot?: (props: RphBottomSlotProps) => React.ReactNode;
}

export const RPH_TABLE_FIELDS: readonly RphTableFieldMeta[] = [
  ...RPH_TOP_FIELDS,
  ...RPH_MIDDLE_FIELDS,
  ...RPH_BOTTOM_FIELDS,
] as const;

export function RphFormMainContain({
  className = "",
  headerColor = "#f1f5f9",
  renderFieldSlot,
  renderTopSlot,
  renderMiddleSlot,
  renderBottomSlot,
}: RphFormMainContainProps) {
  const namaField = RPH_TOP_FIELDS[0]!;
  const subjekField = RPH_TOP_FIELDS[1]!;
  const kelasField = RPH_TOP_FIELDS[2]!;
  const hariField = RPH_TOP_FIELDS[3]!;
  const tarikhField = RPH_TOP_FIELDS[4]!;
  const masaField = RPH_TOP_FIELDS[5]!;
  const hinggaField = RPH_TOP_FIELDS[6]!;

  const temaBidangTajukField = RPH_MIDDLE_FIELDS[0]!;
  const standardKandunganField = RPH_MIDDLE_FIELDS[1]!;
  const standardPembelajaranField = RPH_MIDDLE_FIELDS[2]!;
  const objektifPembelajaranField = RPH_MIDDLE_FIELDS[3]!;
  const aktivitiPdpcField = RPH_MIDDLE_FIELDS[4]!;

  const refleksiField = RPH_BOTTOM_FIELDS[0]!;

  const resolveTopSlot = renderTopSlot ?? renderFieldSlot;
  const resolveMiddleSlot = renderMiddleSlot ?? renderFieldSlot;
  const resolveBottomSlot = renderBottomSlot ?? renderFieldSlot;

  const labelCellClass =
    "w-44 border border-slate-300 px-3 py-2 text-left align-top text-sm font-medium text-slate-900 transition-colors duration-150";
  const valueCellClass =
    "border border-slate-300 bg-white px-3 py-2 align-top text-sm text-slate-900";
  const headerCellStyle: React.CSSProperties = {
    backgroundColor: headerColor,
  };

  return (
    <div className={`w-full overflow-x-auto ${className}`.trim()}>
      <table
        aria-label="Jadual Rancangan Pengajaran Harian"
        className="w-full table-fixed border-collapse border border-slate-300 bg-white text-slate-900"
      >
        <colgroup>
          <col className="w-44" />
          <col />
          <col className="w-32" />
          <col />
        </colgroup>
        <tbody>
          {/* Nama */}
          <tr>
            <th scope="row" style={headerCellStyle} className={labelCellClass}>
              {namaField.label}
            </th>
            <td colSpan={3} className={valueCellClass}>
              {renderTopFieldInput(namaField, resolveTopSlot)}
            </td>
          </tr>

          {/* Subjek | Kelas */}
          <tr>
            <th scope="row" style={headerCellStyle} className={labelCellClass}>
              {subjekField.label}
            </th>
            <td className={valueCellClass}>
              {renderTopFieldInput(subjekField, resolveTopSlot)}
            </td>
            <th scope="row" style={headerCellStyle} className={labelCellClass}>
              {kelasField.label}
            </th>
            <td className={valueCellClass}>
              {renderTopFieldInput(kelasField, resolveTopSlot)}
            </td>
          </tr>

          {/* Hari | Tarikh */}
          <tr>
            <th scope="row" style={headerCellStyle} className={labelCellClass}>
              {hariField.label}
            </th>
            <td className={valueCellClass}>
              {renderTopFieldInput(hariField, resolveTopSlot)}
            </td>
            <th scope="row" style={headerCellStyle} className={labelCellClass}>
              {tarikhField.label}
            </th>
            <td className={valueCellClass}>
              {renderTopFieldInput(tarikhField, resolveTopSlot)}
            </td>
          </tr>

          {/* Masa | Hingga */}
          <tr>
            <th scope="row" style={headerCellStyle} className={labelCellClass}>
              {masaField.label}
            </th>
            <td className={valueCellClass}>
              {renderTopFieldInput(masaField, resolveTopSlot)}
            </td>
            <th scope="row" style={headerCellStyle} className={labelCellClass}>
              {hinggaField.label}
            </th>
            <td className={valueCellClass}>
              {renderTopFieldInput(hinggaField, resolveTopSlot)}
            </td>
          </tr>

          {/* Tema/Bidang/Tajuk */}
          <tr>
            <th scope="row" style={headerCellStyle} className={labelCellClass}>
              {temaBidangTajukField.label}
            </th>
            <td colSpan={3} className={valueCellClass}>
              {renderMiddleFieldInput(temaBidangTajukField, resolveMiddleSlot)}
            </td>
          </tr>

          {/* Standard Kandungan */}
          <tr>
            <th scope="row" style={headerCellStyle} className={labelCellClass}>
              {standardKandunganField.label}
            </th>
            <td colSpan={3} className={valueCellClass}>
              {renderMiddleFieldInput(standardKandunganField, resolveMiddleSlot)}
            </td>
          </tr>

          {/* Standard Pembelajaran */}
          <tr>
            <th scope="row" style={headerCellStyle} className={labelCellClass}>
              {standardPembelajaranField.label}
            </th>
            <td colSpan={3} className={valueCellClass}>
              {renderMiddleFieldInput(
                standardPembelajaranField,
                resolveMiddleSlot,
              )}
            </td>
          </tr>

          {/* Objektif Pembelajaran */}
          <tr>
            <th scope="row" style={headerCellStyle} className={labelCellClass}>
              {objektifPembelajaranField.label}
            </th>
            <td colSpan={3} className={valueCellClass}>
              {renderMiddleFieldInput(
                objektifPembelajaranField,
                resolveMiddleSlot,
              )}
            </td>
          </tr>

          {/* Aktiviti PdPc */}
          <tr>
            <th scope="row" style={headerCellStyle} className={labelCellClass}>
              {aktivitiPdpcField.label}
            </th>
            <td colSpan={3} className={valueCellClass}>
              {renderMiddleFieldInput(aktivitiPdpcField, resolveMiddleSlot)}
            </td>
          </tr>

          {/* Refleksi */}
          <tr>
            <th scope="row" style={headerCellStyle} className={labelCellClass}>
              {refleksiField.label}
            </th>
            <td colSpan={3} className={valueCellClass}>
              {renderBottomFieldInput(refleksiField, resolveBottomSlot)}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default RphFormMainContain;