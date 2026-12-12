// src/features/dashboard/components/shared/rp/rph/form/RphFormExport.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import { exportRphToDocx, type RphDocxData } from "./RphFormExportDocx";
import { exportRphToPdf, type RphPdfOptions } from "./RphFormExportPdf";

export interface RphFormExportProps {
  data?: RphDocxData | undefined;
  pdfOptions?: RphPdfOptions | undefined;
  disabled?: boolean | undefined;
  label?: string | undefined;
  dropDirection?: "up" | "down" | undefined;
  className?: string | undefined;
}

export function RphFormExport({
  data,
  pdfOptions,
  disabled = false,
  label = "Muat Turun",
  dropDirection = "down",
  className = "",
}: RphFormExportProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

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

  const handleDocxClick = (): void => {
    void exportRphToDocx(data);
    setIsOpen(false);
  };

  const handlePdfClick = (): void => {
    void exportRphToPdf({
      data: data ?? pdfOptions?.data,
      ...pdfOptions,
    });
    setIsOpen(false);
  };

  const mobilePositionClass =
    dropDirection === "up"
      ? "bottom-full right-0 mb-[0.375rem]"
      : "top-full right-0 mt-[0.375rem]";

  const desktopPositionClass =
    dropDirection === "up"
      ? "sm:bottom-full sm:left-0 sm:right-auto sm:mb-[0.375rem] sm:mt-0"
      : "sm:top-full sm:left-0 sm:right-auto sm:mt-[0.375rem] sm:mb-0";

  return (
    <div
      ref={menuRef}
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={`relative inline-flex min-w-0 flex-col text-[1rem] ${className}`.trim()}
    >
      <button
        type="button"
        onClick={handleToggle}
        disabled={disabled}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        className="neu-button neu-button-primary w-full whitespace-nowrap rounded-[0.75rem] px-[0.95em] py-[0.55em] text-[1rem] font-medium leading-none sm:rounded-[0.75rem] sm:px-[1.25em] sm:py-[0.65em] sm:text-[1rem]"
      >
        {label}
      </button>

      {isOpen && (
        <div
          role="menu"
          className={`absolute z-20 flex w-full min-w-[6rem] flex-col gap-[0.25rem] sm:w-full sm:min-w-0 sm:gap-[0.375rem] ${mobilePositionClass} ${desktopPositionClass}`}
        >
          <button
            type="button"
            role="menuitem"
            onClick={handleDocxClick}
            disabled={disabled}
            className="neu-button neu-button-secondary w-full rounded-[0.625rem] px-[0.8em] py-[0.45em] text-center text-[1rem] leading-none sm:rounded-[0.625rem] sm:px-[1em] sm:py-[0.5em] sm:text-[1rem]"
          >
            .docx
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={handlePdfClick}
            disabled={disabled}
            className="neu-button neu-button-secondary w-full rounded-[0.625rem] px-[0.8em] py-[0.45em] text-center text-[1rem] leading-none sm:rounded-[0.625rem] sm:px-[1em] sm:py-[0.5em] sm:text-[1rem]"
          >
            .pdf
          </button>
        </div>
      )}
    </div>
  );
}

export default RphFormExport;