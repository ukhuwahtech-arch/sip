// src/features/dashboard/components/shared/kelas/KelasCard.tsx
'use client';

import React, { useState } from 'react';
import {
  JadualSubjek,
  type JadualSubjekSlot,
} from './JadualSubjek';

export interface KelasRpmEntry {
  id: string;
  minggu: string;
  tajuk: string;
  fokus: string;
  status?: string | undefined;
}

export interface KelasMuridEntry {
  id: string;
  nama: string;
  markah?: number | string | undefined;
  tahapPenguasaan?: string | undefined;
}

export interface KelasCardTheme {
  surfaceHex: string;
  headerHex: string;
  badgeClass: string;
}

export const KELAS_CARD_THEMES: readonly KelasCardTheme[] = [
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

export interface KelasCardData {
  id: string;
  namaKelas: string;
  tahun: number | string;
  subjek: string;
  jadual?: readonly JadualSubjekSlot[] | undefined;
  rpmList?: readonly KelasRpmEntry[] | undefined;
  muridList?: readonly KelasMuridEntry[] | undefined;
  theme?: KelasCardTheme | undefined;
}

export interface KelasCardProps {
  className?: string | undefined;
  kelas: KelasCardData;
  colorIndex?: number | undefined;
  defaultExpanded?: boolean | undefined;
  onSelectKelas?: ((kelas: KelasCardData) => void) | undefined;
}

const EYE_ICON_SRC = '/icons/eye.svg';

interface SectionEyeToggleProps {
  label: string;
  visible: boolean;
  onToggle: () => void;
}

function SectionEyeToggle({ label, visible, onToggle }: SectionEyeToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={visible}
      aria-pressed={visible}
      aria-label={label}
      title={visible ? 'Sembunyi' : 'Papar'}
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

export function KelasCard({
  className = '',
  kelas,
  colorIndex = 0,
  defaultExpanded = true,
  onSelectKelas,
}: KelasCardProps) {
  const [showRpm, setShowRpm] = useState<boolean>(defaultExpanded);
  const [showMurid, setShowMurid] = useState<boolean>(defaultExpanded);

  const fallbackTheme =
    KELAS_CARD_THEMES[
      Math.abs(colorIndex) % KELAS_CARD_THEMES.length
    ] ?? KELAS_CARD_THEMES[0]!;
  const activeTheme = kelas.theme ?? fallbackTheme;
  const rpmEntries = kelas.rpmList ?? [];
  const muridEntries = kelas.muridList ?? [];

  return (
    <article
      aria-label={`Kelas ${kelas.namaKelas}`}
      style={{ backgroundColor: activeTheme.surfaceHex }}
      className={`neu-card flex w-full flex-col justify-between gap-4 border border-slate-300/90 p-4 sm:p-6 ${className}`.trim()}
    >
      <div className="space-y-4">
        {/* Top bar: Nama Kelas on left, Subjek on right */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-300/70 pb-3">
          <h3 className="m-0 text-lg font-medium text-slate-900">
            {kelas.namaKelas}
          </h3>

          <span
            className={`rounded-md border px-3 py-1 text-xs font-medium sm:text-sm ${activeTheme.badgeClass}`}
          >
            {kelas.subjek}
          </span>
        </div>

        {/* JadualSubjek shown directly without label or eye toggle */}
        <JadualSubjek
          slots={kelas.jadual ?? []}
          headerBgColor={activeTheme.headerHex}
        />

        {/* Rancangan Pengajaran Mingguan + right-aligned eye toggle */}
        <div className="space-y-2 border-t border-slate-300/70 pt-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <p className="m-0 text-xs font-medium text-slate-800 sm:text-sm">
                Rancangan Pengajaran Mingguan
              </p>
              <span className="text-xs text-slate-500">
                ({rpmEntries.length})
              </span>
            </div>

            <SectionEyeToggle
              label={`Togol Rancangan Pengajaran Mingguan ${kelas.namaKelas}`}
              visible={showRpm}
              onToggle={() => setShowRpm((prev) => !prev)}
            />
          </div>

          {showRpm && (
            <>
              {rpmEntries.length > 0 ? (
                <div className="space-y-2">
                  {rpmEntries.map((rpm) => (
                    <div
                      key={rpm.id}
                      className="rounded-lg border border-slate-300/80 bg-white/90 p-3 text-xs text-slate-900 sm:text-sm"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-medium text-slate-900">
                          {rpm.minggu} — {rpm.tajuk}
                        </span>
                        {rpm.status ? (
                          <span className="rounded border border-slate-300 bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                            {rpm.status}
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 text-xs text-slate-600">{rpm.fokus}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-lg border border-slate-300/80 bg-white/80 px-3 py-3 text-center text-xs text-slate-500">
                  Tiada rekod RPM untuk kelas ini.
                </div>
              )}
            </>
          )}
        </div>

        {/* Murid + right-aligned eye toggle below RPM */}
        <div className="space-y-2 border-t border-slate-300/70 pt-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <p className="m-0 text-xs font-medium text-slate-800 sm:text-sm">
                Murid
              </p>
              <span className="text-xs text-slate-500">
                ({muridEntries.length})
              </span>
            </div>

            <SectionEyeToggle
              label={`Togol Senarai Murid ${kelas.namaKelas}`}
              visible={showMurid}
              onToggle={() => setShowMurid((prev) => !prev)}
            />
          </div>

          {showMurid && (
            <>
              {muridEntries.length > 0 ? (
                <div className="divide-y divide-slate-200 rounded-lg border border-slate-300/80 bg-white/90 text-xs text-slate-900 sm:text-sm">
                  {muridEntries.map((murid, index) => (
                    <div
                      key={murid.id}
                      className="flex flex-wrap items-center justify-between gap-2 px-3 py-2"
                    >
                      <div className="min-w-0">
                        <span className="mr-2 font-medium text-slate-500">
                          {index + 1}.
                        </span>
                        <span className="font-medium text-slate-900">
                          {murid.nama}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-slate-600">
                        {murid.markah !== undefined ? (
                          <span>Markah: {murid.markah}</span>
                        ) : null}
                        {murid.tahapPenguasaan ? (
                          <span className="rounded border border-slate-300 bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
                            {murid.tahapPenguasaan}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-lg border border-slate-300/80 bg-white/80 px-3 py-3 text-center text-xs text-slate-500">
                  Tiada rekod murid untuk kelas ini.
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {onSelectKelas ? (
        <div className="flex justify-end pt-1">
          <button
            type="button"
            onClick={() => onSelectKelas(kelas)}
            className="neu-button neu-button-primary text-xs"
          >
            Pilih Kelas
          </button>
        </div>
      ) : null}
    </article>
  );
}

export default KelasCard;