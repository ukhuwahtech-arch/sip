// src/features/dashboard/components/shared/rp/rpm/RpmMainContainer.tsx
'use client';

import React, { useMemo, useState } from 'react';
import { loadDefaultRptDatasets } from '@/data/curriculum/seedLoader';
import type {
  RptCurriculumDataset,
  RptUnitItem,
  SchoolLevel,
} from '@/data/curriculum/types';

export interface RpmScheduleSlot {
  id: string;
  hari: string;
  kelas: string;
  masa: string;
  tajuk: string;
  fokus: string;
  minggu?: number | undefined;
  tema?: string | undefined;
  standardKandungan?: string | undefined;
  standardPembelajaran?: string | undefined;
}

export interface RpmMainContainerProps {
  className?: string | undefined;
  mingguLabel?: string | undefined;
  slots?: readonly RpmScheduleSlot[] | undefined;
  datasets?: readonly RptCurriculumDataset[] | undefined;
  defaultLevel?: SchoolLevel | undefined;
  defaultCohortLabel?: string | undefined;
  defaultSubject?: string | undefined;
  defaultWeek?: number | 'all' | undefined;
  defaultClassName?: string | undefined;
  onSelectSlot?: ((slot: RpmScheduleSlot, unit?: RptUnitItem) => void) | undefined;
}

const HARI_OPTIONS = ['Semua', 'Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat'] as const;
const WEEKDAY_ROTATION = ['Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat'] as const;

function mapUnitsToWeeklySlots(
  items: readonly RptUnitItem[],
  cohortLabel: string,
): RpmScheduleSlot[] {
  return items.map((item, idx) => {
    const hari = WEEKDAY_ROTATION[idx % WEEKDAY_ROTATION.length] ?? 'Isnin';
    return {
      id: `rpm-w${item.week}-${idx}`,
      hari,
      kelas: cohortLabel || 'Kelas',
      masa: `Minggu ${item.week}`,
      tajuk: item.topic,
      fokus: `${item.theme} — ${item.contentStandard}`,
      minggu: item.week,
      tema: item.theme,
      standardKandungan: item.contentStandard,
      standardPembelajaran: item.learningStandard,
    };
  });
}

