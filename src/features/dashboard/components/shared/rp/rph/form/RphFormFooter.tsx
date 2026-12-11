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
      className="flex w-full items-center justify-between gap-4"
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