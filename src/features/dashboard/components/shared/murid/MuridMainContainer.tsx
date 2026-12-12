// src/features/dashboard/components/shared/murid/MuridMainContainer.tsx
'use client';

import React, { useMemo, useState } from 'react';
import {
  MuridCard,
  type MuridClassCardData,
  type MuridStudentItem,
} from './MuridCard';

export interface MuridMainContainerProps {
  className?: string | undefined;
  kelasMuridList?: readonly MuridClassCardData[] | undefined;
  onSelectMurid?:
    | ((student: MuridStudentItem, kelasMurid: MuridClassCardData) => void)
    | undefined;
}

const DEFAULT_KELAS_MURID_LIST: readonly MuridClassCardData[] = [
  {
    id: 'murid-kelas-5-bestari',
    namaKelas: '5 Bestari',
    subjek: 'Bahasa Melayu',
    muridList: [
      {
        id: 'm-5b-1',
        nama: 'Aisyah Humaira Binti Ahmad',
        markah: 88,
        noKadPengenalanOrId: 'M-5B-001',
        tahapPenguasaan: 'TP 4',
        catatan: 'Aktif dalam perbincangan kumpulan PAK-21.',
        status: 'Cemerlang',
      },
      {
        id: 'm-5b-2',
        nama: 'Muhammad Danish Hakim',
        markah: 72,
        noKadPengenalanOrId: 'M-5B-002',
        tahapPenguasaan: 'TP 3',
        catatan: 'Perlukan latihan tambahan kemahiran penulisan.',
        status: 'Aktif',
      },
      {
        id: 'm-5b-3',
        nama: 'Farah Nadia Binti Kamal',
        markah: 82,
        noKadPengenalanOrId: 'M-5B-003',
        tahapPenguasaan: 'TP 4',
        catatan: 'Konsisten menyiapkan tugasan mingguan.',
        status: 'Aktif',
      },
    ],
  },
  {
    id: 'murid-kelas-4-cemerlang',
    namaKelas: '4 Cemerlang',
    subjek: 'Bahasa Melayu',
    muridList: [
      {
        id: 'm-4c-1',
        nama: 'Nurul Iman Sofea',
        markah: 61,
        noKadPengenalanOrId: 'M-4C-001',
        tahapPenguasaan: 'TP 2',
        catatan: 'Bimbingan bacaan berfokus setiap sesi PdPc.',
        status: 'Bimbingan',
      },
      {
        id: 'm-4c-2',
        nama: 'Harith Iskandar Bin Zul',
        markah: 76,
        noKadPengenalanOrId: 'M-4C-002',
        tahapPenguasaan: 'TP 3',
        catatan: 'Baik dalam pemahaman petikan pendek.',
        status: 'Aktif',
      },
    ],
  },
  {
    id: 'murid-kelas-6-amanah',
    namaKelas: '6 Amanah',
    subjek: 'Bahasa Melayu',
    muridList: [
      {
        id: 'm-6a-1',
        nama: 'Adam Mikhail Bin Razak',
        markah: 92,
        noKadPengenalanOrId: 'M-6A-001',
        tahapPenguasaan: 'TP 5',
        catatan: 'Menunjukkan prestasi konsisten dalam pentaksiran.',
        status: 'Cemerlang',
      },
      {
        id: 'm-6a-2',
        nama: 'Siti Nurhaliza Binti Roslan',
        markah: 85,
        noKadPengenalanOrId: 'M-6A-002',
        tahapPenguasaan: 'TP 4',
        catatan: 'Penulisan karangan tersusun dan kemas.',
        status: 'Cemerlang',
      },
    ],
  },
] as const;

export function MuridMainContainer({
  className = '',
  kelasMuridList = DEFAULT_KELAS_MURID_LIST,
  onSelectMurid,
}: MuridMainContainerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedKelas, setSelectedKelas] = useState<string>('Semua');

  const kelasOptions = useMemo(() => {
    const names = Array.from(new Set(kelasMuridList.map((item) => item.namaKelas)));
    return ['Semua', ...names];
  }, [kelasMuridList]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredClassCards = kelasMuridList
    .filter((classItem) =>
      selectedKelas === 'Semua' ? true : classItem.namaKelas === selectedKelas,
    )
    .map((classItem) => {
      if (!normalizedQuery) {
        return classItem;
      }

      const classMatches =
        classItem.namaKelas.toLowerCase().includes(normalizedQuery) ||
        classItem.subjek.toLowerCase().includes(normalizedQuery);

      if (classMatches) {
        return classItem;
      }

      const matchingStudents = classItem.muridList.filter(
        (student) =>
          student.nama.toLowerCase().includes(normalizedQuery) ||
          (student.tahapPenguasaan?.toLowerCase().includes(normalizedQuery) ?? false) ||
          (student.noKadPengenalanOrId?.toLowerCase().includes(normalizedQuery) ?? false) ||
          String(student.markah ?? '').toLowerCase().includes(normalizedQuery),
      );

      return {
        ...classItem,
        muridList: matchingStudents,
      };
    })
    .filter((classItem) => {
      if (!normalizedQuery) {
        return true;
      }
      return (
        classItem.namaKelas.toLowerCase().includes(normalizedQuery) ||
        classItem.subjek.toLowerCase().includes(normalizedQuery) ||
        classItem.muridList.length > 0
      );
    });

  const totalAllStudents = useMemo(
    () =>
      filteredClassCards.reduce((sum, item) => sum + item.muridList.length, 0),
    [filteredClassCards],
  );

  return (
    <section
      aria-label="Senarai Murid Mengikut Kelas"
      className={`neu-card w-full overflow-x-auto !ml-0 !mr-0 !px-0 ${className}`.trim()}
    >
      <div className="mb-4 flex flex-col gap-3 px-[1.5rem] sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="m-0">Murid</h2>
          <p className="m-0 text-xs text-slate-500">
            {filteredClassCards.length} kelas • {totalAllStudents} jumlah murid
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <select
            value={selectedKelas}
            onChange={(e) => setSelectedKelas(e.target.value)}
            aria-label="Tapis kelas"
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 focus:border-slate-500 focus:outline-none"
          >
            {kelasOptions.map((kelasName) => (
              <option key={kelasName} value={kelasName}>
                {kelasName === 'Semua' ? 'Semua Kelas' : kelasName}
              </option>
            ))}
          </select>

          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Cari kelas, subjek atau murid"
            placeholder="Cari kelas, subjek atau murid..."
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 focus:border-slate-500 focus:outline-none sm:w-60"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 px-[1.5rem]">
        {filteredClassCards.length > 0 ? (
          filteredClassCards.map((kelasMurid, index) => (
            <MuridCard
              key={kelasMurid.id}
              kelasMurid={kelasMurid}
              colorIndex={index}
              {...(onSelectMurid !== undefined ? { onSelectMurid } : {})}
            />
          ))
        ) : (
          <div className="rounded-lg border border-slate-200 bg-white px-4 py-8 text-center text-sm text-slate-500">
            Tiada kelas atau murid sepadan dengan carian.
          </div>
        )}
      </div>
    </section>
  );
}

export default MuridMainContainer;