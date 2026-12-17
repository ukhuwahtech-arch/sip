// src/features/dashboard/components/shared/kelas/KelasCardMuridSection.tsx
'use client';

import React, { useState } from 'react';
import type { KelasMuridEntry } from './KelasCard';

export interface KelasCardMuridSectionProps {
  namaKelas: string;
  muridEntries: readonly KelasMuridEntry[];
  defaultExpanded?: boolean | undefined;
}

function ShowIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
    >
      <path
        d="M2.25 10C3.95 6.65 6.75 4.75 10 4.75C13.25 4.75 16.05 6.65 17.75 10C16.05 13.35 13.25 15.25 10 15.25C6.75 15.25 3.95 13.35 2.25 10Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="10" r="2.25" />
    </svg>
  );
}

function HideIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
    >
      <path
        d="M3 3L17 17M8.4 8.5A2.25 2.25 0 0 0 11.5 11.6M6.3 6.4C4.65 7.4 3.3 8.8 2.25 10C3.95 13.35 6.75 15.25 10 15.25C11.6 15.25 13.05 14.78 14.25 13.95M11.6 5.05C15.1 5.65 16.95 8.15 17.75 10C17.2 11.1 16.5 12.05 15.65 12.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function KelasCardMuridSection({
  namaKelas,
  muridEntries,
  defaultExpanded = false,
}: KelasCardMuridSectionProps) {
  const [showMurid, setShowMurid] = useState<boolean>(defaultExpanded);

  return (
    <div className="min-w-0 space-y-2 border-t border-slate-300/70 pt-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <p className="m-0 truncate font-normal text-slate-800">Murid</p>
          <span className="shrink-0 font-normal text-slate-500">
            ({muridEntries.length})
          </span>
        </div>

        <button
          type="button"
          onClick={() => setShowMurid((prev) => !prev)}
          aria-expanded={showMurid}
          aria-pressed={showMurid}
          aria-label={`Togol Senarai Murid ${namaKelas}`}
          title={showMurid ? 'Hide' : 'Show'}
          className={`inline-flex h-7 w-7 items-center justify-center rounded-md border transition focus:outline-none ${
            showMurid
              ? 'border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700'
              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          {showMurid ? <ShowIcon /> : <HideIcon />}
        </button>
      </div>

      {showMurid && (
        <>
          {muridEntries.length > 0 ? (
            <div className="divide-y divide-slate-200 rounded-[var(--neu-border-radius-md)] border border-slate-300/80 bg-white/90 font-normal text-slate-900">
              {muridEntries.map((murid, index) => (
                <div
                  key={murid.id}
                  className="flex flex-wrap items-center justify-between gap-2 px-3 py-2"
                >
                  <div className="min-w-0">
                    <span className="mr-2 font-normal text-slate-500">
                      {index + 1}.
                    </span>
                    <span className="font-normal text-slate-900">
                      {murid.nama}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 font-normal text-slate-600">
                    {murid.markah !== undefined ? (
                      <span className="tabular-nums">
                        Markah: {murid.markah}
                      </span>
                    ) : null}
                    {murid.tahapPenguasaan ? (
                      <span className="rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-slate-100 px-2 py-0.5 font-normal text-slate-700">
                        {murid.tahapPenguasaan}
                      </span>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-[var(--neu-border-radius-md)] border border-slate-300/80 bg-white/80 px-3 py-3 text-center font-normal text-slate-500">
              Tiada rekod murid untuk kelas ini.
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default KelasCardMuridSection;