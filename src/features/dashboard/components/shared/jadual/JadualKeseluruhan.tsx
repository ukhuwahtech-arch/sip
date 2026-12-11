
// src/features/dashboard/components/shared/jadual/JadualKeseluruhan.tsx
'use client';

import React, { useState } from 'react';
import {
  KELAS_CARD_THEMES,
  type KelasCardData,
} from '../kelas/KelasCard';

export interface JadualKeseluruhanProps {
  className?: string | undefined;
  selectedKelas: KelasCardData | null;
  colorIndex?: number | undefined;
}

const EYE_ICON_SRC = '/icons/eye.svg';

interface KeseluruhanEyeToggleProps {
  label: string;
  visible: boolean;
  onToggle: () => void;
}

function KeseluruhanEyeToggle({
  label,
  visible,
  onToggle,
}: KeseluruhanEyeToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={visible}
      aria-pressed={visible}
      aria-label={label}
      title={visible ? 'Sembunyi' : 'Papar'}
      className="inline-flex items-center justify-center bg-transparent p-0.5 transition-transform hover:scale-105 focus:outline-none"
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
        className={`inline-block h-4 w-4 shrink-0 bg-current transition-colors ${
          visible ? 'text-emerald-600' : 'text-black'
        }`}
      />
    </button>
  );
}

export function JadualKeseluruhan({
  className = '',
  selectedKelas,
  colorIndex = 0,
}: JadualKeseluruhanProps) {
  const [showRpm, setShowRpm] = useState<boolean>(true);
  const [showMurid, setShowMurid] = useState<boolean>(true);

  const fallbackTheme =
    KELAS_CARD_THEMES[
      Math.abs(colorIndex) % KELAS_CARD_THEMES.length
    ] ?? KELAS_CARD_THEMES[0]!;
  const activeTheme = selectedKelas?.theme ?? fallbackTheme;

  if (!selectedKelas) {
    return (
      <section
        aria-label="Jadual Keseluruhan"
        style={{ backgroundColor: activeTheme.surfaceHex }}
        className={`neu-card w-full border border-slate-300/90 p-4 sm:p-6 ${className}`.trim()}
      >
        <div className="border-b border-slate-300/70 pb-3">
          <h3 className="m-0 text-lg font-medium text-slate-900">
            Jadual Keseluruhan
          </h3>
        </div>
        <p className="mt-4 mb-0 text-sm text-slate-600">
          Klik mana-mana kad kelas di atas untuk melihat RPM dan senarai murid kelas tersebut di sini.
        </p>
      </section>
    );
  }

  const rpmEntries = selectedKelas.rpmList ?? [];
  const muridEntries = selectedKelas.muridList ?? [];

  return (
    <section
      aria-label={`Jadual Keseluruhan ${selectedKelas.namaKelas}`}
      style={{ backgroundColor: activeTheme.surfaceHex }}
      className={`neu-card w-full space-y-5 border border-slate-300/90 p-4 sm:p-6 ${className}`.trim()}
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-300/70 pb-3">
        <div>
          <p className="m-0 text-xs font-medium uppercase tracking-wide text-slate-500">
            Jadual Keseluruhan
          </p>
          <h3 className="m-0 text-lg font-medium text-slate-900">
            {selectedKelas.namaKelas}
          </h3>
        </div>

        <span
          className={`rounded-md border px-3 py-1 text-xs font-medium sm:text-sm ${activeTheme.badgeClass}`}
        >
          {selectedKelas.subjek}
        </span>
      </div>

      {/* RPM */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <p className="m-0 text-xs font-medium text-slate-800 sm:text-sm">
              Rancangan Pengajaran Mingguan
            </p>
            <span className="text-xs text-slate-500">
              ({rpmEntries.length})
            </span>
          </div>

          <KeseluruhanEyeToggle
            label={`Togol RPM Keseluruhan ${selectedKelas.namaKelas}`}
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
                    <p className="mt-1 mb-0 text-xs text-slate-600">
                      {rpm.fokus}
                    </p>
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

      {/* Murid */}
      <div className="space-y-2 border-t border-slate-300/70 pt-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <p className="m-0 text-xs font-medium text-slate-800 sm:text-sm">
              Murid
            </p>
            <span className="text-xs text-slate-500">
              ({muridEntries.length})
            </span>
          </div>

          <KeseluruhanEyeToggle
            label={`Togol Murid Keseluruhan ${selectedKelas.namaKelas}`}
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
    </section>
  );
}

export default JadualKeseluruhan;
