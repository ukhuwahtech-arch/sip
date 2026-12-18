// src/features/dashboard/components/shared/kelas/KelasCardMuridSection.tsx
'use client';

import React, { useMemo, useState } from 'react';
import {
  MuridTable,
  type MuridStudentItem,
  type MuridTableLayoutConfig,
} from '../murid/MuridTable';
import type { KelasMuridEntry } from './KelasCard';

export interface KelasCardMuridSectionProps {
  namaKelas: string;
  muridEntries: readonly KelasMuridEntry[];
  accentHex?: string | undefined;
  defaultExpanded?: boolean | undefined;
  tableLayout?: MuridTableLayoutConfig | undefined;
  onAddMuridRow?: (() => void) | undefined;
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
  accentHex = '#cbd5e1',
  defaultExpanded = false,
  tableLayout,
  onAddMuridRow,
}: KelasCardMuridSectionProps) {
  const [showMurid, setShowMurid] = useState<boolean>(defaultExpanded);

  const students = useMemo<MuridStudentItem[]>(
    () =>
      muridEntries.map((murid, index) => ({
        id: murid.id || `${namaKelas}-murid-${String(index)}`,
        nama: murid.nama,
        ...(murid.markah !== undefined ? { markah: murid.markah } : {}),
        ...(murid.noKadPengenalanOrId !== undefined
          ? { noKadPengenalanOrId: murid.noKadPengenalanOrId }
          : {}),
        ...(murid.tahapPenguasaan !== undefined
          ? { tahapPenguasaan: murid.tahapPenguasaan }
          : {}),
        ...(murid.catatan !== undefined ? { catatan: murid.catatan } : {}),
        ...(murid.customFields !== undefined
          ? { customFields: murid.customFields }
          : {}),
      })),
    [muridEntries, namaKelas],
  );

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
          title={showMurid ? 'Sembunyi' : 'Papar'}
          style={{ borderColor: accentHex }}
          className={`inline-flex h-7 w-7 items-center justify-center rounded-[var(--neu-border-radius-sm)] border transition focus:outline-none ${
            showMurid
              ? 'bg-emerald-600 text-white shadow-inner hover:bg-emerald-700'
              : 'bg-white/95 text-slate-700 shadow-[2px_2px_6px_rgba(15,23,42,0.08),-2px_-2px_6px_rgba(255,255,255,0.9)] hover:bg-white active:shadow-inner'
          }`}
        >
          <HideIcon />
        </button>
      </div>

      {showMurid ? (
        <MuridTable
          students={students}
          kelasLabel={namaKelas}
          headerBgColor={accentHex}
          emptyText="Tiada rekod murid untuk kelas ini."
          isEditing={false}
          {...(tableLayout !== undefined ? { layout: tableLayout } : {})}
          {...(onAddMuridRow !== undefined ? { onAddRow: onAddMuridRow } : {})}
        />
      ) : null}
    </div>
  );
}

export default KelasCardMuridSection;