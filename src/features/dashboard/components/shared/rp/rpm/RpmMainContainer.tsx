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
  rujukan?: string | undefined;
  bt?: string | undefined;
  ba?: string | undefined;
}

export interface RpmWeeklyRow {
  id: string;
  minggu: number;
  tema: string;
  tajukAktiviti: string;
  standardKandungan: string;
  standardPembelajaran: string;
  rujukan: string;
  unit?: RptUnitItem | undefined;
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

const WEEKDAY_ROTATION = ['Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat'] as const;

// 5 distinct fill colors; week 6+ repeats the 5th color (#fef9c3).
const WEEK_FILL_COLORS = [
  '#dcfce7',
  '#dbeafe',
  '#ede9fe',
  '#fce7f3',
  '#fef9c3',
] as const;

const FALLBACK_WEEK_COLOR = '#fef9c3';
const DEFAULT_MAX_WEEK = 40;

function getWeekFillColor(week: number): string {
  const firstColor = WEEK_FILL_COLORS[0] ?? '#dcfce7';
  const fifthColor =
    WEEK_FILL_COLORS[WEEK_FILL_COLORS.length - 1] ?? FALLBACK_WEEK_COLOR;

  if (week <= 1) {
    return firstColor;
  }
  const index = Math.min(week - 1, WEEK_FILL_COLORS.length - 1);
  return WEEK_FILL_COLORS[index] ?? fifthColor;
}

function formatBtBaReference(bt?: unknown, ba?: unknown): string {
  const parts: string[] = [];
  if (typeof bt === 'string' && bt.trim()) {
    parts.push(bt.trim().toUpperCase().startsWith('BT') ? bt.trim() : `BT ${bt.trim()}`);
  }
  if (typeof ba === 'string' && ba.trim()) {
    parts.push(ba.trim().toUpperCase().startsWith('BA') ? ba.trim() : `BA ${ba.trim()}`);
  }
  return parts.length > 0 ? parts.join(' / ') : '';
}

function resolveUnitReference(unit?: RptUnitItem, slot?: RpmScheduleSlot): string {
  const rawUnit = unit as (RptUnitItem & { bt?: unknown; ba?: unknown; rujukan?: unknown }) | undefined;
  const fromFields = formatBtBaReference(
    rawUnit?.bt ?? slot?.bt,
    rawUnit?.ba ?? slot?.ba,
  );
  if (fromFields) {
    return fromFields;
  }
  if (typeof rawUnit?.rujukan === 'string' && rawUnit.rujukan.trim()) {
    return rawUnit.rujukan.trim();
  }
  if (typeof slot?.rujukan === 'string' && slot.rujukan.trim()) {
    return slot.rujukan.trim();
  }
  return '';
}

export function RpmMainContainer({
  className = '',
  slots,
  datasets,
  defaultCohortLabel,
  defaultSubject,
  defaultWeek = 'all',
  defaultClassName,
  onSelectSlot,
}: RpmMainContainerProps) {
  const [searchQuery, setSearchQuery] = useState<string>('');

  const catalog: readonly RptCurriculumDataset[] = useMemo(() => {
    if (datasets && datasets.length > 0) {
      return datasets;
    }
    return loadDefaultRptDatasets();
  }, [datasets]);

  const cohortOptions = useMemo(() => {
    return Array.from(new Set(catalog.map((d) => d.cohortLabel)));
  }, [catalog]);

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
          .filter((d) => !activeCohort || d.cohortLabel === activeCohort)
          .map((d) => d.subject),
      ),
    );
  }, [catalog, activeCohort]);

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
          d.subject === activeSubject &&
          (!activeCohort || d.cohortLabel === activeCohort),
      ) ?? null
    );
  }, [catalog, activeSubject, activeCohort]);

  const maxWeek = useMemo(() => {
    let highest = 0;
    if (activeDataset) {
      for (const item of activeDataset.items) {
        if (item.week > highest) {
          highest = item.week;
        }
      }
    }
    if (slots) {
      for (const s of slots) {
        if (typeof s.minggu === 'number' && s.minggu > highest) {
          highest = s.minggu;
        }
      }
    }
    return Math.max(highest, DEFAULT_MAX_WEEK);
  }, [activeDataset, slots]);

  const weekOptions = useMemo(() => {
    const list: number[] = [];
    for (let w = 1; w <= maxWeek; w += 1) {
      list.push(w);
    }
    return list;
  }, [maxWeek]);

  const [selectedWeek, setSelectedWeek] = useState<number | 'all'>(defaultWeek);

  const activeWeek: number | 'all' =
    selectedWeek === 'all' || weekOptions.includes(selectedWeek)
      ? selectedWeek
      : 'all';

  const allWeeksRows: readonly RpmWeeklyRow[] = useMemo(() => {
    const rows: RpmWeeklyRow[] = [];

    for (let weekNum = 1; weekNum <= maxWeek; weekNum += 1) {
      const weekUnits = (activeDataset?.items ?? []).filter(
        (item) => item.week === weekNum,
      );
      const weekSlots = (slots ?? []).filter((s) => s.minggu === weekNum);

      if (weekUnits.length > 0) {
        weekUnits.forEach((unit, uIdx) => {
          rows.push({
            id: `rpm-w${weekNum}-u${uIdx}`,
            minggu: weekNum,
            tema: unit.theme || '',
            tajukAktiviti: unit.topic || '',
            standardKandungan: unit.contentStandard || '',
            standardPembelajaran: unit.learningStandard || '',
            rujukan: resolveUnitReference(unit),
            unit,
          });
        });
      } else if (weekSlots.length > 0) {
        weekSlots.forEach((slot, sIdx) => {
          rows.push({
            id: slot.id || `rpm-w${weekNum}-s${sIdx}`,
            minggu: weekNum,
            tema: slot.tema || '',
            tajukAktiviti: slot.tajuk || slot.fokus || '',
            standardKandungan: slot.standardKandungan || '',
            standardPembelajaran: slot.standardPembelajaran || '',
            rujukan: resolveUnitReference(undefined, slot),
          });
        });
      } else {
        rows.push({
          id: `rpm-w${weekNum}-empty`,
          minggu: weekNum,
          tema: '',
          tajukAktiviti: '',
          standardKandungan: '',
          standardPembelajaran: '',
          rujukan: '',
        });
      }
    }

    return rows.sort((a, b) => a.minggu - b.minggu);
  }, [activeDataset, slots, maxWeek]);

  const visibleRows = useMemo(() => {
    const normalizedSearch = searchQuery.trim().toLowerCase();
    return allWeeksRows.filter((row) => {
      if (activeWeek !== 'all' && row.minggu !== activeWeek) {
        return false;
      }
      if (!normalizedSearch) {
        return true;
      }
      const haystack = [
        String(row.minggu),
        row.tema,
        row.tajukAktiviti,
        row.standardKandungan,
        row.standardPembelajaran,
        row.rujukan,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedSearch);
    });
  }, [allWeeksRows, activeWeek, searchQuery]);

  const handleRowSelect = (row: RpmWeeklyRow, index: number): void => {
    if (!onSelectSlot) {
      return;
    }
    const slot: RpmScheduleSlot = {
      id: row.id,
      hari: WEEKDAY_ROTATION[index % WEEKDAY_ROTATION.length] ?? 'Isnin',
      kelas: defaultClassName?.trim() || activeCohort || 'Kelas',
      masa: String(row.minggu),
      tajuk: row.tajukAktiviti,
      fokus: row.standardKandungan,
      minggu: row.minggu,
      tema: row.tema,
      standardKandungan: row.standardKandungan,
      standardPembelajaran: row.standardPembelajaran,
      rujukan: row.rujukan,
    };
    onSelectSlot(slot, row.unit);
  };

  return (
    <section
      aria-label="Rancangan Pengajaran Mingguan"
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className={`uni-font-scope -mx-4 flex w-[calc(100%+2rem)] min-w-0 flex-col gap-4 rounded-none border border-[#0000ff] bg-white p-1.5 font-normal sm:mx-auto sm:w-[210mm] sm:max-w-full sm:shrink-0 sm:p-[1.5rem] ${className}`.trim()}
    >
      <div className="flex flex-wrap items-center justify-center gap-2">
        <select
          value={activeCohort}
          onChange={(e) => setSelectedCohort(e.target.value)}
          aria-label="Tahun"
          disabled={cohortOptions.length === 0}
          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-normal text-slate-900 focus:border-slate-500 focus:outline-none disabled:opacity-50"
        >
          {cohortOptions.map((cohort) => (
            <option key={cohort} value={cohort}>
              {cohort}
            </option>
          ))}
        </select>

        <select
          value={activeSubject}
          onChange={(e) => setSelectedSubject(e.target.value)}
          aria-label="Subjek"
          disabled={subjectOptions.length === 0}
          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-normal text-slate-900 focus:border-slate-500 focus:outline-none disabled:opacity-50"
        >
          {subjectOptions.map((subj) => (
            <option key={subj} value={subj}>
              {subj}
            </option>
          ))}
        </select>

        <select
          value={activeWeek === 'all' ? 'all' : String(activeWeek)}
          onChange={(e) =>
            setSelectedWeek(
              e.target.value === 'all' ? 'all' : Number(e.target.value),
            )
          }
          aria-label="Minggu"
          disabled={weekOptions.length === 0}
          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-normal text-slate-900 focus:border-slate-500 focus:outline-none disabled:opacity-50"
        >
          <option value="all">Semua Minggu</option>
          {weekOptions.map((wk) => (
            <option key={wk} value={wk}>
              Minggu {wk}
            </option>
          ))}
        </select>

        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search"
          aria-label="Search"
          className="min-w-40 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-normal text-slate-900 placeholder:text-slate-400 focus:border-slate-500 focus:outline-none sm:max-w-64"
        />
      </div>

      <div className="w-full min-w-0 overflow-x-auto">
        <table className="w-full table-fixed border-collapse border border-slate-300 bg-white text-left font-normal text-slate-900">
          <thead>
            <tr className="bg-slate-100">
              <th className="w-[8%] break-words border border-slate-300 px-1.5 py-1.5 font-normal sm:px-3 sm:py-2">
                Minggu
              </th>
              <th className="w-[15%] break-words border border-slate-300 px-1.5 py-1.5 font-normal sm:px-3 sm:py-2">
                Tema
              </th>
              <th className="w-[20%] break-words border border-slate-300 px-1.5 py-1.5 font-normal sm:px-3 sm:py-2">
                Tajuk / Aktiviti
              </th>
              <th className="w-[22%] break-words border border-slate-300 px-1.5 py-1.5 font-normal sm:px-3 sm:py-2">
                Standard Kandungan
              </th>
              <th className="w-[23%] break-words border border-slate-300 px-1.5 py-1.5 font-normal sm:px-3 sm:py-2">
                Standard Pembelajaran
              </th>
              <th className="w-[12%] break-words border border-slate-300 px-1.5 py-1.5 font-normal sm:px-3 sm:py-2">
                Rujukan
              </th>
            </tr>
          </thead>
          <tbody>
            {visibleRows.length > 0 ? (
              visibleRows.map((row, idx) => {
                const rowFillColor = getWeekFillColor(row.minggu);
                return (
                  <tr
                    key={row.id}
                    tabIndex={onSelectSlot ? 0 : undefined}
                    onClick={() => handleRowSelect(row, idx)}
                    onKeyDown={(e) => {
                      if (!onSelectSlot) {
                        return;
                      }
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleRowSelect(row, idx);
                      }
                    }}
                    style={{ backgroundColor: rowFillColor }}
                    className={`align-top ${
                      onSelectSlot
                        ? 'cursor-pointer hover:brightness-95 focus:brightness-95 focus:outline-none'
                        : ''
                    }`}
                  >
                    <td className="break-words border border-slate-300 px-1.5 py-1.5 font-normal sm:px-3 sm:py-2">
                      {row.minggu}
                    </td>
                    <td className="break-words border border-slate-300 px-1.5 py-1.5 font-normal sm:px-3 sm:py-2">
                      {row.tema}
                    </td>
                    <td className="break-words border border-slate-300 px-1.5 py-1.5 font-normal sm:px-3 sm:py-2">
                      {row.tajukAktiviti}
                    </td>
                    <td className="break-words whitespace-pre-line border border-slate-300 px-1.5 py-1.5 font-normal sm:px-3 sm:py-2">
                      {row.standardKandungan}
                    </td>
                    <td className="break-words whitespace-pre-line border border-slate-300 px-1.5 py-1.5 font-normal sm:px-3 sm:py-2">
                      {row.standardPembelajaran}
                    </td>
                    <td className="break-words border border-slate-300 px-1.5 py-1.5 font-normal sm:px-3 sm:py-2">
                      {row.rujukan}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="break-words border border-slate-300 px-3 py-6 text-center font-normal text-slate-500"
                >
                  Tiada rekod ditemui.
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