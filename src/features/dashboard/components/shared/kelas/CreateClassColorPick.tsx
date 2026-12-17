// src/features/dashboard/components/shared/kelas/CreateClassColorPick.tsx
'use client';

import React, { useRef, useState } from 'react';
import {
  KELAS_CARD_THEMES,
  type KelasCardTheme,
} from './KelasCard';

export interface ColorToneSet {
  cardLightHex: string;
  emptyCellLightHex: string;
  dayHeaderDarkHex: string;
  pickedExactHex: string;
  cardTheme: KelasCardTheme;
}

export interface CreateClassColorPickProps {
  className?: string | undefined;
  selectedColorIndex: number;
  customHex: string;
  isCustomColor: boolean;
  pickedExactHex: string;
  onSelectPresetColor: (index: number) => void;
  onSelectCustomColor: (hex: string) => void;
}

export const PRESET_TONE_HEXES: readonly string[] = [
  '#3b82f6',
  '#22c55e',
  '#f59e0b',
  '#ec4899',
  '#8b5cf6',
  '#06b6d4',
] as const;

export const DEFAULT_GREEN_COLOR_INDEX = 1;

const RAINBOW_GRADIENT =
  'conic-gradient(from 0deg, #ef4444, #f59e0b, #eab308, #22c55e, #06b6d4, #3b82f6, #8b5cf6, #ec4899, #ef4444)';

function normalizeHex(hex: string): string {
  const clean = hex.trim().replace('#', '');
  if (/^[0-9a-fA-F]{6}$/.test(clean)) {
    return `#${clean.toLowerCase()}`;
  }
  return '#22c55e';
}

function parseRgb(hex: string): { r: number; g: number; b: number } {
  const clean = normalizeHex(hex).slice(1);
  return {
    r: Number.parseInt(clean.slice(0, 2), 16),
    g: Number.parseInt(clean.slice(2, 4), 16),
    b: Number.parseInt(clean.slice(4, 6), 16),
  };
}

function toHexChannel(val: number): string {
  return Math.round(Math.min(Math.max(val, 0), 255))
    .toString(16)
    .padStart(2, '0');
}

function mixHexWithWhite(hex: string, whiteRatio: number): string {
  const { r, g, b } = parseRgb(hex);
  const clamped = Math.min(Math.max(whiteRatio, 0), 1);
  return `#${toHexChannel(r + (255 - r) * clamped)}${toHexChannel(g + (255 - g) * clamped)}${toHexChannel(b + (255 - b) * clamped)}`;
}

function mixHexWithBlack(hex: string, blackRatio: number): string {
  const { r, g, b } = parseRgb(hex);
  const clamped = Math.min(Math.max(blackRatio, 0), 1);
  return `#${toHexChannel(r * (1 - clamped))}${toHexChannel(g * (1 - clamped))}${toHexChannel(b * (1 - clamped))}`;
}

export function buildColorToneSet(
  rawHex: string,
  fallbackTheme?: KelasCardTheme,
): ColorToneSet {
  const pickedExactHex = normalizeHex(rawHex);
  const cardLightHex = mixHexWithWhite(pickedExactHex, 0.9);
  const emptyCellLightHex = mixHexWithWhite(pickedExactHex, 0.94);
  const dayHeaderDarkHex = mixHexWithBlack(pickedExactHex, 0.28);

  return {
    cardLightHex,
    emptyCellLightHex,
    dayHeaderDarkHex,
    pickedExactHex,
    cardTheme: {
      surfaceHex: cardLightHex,
      headerHex: pickedExactHex,
      badgeClass:
        fallbackTheme?.badgeClass ?? 'border-slate-300 bg-white/85 text-slate-900',
    },
  };
}

export function resolveColorToneSet(
  isCustomColor: boolean,
  customHex: string,
  selectedColorIndex: number,
): ColorToneSet {
  if (isCustomColor) {
    return buildColorToneSet(customHex);
  }
  const safeIdx = Math.abs(selectedColorIndex) % PRESET_TONE_HEXES.length;
  const presetHex =
    PRESET_TONE_HEXES[safeIdx] ??
    PRESET_TONE_HEXES[DEFAULT_GREEN_COLOR_INDEX]!;
  const fallbackTheme =
    KELAS_CARD_THEMES[safeIdx % KELAS_CARD_THEMES.length] ??
    KELAS_CARD_THEMES[DEFAULT_GREEN_COLOR_INDEX]!;
  return buildColorToneSet(presetHex, fallbackTheme);
}

export function CreateClassColorPick({
  className = '',
  selectedColorIndex,
  customHex,
  isCustomColor,
  pickedExactHex,
  onSelectPresetColor,
  onSelectCustomColor,
}: CreateClassColorPickProps) {
  const [isPaletteOpen, setIsPaletteOpen] = useState<boolean>(false);
  const customColorInputRef = useRef<HTMLInputElement | null>(null);

  return (
    <div className={`relative flex shrink-0 flex-col ${className}`.trim()}>
      <div className="flex h-7 items-center rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white/90 px-1 sm:h-[34px] sm:px-2">
        <button
          type="button"
          onClick={() => setIsPaletteOpen((prev) => !prev)}
          aria-expanded={isPaletteOpen}
          aria-label="Pilih warna kelas"
          style={
            isCustomColor
              ? {
                  backgroundImage: RAINBOW_GRADIENT,
                  borderColor: '#0f172a',
                }
              : {
                  backgroundColor: pickedExactHex,
                  borderColor: '#0f172a',
                }
          }
          className="h-3.5 w-3.5 shrink-0 cursor-pointer rounded-full border border-slate-700 sm:h-4 sm:w-4"
        />
      </div>

      {isPaletteOpen ? (
        <div
          role="radiogroup"
          aria-label="Pilihan warna kelas"
          className="absolute top-full right-0 z-20 mt-1 flex w-max items-center gap-1.5 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white p-1.5 shadow-md"
        >
          {PRESET_TONE_HEXES.map((presetHex, idx) => {
            const isSelected = !isCustomColor && idx === selectedColorIndex;
            return (
              <button
                key={presetHex}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-label={`Warna ${idx + 1}`}
                onClick={() => {
                  onSelectPresetColor(idx);
                  setIsPaletteOpen(false);
                }}
                style={{
                  backgroundColor: presetHex,
                  borderColor: isSelected ? '#0f172a' : '#94a3b8',
                }}
                className={`h-4 w-4 shrink-0 cursor-pointer rounded-full border transition-transform ${
                  isSelected
                    ? 'scale-110 ring-1 ring-slate-900/30'
                    : 'opacity-85 hover:opacity-100'
                }`}
              />
            );
          })}

          <button
            type="button"
            role="radio"
            aria-checked={isCustomColor}
            aria-label="Warna kustom pelangi"
            onClick={() => {
              onSelectCustomColor(customHex);
              customColorInputRef.current?.click();
            }}
            style={{
              backgroundImage: RAINBOW_GRADIENT,
              borderColor: isCustomColor ? '#0f172a' : '#94a3b8',
            }}
            className={`h-4 w-4 shrink-0 cursor-pointer rounded-full border transition-transform ${
              isCustomColor
                ? 'scale-110 ring-1 ring-slate-900/30'
                : 'opacity-90 hover:opacity-100'
            }`}
          />

          <input
            ref={customColorInputRef}
            type="color"
            value={customHex}
            aria-label="Pilih warna kustom"
            onChange={(e) => {
              onSelectCustomColor(e.target.value);
            }}
            className="sr-only"
          />
        </div>
      ) : null}
    </div>
  );
}

export default CreateClassColorPick;