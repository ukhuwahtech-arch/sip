// src/features/dashboard/components/shared/rp/rph/form/RphForm.tsx
"use client";

import React, { useState } from "react";
import { RphFormHeader } from "./RphFormHeader";
import { RphFormMainContain } from "./RphFormMainContain";
import { RphFormFooter } from "./RphFormFooter";
import type { RphDocxData } from "./RphFormExportDocx";
import type { RphPdfOptions } from "./RphFormExportPdf";

export interface RphFormProps {
  minggu?: number | string | undefined;
  data?: RphDocxData | undefined;
  pdfOptions?: RphPdfOptions | undefined;
  onDelete?: (() => void) | undefined;
  deleteDisabled?: boolean | undefined;
  downloadDisabled?: boolean | undefined;
  className?: string | undefined;
}

export function RphForm({
  minggu = "X",
  data,
  pdfOptions,
  onDelete,
  deleteDisabled = false,
  downloadDisabled = false,
  className = "",
}: RphFormProps) {
  const [headerColor, setHeaderColor] = useState("#dcfce7");

  return (
    <section
      aria-label="Halaman A4 — Borang RPH"
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={`uni-font-scope -mx-4 flex w-[calc(100%+2rem)] min-w-0 flex-col gap-2 rounded-none bg-white p-1.5 font-normal sm:mx-0 sm:min-h-[297mm] sm:w-[210mm] sm:max-w-full sm:shrink-0 sm:gap-4 sm:p-[1.5rem] ${className}`.trim()}
    >
      <RphFormHeader
        minggu={minggu}
        data={data}
        pdfOptions={pdfOptions}
        disabled={downloadDisabled}
        tableHeaderColor={headerColor}
        onTableHeaderColorChange={setHeaderColor}
      />

      <RphFormMainContain className="min-w-0 flex-1" headerColor={headerColor} />

      <RphFormFooter
        data={data}
        pdfOptions={pdfOptions}
        {...(onDelete !== undefined ? { onDelete } : {})}
        deleteDisabled={deleteDisabled}
        downloadDisabled={downloadDisabled}
      />
    </section>
  );
}

export default RphForm;
