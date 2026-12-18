// src/features/dashboard/components/shared/rp/rph/form/RphFormHeader.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import type { RphDocxData } from "./RphFormExportDocx";
import type { RphPdfOptions } from "./RphFormExportPdf";
import { exportRphToDocx } from "./RphFormExportDocx";
import { exportRphToPdf } from "./RphFormExportPdf";
import { resolveRphMinggu } from "./rphWeekCalendar";
import { PaletteUi } from "@/features/dashboard/components/ui/PaletteUi";

export interface RphFormHeaderProps {
  minggu?: number | string | undefined;
  data?: RphDocxData | undefined;
  pdfOptions?: RphPdfOptions | undefined;
  disabled?: boolean | undefined;
  tableHeaderColor?: string | undefined;
  onTableHeaderColorChange?: ((color: string) => void) | undefined;
}

const JATA_NEGARA_SRC = "/images/jata-negara.png";

export function RphFormHeader({
  minggu,
  data,
  pdfOptions,
  disabled = false,
  tableHeaderColor = "#dcfce7",
  onTableHeaderColorChange,
}: RphFormHeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const resolvedMinggu = resolveRphMinggu(minggu, data?.tarikh);

  const resolvedData: RphDocxData = {
    minggu: resolvedMinggu,
    ...data,
  };

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handleMouseDown = (event: MouseEvent): void => {
      const target = event.target as Node | null;
      if (menuRef.current && target && !menuRef.current.contains(target)) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleMouseDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleMouseDown);
    };
  }, [isOpen]);

  const handleToggle = (): void => {
    if (disabled) {
      return;
    }
    setIsOpen((prev) => !prev);
  };

  const handleDocx = (): void => {
    const latest = pdfOptions?.getLatestData?.();
    void exportRphToDocx({
      ...resolvedData,
      ...(latest ?? {}),
    });
    setIsOpen(false);
  };

  const handlePdf = (): void => {
    void exportRphToPdf({
      data: resolvedData,
      headerColor: tableHeaderColor,
      ...pdfOptions,
    });
    setIsOpen(false);
  };

  return (
    <header
      style={{ fontFamily: "var(--neu-font-family)" }}
      className="uni-font-scope grid w-full min-w-0 grid-cols-[1fr_auto_1fr] grid-rows-[auto_auto_auto] items-stretch font-normal text-slate-900"
    >
      {/* Row 1, Col 1: Empty */}
      <div
        className="col-start-1 row-start-1 flex h-full min-w-0 items-center justify-center px-[0.375rem] py-[0.125rem] sm:px-[0.5rem] sm:py-[0.1875rem]"
        aria-hidden="true"
      />

      {/* Row 1, Col 2: Jata Negara */}
      <div className="col-start-2 row-start-1 flex h-full min-w-0 items-center justify-center px-[0.375rem] py-[0.125rem] sm:px-[0.5rem] sm:py-[0.1875rem]">
        {!imgFailed && (
          <img
            src={JATA_NEGARA_SRC}
            alt="Jata Negara"
            width={104}
            height={88}
            onError={() => setImgFailed(true)}
            className="mx-auto h-[3.049rem] w-auto shrink-0 object-contain sm:h-[5.445rem]"
          />
        )}
      </div>

      {/* Row 1, Col 3: Muat Turun button at top-right with --neu-border-radius-sm */}
      <div className="col-start-3 row-start-1 flex h-full min-w-0 items-start justify-end p-0">
        <div ref={menuRef} className="relative inline-flex w-auto flex-col items-end">
          <button
            type="button"
            onClick={handleToggle}
            disabled={disabled}
            aria-expanded={isOpen}
            aria-haspopup="menu"
            style={{
              borderRadius: "var(--neu-border-radius-sm)",
              fontFamily: "var(--neu-font-family)",
            }}
            className="neu-button neu-button-primary !h-auto !min-h-0 w-auto min-w-[5.25rem] whitespace-nowrap !rounded-[var(--neu-border-radius-sm)] !border-0 !px-[0.65em] !py-[0.42em] text-xs font-normal leading-none sm:min-w-0 sm:!px-[1.25em] sm:!py-[0.6em] sm:text-sm"
          >
            Muat Turun
          </button>

          {isOpen && (
            <div
              role="menu"
              className="absolute top-full right-0 z-20 mt-[0.25rem] flex w-full min-w-[5.25rem] flex-col gap-[0.15rem] sm:mt-[0.375rem] sm:w-full sm:min-w-0 sm:gap-[0.375rem]"
            >
              <button
                type="button"
                role="menuitem"
                onClick={handleDocx}
                disabled={disabled}
                style={{
                  borderRadius: "var(--neu-border-radius-sm)",
                  fontFamily: "var(--neu-font-family)",
                }}
                className="neu-button neu-button-secondary !h-auto !min-h-0 w-full !rounded-[var(--neu-border-radius-sm)] !border-0 !px-[0.6em] !py-[0.38em] text-center text-xs font-normal leading-none sm:!px-[1em] sm:!py-[0.5em] sm:text-sm"
              >
                .docx
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={handlePdf}
                disabled={disabled}
                style={{
                  borderRadius: "var(--neu-border-radius-sm)",
                  fontFamily: "var(--neu-font-family)",
                }}
                className="neu-button neu-button-secondary !h-auto !min-h-0 w-full !rounded-[var(--neu-border-radius-sm)] !border-0 !px-[0.6em] !py-[0.38em] text-center text-xs font-normal leading-none sm:!px-[1em] sm:!py-[0.5em] sm:text-sm"
              >
                .pdf
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Row 2, Col 1: Empty */}
      <div
        className="col-start-1 row-start-2 flex h-full min-w-0 items-center justify-center px-[0.5rem] py-0 sm:px-[0.75rem] sm:py-[0.0625rem]"
        aria-hidden="true"
      />

      {/* Row 2, Col 2: KEMENTERIAN PENDIDIKAN MALAYSIA */}
      <div className="col-start-2 row-start-2 flex h-full min-w-0 items-center justify-center px-[0.5rem] py-0 sm:px-[0.75rem] sm:py-[0.0625rem]">
        <p className="mb-0 w-full text-center font-normal leading-none tracking-wide text-slate-500">
          KEMENTERIAN PENDIDIKAN MALAYSIA
        </p>
      </div>

      {/* Row 2, Col 3: Empty */}
      <div
        className="col-start-3 row-start-2 flex h-full min-w-0 items-center justify-center px-[0.5rem] py-0 sm:px-[0.75rem] sm:py-[0.0625rem]"
        aria-hidden="true"
      />

      {/* Row 3, Col 1: Palet warna aligned flush left */}
      <div className="col-start-1 row-start-3 flex h-full min-w-0 items-stretch justify-start p-0">
        <PaletteUi
          value={tableHeaderColor}
          onChange={onTableHeaderColorChange}
          className="h-full w-auto justify-start"
        />
      </div>

      {/* Row 3, Col 2: RANCANGAN PENGAJARAN HARIAN (MINGGU ...) */}
      <div className="col-start-2 row-start-3 flex h-full min-w-0 items-center justify-center px-[0.5rem] py-[0.0625rem] sm:px-[0.75rem] sm:py-[0.125rem]">
        <p className="mb-0 w-full text-center font-normal leading-tight tracking-wide text-slate-900">
          RANCANGAN PENGAJARAN HARIAN (MINGGU {resolvedMinggu})
        </p>
      </div>

      {/* Row 3, Col 3: Empty */}
      <div
        className="col-start-3 row-start-3 flex h-full min-w-0 items-center justify-center px-[0.5rem] py-[0.0625rem] sm:px-[0.75rem] sm:py-[0.125rem]"
        aria-hidden="true"
      />
    </header>
  );
}

export default RphFormHeader;