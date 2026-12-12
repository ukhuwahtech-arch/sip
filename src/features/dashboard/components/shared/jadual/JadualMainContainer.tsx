// src/features/dashboard/components/shared/jadual/JadualMainContainer.tsx
'use client';

import React, { useMemo, useState } from 'react';
import { type KelasCardData } from '../kelas/KelasCard';
import { JadualCard } from './JadualCard';
import { JadualKeseluruhan } from './JadualKeseluruhan';

export interface JadualMainContainerProps {
  className?: string | undefined;
  kelasList?: readonly KelasCardData[] | undefined;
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
    muridList: [
      {
        id: 'm-5b-1',
        nama: 'Aisyah Humaira Binti Ahmad',
        markah: 88,
        tahapPenguasaan: 'TP 4',
      },
      {
        id: 'm-5b-2',
        nama: 'Muhammad Danish Hakim',
        markah: 72,
        tahapPenguasaan: 'TP 3',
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
    muridList: [
      {
        id: 'm-4c-1',
        nama: 'Nurul Iman Sofea',
        markah: 61,
        tahapPenguasaan: 'TP 2',
      },
    ],
  },
] as const;

export function JadualMainContainer({
  className = '',
  kelasList = DEFAULT_KELAS_LIST,
}: JadualMainContainerProps) {
  const [selectedKelasId, setSelectedKelasId] = useState<string | null>(
    kelasList[0]?.id ?? null,
  );

  const selectedKelas = useMemo(() => {
    if (!selectedKelasId) {
      return null;
    }
    return kelasList.find((item) => item.id === selectedKelasId) ?? null;
  }, [kelasList, selectedKelasId]);

  const selectedIndex = useMemo(() => {
    if (!selectedKelasId) {
      return 0;
    }
    const idx = kelasList.findIndex((item) => item.id === selectedKelasId);
    return idx >= 0 ? idx : 0;
  }, [kelasList, selectedKelasId]);

  return (
    <section
      aria-label="Jadual Utama"
      className={`neu-card w-full overflow-x-auto !ml-0 !mr-0 !px-0 ${className}`.trim()}
    >
      <div className="mb-4 px-[1.5rem]">
        <h2 className="m-0">Jadual</h2>
      </div>

      <div className="space-y-6 px-[1.5rem]">
        <JadualCard
          kelasList={kelasList}
          selectedKelasId={selectedKelasId}
          onSelectKelas={(kelas) => setSelectedKelasId(kelas.id)}
        />

        <JadualKeseluruhan
          selectedKelas={selectedKelas}
          colorIndex={selectedIndex}
        />
      </div>
    </section>
  );
}

export default JadualMainContainer;