// src/features/dashboard/components/shared/rp/rph/form/RphFormHeader.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import type { RphDocxData } from "./RphFormExportDocx";
import type { RphPdfOptions } from "./RphFormExportPdf";
import { exportRphToDocx } from "./RphFormExportDocx";
import { exportRphToPdf } from "./RphFormExportPdf";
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
  minggu = "X",
  data,
  pdfOptions,
  disabled = false,
  tableHeaderColor = "#f1f5f9",
  onTableHeaderColorChange,
}: RphFormHeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const resolvedData: RphDocxData = {
    minggu,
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
    void exportRphToDocx(resolvedData);
    setIsOpen(false);
  };

  const handlePdf = (): void => {
    void exportRphToPdf({
      data: resolvedData,
      ...pdfOptions,
    });
    setIsOpen(false);
  };

  return (
    <header
      style={{ fontFamily: "var(--neu-font-family)" }}
      className="grid w-full min-w-0 grid-cols-[1fr_auto_1fr] grid-rows-[auto_auto_auto] items-stretch border border-red-500 text-[0.7rem] text-slate-900 sm:text-[1rem]"
    >
      {/* Row 1, Col 1: Empty */}
      <div
        className="col-start-1 row-start-1 flex h-full min-w-0 items-center justify-center border-r border-b border-red-500 px-[0.375rem] py-[0.1875rem] sm:px-[0.5rem] sm:py-[0.25rem]"
        aria-hidden="true"
      />

      {/* Row 1, Col 2: Jata Negara */}
      <div className="col-start-2 row-start-1 flex h-full min-w-0 items-center justify-center border-r border-b border-red-500 px-[0.375rem] py-[0.1875rem] sm:px-[0.5rem] sm:py-[0.25rem]">
        {!imgFailed && (
          <img
            src={JATA_NEGARA_SRC}
            alt="Jata Negara"
            width={72}
            height={60}
            onError={() => setImgFailed(true)}
            className="mx-auto h-[2.25rem] w-auto shrink-0 object-contain sm:h-[4rem]"
          />
        )}
      </div>

      {/* Row 1, Col 3: Muat Turun button at top-right with --neu-border-radius-sm */}
      <div className="col-start-3 row-start-1 flex h-full min-w-0 items-start justify-end border-b border-red-500 p-0">
        <div ref={menuRef} className="relative inline-flex flex-col items-end">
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
            className="neu-button neu-button-primary !h-auto !min-h-0 w-fit whitespace-nowrap !rounded-[var(--neu-border-radius-sm)] !border-0 !px-[0.75em] !py-[0.55em] text-[0.7rem] font-medium leading-none sm:!px-[1.25em] sm:!py-[0.65em] sm:text-[1rem]"
          >
            Muat Turun
          </button>

          {isOpen && (
            <div
              role="menu"
              className="absolute top-full right-0 z-20 mt-[0.25rem] flex w-[4.25rem] flex-col gap-[0.15rem] sm:mt-[0.375rem] sm:w-full sm:gap-[0.375rem]"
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
                className="neu-button neu-button-secondary !h-auto !min-h-0 w-full !rounded-[var(--neu-border-radius-sm)] !border-0 !px-[0.6em] !py-[0.4em] text-center text-[0.7rem] leading-none sm:!px-[1em] sm:!py-[0.5em] sm:text-[1rem]"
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
                className="neu-button neu-button-secondary !h-auto !min-h-0 w-full !rounded-[var(--neu-border-radius-sm)] !border-0 !px-[0.6em] !py-[0.4em] text-center text-[0.7rem] leading-none sm:!px-[1em] sm:!py-[0.5em] sm:text-[1rem]"
              >
                .pdf
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Row 2, Col 1: Empty */}
      <div
        className="col-start-1 row-start-2 flex h-full min-w-0 items-center justify-center border-r border-b border-red-500 px-[0.5rem] py-[0.1875rem] sm:px-[0.75rem] sm:py-[0.25rem]"
        aria-hidden="true"
      />

      {/* Row 2, Col 2: KEMENTERIAN PENDIDIKAN MALAYSIA */}
      <div className="col-start-2 row-start-2 flex h-full min-w-0 items-center justify-center border-r border-b border-red-500 px-[0.5rem] py-[0.1875rem] sm:px-[0.75rem] sm:py-[0.25rem]">
        <p className="mb-0 w-full text-center text-[0.7rem] font-medium leading-tight tracking-wide text-slate-900 sm:text-[1rem]">
          KEMENTERIAN PENDIDIKAN MALAYSIA
        </p>
      </div>

      {/* Row 2, Col 3: Empty */}
      <div
        className="col-start-3 row-start-2 flex h-full min-w-0 items-center justify-center border-b border-red-500 px-[0.5rem] py-[0.1875rem] sm:px-[0.75rem] sm:py-[0.25rem]"
        aria-hidden="true"
      />

      {/* Row 3, Col 1: Palet warna aligned flush left so blue border meets red cell borders */}
      <div className="col-start-1 row-start-3 flex h-full min-w-0 items-stretch justify-start border-r border-red-500 p-0">
        <PaletteUi
          value={tableHeaderColor}
          onChange={onTableHeaderColorChange}
          className="h-full w-auto justify-start"
        />
      </div>

      {/* Row 3, Col 2: RANCANGAN PENGAJARAN HARIAN (MINGGU X) */}
      <div className="col-start-2 row-start-3 flex h-full min-w-0 items-center justify-center border-r border-red-500 px-[0.5rem] py-[0.1875rem] sm:px-[0.75rem] sm:py-[0.25rem]">
        <p className="mb-0 w-full text-center text-[0.7rem] font-medium leading-tight tracking-wide text-slate-900 sm:text-[1rem]">
          RANCANGAN PENGAJARAN HARIAN (MINGGU {minggu})
        </p>
      </div>

      {/* Row 3, Col 3: Empty */}
      <div
        className="col-start-3 row-start-3 flex h-full min-w-0 items-center justify-center px-[0.5rem] py-[0.1875rem] sm:px-[0.75rem] sm:py-[0.25rem]"
        aria-hidden="true"
      />
    </header>
  );
}

export default RphFormHeader;
