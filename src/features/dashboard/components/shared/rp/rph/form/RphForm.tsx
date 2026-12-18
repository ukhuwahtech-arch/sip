// src/features/dashboard/components/shared/rp/rph/form/RphForm.tsx
"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { RphFormHeader } from "./RphFormHeader";
import {
  RphMainContainer,
  type RphMainContainerProps,
} from "../RphMainContainer";
import { RphFormFooter } from "./RphFormFooter";
import { formatIsoDateLocal, resolveRphMinggu } from "./rphWeekCalendar";
import type { RphDocxData } from "./RphFormExportDocx";
import type {
  RphExtendedExportData,
  RphPdfOptions,
} from "./RphFormExportPdf";

export interface RphFormProps {
  minggu?: number | string | undefined;
  data?: RphDocxData | undefined;
  pdfOptions?: RphPdfOptions | undefined;
  teacherName?: string | null | undefined;
  selectedClassId?: string | undefined;
  midTableName?: string | undefined;
  topFetcher?: RphMainContainerProps["topFetcher"];
  midFetcher?: RphMainContainerProps["midFetcher"];
  onDelete?: (() => void) | undefined;
  deleteDisabled?: boolean | undefined;
  downloadDisabled?: boolean | undefined;
  isGuest?: boolean | undefined;
  disableDbSave?: boolean | undefined;
  className?: string | undefined;
}

export function RphForm({
  minggu,
  data,
  pdfOptions,
  teacherName,
  selectedClassId,
  topFetcher,
  midFetcher,
  onDelete,
  deleteDisabled = false,
  downloadDisabled = false,
  isGuest = false,
  disableDbSave = false,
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

  const liveFormSnapshotRef = useRef<RphExtendedExportData>({});
  const headerColorRef = useRef<string>(headerColor);
  headerColorRef.current = headerColor;
  const activeMingguRef = useRef<number | string>(activeMinggu);
  activeMingguRef.current = activeMinggu;
  const activeTarikhRef = useRef<string>(activeTarikh);
  activeTarikhRef.current = activeTarikh;

  const handleLiveValuesChange = useCallback(
    (snapshot: RphExtendedExportData) => {
      liveFormSnapshotRef.current = snapshot;
    },
    [],
  );

  const resolvedTeacherName = useMemo(() => {
    const fromProp =
      typeof teacherName === "string" && teacherName.trim().length > 0
        ? teacherName.trim()
        : undefined;
    const fromData =
      typeof data?.nama === "string" && data.nama.trim().length > 0
        ? data.nama.trim()
        : undefined;
    return fromProp ?? fromData;
  }, [teacherName, data?.nama]);

  const getLatestExportData = useCallback((): RphExtendedExportData => {
    const externalLatest = pdfOptions?.getLatestData?.();
    const resolvedMinggu = resolveRphMinggu(
      liveFormSnapshotRef.current.minggu ??
        externalLatest?.minggu ??
        activeMingguRef.current,
      liveFormSnapshotRef.current.tarikh ??
        externalLatest?.tarikh ??
        activeTarikhRef.current,
    );

    return {
      ...(data ?? {}),
      ...(pdfOptions?.data ?? {}),
      ...liveFormSnapshotRef.current,
      ...(externalLatest ?? {}),
      ...(resolvedTeacherName ? { nama: resolvedTeacherName } : {}),
      minggu: resolvedMinggu,
      tarikh:
        liveFormSnapshotRef.current.tarikh ??
        externalLatest?.tarikh ??
        activeTarikhRef.current,
      headerColor: headerColorRef.current,
    };
  }, [data, pdfOptions, resolvedTeacherName]);

  const syncedData: RphDocxData = {
    ...data,
    ...(resolvedTeacherName ? { nama: resolvedTeacherName } : {}),
    tarikh: activeTarikh,
    minggu: activeMinggu,
  };

  const mergedPdfOptions: RphPdfOptions = {
    ...pdfOptions,
    headerColor,
    getLatestData: getLatestExportData,
  };

  const isGuestMode = Boolean(isGuest || disableDbSave);

  return (
    <section
      aria-label="Halaman A4 — Borang RPH"
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={`uni-font-scope -mx-4 flex w-[calc(100%+2rem)] min-w-0 flex-col gap-2 rounded-none bg-white p-1.5 font-normal sm:mx-0 sm:min-h-[297mm] sm:w-[210mm] sm:max-w-full sm:shrink-0 sm:gap-4 sm:p-[1.5rem] ${className}`.trim()}
    >
      <RphFormHeader
        minggu={activeMinggu}
        data={syncedData}
        pdfOptions={mergedPdfOptions}
        disabled={downloadDisabled}
        tableHeaderColor={headerColor}
        onTableHeaderColorChange={setHeaderColor}
      />

      <RphMainContainer
        className="min-w-0 flex-1"
        headerColor={headerColor}
        minggu={activeMinggu}
        tarikh={activeTarikh}
        onTarikhChange={setSelectedTarikh}
        onLiveValuesChange={handleLiveValuesChange}
        isGuest={isGuestMode}
        teacherName={resolvedTeacherName}
        autoPullTopOnMount={!isGuestMode}
        autoPullMidOnMount={false}
        {...(selectedClassId !== undefined ? { selectedClassId } : {})}
        {...(topFetcher !== undefined ? { topFetcher } : {})}
        {...(midFetcher !== undefined ? { midFetcher } : {})}
      />

      <RphFormFooter
        data={syncedData}
        pdfOptions={mergedPdfOptions}
        {...(onDelete !== undefined ? { onDelete } : {})}
        deleteDisabled={deleteDisabled}
        downloadDisabled={downloadDisabled}
      />
    </section>
  );
}

export default RphForm;