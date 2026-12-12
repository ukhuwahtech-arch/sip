// src/features/dashboard/components/shared/rp/rph/form/RphFormMainContain.tsx
"use client";

import React from "react";
import {
  RphFormMainContainTop,
  RPH_TOP_FIELDS,
  renderTopFieldInput,
  type RphTopFieldKey,
  type RphTopFieldMeta,
  type RphTopSlotProps,
} from "./RphFormMainContainTop";
import {
  RphFormMainContainMiddle,
  RPH_MIDDLE_FIELDS,
  renderMiddleFieldInput,
  type RphMiddleFieldKey,
  type RphMiddleFieldMeta,
  type RphMiddleSlotProps,
} from "./RphFormMainContainMiddle";
import {
  RphFormMainContainBottom,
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

  const rowClass = "h-full";
  const buildLabelCellClass = (borderColorClass: string): string =>
    `h-full w-[11rem] border ${borderColorClass} p-0 text-left align-stretch text-[0.7rem] font-medium text-slate-900 transition-colors duration-150 sm:text-[1rem]`;
  const buildValueCellClass = (borderColorClass: string): string =>
    `h-full border ${borderColorClass} bg-white p-0 align-stretch text-[0.7rem] text-slate-900 sm:text-[1rem]`;

  const topLabelClass = buildLabelCellClass("border-black");
  const topValueClass = buildValueCellClass("border-black");
  const middleLabelClass = buildLabelCellClass("border-purple-500");
  const middleValueClass = buildValueCellClass("border-purple-500");
  const bottomLabelClass = buildLabelCellClass("border-yellow-500");
  const bottomValueClass = buildValueCellClass("border-yellow-500");

  const labelInnerClass =
    "flex h-full w-full min-w-0 items-start whitespace-pre-line px-[0.5rem] py-0 leading-tight";
  const valueInnerClass =
    "flex h-full w-full min-w-0 items-stretch p-0 [&>*]:h-full [&>*]:w-full [&>*]:min-w-0";
  const headerCellStyle: React.CSSProperties = {
    backgroundColor: headerColor,
    fontFamily: "var(--neu-font-family)",
  };

  return (
    <div
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={`w-full min-w-0 border border-green-500 text-[0.7rem] sm:text-[1rem] ${className}`.trim()}
    >
      <div className="flex flex-col gap-[0.625rem] sm:hidden">
        <RphFormMainContainTop
          headerColor={headerColor}
          {...(resolveTopSlot !== undefined ? { renderFieldSlot: resolveTopSlot } : {})}
        />
        <RphFormMainContainMiddle
          headerColor={headerColor}
          {...(resolveMiddleSlot !== undefined ? { renderFieldSlot: resolveMiddleSlot } : {})}
        />
        <RphFormMainContainBottom
          headerColor={headerColor}
          {...(resolveBottomSlot !== undefined ? { renderFieldSlot: resolveBottomSlot } : {})}
        />
      </div>

      <div className="hidden w-full min-w-0 overflow-x-auto sm:block">
        <table
          aria-label="Jadual Rancangan Pengajaran Harian"
          className="w-full table-fixed border-collapse border border-green-500 bg-white text-[0.7rem] text-slate-900 sm:text-[1rem]"
        >
          <colgroup>
            <col className="w-[11rem]" />
            <col />
            <col className="w-[8rem]" />
            <col />
          </colgroup>
          <tbody>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{namaField.label}</div>
              </th>
              <td colSpan={3} className={topValueClass}>
                <div className={valueInnerClass}>
                  {renderTopFieldInput(namaField, resolveTopSlot)}
                </div>
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{subjekField.label}</div>
              </th>
              <td className={topValueClass}>
                <div className={valueInnerClass}>
                  {renderTopFieldInput(subjekField, resolveTopSlot)}
                </div>
              </td>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{kelasField.label}</div>
              </th>
              <td className={topValueClass}>
                <div className={valueInnerClass}>
                  {renderTopFieldInput(kelasField, resolveTopSlot)}
                </div>
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{hariField.label}</div>
              </th>
              <td className={topValueClass}>
                <div className={valueInnerClass}>
                  {renderTopFieldInput(hariField, resolveTopSlot)}
                </div>
              </td>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{tarikhField.label}</div>
              </th>
              <td className={topValueClass}>
                <div className={valueInnerClass}>
                  {renderTopFieldInput(tarikhField, resolveTopSlot)}
                </div>
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{masaField.label}</div>
              </th>
              <td className={topValueClass}>
                <div className={valueInnerClass}>
                  {renderTopFieldInput(masaField, resolveTopSlot)}
                </div>
              </td>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{hinggaField.label}</div>
              </th>
              <td className={topValueClass}>
                <div className={valueInnerClass}>
                  {renderTopFieldInput(hinggaField, resolveTopSlot)}
                </div>
              </td>
            </tr>
            <tr className={rowClass}>
              <th
                scope="row"
                style={headerCellStyle}
                className={middleLabelClass}
              >
                <div className={labelInnerClass}>
                  {temaBidangTajukField.label}
                </div>
              </th>
              <td colSpan={3} className={middleValueClass}>
                <div className={valueInnerClass}>
                  {renderMiddleFieldInput(temaBidangTajukField, resolveMiddleSlot)}
                </div>
              </td>
            </tr>
            <tr className={rowClass}>
              <th
                scope="row"
                style={headerCellStyle}
                className={middleLabelClass}
              >
                <div className={labelInnerClass}>
                  {standardKandunganField.label}
                </div>
              </th>
              <td colSpan={3} className={middleValueClass}>
                <div className={valueInnerClass}>
                  {renderMiddleFieldInput(
                    standardKandunganField,
                    resolveMiddleSlot,
                  )}
                </div>
              </td>
            </tr>
            <tr className={rowClass}>
              <th
                scope="row"
                style={headerCellStyle}
                className={middleLabelClass}
              >
                <div className={labelInnerClass}>
                  {standardPembelajaranField.label}
                </div>
              </th>
              <td colSpan={3} className={middleValueClass}>
                <div className={valueInnerClass}>
                  {renderMiddleFieldInput(
                    standardPembelajaranField,
                    resolveMiddleSlot,
                  )}
                </div>
              </td>
            </tr>
            <tr className={rowClass}>
              <th
                scope="row"
                style={headerCellStyle}
                className={middleLabelClass}
              >
                <div className={labelInnerClass}>
                  {objektifPembelajaranField.label}
                </div>
              </th>
              <td colSpan={3} className={middleValueClass}>
                <div className={valueInnerClass}>
                  {renderMiddleFieldInput(
                    objektifPembelajaranField,
                    resolveMiddleSlot,
                  )}
                </div>
              </td>
            </tr>
            <tr className={rowClass}>
              <th
                scope="row"
                style={headerCellStyle}
                className={middleLabelClass}
              >
                <div className={labelInnerClass}>
                  {aktivitiPdpcField.label}
                </div>
              </th>
              <td colSpan={3} className={middleValueClass}>
                <div className={valueInnerClass}>
                  {renderMiddleFieldInput(aktivitiPdpcField, resolveMiddleSlot)}
                </div>
              </td>
            </tr>
            <tr className={rowClass}>
              <th
                scope="row"
                style={headerCellStyle}
                className={bottomLabelClass}
              >
                <div className={labelInnerClass}>{refleksiField.label}</div>
              </th>
              <td colSpan={3} className={bottomValueClass}>
                <div className={valueInnerClass}>
                  {renderBottomFieldInput(refleksiField, resolveBottomSlot)}
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RphFormMainContain;


