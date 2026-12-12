// src/features/dashboard/components/shared/kelas/KelasMainContainer.tsx
'use client';

import React, { useState } from 'react';
import { KelasCard, type KelasCardData } from './KelasCard';

export interface KelasMainContainerProps {
  className?: string | undefined;
  kelasList?: readonly KelasCardData[] | undefined;
  onSelectKelas?: ((kelas: KelasCardData) => void) | undefined;
}

const DEFAULT_KELAS_LIST: readonly KelasCardData[] = [
  {
    id: 'kelas-5-bestari',
    namaKelas: '5 Bestari',
    tahun: 'Tahun 5',
    subjek: 'Bahasa Melayu',
    jadual: [
      {
        id: 'jb-1',
        hari: 'Isnin',
        masa: '07:40 - 08:40',
        subjek: 'Bahasa Melayu',
      },
      {
        id: 'jb-2',
        hari: 'Rabu',
        masa: '09:40 - 10:40',
        subjek: 'Bahasa Melayu',
      },
    ],
    rpmList: [
      {
        id: 'rpm-5b-1',
        minggu: 'Minggu 1',
        tajuk: 'Kemahiran Bertutur & Bersoal Jawab',
        fokus: 'PAK-21 Think-Pair-Share & pentaksiran lisan',
        status: 'Selesai',
      },
      {
        id: 'rpm-5b-2',
        minggu: 'Minggu 2',
        tajuk: 'Pemahaman Petikan & Kosa Kata',
        fokus: 'Bacaan berpandu & peta i-Think',
        status: 'Aktif',
      },
    ],
  },
  {
    id: 'kelas-4-cemerlang',
    namaKelas: '4 Cemerlang',
    tahun: 'Tahun 4',
    subjek: 'Bahasa Melayu',
    jadual: [
      {
        id: 'jc-1',
        hari: 'Selasa',
        masa: '08:40 - 09:40',
        subjek: 'Bahasa Melayu',
      },
      {
        id: 'jc-2',
        hari: 'Khamis',
        masa: '10:40 - 11:40',
        subjek: 'Bahasa Melayu',
      },
    ],
    rpmList: [
      {
        id: 'rpm-4c-1',
        minggu: 'Minggu 1',
        tajuk: 'Asas Membaca & Sebutan Jelas',
        fokus: 'Latihan sebutan & bimbingan berfokus',
        status: 'Selesai',
      },
    ],
  },
  {
    id: 'kelas-6-amanah',
    namaKelas: '6 Amanah',
    tahun: 'Tahun 6',
    subjek: 'Bahasa Melayu',
    jadual: [
      {
        id: 'ja-1',
        hari: 'Rabu',
        masa: '11:00 - 12:00',
        subjek: 'Bahasa Melayu',
      },
      {
        id: 'ja-2',
        hari: 'Jumaat',
        masa: '08:10 - 09:10',
        subjek: 'Bahasa Melayu',
      },
    ],
    rpmList: [
      {
        id: 'rpm-6a-1',
        minggu: 'Minggu 1',
        tajuk: 'Penulisan Karangan Berformat & Tidak Berformat',
        fokus: 'Struktur perenggan, KBAT & semakan rakan sebaya',
        status: 'Draf',
      },
    ],
  },
] as const;

export function KelasMainContainer({
  className = '',
  kelasList = DEFAULT_KELAS_LIST,
  onSelectKelas,
}: KelasMainContainerProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const normalizedQuery = searchTerm.trim().toLowerCase();
  const filteredKelas = normalizedQuery
    ? kelasList.filter(
        (item) =>
          item.namaKelas.toLowerCase().includes(normalizedQuery) ||
          String(item.tahun).toLowerCase().includes(normalizedQuery) ||
          item.subjek.toLowerCase().includes(normalizedQuery),
      )
    : kelasList;

  return (
    <section
      aria-label="Senarai Kelas"
      className={`neu-card w-full overflow-x-auto !ml-0 !mr-0 !px-0 ${className}`.trim()}
    >
      <div className="mb-4 flex flex-col gap-3 px-[1.5rem] sm:flex-row sm:items-center sm:justify-between">
        <h2 className="m-0">Kelas</h2>

        <input
          type="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          aria-label="Cari kelas, tahun atau subjek"
          placeholder="Cari nama kelas, tahun atau subjek..."
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 focus:border-slate-500 focus:outline-none sm:w-64"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 px-[1.5rem]">
        {filteredKelas.length > 0 ? (
          filteredKelas.map((kelas, index) => (
            <KelasCard
              key={kelas.id}
              kelas={kelas}
              colorIndex={index}
              {...(onSelectKelas !== undefined ? { onSelectKelas } : {})}
            />
          ))
        ) : (
          <div className="rounded-lg border border-slate-200 bg-white px-4 py-8 text-center text-sm text-slate-500">
            Tiada kelas sepadan dengan carian.
          </div>
        )}
      </div>
    </section>
  );
}

export default KelasMainContainer;