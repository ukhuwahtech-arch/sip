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

  const desktopPositionClass =
    dropDirection === "up"
      ? "sm:bottom-full sm:left-0 sm:mb-1.5"
      : "sm:top-full sm:left-0 sm:mt-1.5";

  return (
    <div
      ref={menuRef}
      className={`relative inline-flex flex-col ${className}`.trim()}
    >
      <button
        type="button"
        onClick={handleToggle}
        disabled={disabled}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        className="neu-button neu-button-primary w-full whitespace-nowrap"
      >
        {label}
      </button>

      {isOpen && (
        <div
          role="menu"
          className={`mt-1.5 flex w-full flex-col gap-1.5 sm:absolute sm:mt-0 sm:w-full ${desktopPositionClass}`}
        >
          <button
            type="button"
            role="menuitem"
            onClick={handleDocxClick}
            disabled={disabled}
            className="neu-button neu-button-secondary w-full text-center"
          >
            .docx
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={handlePdfClick}
            disabled={disabled}
            className="neu-button neu-button-secondary w-full text-center"
          >
            .pdf
          </button>
        </div>
      )}
    </div>
  );
}

export default RphFormExport;