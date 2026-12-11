// src/features/dashboard/components/shared/rp/rph/form/ui/PaletteUi.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";

export interface PaletteColorOption {
  name: string;
  hex: string;
}

export interface PaletteUiProps {
  value?: string | undefined;
  defaultValue?: string | undefined;
  onChange?: ((color: string) => void) | undefined;
  colors?: readonly PaletteColorOption[] | undefined;
  iconSrc?: string | undefined;
  label?: string | undefined;
  className?: string | undefined;
}

const DEFAULT_PALETTE_ICON_SRC = "/icons/palette.svg";
const DEFAULT_TABLE_HEADER_COLOR = "#f1f5f9";

export const DEFAULT_PALETTE_COLORS: readonly PaletteColorOption[] = [
  { name: "Slate", hex: "#f1f5f9" },
  { name: "Blue", hex: "#dbeafe" },
  { name: "Sky", hex: "#e0f2fe" },
  { name: "Indigo", hex: "#e0e7ff" },
  { name: "Teal", hex: "#ccfbf1" },
  { name: "Emerald", hex: "#d1fae5" },
  { name: "Amber", hex: "#fef3c7" },
  { name: "Rose", hex: "#ffe4e6" },
] as const;

export function PaletteUi({
  value,
  defaultValue = DEFAULT_TABLE_HEADER_COLOR,
  onChange,
  colors = DEFAULT_PALETTE_COLORS,
  iconSrc = DEFAULT_PALETTE_ICON_SRC,
  label = "Warna Jadual",
  className = "",
}: PaletteUiProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [internalColor, setInternalColor] = useState(value ?? defaultValue);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const activeColor = value ?? internalColor;

  const handleSelectColor = (nextHex: string): void => {
    if (value === undefined) {
      setInternalColor(nextHex);
    }
    onChange?.(nextHex);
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
      if (containerRef.current && target && !containerRef.current.contains(target)) {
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

  return (
    <div ref={containerRef} className={`relative inline-flex items-center ${className}`.trim()}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-label={`Pilih ${label.toLowerCase()} RPH`}
        title={`Pilih ${label.toLowerCase()}`}
        style={{ backgroundColor: activeColor }}
        className="inline-flex h-8 w-8 items-center justify-center rounded border border-slate-300 shadow-2xs transition hover:brightness-95"
      >
        <img
          src={iconSrc}
          alt="Palet warna"
          width={16}
          height={16}
          className="h-4 w-4 shrink-0 object-contain"
        />
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-label={`Palet ${label.toLowerCase()} RPH`}
          className="absolute top-full left-0 z-30 mt-1.5 w-60 rounded-lg border border-slate-300 bg-white p-3 text-left shadow-lg"
        >
          <div className="mb-2 flex items-center justify-between text-xs font-medium text-slate-700">
            <span>{label}</span>
            <span className="font-mono uppercase text-slate-500">
              {activeColor}
            </span>
          </div>

          <div className="mb-3 grid grid-cols-4 gap-2">
            {colors.map((swatch) => {
              const isSelected =
                activeColor.toLowerCase() === swatch.hex.toLowerCase();
              return (
                <button
                  key={swatch.hex}
                  type="button"
                  onClick={() => {
                    handleSelectColor(swatch.hex);
                    setIsOpen(false);
                  }}
                  aria-label={swatch.name}
                  title={swatch.name}
                  style={{ backgroundColor: swatch.hex }}
                  className={`h-7 w-full rounded border transition ${
                    isSelected
                      ? "border-slate-900 ring-2 ring-slate-400"
                      : "border-slate-300 hover:scale-105"
                  }`}
                />
              );
            })}
          </div>

          <label className="flex cursor-pointer items-center justify-between rounded border border-slate-200 px-2 py-1 text-xs text-slate-700 hover:bg-slate-50">
            <span>Warna Kustom</span>
            <input
              type="color"
              value={activeColor}
              onChange={(e) => handleSelectColor(e.target.value)}
              aria-label="Warna kustom jadual"
              className="h-5 w-7 cursor-pointer border-0 bg-transparent p-0"
            />
          </label>
        </div>
      )}
    </div>
  );
}

export default PaletteUi;