export function RpmMainContainer({
  className = '',
  mingguLabel,
  slots,
  datasets,
  defaultLevel,
  defaultCohortLabel,
  defaultSubject,
  defaultWeek = 'all',
  defaultClassName,
  onSelectSlot,
}: RpmMainContainerProps) {
  const [selectedHari, setSelectedHari] = useState<string>('Semua');

  const catalog: readonly RptCurriculumDataset[] = useMemo(() => {
    if (datasets && datasets.length > 0) {
      return datasets;
    }
    return loadDefaultRptDatasets();
  }, [datasets]);

  const [selectedLevel, setSelectedLevel] = useState<SchoolLevel>(
    () => defaultLevel ?? catalog[0]?.level ?? 'sekolah-rendah',
  );

  const activeLevel: SchoolLevel = catalog.some((d) => d.level === selectedLevel)
    ? selectedLevel
    : (catalog[0]?.level ?? 'sekolah-rendah');

  const cohortOptions = useMemo(() => {
    return Array.from(
      new Set(
        catalog
          .filter((d) => d.level === activeLevel)
          .map((d) => d.cohortLabel),
      ),
    );
  }, [catalog, activeLevel]);

  const [selectedCohort, setSelectedCohort] = useState<string>(
    () => defaultCohortLabel ?? '',
  );

  const activeCohort = cohortOptions.includes(selectedCohort)
    ? selectedCohort
    : (cohortOptions[0] ?? '');

  const subjectOptions = useMemo(() => {
    return Array.from(
      new Set(
        catalog
          .filter(
            (d) =>
              d.level === activeLevel &&
              (!activeCohort || d.cohortLabel === activeCohort),
          )
          .map((d) => d.subject),
      ),
    );
  }, [catalog, activeLevel, activeCohort]);

  const [selectedSubject, setSelectedSubject] = useState<string>(
    () => defaultSubject ?? '',
  );

  const activeSubject = subjectOptions.includes(selectedSubject)
    ? selectedSubject
    : (subjectOptions[0] ?? '');

  const activeDataset = useMemo(() => {
    return (
      catalog.find(
        (d) =>
          d.level === activeLevel &&
          d.subject === activeSubject &&
          (!activeCohort || d.cohortLabel === activeCohort),
      ) ?? null
    );
  }, [catalog, activeLevel, activeSubject, activeCohort]);

  const weekOptions = useMemo(() => {
    if (!activeDataset) {
      return [] as number[];
    }
    return Array.from(new Set(activeDataset.items.map((item) => item.week))).sort(
      (a, b) => a - b,
    );
  }, [activeDataset]);

  const [selectedWeek, setSelectedWeek] = useState<number | 'all'>(defaultWeek);

  const activeWeek: number | 'all' =
    selectedWeek === 'all' || weekOptions.includes(selectedWeek)
      ? selectedWeek
      : (weekOptions[0] ?? 'all');

  const baseSlots: readonly RpmScheduleSlot[] = useMemo(() => {
    if (slots && slots.length > 0) {
      return slots;
    }
    if (!activeDataset) {
      return [];
    }
    const filteredUnits =
      activeWeek === 'all'
        ? activeDataset.items
        : activeDataset.items.filter((item) => item.week === activeWeek);

    const cohortText = defaultClassName?.trim() || activeDataset.cohortLabel;
    return mapUnitsToWeeklySlots(filteredUnits, cohortText);
  }, [slots, activeDataset, activeWeek, defaultClassName]);

  const visibleSlots =
    selectedHari === 'Semua'
      ? baseSlots
      : baseSlots.filter((slot) => slot.hari === selectedHari);

  const resolvedWeekHeading =
    mingguLabel ??
    (activeWeek === 'all' ? 'Semua Minggu' : `Minggu ${activeWeek}`);

  const handleSlotSelect = (slot: RpmScheduleSlot): void => {
    if (!onSelectSlot) {
      return;
    }
    const matchedUnit = activeDataset?.items.find(
      (u) => u.week === slot.minggu && u.topic === slot.tajuk,
    );
    onSelectSlot(slot, matchedUnit);
  };

  return (
    <section
      aria-label={`Rancangan Pengajaran Mingguan — ${resolvedWeekHeading}`}
      className={`w-full space-y-4 ${className}`.trim()}
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h3 className="text-base font-medium text-slate-900">
            Rancangan Pengajaran Mingguan ({resolvedWeekHeading})
          </h3>
          <p className="text-xs text-slate-600">
            Pilih peringkat, kohort, subjek, minggu dan hari untuk paparan jadual PdPc.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
          <label className="flex items-center gap-2 text-xs text-slate-700">
            <span className="font-medium">Peringkat</span>
            <select
              value={activeLevel}
              onChange={(e) => setSelectedLevel(e.target.value as SchoolLevel)}
              aria-label="Pilih Peringkat"
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-900 focus:border-slate-500 focus:outline-none"
            >
              <option value="sekolah-rendah">Sekolah Rendah</option>
              <option value="sekolah-menengah">Sekolah Menengah</option>
            </select>
          </label>

          <label className="flex items-center gap-2 text-xs text-slate-700">
            <span className="font-medium">Kohort</span>
            <select
              value={activeCohort}
              onChange={(e) => setSelectedCohort(e.target.value)}
              aria-label="Pilih Kohort"
              disabled={cohortOptions.length === 0}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-900 focus:border-slate-500 focus:outline-none disabled:opacity-50"
            >
              {cohortOptions.map((cohort) => (
                <option key={cohort} value={cohort}>
                  {cohort}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-2 text-xs text-slate-700">
            <span className="font-medium">Subjek</span>
            <select
              value={activeSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              aria-label="Pilih Subjek"
              disabled={subjectOptions.length === 0}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-900 focus:border-slate-500 focus:outline-none disabled:opacity-50"
            >
              {subjectOptions.map((subj) => (
                <option key={subj} value={subj}>
                  {subj}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-2 text-xs text-slate-700">
            <span className="font-medium">Minggu</span>
            <select
              value={activeWeek === 'all' ? 'all' : String(activeWeek)}
              onChange={(e) =>
                setSelectedWeek(
                  e.target.value === 'all' ? 'all' : Number(e.target.value),
                )
              }
              aria-label="Pilih Minggu"
              disabled={weekOptions.length === 0}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-900 focus:border-slate-500 focus:outline-none disabled:opacity-50"
            >
              <option value="all">Semua Minggu</option>
              {weekOptions.map((wk) => (
                <option key={wk} value={wk}>
                  Minggu {wk}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-2 text-xs text-slate-700">
            <span className="font-medium">Hari</span>
            <select
              value={selectedHari}
              onChange={(e) => setSelectedHari(e.target.value)}
              aria-label="Tapis mengikut hari"
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-900 focus:border-slate-500 focus:outline-none"
            >
              {HARI_OPTIONS.map((day) => (
                <option key={day} value={day}>
                  {day}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="w-full border-collapse border border-slate-300 bg-white text-left text-sm text-slate-900">
          <thead>
            <tr className="bg-slate-100">
              <th className="w-28 border border-slate-300 px-3 py-2 font-medium">
                Hari
              </th>
              <th className="w-32 border border-slate-300 px-3 py-2 font-medium">
                Kelas
              </th>
              <th className="w-36 border border-slate-300 px-3 py-2 font-medium">
                Masa / Minggu
              </th>
              <th className="border border-slate-300 px-3 py-2 font-medium">
                Tajuk / Aktiviti Utama
              </th>
              <th className="border border-slate-300 px-3 py-2 font-medium">
                Fokus PdPc
              </th>
            </tr>
          </thead>
          <tbody>
            {visibleSlots.length > 0 ? (
              visibleSlots.map((slot) => (
                <tr
                  key={slot.id}
                  tabIndex={onSelectSlot ? 0 : undefined}
                  onClick={() => handleSlotSelect(slot)}
                  onKeyDown={(e) => {
                    if (!onSelectSlot) {
                      return;
                    }
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSlotSelect(slot);
                    }
                  }}
                  className={`align-top ${
                    onSelectSlot
                      ? 'cursor-pointer hover:bg-slate-50 focus:bg-slate-50 focus:outline-none'
                      : ''
                  }`}
                >
                  <td className="border border-slate-300 px-3 py-2 font-medium">
                    {slot.hari}
                  </td>
                  <td className="border border-slate-300 px-3 py-2">
                    {slot.kelas}
                  </td>
                  <td className="border border-slate-300 px-3 py-2">
                    {slot.masa}
                  </td>
                  <td className="border border-slate-300 px-3 py-2">
                    {slot.tajuk}
                  </td>
                  <td className="border border-slate-300 px-3 py-2 whitespace-pre-line">
                    {slot.fokus}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={5}
                  className="border border-slate-300 px-3 py-6 text-center text-sm text-slate-500"
                >
                  Tiada slot pengajaran pada hari {selectedHari}
                  {activeWeek !== 'all' ? ` (Minggu ${activeWeek})` : ''}.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default RpmMainContainer;