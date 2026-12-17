// src/features/dashboard/components/shared/rp/rph/form/RphForm.tsx
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { RphFormHeader } from "./RphFormHeader";
import {
  RphFormMainContain,
  type RphFormMainContainProps,
} from "./RphFormMainContain";
import { RphFormFooter } from "./RphFormFooter";
import { formatIsoDateLocal, resolveRphMinggu } from "./rphWeekCalendar";
import type { RphDocxData } from "./RphFormExportDocx";
import type { RphPdfOptions } from "./RphFormExportPdf";

export interface RphFormProps {
  minggu?: number | string | undefined;
  data?: RphDocxData | undefined;
  pdfOptions?: RphPdfOptions | undefined;
  selectedClassId?: string | undefined;
  midTableName?: string | undefined;
  topFetcher?: RphFormMainContainProps["topFetcher"];
  midFetcher?: RphFormMainContainProps["midFetcher"];
  onDelete?: (() => void) | undefined;
  deleteDisabled?: boolean | undefined;
  downloadDisabled?: boolean | undefined;
  className?: string | undefined;
}

export function RphForm({
  minggu,
  data,
  pdfOptions,
  selectedClassId,
  topFetcher,
  midFetcher,
  onDelete,
  deleteDisabled = false,
  downloadDisabled = false,
  className = "",
}: RphFormProps) {
  const [headerColor, setHeaderColor] = useState("#dcfce7");
  const todayIso = useMemo(() => formatIsoDateLocal(new Date()), []);

  const externalTarikh =
    typeof data?.tarikh === "string" && data.tarikh.trim().length > 0
      ? data.tarikh.trim()
      : undefined;

  const [selectedTarikh, setSelectedTarikh] = useState<string>(
    () => externalTarikh ?? todayIso,
  );

  const prevExternalTarikhRef = useRef<string | undefined>(externalTarikh);
  useEffect(() => {
    if (
      externalTarikh !== undefined &&
      externalTarikh !== prevExternalTarikhRef.current
    ) {
      prevExternalTarikhRef.current = externalTarikh;
      setSelectedTarikh(externalTarikh);
    }
  }, [externalTarikh]);

  const activeTarikh = selectedTarikh || todayIso;
  const activeMinggu = useMemo(
    () => resolveRphMinggu(minggu, activeTarikh),
    [minggu, activeTarikh],
  );

  const syncedData: RphDocxData = {
    ...data,
    tarikh: activeTarikh,
    minggu: activeMinggu,
  };

  return (
    <section
      aria-label="Halaman A4 — Borang RPH"
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={`uni-font-scope -mx-4 flex w-[calc(100%+2rem)] min-w-0 flex-col gap-2 rounded-none bg-white p-1.5 font-normal sm:mx-0 sm:min-h-[297mm] sm:w-[210mm] sm:max-w-full sm:shrink-0 sm:gap-4 sm:p-[1.5rem] ${className}`.trim()}
    >
      <RphFormHeader
        minggu={activeMinggu}
        data={syncedData}
        pdfOptions={pdfOptions}
        disabled={downloadDisabled}
        tableHeaderColor={headerColor}
        onTableHeaderColorChange={setHeaderColor}
      />

      <RphFormMainContain
        className="min-w-0 flex-1"
        headerColor={headerColor}
        minggu={activeMinggu}
        tarikh={activeTarikh}
        onTarikhChange={setSelectedTarikh}
        {...(selectedClassId !== undefined ? { selectedClassId } : {})}
        {...(topFetcher !== undefined ? { topFetcher } : {})}
        {...(midFetcher !== undefined ? { midFetcher } : {})}
      />

      <RphFormFooter
        data={syncedData}
        pdfOptions={pdfOptions}
        {...(onDelete !== undefined ? { onDelete } : {})}
        deleteDisabled={deleteDisabled}
        downloadDisabled={downloadDisabled}
      />
    </section>
  );
}

export default RphForm;