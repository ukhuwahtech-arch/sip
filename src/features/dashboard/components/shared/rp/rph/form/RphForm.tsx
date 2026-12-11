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
  const [headerColor, setHeaderColor] = useState("#f1f5f9");

  return (
    <section
      aria-label="Halaman A4 — Borang RPH"
      className={`flex min-h-[297mm] w-[210mm] max-w-full shrink-0 flex-col gap-4 rounded-none bg-white p-[1.5rem] ${className}`.trim()}
    >
      <RphFormHeader
        minggu={minggu}
        data={data}
        pdfOptions={pdfOptions}
        disabled={downloadDisabled}
        tableHeaderColor={headerColor}
        onTableHeaderColorChange={setHeaderColor}
      />

      <RphFormMainContain className="flex-1" headerColor={headerColor} />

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