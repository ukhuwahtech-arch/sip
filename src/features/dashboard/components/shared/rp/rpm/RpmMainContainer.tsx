// src/features/dashboard/components/shared/rp/rpm/RpmMainContainer.tsx
'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import type {
  RptCurriculumDataset,
  RptUnitItem,
  SchoolLevel,
} from '@/data/curriculum/types';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import { fetchUserKelasList } from '@/lib/supabase/kelasRepository';
import { fetchClassRptItemsFromDb } from '@/lib/supabase/rptSync';

export type RpmStatusValue = 'Progress' | 'Done';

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
  status?: RpmStatusValue | undefined;
  unit?: RptUnitItem | undefined;
}

export type RpmWeekFilter = number | string | undefined;

export interface RpmMainContainerProps {
  className?: string | undefined;
  mingguLabel?: string | undefined;
  slots?: readonly RpmScheduleSlot[] | undefined;
  datasets?: readonly RptCurriculumDataset[] | undefined;
  defaultLevel?: SchoolLevel | undefined;
  defaultCohortLabel?: string | undefined;
  defaultSubject?: string | undefined;
  defaultWeek?: RpmWeekFilter;
  defaultClassName?: string | undefined;
  onSelectSlot?: ((slot: RpmScheduleSlot, unit?: RptUnitItem) => void) | undefined;
}

interface SupabaseRpmDbRow {
  id: string;
  classId: string;
  minggu: number;
  tema: string;
  tajukAktiviti: string;
  standardKandungan: string;
  standardPembelajaran: string;
  rujukan: string;
  status: RpmStatusValue;
}

const WEEKDAY_ROTATION = ['Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat'] as const;

const TAHUN_OPTIONS = [
  'Tahun 1',
  'Tahun 2',
  'Tahun 3',
  'Tahun 4',
  'Tahun 5',
  'Tahun 6',
] as const;

const SUBJECT_OPTIONS = [
  'Bahasa Melayu',
  'Bahasa Inggeris',
  'Matematik',
  'Sejarah',
  'Sains',
] as const;

const WEEK_FILL_COLORS = [
  '#dcfce7',
  '#dbeafe',
  '#ede9fe',
  '#fce7f3',
  '#fef9c3',
] as const;

const FALLBACK_WEEK_COLOR = '#dcfce7';
const DEFAULT_MAX_WEEK = 40;

function getCurrentWeekFromDate(
  date: Date = new Date(),
  maxWeek: number = DEFAULT_MAX_WEEK,
): number {
  const utcDate = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()),
  );
  const dayNum = utcDate.getUTCDay() || 7;
  utcDate.setUTCDate(utcDate.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(utcDate.getUTCFullYear(), 0, 1));
  const isoWeek = Math.ceil(
    ((utcDate.getTime() - yearStart.getTime()) / 86400000 + 1) / 7,
  );
  const clampedMax = Math.max(1, maxWeek);
  return Math.min(Math.max(1, isoWeek), clampedMax);
}

function parseWeekInput(value: RpmWeekFilter): number | undefined {
  if (typeof value === 'number' && Number.isFinite(value) && value >= 1) {
    return Math.floor(value);
  }
  if (typeof value === 'string') {
    const match = value.match(/\d+/);
    if (match) {
      const parsed = Number.parseInt(match[0], 10);
      if (Number.isFinite(parsed) && parsed >= 1) {
        return parsed;
      }
    }
  }
  return undefined;
}

function getWeekFillColor(week: number): string {
  const index =
    (((week - 1) % WEEK_FILL_COLORS.length) + WEEK_FILL_COLORS.length) %
    WEEK_FILL_COLORS.length;
  return WEEK_FILL_COLORS[index] ?? FALLBACK_WEEK_COLOR;
}

function normalizeLabel(value?: string): string {
  return (value ?? '').trim().toLowerCase().replace(/\s+/g, ' ');
}

