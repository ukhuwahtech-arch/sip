// src/features/dashboard/components/shared/rp/rph/form/rphFormTableStyles.ts
import type React from "react";

export const RPH_ROW_CLASS = "h-auto";

export function buildRphLabelCellClass(minHeightClass = ""): string {
  return `w-[5.5rem] min-w-[5.5rem] sm:w-[8.1em] sm:min-w-[8.1em] max-w-full border border-slate-300 p-0 text-left align-top font-normal text-slate-900 transition-colors duration-150 ${minHeightClass}`.trim();
}

export function buildRphValueCellClass(minHeightClass = ""): string {
  return `min-w-0 max-w-full border border-slate-300 bg-white p-0 align-top font-normal text-slate-900 ${minHeightClass}`.trim();
}

export const RPH_TABLE_CLASSES = {
  topLabel: buildRphLabelCellClass("min-h-[2em]"),
  topValue: buildRphValueCellClass("min-h-[2em]"),
  midLabel: buildRphLabelCellClass("min-h-[3.5em]"),
  midValue: buildRphValueCellClass("min-h-[3.5em]"),
  objLabel: buildRphLabelCellClass("min-h-[3.5em]"),
  objValue: buildRphValueCellClass("min-h-[3.5em]"),
  aktivitiLabel: buildRphLabelCellClass("min-h-[8em]"),
  aktivitiValue: buildRphValueCellClass("min-h-[8em]"),
  refleksiLabel: buildRphLabelCellClass("min-h-[5em]"),
  refleksiValue: buildRphValueCellClass("min-h-[5em]"),
  labelInner:
    "flex w-full min-w-0 max-w-full items-start justify-start whitespace-pre-line break-words px-[0.25rem] py-[0.2rem] text-left text-[0.6875rem] font-normal leading-snug sm:px-[0.5rem] sm:py-[0.3rem] sm:text-sm",
  valueInner:
    "flex w-full min-w-0 max-w-full flex-col items-stretch justify-start p-[0.125rem] sm:p-0 [&>*:first-child]:w-full [&>*:first-child]:min-w-0 [&>*:first-child]:max-w-full",
} as const;

export function buildRphHeaderCellStyle(headerColor: string): React.CSSProperties {
  return {
    backgroundColor: headerColor,
    fontFamily: "var(--neu-font-family)",
  };
}