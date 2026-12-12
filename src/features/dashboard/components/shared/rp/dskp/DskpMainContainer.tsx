// src/features/dashboard/components/shared/rp/dskp/DskpMainContainer.tsx
'use client';

import React, { useState } from 'react';

export interface DskpStandardRecord {
  id: string;
  kodSk: string;
  standardKandungan: string;
  kodSp: string;
  standardPembelajaran: string;
  tahapPenguasaan: string;
}

export interface DskpMainContainerProps {
  className?: string | undefined;
  records?: readonly DskpStandardRecord[] | undefined;
}

const DEFAULT_DSKP_RECORDS: readonly DskpStandardRecord[] = [
  {
    id: 'dskp-1',
    kodSk: '1.1',
    standardKandungan: 'Mendengar dan bertutur',
    kodSp: '1.1.1',
    standardPembelajaran: 'Mendengar, mengecam sebutan dan menyebut sesuatu yang diujarkan semula.',
    tahapPenguasaan: 'TP1 – TP6',
  },
  {
    id: 'dskp-2',
    kodSk: '2.1',
    standardKandungan: 'Asas membaca dan memahami',
    kodSp: '2.1.1',
    standardPembelajaran: 'Membaca dan memahami maklumat tersurat dan tersirat daripada pelbagai bahan.',
    tahapPenguasaan: 'TP1 – TP6',
  },
] as const;

export function DskpMainContainer({
  className = '',
  records = DEFAULT_DSKP_RECORDS,
}: DskpMainContainerProps) {
  const [keyword, setKeyword] = useState('');

  const query = keyword.trim().toLowerCase();
  const matchingRecords = query
    ? records.filter(
        (rec) =>
          rec.kodSk.toLowerCase().includes(query) ||
          rec.standardKandungan.toLowerCase().includes(query) ||
          rec.kodSp.toLowerCase().includes(query) ||
          rec.standardPembelajaran.toLowerCase().includes(query) ||
          rec.tahapPenguasaan.toLowerCase().includes(query),
      )
    : records;

  return (
    <section
      aria-label="Rujukan DSKP"
      className={`neu-card w-full space-y-4 p-4 sm:p-6 ${className}`.trim()}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-base font-medium text-slate-900">
            Rujukan DSKP (SK, SP & Tahap Penguasaan)
          </h3>
          <p className="text-xs text-slate-600">
            Semak kod Standard Kandungan, Standard Pembelajaran dan julat TP sebelum mengisi RPH.
          </p>
        </div>

        <input
          type="search"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          aria-label="Cari kod atau pernyataan DSKP"
          placeholder="Cari kod SK / SP atau kata kunci..."
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 focus:border-slate-500 focus:outline-none sm:w-64"
        />
      </div>

      <div className="w-full overflow-x-auto">
        <table className="w-full border-collapse border border-slate-300 bg-white text-left text-sm text-slate-900">
          <thead>
            <tr className="bg-slate-100">
              <th className="w-24 border border-slate-300 px-3 py-2 font-medium">
                Kod SK
              </th>
              <th className="border border-slate-300 px-3 py-2 font-medium">
                Standard Kandungan
              </th>
              <th className="w-24 border border-slate-300 px-3 py-2 font-medium">
                Kod SP
              </th>
              <th className="border border-slate-300 px-3 py-2 font-medium">
                Standard Pembelajaran
              </th>
              <th className="w-32 border border-slate-300 px-3 py-2 font-medium">
                TP
              </th>
            </tr>
          </thead>
          <tbody>
            {matchingRecords.length > 0 ? (
              matchingRecords.map((rec) => (
                <tr key={rec.id} className="align-top">
                  <td className="border border-slate-300 px-3 py-2 font-mono text-xs font-medium">
                    {rec.kodSk}
                  </td>
                  <td className="border border-slate-300 px-3 py-2 font-medium">
                    {rec.standardKandungan}
                  </td>
                  <td className="border border-slate-300 px-3 py-2 font-mono text-xs font-medium">
                    {rec.kodSp}
                  </td>
                  <td className="border border-slate-300 px-3 py-2">
                    {rec.standardPembelajaran}
                  </td>
                  <td className="border border-slate-300 px-3 py-2">
                    {rec.tahapPenguasaan}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={5}
                  className="border border-slate-300 px-3 py-6 text-center text-sm text-slate-500"
                >
                  Tiada rekod DSKP sepadan dengan carian.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default DskpMainContainer;