function normalizeCohortLabel(tahun: number | string | undefined): string {
  if (tahun === undefined || tahun === null) {
    return '';
  }
  const digits = String(tahun).trim().match(/\d+/)?.[0];
  if (!digits) {
    return '';
  }
  const candidate = `Tahun ${digits}`;
  return TAHUN_OPTIONS.includes(candidate as (typeof TAHUN_OPTIONS)[number])
    ? candidate
    : '';
}

function normalizeSubjectValue(subjek: string | undefined): string {
  const raw = (subjek ?? '').trim();
  if (!raw) {
    return '';
  }
  const exact = SUBJECT_OPTIONS.find(
    (s) => normalizeLabel(s) === normalizeLabel(raw),
  );
  if (exact) {
    return exact;
  }
  const lower = normalizeLabel(raw);
  if (lower.includes('melayu') || lower === 'bm') return 'Bahasa Melayu';
  if (lower.includes('inggeris') || lower.includes('english') || lower === 'bi') {
    return 'Bahasa Inggeris';
  }
  if (lower.includes('matematik') || lower.includes('math') || lower === 'mt') {
    return 'Matematik';
  }
  if (lower.includes('sejarah') || lower === 'sj') return 'Sejarah';
  if (lower.includes('sains') || lower.includes('science') || lower === 'sn') {
    return 'Sains';
  }
  return '';
}

function resolveDbRpmReference(item: unknown): string {
  if (!item || typeof item !== 'object') {
    return '';
  }
  const rec = item as { rujukan?: unknown };
  return typeof rec.rujukan === 'string' ? rec.rujukan : '';
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function renderHighlightedText(text: string | number, query: string): React.ReactNode {
  const content = String(text);
  const trimmed = query.trim();
  if (!trimmed || !content) {
    return content;
  }

  const regex = new RegExp(`(${escapeRegExp(trimmed)})`, 'gi');
  const parts = content.split(regex);
  if (parts.length === 1) {
    return content;
  }

  const lowerQuery = trimmed.toLowerCase();
  return parts.map((part, idx) =>
    part.toLowerCase() === lowerQuery ? (
      <span key={`${part}-${idx}`} className="font-medium text-emerald-600">
        {part}
      </span>
    ) : (
      <React.Fragment key={`${part}-${idx}`}>{part}</React.Fragment>
    ),
  );
}

function DropdownTriangle() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none select-none text-[10px] leading-none text-slate-600 sm:text-xs"
    >
      ▼
    </span>
  );
}

