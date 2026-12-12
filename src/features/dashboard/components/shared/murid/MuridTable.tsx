// src/features/dashboard/components/shared/murid/MuridTable.tsx
'use client';

import React from 'react';

export type MuridStatusKey = 'Aktif' | 'Bimbingan' | 'Cemerlang';

export interface MuridStudentItem {
  id: string;
  nama: string;
  markah?: number | string | undefined;
  noKadPengenalanOrId?: string | undefined;
  tahapPenguasaan?: string | undefined;
  catatan?: string | undefined;
  status?: MuridStatusKey | undefined;
}

export interface MuridTableProps {
  className?: string | undefined;
  students: readonly MuridStudentItem[];
  kelasLabel?: string | undefined;
  headerBgColor?: string | undefined;
  emptyText?: string | undefined;
  onSelectMurid?: ((student: MuridStudentItem) => void) | undefined;
}

export function MuridTable({
  className = '',
  students,
  kelasLabel = 'Kelas',
  headerBgColor = '#dbeafe',
  emptyText = 'Tiada murid didaftarkan untuk kelas ini.',
  onSelectMurid,
}: MuridTableProps) {
  return (
    <div className={`w-full ${className}`.trim()}>
      {students.length > 0 ? (
        <table
          aria-label={`Jadual Murid ${kelasLabel}`}
          className="w-full table-fixed border-collapse border border-slate-300 bg-white/95 text-left text-xs text-slate-900"
        >
          <colgroup>
            <col className="w-8 sm:w-10" />
            <col className="w-[30%] sm:w-[32%]" />
            <col className="w-12 sm:w-14" />
            <col className="w-20 sm:w-24" />
            <col className="w-10 sm:w-12" />
            <col />
            {onSelectMurid ? <col className="w-14 sm:w-16" /> : null}
          </colgroup>
          <thead>
            <tr style={{ backgroundColor: headerBgColor }}>
              <th className="border border-slate-300 px-1 py-1.5 text-center font-medium">
                Bil
              </th>
              <th className="border border-slate-300 px-2 py-1.5 font-medium">
                Nama Murid
              </th>
              <th className="border border-slate-300 px-1 py-1.5 text-center font-medium">
                Markah
              </th>
              <th className="border border-slate-300 px-1.5 py-1.5 font-medium">
                ID
              </th>
              <th className="border border-slate-300 px-1 py-1.5 text-center font-medium">
                TP
              </th>
              <th className="border border-slate-300 px-2 py-1.5 font-medium">
                Catatan
              </th>
              {onSelectMurid ? (
                <th className="border border-slate-300 px-1 py-1.5 text-center font-medium">
                  Aksi
                </th>
              ) : null}
            </tr>
          </thead>
          <tbody>
            {students.map((murid, index) => (
              <tr key={murid.id} className="align-top">
                <td className="border border-slate-300 px-1 py-1.5 text-center font-medium text-slate-600">
                  {index + 1}
                </td>
                <td className="border border-slate-300 px-2 py-1.5 font-medium text-slate-900 break-words">
                  {murid.nama}
                </td>
                <td className="border border-slate-300 px-1 py-1.5 text-center break-words">
                  {murid.markah ?? '-'}
                </td>
                <td className="border border-slate-300 px-1.5 py-1.5 font-mono text-[11px] break-all sm:break-words">
                  {murid.noKadPengenalanOrId ?? '-'}
                </td>
                <td className="border border-slate-300 px-1 py-1.5 text-center break-words">
                  {murid.tahapPenguasaan ?? '-'}
                </td>
                <td className="border border-slate-300 px-2 py-1.5 text-slate-700 break-words">
                  {murid.catatan ?? '-'}
                </td>
                {onSelectMurid ? (
                  <td className="border border-slate-300 px-1 py-1.5 text-center">
                    <button
                      type="button"
                      onClick={() => onSelectMurid(murid)}
                      className="rounded border border-slate-300 bg-slate-50 px-1.5 py-0.5 text-[11px] font-medium text-slate-700 transition hover:bg-slate-100"
                    >
                      Profil
                    </button>
                  </td>
                ) : null}
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="rounded-lg border border-slate-300/80 bg-white/85 px-4 py-5 text-center text-xs text-slate-500">
          {emptyText}
        </div>
      )}
    </div>
  );
}

export default MuridTable;