// src/features/dashboard/components/shared/rp/rph/form/RphFormFooter.tsx
"use client";

import React from "react";
import { RphFormDelete } from "./RphFormDelete";
import { RphFormExport } from "./RphFormExport";
import type { RphDocxData } from "./RphFormExportDocx";
import type { RphPdfOptions } from "./RphFormExportPdf";

export interface RphFormFooterProps {
  data?: RphDocxData | undefined;
  pdfOptions?: RphPdfOptions | undefined;
  onDelete?: (() => void) | undefined;
  deleteDisabled?: boolean | undefined;
  downloadDisabled?: boolean | undefined;
}

const MATCHED_BUTTON_CLASSES =
  "[&_button]:!h-auto [&_button]:!min-h-0 [&_button]:w-fit [&_button]:whitespace-nowrap [&_button]:!rounded-[var(--neu-border-radius-sm)] [&_button]:!px-[0.75em] [&_button]:!py-[0.45em] [&_button]:text-[0.7rem] [&_button]:font-medium [&_button]:leading-none sm:[&_button]:!px-[1.25em] sm:[&_button]:!py-[0.65em] sm:[&_button]:text-[1rem]";

export function RphFormFooter({
  data,
  pdfOptions,
  onDelete,
  deleteDisabled = false,
  downloadDisabled = false,
}: RphFormFooterProps) {
  return (
    <footer
      aria-label="Tindakan Borang RPH"
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={`flex w-full min-w-0 items-center justify-between gap-[0.75rem] border border-pink-500 px-0 py-[0.1875rem] text-[0.7rem] sm:gap-[1rem] sm:py-[0.25rem] sm:text-[1rem] ${MATCHED_BUTTON_CLASSES}`}
    >
      <RphFormDelete
        {...(onDelete !== undefined ? { onDelete } : {})}
        disabled={deleteDisabled}
        label="Padam"
      />

      <RphFormExport
        data={data}
        pdfOptions={pdfOptions}
        disabled={downloadDisabled}
        label="Muat Turun"
        dropDirection="up"
      />
    </footer>
  );
}

export default RphFormFooter;