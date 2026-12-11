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
    <header className="grid w-full grid-cols-[1fr_auto_1fr] items-end gap-3 border-b border-slate-300 pb-3 text-slate-900">
      {/* Bottom-left column: Aligned with RANCANGAN PENGAJARAN HARIAN (MINGGU X) */}
      <div className="flex items-end justify-start self-end">
        <PaletteUi
          value={tableHeaderColor}
          onChange={onTableHeaderColorChange}
        />
      </div>

      {/* Center column: Centered logo & header text */}
      <div className="flex flex-col items-center justify-center text-center">
        {!imgFailed && (
          <img
            src={JATA_NEGARA_SRC}
            alt="Jata Negara"
            width={72}
            height={60}
            onError={() => setImgFailed(true)}
            className="mx-auto mb-1.5 h-16 w-auto shrink-0 object-contain"
          />
        )}
        <p className="mb-0.5 w-full text-center text-base font-medium leading-tight tracking-wide text-slate-900">
          KEMENTERIAN PENDIDIKAN MALAYSIA
        </p>
        <p className="mb-0 w-full text-center text-base font-medium leading-tight text-slate-800">
          RANCANGAN PENGAJARAN HARIAN (MINGGU {minggu})
        </p>
      </div>

      {/* Right column: Muat Turun menu */}
      <div className="flex justify-end self-start">
        <div ref={menuRef} className="relative inline-flex flex-col">
          <button
            type="button"
            onClick={handleToggle}
            disabled={disabled}
            aria-expanded={isOpen}
            aria-haspopup="menu"
            className="neu-button neu-button-primary w-full whitespace-nowrap"
          >
            Muat Turun
          </button>

          {isOpen && (
            <div
              role="menu"
              className="mt-1.5 flex w-full flex-col gap-1.5 sm:absolute sm:top-full sm:left-0 sm:mt-1.5 sm:w-full"
            >
              <button
                type="button"
                role="menuitem"
                onClick={handleDocx}
                disabled={disabled}
                className="neu-button neu-button-secondary w-full text-center"
              >
                .docx
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={handlePdf}
                disabled={disabled}
                className="neu-button neu-button-secondary w-full text-center"
              >
                .pdf
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default RphFormHeader;
