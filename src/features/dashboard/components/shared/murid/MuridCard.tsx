// src/features/dashboard/components/shared/murid/MuridCard.tsx
'use client';

import React, { useState } from 'react';
import {
  MuridTable,
  type MuridStatusKey,
  type MuridStudentItem,
} from './MuridTable';

export type { MuridStatusKey, MuridStudentItem };

export interface MuridCardTheme {
  surfaceHex: string;
  headerHex: string;
  badgeClass: string;
}

export const MURID_CARD_THEMES: readonly MuridCardTheme[] = [
  {
    surfaceHex: '#eff6ff',
    headerHex: '#dbeafe',
    badgeClass: 'border-blue-300 bg-blue-100/80 text-blue-900',
  },
  {
    surfaceHex: '#ecfdf5',
    headerHex: '#d1fae5',
    badgeClass: 'border-emerald-300 bg-emerald-100/80 text-emerald-900',
  },
  {
    surfaceHex: '#fffbeb',
    headerHex: '#fef3c7',
    badgeClass: 'border-amber-300 bg-amber-100/80 text-amber-900',
  },
  {
    surfaceHex: '#fdf2f8',
    headerHex: '#fce7f3',
    badgeClass: 'border-pink-300 bg-pink-100/80 text-pink-900',
  },
  {
    surfaceHex: '#f5f3ff',
    headerHex: '#ede9fe',
    badgeClass: 'border-violet-300 bg-violet-100/80 text-violet-900',
  },
  {
    surfaceHex: '#ecfeff',
    headerHex: '#cffafe',
    badgeClass: 'border-cyan-300 bg-cyan-100/80 text-cyan-900',
  },
] as const;

export interface MuridClassCardData {
  id: string;
  namaKelas: string;
  subjek: string;
  muridList: readonly MuridStudentItem[];
  theme?: MuridCardTheme | undefined;
}

export interface MuridCardProps {
  className?: string | undefined;
  kelasMurid: MuridClassCardData;
  colorIndex?: number | undefined;
  defaultExpanded?: boolean | undefined;
  onSelectMurid?:
    | ((student: MuridStudentItem, kelasMurid: MuridClassCardData) => void)
    | undefined;
}

const EYE_ICON_SRC = '/icons/eye.svg';

interface MuridEyeToggleProps {
  label: string;
  visible: boolean;
  onToggle: () => void;
}

function MuridEyeToggle({ label, visible, onToggle }: MuridEyeToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={visible}
      aria-pressed={visible}
      aria-label={label}
      title={visible ? 'Sembunyi Senarai' : 'Lihat Senarai'}
      className={`inline-flex items-center justify-center bg-transparent p-0.5 transition-transform hover:scale-105 focus:outline-none ${
        visible ? 'text-emerald-600' : 'text-black'
      }`}
    >
      <span
        aria-hidden="true"
        style={{
          WebkitMaskImage: `url(${EYE_ICON_SRC})`,
          maskImage: `url(${EYE_ICON_SRC})`,
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskPosition: 'center',
          maskPosition: 'center',
          WebkitMaskSize: 'contain',
          maskSize: 'contain',
        }}
        className="inline-block h-4 w-4 shrink-0 bg-current transition-colors"
      />
    </button>
  );
}

export function MuridCard({
  className = '',
  kelasMurid,
  colorIndex = 0,
  defaultExpanded = true,
  onSelectMurid,
}: MuridCardProps) {
  const [showList, setShowList] = useState<boolean>(defaultExpanded);

  const fallbackTheme =
    MURID_CARD_THEMES[
      Math.abs(colorIndex) % MURID_CARD_THEMES.length
    ] ?? MURID_CARD_THEMES[0]!;
  const activeTheme = kelasMurid.theme ?? fallbackTheme;
  const totalMurid = kelasMurid.muridList.length;

  return (
    <article
      aria-label={`Senarai Murid ${kelasMurid.namaKelas}`}
      style={{ backgroundColor: activeTheme.surfaceHex }}
      className={`neu-card flex w-full flex-col justify-between gap-4 border border-slate-300/90 p-4 sm:p-6 ${className}`.trim()}
    >
      <div className="space-y-4">
        {/* Top bar: Nama Kelas on left, Subjek on right */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-300/70 pb-3">
          <h3 className="m-0 text-lg font-medium text-slate-900">
            {kelasMurid.namaKelas}
          </h3>

          <span
            className={`rounded-md border px-3 py-1 text-xs font-medium sm:text-sm ${activeTheme.badgeClass}`}
          >
            {kelasMurid.subjek}
          </span>
        </div>

        {/* Total student count on left + right-aligned eye toggle */}
        <div className="flex items-center justify-between gap-2">
          <p className="m-0 text-xs font-medium text-slate-800 sm:text-sm">
            Jumlah Murid:{' '}
            <span className="font-semibold text-slate-900">
              {totalMurid} orang
            </span>
          </p>

          <MuridEyeToggle
            label={`Togol Senarai Murid ${kelasMurid.namaKelas}`}
            visible={showList}
            onToggle={() => setShowList((prev) => !prev)}
          />
        </div>

        {showList && (
          <MuridTable
            students={kelasMurid.muridList}
            kelasLabel={kelasMurid.namaKelas}
            headerBgColor={activeTheme.headerHex}
            {...(onSelectMurid !== undefined
              ? {
                  onSelectMurid: (student: MuridStudentItem) =>
                    onSelectMurid(student, kelasMurid),
                }
              : {})}
          />
        )}
      </div>
    </article>
  );
}

export default MuridCard;