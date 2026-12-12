// src/features/dashboard/components/ui/PaletteUi.tsx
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
const DEFAULT_TABLE_HEADER_COLOR = "#dcfce7";

export const DEFAULT_PALETTE_COLORS: readonly PaletteColorOption[] = [
  { name: "Soft Green", hex: "#dcfce7" },
  { name: "Slate", hex: "#f1f5f9" },
  { name: "Blue", hex: "#dbeafe" },
  { name: "Sky", hex: "#e0f2fe" },
  { name: "Indigo", hex: "#e0e7ff" },
  { name: "Teal", hex: "#ccfbf1" },
  { name: "Amber", hex: "#fef3c7" },
  { name: "Rose", hex: "#ffe4e6" },
] as const;

const RAINBOW_GRADIENT =
  "conic-gradient(from 0deg, #ff4d4d, #ffa940, #ffec3d, #52c41a, #1890ff, #722ed1, #eb2f96, #ff4d4d)";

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
    <div
      ref={containerRef}
      className={`relative m-0 inline-flex h-full w-auto min-w-0 items-stretch justify-start p-0 ${className}`.trim()}
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-label={`Pilih ${label.toLowerCase()} RPH`}
        title={`Pilih ${label.toLowerCase()} (${activeColor})`}
        className="m-0 inline-flex h-full w-auto shrink-0 items-center justify-center rounded-[0.25rem] border-0 bg-transparent px-[0.3rem] py-[0.1rem] leading-none shadow-none transition hover:opacity-80 sm:px-[0.45rem] sm:py-[0.15rem]"
      >
        <span className="m-0 flex h-full w-auto items-center justify-center gap-[0.3rem] p-0 leading-none sm:gap-[0.45rem]">
          <img
            src={iconSrc}
            alt="Palet warna"
            width={24}
            height={24}
            className="m-0 block h-[0.9rem] w-[0.9rem] shrink-0 object-contain p-0 sm:h-[1.45rem] sm:w-[1.45rem]"
          />
          <span
            aria-hidden="true"
            style={{ backgroundColor: activeColor }}
            className="m-0 inline-block h-[0.9rem] w-[0.9rem] shrink-0 rounded-full border border-slate-300 p-0 ring-0 sm:h-[1.45rem] sm:w-[1.45rem]"
          />
        </span>
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-label={`Palet ${label.toLowerCase()} RPH`}
          className="absolute top-full left-0 z-30 mt-[0.25rem] w-[12.5rem] max-w-[calc(100vw-1rem)] rounded-[0.5rem] border border-slate-300 bg-white p-[0.65rem] text-left shadow-lg sm:mt-[0.375rem] sm:w-[14rem] sm:max-w-none sm:p-[0.75rem]"
        >
          <div className="grid grid-cols-4 place-items-center gap-[0.45rem] sm:gap-[0.5rem]">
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
                  className={`h-[1.75rem] w-[1.75rem] shrink-0 rounded-full border transition sm:h-[2rem] sm:w-[2rem] ${
                    isSelected
                      ? "border-slate-900 ring-2 ring-slate-400"
                      : "border-slate-300 hover:scale-105"
                  }`}
                />
              );
            })}

            <label
              title="Custom color"
              aria-label="Custom color"
              style={{ background: RAINBOW_GRADIENT }}
              className="relative flex h-[1.75rem] w-[1.75rem] shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-slate-300 transition hover:scale-105 sm:h-[2rem] sm:w-[2rem]"
            >
              <input
                type="color"
                value={activeColor}
                onChange={(e) => handleSelectColor(e.target.value)}
                aria-label="Custom color"
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              />
            </label>
          </div>
        </div>
      )}
    </div>
  );
}

export default PaletteUi;