export function RpmMainContainer({
  className = '',
  slots,
  defaultCohortLabel,
  defaultSubject,
  defaultWeek,
  defaultClassName,
  onSelectSlot,
}: RpmMainContainerProps) {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [dbRpmRows, setDbRpmRows] = useState<SupabaseRpmDbRow[]>([]);
  const [matchedClassIds, setMatchedClassIds] = useState<string[]>([]);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const [selectedTahun, setSelectedTahun] = useState<string>(() =>
    normalizeCohortLabel(defaultCohortLabel),
  );

  const [selectedSubject, setSelectedSubject] = useState<string>(() =>
    normalizeSubjectValue(defaultSubject),
  );

  const activeTahun = TAHUN_OPTIONS.includes(
    selectedTahun as (typeof TAHUN_OPTIONS)[number],
  )
    ? selectedTahun
    : '';

  const activeSubject = SUBJECT_OPTIONS.includes(
    selectedSubject as (typeof SUBJECT_OPTIONS)[number],
  )
    ? selectedSubject
    : '';

  useEffect(() => {
    let active = true;
    async function loadRpmFromSupabase(): Promise<void> {
      try {
        const supabase = getSupabaseBrowserClient();
        const { data, error } = await supabase.auth.getUser();
        if (error || !data.user) {
          if (active) {
            setDbRpmRows([]);
            setMatchedClassIds([]);
          }
          return;
        }

        const kelasRows = await fetchUserKelasList(data.user.id);
        if (!active) {
          return;
        }

        const filteredKelas = kelasRows.filter((k) => {
          const cohortOk =
            !activeTahun || normalizeCohortLabel(k.tahun) === activeTahun;
          const subjectOk =
            !activeSubject ||
            normalizeSubjectValue(k.subjek) === activeSubject;
          return cohortOk && subjectOk;
        });

        const targetKelas =
          filteredKelas.length > 0 ? filteredKelas : kelasRows;
        const ids = targetKelas.map((k) => k.id);
        setMatchedClassIds(ids);

        if (ids.length === 0) {
          setDbRpmRows([]);
          return;
        }

        const nestedRows = await Promise.all(
          ids.map(async (kelasId) => {
            const items = await fetchClassRptItemsFromDb(kelasId);
            return items.map((item, idx) => ({
              id: item.id || `db-${kelasId}-w${item.week}-${idx}`,
              classId: kelasId,
              minggu: item.week,
              tema: item.theme ?? '',
              tajukAktiviti: item.topic ?? '',
              standardKandungan: item.contentStandard ?? '',
              standardPembelajaran: item.learningStandard ?? '',
              rujukan: resolveDbRpmReference(item),
              status: item.status === 'Done' ? ('Done' as const) : ('Progress' as const),
            }));
          }),
        );

        if (active) {
          setDbRpmRows(nestedRows.flat());
        }
      } catch {
        if (active) {
          setDbRpmRows([]);
          setMatchedClassIds([]);
        }
      }
    }

    void loadRpmFromSupabase();
    return () => {
      active = false;
    };
  }, [activeTahun, activeSubject]);

  const maxWeek = useMemo(() => {
    let highest = 0;
    for (const r of dbRpmRows) {
      if (r.minggu > highest) {
        highest = r.minggu;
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
  }, [dbRpmRows, slots]);

  const weekOptions = useMemo(() => {
    const list: number[] = [];
    for (let w = 1; w <= maxWeek; w += 1) {
      list.push(w);
    }
    return list;
  }, [maxWeek]);

  const initialWeek: number = useMemo(() => {
    const parsedDefault = parseWeekInput(defaultWeek);
    if (parsedDefault !== undefined) {
      return parsedDefault;
    }
    return getCurrentWeekFromDate(new Date(), maxWeek);
  }, [defaultWeek, maxWeek]);

  const [selectedWeek, setSelectedWeek] = useState<number>(initialWeek);

  const activeWeek: number = weekOptions.includes(selectedWeek)
    ? selectedWeek
    : (weekOptions[0] ?? 1);

  const currentWeekRows: readonly RpmWeeklyRow[] = useMemo(() => {
    const weekDbRows = dbRpmRows.filter((row) => row.minggu === activeWeek);
    if (weekDbRows.length > 0) {
      return weekDbRows.map((row) => ({
        id: row.id,
        minggu: row.minggu,
        tema: row.tema,
        tajukAktiviti: row.tajukAktiviti,
        standardKandungan: row.standardKandungan,
        standardPembelajaran: row.standardPembelajaran,
        rujukan: row.rujukan,
        status: row.status,
      }));
    }

    const weekSlots = (slots ?? []).filter(
      (s) =>
        s.minggu === activeWeek &&
        (matchedClassIds.length === 0 || matchedClassIds.includes(s.id)),
    );
    if (weekSlots.length > 0) {
      return weekSlots.map((slot, sIdx) => ({
        id: slot.id || `rpm-w${activeWeek}-s${sIdx}`,
        minggu: activeWeek,
        tema: slot.tema || '',
        tajukAktiviti: slot.tajuk || slot.fokus || '',
        standardKandungan: slot.standardKandungan || '',
        standardPembelajaran: slot.standardPembelajaran || '',
        rujukan: slot.rujukan || '',
        status: 'Progress' as const,
      }));
    }

    return [];
  }, [dbRpmRows, slots, activeWeek, matchedClassIds]);

  const visibleRows = useMemo(() => {
    const normalizedSearch = searchQuery.trim().toLowerCase();
    if (!normalizedSearch) {
      return currentWeekRows;
    }

    return currentWeekRows.filter((row) => {
      const displayedText = [
        String(row.minggu),
        row.tema,
        row.tajukAktiviti,
        row.standardKandungan,
        row.standardPembelajaran,
        row.rujukan,
        row.status ?? 'Progress',
      ]
        .join(' ')
        .toLowerCase();
      return displayedText.includes(normalizedSearch);
    });
  }, [currentWeekRows, searchQuery]);

  const handleRowSelect = (row: RpmWeeklyRow, index: number): void => {
    if (!onSelectSlot) {
      return;
    }
    const slot: RpmScheduleSlot = {
      id: row.id,
      hari: WEEKDAY_ROTATION[index % WEEKDAY_ROTATION.length] ?? 'Isnin',
      kelas: defaultClassName?.trim() || activeTahun || 'Kelas',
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

  const isSearchEmpty = searchQuery.length === 0;

  return (
    <section
      aria-label="Rancangan Pengajaran Mingguan"
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className={`uni-font-scope neu-card -mx-4 flex w-[calc(100%+2rem)] min-w-0 flex-col gap-4 rounded-[var(--neu-border-radius-lg)] p-1.5 font-normal sm:mx-auto sm:w-[210mm] sm:max-w-full sm:shrink-0 sm:p-[1.5rem] ${className}`.trim()}
    >
      <div className="flex w-full min-w-0 flex-nowrap items-center justify-between gap-1.5 overflow-x-auto sm:gap-2">
        <div className="neu-flat relative inline-flex min-w-0 shrink-0 items-center rounded-[var(--neu-border-radius-md)] border border-slate-300/80">
          <select
            value={activeTahun}
            onChange={(e) => setSelectedTahun(e.target.value)}
            aria-label="Tahun"
            className="min-w-0 cursor-pointer appearance-none bg-transparent py-1 pl-1.5 pr-5 font-normal text-slate-900 focus:outline-none sm:py-1.5 sm:pl-3 sm:pr-7"
          >
            <option value="">Pilih Tahun</option>
            {TAHUN_OPTIONS.map((thn) => (
              <option key={thn} value={thn}>
                {thn}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-1.5 flex items-center sm:right-2">
            <DropdownTriangle />
          </span>
        </div>

        <div className="neu-flat relative inline-flex min-w-0 shrink-0 items-center rounded-[var(--neu-border-radius-md)] border border-slate-300/80">
          <select
            value={activeSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            aria-label="Subjek"
            className="min-w-0 cursor-pointer appearance-none bg-transparent py-1 pl-1.5 pr-5 font-normal text-slate-900 focus:outline-none sm:py-1.5 sm:pl-3 sm:pr-7"
          >
            <option value="">Pilih Subjek</option>
            {SUBJECT_OPTIONS.map((subj) => (
              <option key={subj} value={subj}>
                {subj}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-1.5 flex items-center sm:right-2">
            <DropdownTriangle />
          </span>
        </div>

        <div className="neu-flat relative inline-flex min-w-0 shrink-0 items-center rounded-[var(--neu-border-radius-md)] border border-slate-300/80">
          <select
            value={String(activeWeek)}
            onChange={(e) => setSelectedWeek(Number(e.target.value))}
            aria-label="Minggu"
            disabled={weekOptions.length === 0}
            className="min-w-0 cursor-pointer appearance-none bg-transparent py-1 pl-1.5 pr-5 font-normal text-slate-900 focus:outline-none disabled:opacity-50 sm:py-1.5 sm:pl-3 sm:pr-7"
          >
            {weekOptions.map((wk) => (
              <option key={wk} value={wk}>
                Minggu {wk}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-1.5 flex items-center sm:right-2">
            <DropdownTriangle />
          </span>
        </div>

        <div className="neu-flat relative flex min-w-20 flex-1 items-center rounded-[var(--neu-border-radius-md)] border border-slate-300/80 px-2 py-1 sm:max-w-64 sm:px-3 sm:py-1.5">
          {isSearchEmpty ? (
            <img
              src="/icons/search.svg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none mr-1.5 h-3.5 w-3.5 shrink-0 opacity-60 sm:h-4 sm:w-4"
            />
          ) : null}
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search"
            aria-label="Search"
            className="pointer-events-auto w-full min-w-0 bg-transparent font-normal text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          {!isSearchEmpty ? (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                searchInputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="ml-1 shrink-0 cursor-pointer text-xs leading-none text-slate-500 hover:text-slate-800 focus:outline-none sm:text-sm"
            >
              ×
            </button>
          ) : null}
        </div>
      </div>

      <div className="neu-deboss w-full min-w-0 overflow-hidden rounded-[var(--neu-border-radius-lg)] p-1.5 sm:p-2">
        <table className="max-sm:uni-font-tiny w-full table-fixed overflow-hidden rounded-[var(--neu-border-radius-md)] border-collapse border border-slate-300 bg-white text-left font-normal text-slate-900">
          <thead>
            <tr className="bg-slate-100">
              <th className="w-[8%] break-words border border-slate-300 px-1.5 py-1.5 text-center font-normal sm:px-3 sm:py-2">
                M
              </th>
              <th className="w-[15%] break-words border border-slate-300 px-1.5 py-1.5 font-normal sm:px-3 sm:py-2">
                Tema
              </th>
              <th className="w-[18%] break-words border border-slate-300 px-1.5 py-1.5 font-normal sm:px-3 sm:py-2">
                Tajuk / Aktiviti
              </th>
              <th className="w-[20%] break-words border border-slate-300 px-1.5 py-1.5 font-normal sm:px-3 sm:py-2">
                Standard Kandungan
              </th>
              <th className="w-[20%] break-words border border-slate-300 px-1.5 py-1.5 font-normal sm:px-3 sm:py-2">
                Standard Pembelajaran
              </th>
              <th className="w-[10%] break-words border border-slate-300 px-1.5 py-1.5 font-normal sm:px-3 sm:py-2">
                Rujukan
              </th>
              <th className="w-[9%] break-words border border-slate-300 px-1.5 py-1.5 text-center font-normal sm:px-2 sm:py-2">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {visibleRows.length > 0 ? (
              visibleRows.map((row, idx) => {
                const rowFillColor = getWeekFillColor(row.minggu);
                const isDone = row.status === 'Done';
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
                    <td className="break-words border border-slate-300 px-1.5 py-1.5 text-center font-normal sm:px-3 sm:py-2">
                      {renderHighlightedText(row.minggu, searchQuery)}
                    </td>
                    <td className="break-words border border-slate-300 px-1.5 py-1.5 font-normal sm:px-3 sm:py-2">
                      {renderHighlightedText(row.tema, searchQuery)}
                    </td>
                    <td className="break-words border border-slate-300 px-1.5 py-1.5 font-normal sm:px-3 sm:py-2">
                      {renderHighlightedText(row.tajukAktiviti, searchQuery)}
                    </td>
                    <td className="break-words whitespace-pre-line border border-slate-300 px-1.5 py-1.5 font-normal sm:px-3 sm:py-2">
                      {renderHighlightedText(row.standardKandungan, searchQuery)}
                    </td>
                    <td className="break-words whitespace-pre-line border border-slate-300 px-1.5 py-1.5 font-normal sm:px-3 sm:py-2">
                      {renderHighlightedText(row.standardPembelajaran, searchQuery)}
                    </td>
                    <td className="break-words border border-slate-300 px-1.5 py-1.5 font-normal sm:px-3 sm:py-2">
                      {renderHighlightedText(row.rujukan, searchQuery)}
                    </td>
                    <td className="break-words border border-slate-300 px-1 py-1.5 text-center font-normal sm:px-2 sm:py-2">
                      <span
                        className={`inline-block rounded-full border px-2 py-0.5 text-[11px] font-medium sm:text-xs ${
                          isDone
                            ? 'border-emerald-700/30 bg-emerald-600 text-white'
                            : 'border-amber-700/30 bg-amber-100 text-amber-900'
                        }`}
                      >
                        {isDone ? 'Done' : 'Progress'}
                      </span>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan={7}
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