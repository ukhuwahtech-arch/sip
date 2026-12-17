// src/features/dashboard/components/shared/rp/rpt/RptMainContainer.tsx
'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { loadDefaultRptDatasets } from '@/data/curriculum/seedLoader';
import type {
  RptCurriculumDataset,
  RptUnitItem,
  SchoolLevel,
} from '@/data/curriculum/types';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import { updateJadualRpmStatus } from '@/lib/supabase/jadualRepository';
import { fetchUserKelasList } from '@/lib/supabase/kelasRepository';
import {
  fetchClassRptItemsFromDb,
  updateClassRptRowStatusInDb,
} from '@/lib/supabase/rptSync';

export type RptRowStatus = 'Progress' | 'Done';

export type RptContainerUnitItem = RptUnitItem & {
  id?: string | undefined;
  status?: RptRowStatus | undefined;
};

export interface RptClassOption {
  id: string;
  namaKelas: string;
  tahun: number | string;
  subjek: string;
}

export interface RptMainContainerProps {
  className?: string | undefined;
  title?: string | undefined;
  datasets?: readonly RptCurriculumDataset[] | undefined;
  classes?: readonly RptClassOption[] | undefined;
  defaultLevel?: SchoolLevel | undefined;
  defaultSubject?: string | undefined;
  defaultCohortLabel?: string | undefined;
  defaultClassId?: string | undefined;
  onSelectClass?: ((kelas: RptClassOption | null) => void) | undefined;
  onSelectUnit?:
    | ((item: RptContainerUnitItem, dataset: RptCurriculumDataset) => void)
    | undefined;
  onToggleUnitStatus?:
    | ((
        item: RptContainerUnitItem,
        nextStatus: RptRowStatus,
        dataset: RptCurriculumDataset,
      ) => Promise<void> | void)
    | undefined;
}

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

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const WEEK_ROTATION_COLORS = [
  '#dcfce7',
  '#dbeafe',
  '#ede9fe',
  '#fce7f3',
  '#fef9c3',
] as const;

const FALLBACK_WEEK_COLOR = '#dcfce7';

function getRotatingWeekColor(week: number): string {
  const index =
    (((week - 1) % WEEK_ROTATION_COLORS.length) + WEEK_ROTATION_COLORS.length) %
    WEEK_ROTATION_COLORS.length;
  return WEEK_ROTATION_COLORS[index] ?? FALLBACK_WEEK_COLOR;
}

function normalizeLabel(value?: string): string {
  return (value ?? '').trim().toLowerCase().replace(/\s+/g, ' ');
}

function normalizeCohortLabel(tahun: number | string | undefined): string {
  if (tahun === undefined || tahun === null) {
    return 'Tahun 1';
  }
  const raw = String(tahun).trim();
  if (!raw) {
    return 'Tahun 1';
  }
  const digits = raw.match(/\d+/)?.[0];
  if (digits) {
    const candidate = `Tahun ${digits}`;
    if (TAHUN_OPTIONS.includes(candidate as (typeof TAHUN_OPTIONS)[number])) {
      return candidate;
    }
  }
  if (TAHUN_OPTIONS.includes(raw as (typeof TAHUN_OPTIONS)[number])) {
    return raw;
  }
  return 'Tahun 1';
}

function normalizeSubjectOption(subjek: string | undefined): string {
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
  if (lower.includes('melayu') || lower === 'bm') {
    return 'Bahasa Melayu';
  }
  if (lower.includes('inggeris') || lower.includes('english') || lower === 'bi') {
    return 'Bahasa Inggeris';
  }
  if (lower.includes('matematik') || lower.includes('math') || lower === 'mt') {
    return 'Matematik';
  }
  if (lower.includes('sejarah') || lower === 'sj') {
    return 'Sejarah';
  }
  if (lower.includes('sains') || lower.includes('science') || lower === 'sn') {
    return 'Sains';
  }
  return '';
}

function formatClassOptionLabel(cls: RptClassOption): string {
  const yearLabel = normalizeCohortLabel(cls.tahun);
  const name = cls.namaKelas.trim();
  const subj = cls.subjek.trim();
  const main = name ? `${yearLabel} ${name}` : yearLabel;
  return subj ? `${main} (${subj})` : main;
}

function matchesSubject(datasetSubject: string, targetSubject: string): boolean {
  const ds = normalizeLabel(datasetSubject);
  const target = normalizeLabel(targetSubject);
  if (!ds || !target) {
    return false;
  }
  return ds === target || ds.includes(target) || target.includes(ds);
}

function matchesCohort(datasetCohort: string, targetCohort: string): boolean {
  const ds = normalizeLabel(datasetCohort);
  const target = normalizeLabel(targetCohort);
  if (!ds || !target) {
    return false;
  }
  return ds === target || ds.includes(target);
}

function formatBtBaReference(bt?: unknown, ba?: unknown): string {
  const parts: string[] = [];
  if (typeof bt === 'string' && bt.trim()) {
    parts.push(
      bt.trim().toUpperCase().startsWith('BT') ? bt.trim() : `BT ${bt.trim()}`,
    );
  }
  if (typeof ba === 'string' && ba.trim()) {
    parts.push(
      ba.trim().toUpperCase().startsWith('BA') ? ba.trim() : `BA ${ba.trim()}`,
    );
  }
  return parts.length > 0 ? parts.join(' / ') : '';
}

function resolveRptReference(item: RptUnitItem): string {
  const rawItem = item as RptUnitItem & {
    bt?: unknown;
    ba?: unknown;
    rujukan?: unknown;
  };
  const fromBtBa = formatBtBaReference(rawItem.bt, rawItem.ba);
  if (fromBtBa) {
    return fromBtBa;
  }
  if (typeof rawItem.rujukan === 'string' && rawItem.rujukan.trim()) {
    return rawItem.rujukan.trim();
  }
  return '';
}

function resolveRowKey(item: RptContainerUnitItem, index: number): string {
  if (typeof item.id === 'string' && item.id.trim().length > 0) {
    return item.id.trim();
  }
  return `${item.week}-${item.topic}-${index}`;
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

interface PositionedRptRow {
  item: RptContainerUnitItem;
  sourceIndex: number;
  stateKey: string;
}

export function RptMainContainer({
  className = '',
  title = 'Rancangan Pengajaran Tahunan (RPT)',
  datasets,
  classes,
  defaultCohortLabel,
  defaultSubject,
  defaultClassId,
  onSelectClass,
  onSelectUnit,
  onToggleUnitStatus,
}: RptMainContainerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [fetchedClasses, setFetchedClasses] = useState<RptClassOption[]>([]);
  const [dbStatusByWeek, setDbStatusByWeek] = useState<
    Record<number, RptRowStatus>
  >({});
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [statusOverrides, setStatusOverrides] = useState<
    Record<string, RptRowStatus>
  >({});
  const [weekOverrides, setWeekOverrides] = useState<Record<string, number>>(
    {},
  );
  const [draggedStateKey, setDraggedStateKey] = useState<string | null>(null);
  const [dragOverStateKey, setDragOverStateKey] = useState<string | null>(null);
  const [togglingRowKey, setTogglingRowKey] = useState<string | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    let active = true;
    async function loadClassesAndUserFromDb(): Promise<void> {
      try {
        const supabase = getSupabaseBrowserClient();
        const { data, error } = await supabase.auth.getUser();
        if (error || !data.user) {
          if (active) {
            setCurrentUserId(null);
            if (classes === undefined) {
              setFetchedClasses([]);
            }
          }
          return;
        }
        if (!active) {
          return;
        }
        setCurrentUserId(data.user.id);
        if (classes === undefined) {
          const rows = await fetchUserKelasList(data.user.id);
          if (!active) {
            return;
          }
          setFetchedClasses(
            rows.map((r) => ({
              id: r.id,
              namaKelas: r.namaKelas,
              tahun: r.tahun,
              subjek: r.subjek,
            })),
          );
        }
      } catch {
        if (active && classes === undefined) {
          setFetchedClasses([]);
        }
      }
    }

    void loadClassesAndUserFromDb();
    return () => {
      active = false;
    };
  }, [classes]);

  const classOptions: readonly RptClassOption[] = useMemo(() => {
    if (classes !== undefined) {
      return classes;
    }
    return fetchedClasses;
  }, [classes, fetchedClasses]);

  const hasRegisteredClasses = classOptions.length > 0;

  const [selectedClassId, setSelectedClassId] = useState<string>(
    () => defaultClassId ?? '',
  );

  useEffect(() => {
    if (defaultClassId !== undefined) {
      setSelectedClassId(defaultClassId);
    }
  }, [defaultClassId]);

  useEffect(() => {
    if (!selectedClassId) {
      return;
    }
    const stillExists = classOptions.some((c) => c.id === selectedClassId);
    if (!stillExists) {
      setSelectedClassId('');
      setDbStatusByWeek({});
      onSelectClass?.(null);
    }
  }, [classOptions, selectedClassId, onSelectClass]);

  const selectedClassOption: RptClassOption | null = useMemo(() => {
    if (!selectedClassId) {
      return null;
    }
    return classOptions.find((c) => c.id === selectedClassId) ?? null;
  }, [classOptions, selectedClassId]);

  const catalog: readonly RptCurriculumDataset[] = useMemo(() => {
    if (datasets && datasets.length > 0) {
      return datasets;
    }
    return loadDefaultRptDatasets();
  }, [datasets]);

  const [selectedTahun, setSelectedTahun] = useState<string>(
    () => defaultCohortLabel ?? 'Tahun 1',
  );

  const [selectedSubject, setSelectedSubject] = useState<string>(
    () => defaultSubject ?? '',
  );

  useEffect(() => {
    if (defaultCohortLabel !== undefined) {
      setSelectedTahun(defaultCohortLabel);
    }
  }, [defaultCohortLabel]);

  useEffect(() => {
    if (defaultSubject !== undefined) {
      setSelectedSubject(defaultSubject);
    }
  }, [defaultSubject]);

  useEffect(() => {
    setStatusOverrides({});
    setWeekOverrides({});
    setDraggedStateKey(null);
    setDragOverStateKey(null);
  }, [catalog, selectedClassId, selectedTahun, selectedSubject]);

  const activeTahun = TAHUN_OPTIONS.includes(
    selectedTahun as (typeof TAHUN_OPTIONS)[number],
  )
    ? selectedTahun
    : 'Tahun 1';

  const activeSubject = SUBJECT_OPTIONS.includes(
    selectedSubject as (typeof SUBJECT_OPTIONS)[number],
  )
    ? selectedSubject
    : '';

  useEffect(() => {
    let active = true;
    async function loadSavedStatusesForClass(): Promise<void> {
      if (!selectedClassId || !UUID_REGEX.test(selectedClassId)) {
        if (active) {
          setDbStatusByWeek({});
        }
        return;
      }

      try {
        const rows = await fetchClassRptItemsFromDb(selectedClassId);
        if (!active) {
          return;
        }
        const statusMap: Record<number, RptRowStatus> = {};
        for (const r of rows) {
          if (r.status === 'Done') {
            statusMap[r.week] = 'Done';
          } else if (statusMap[r.week] === undefined) {
            statusMap[r.week] = 'Progress';
          }
        }
        setDbStatusByWeek(statusMap);
      } catch {
        if (active) {
          setDbStatusByWeek({});
        }
      }
    }

    void loadSavedStatusesForClass();
    return () => {
      active = false;
    };
  }, [selectedClassId]);

  const handleClassChange = (nextClassId: string): void => {
    setSelectedClassId(nextClassId);
    setStatusOverrides({});
    setWeekOverrides({});
    if (!nextClassId) {
      setDbStatusByWeek({});
      onSelectClass?.(null);
      return;
    }
    const picked = classOptions.find((c) => c.id === nextClassId) ?? null;
    if (picked) {
      setSelectedTahun(normalizeCohortLabel(picked.tahun));
      setSelectedSubject(normalizeSubjectOption(picked.subjek));
      onSelectClass?.(picked);
    }
  };

  const activeDataset = useMemo(() => {
    if (!activeSubject) {
      return null;
    }

    const exactSubjectAndCohort = catalog.find(
      (d) =>
        normalizeLabel(d.subject) === normalizeLabel(activeSubject) &&
        normalizeLabel(d.cohortLabel) === normalizeLabel(activeTahun),
    );
    if (exactSubjectAndCohort) {
      return exactSubjectAndCohort;
    }

    const fuzzySubjectAndCohort = catalog.find(
      (d) =>
        matchesSubject(d.subject, activeSubject) &&
        matchesCohort(d.cohortLabel, activeTahun),
    );
    if (fuzzySubjectAndCohort) {
      return fuzzySubjectAndCohort;
    }

    const exactSubjectOnly = catalog.find(
      (d) => normalizeLabel(d.subject) === normalizeLabel(activeSubject),
    );
    if (exactSubjectOnly) {
      return exactSubjectOnly;
    }

    return catalog.find((d) => matchesSubject(d.subject, activeSubject)) ?? null;
  }, [catalog, activeSubject, activeTahun]);

  const resolveRowStateKey = (
    row: RptContainerUnitItem,
    index: number,
  ): string => {
    const baseKey = resolveRowKey(row, index);
    return `${selectedClassId || 'unassigned'}::${index}::${baseKey}`;
  };

  const positionedRows: readonly PositionedRptRow[] = useMemo(() => {
    if (!activeSubject || !activeDataset) {
      return [];
    }
    return (activeDataset.items as readonly RptContainerUnitItem[]).map(
      (item, index) => {
        const stateKey = resolveRowStateKey(item, index);
        const effectiveWeek = Object.prototype.hasOwnProperty.call(
          weekOverrides,
          stateKey,
        )
          ? (weekOverrides[stateKey] ?? item.week)
          : item.week;

        return {
          item: {
            ...item,
            week: effectiveWeek,
          },
          sourceIndex: index,
          stateKey,
        };
      },
    );
  }, [activeSubject, activeDataset, weekOverrides, selectedClassId]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredRows = useMemo(() => {
    if (!normalizedQuery) {
      return positionedRows;
    }
    return positionedRows.filter(({ item }) => {
      const ref = resolveRptReference(item);
      const displayedText = [
        String(item.week),
        item.theme,
        item.topic,
        item.contentStandard,
        item.learningStandard,
        item.status ?? 'Progress',
        ref,
      ]
        .join(' ')
        .toLowerCase();
      return displayedText.includes(normalizedQuery);
    });
  }, [positionedRows, normalizedQuery]);

  const getEffectiveRowStatus = (
    row: RptContainerUnitItem,
    stateKey: string,
  ): RptRowStatus => {
    if (Object.prototype.hasOwnProperty.call(statusOverrides, stateKey)) {
      return statusOverrides[stateKey] ?? 'Progress';
    }
    if (Object.prototype.hasOwnProperty.call(dbStatusByWeek, row.week)) {
      return dbStatusByWeek[row.week] ?? 'Progress';
    }
    return row.status === 'Done' ? 'Done' : 'Progress';
  };

  const handleRowDropToWeek = (
    sourceStateKey: string,
    targetWeek: number,
  ): void => {
    if (!sourceStateKey || !Number.isFinite(targetWeek) || targetWeek < 1) {
      return;
    }
    const sourceEntry = positionedRows.find(
      (entry) => entry.stateKey === sourceStateKey,
    );
    if (!sourceEntry) {
      return;
    }

    setWeekOverrides((prev) => ({
      ...prev,
      [sourceStateKey]: targetWeek,
    }));
  };

  const handleToggleStatusClick = async (
    e: React.MouseEvent<HTMLButtonElement>,
    row: RptContainerUnitItem,
    sourceIndex: number,
    stateKey: string,
    currentStatus: RptRowStatus,
  ): Promise<void> => {
    e.stopPropagation();
    if (!activeDataset || togglingRowKey === stateKey) {
      return;
    }

    const baseKey = resolveRowKey(row, sourceIndex);
    const nextStatus: RptRowStatus =
      currentStatus === 'Done' ? 'Progress' : 'Done';

    setStatusOverrides((prev) => ({
      ...prev,
      [stateKey]: nextStatus,
    }));

    if (selectedClassId && UUID_REGEX.test(selectedClassId)) {
      try {
        await updateClassRptRowStatusInDb({
          classId: selectedClassId,
          week: row.week,
          status: nextStatus,
        });
      } catch {
        // Ignore if DB row doesn't exist yet for this week
      }
    }

    if (
      currentUserId &&
      selectedClassOption &&
      UUID_REGEX.test(selectedClassOption.id) &&
      UUID_REGEX.test(baseKey)
    ) {
      try {
        await updateJadualRpmStatus({
          userId: currentUserId,
          classId: selectedClassOption.id,
          rptItemId: baseKey,
          isDone: nextStatus === 'Done',
          namaKelas: selectedClassOption.namaKelas,
          tahun: selectedClassOption.tahun,
          subjek: selectedClassOption.subjek,
          weekNumber: row.week,
        });
      } catch {
        // Keep UI override intact even if DB row doesn't exist for static RPT item
      }
    }

    if (!onToggleUnitStatus) {
      return;
    }

    setTogglingRowKey(stateKey);
    try {
      await onToggleUnitStatus(
        { ...row, status: nextStatus },
        nextStatus,
        activeDataset,
      );
    } catch {
      setStatusOverrides((prev) => ({
        ...prev,
        [stateKey]: currentStatus,
      }));
    } finally {
      setTogglingRowKey((prev) => (prev === stateKey ? null : prev));
    }
  };

  const isSearchEmpty = searchQuery.length === 0;

  return (
    <section
      aria-label={title}
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className={`uni-font-scope neu-card -mx-4 flex w-[calc(100%+2rem)] min-w-0 flex-col gap-4 rounded-[var(--neu-border-radius-lg)] p-1.5 font-normal sm:mx-auto sm:w-[210mm] sm:max-w-full sm:shrink-0 sm:p-[1.5rem] ${className}`.trim()}
    >
      <div className="flex w-full min-w-0 flex-nowrap items-center justify-between gap-1.5 overflow-x-auto sm:gap-2">
        <div className="neu-flat relative inline-flex min-w-0 shrink-0 items-center rounded-[var(--neu-border-radius-md)] border border-slate-300/80">
          <select
            value={hasRegisteredClasses ? selectedClassId : ''}
            onChange={(e) => handleClassChange(e.target.value)}
            aria-label="Kelas"
            disabled={!hasRegisteredClasses}
            className="min-w-0 cursor-pointer appearance-none bg-transparent py-1 pl-1.5 pr-5 font-normal text-slate-900 focus:outline-none disabled:cursor-not-allowed disabled:opacity-70 sm:py-1.5 sm:pl-3 sm:pr-7"
          >
            {hasRegisteredClasses ? (
              <>
                <option value="">Pilih Kelas</option>
                {classOptions.map((cls) => (
                  <option key={cls.id} value={cls.id}>
                    {formatClassOptionLabel(cls)}
                  </option>
                ))}
              </>
            ) : (
              <option value="">Tiada kelas didaftar</option>
            )}
          </select>
          <span className="pointer-events-none absolute right-1.5 flex items-center sm:right-2">
            <DropdownTriangle />
          </span>
        </div>

        <div className="neu-flat relative inline-flex min-w-0 shrink-0 items-center rounded-[var(--neu-border-radius-md)] border border-slate-300/80">
          <select
            value={activeTahun}
            onChange={(e) => setSelectedTahun(e.target.value)}
            aria-label="Tahun"
            className="min-w-0 cursor-pointer appearance-none bg-transparent py-1 pl-1.5 pr-5 font-normal text-slate-900 focus:outline-none sm:py-1.5 sm:pl-3 sm:pr-7"
          >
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
              <th className="w-[7%] break-words border border-slate-300 px-1.5 py-1.5 text-center font-normal sm:px-2.5 sm:py-2">
                M
              </th>
              <th className="w-[14%] break-words border border-slate-300 px-1.5 py-1.5 font-normal sm:px-3 sm:py-2">
                Tema
              </th>
              <th className="w-[19%] break-words border border-slate-300 px-1.5 py-1.5 font-normal sm:px-3 sm:py-2">
                Tajuk / Aktiviti
              </th>
              <th className="w-[20%] break-words border border-slate-300 px-1.5 py-1.5 font-normal sm:px-3 sm:py-2">
                Standard Kandungan
              </th>
              <th className="w-[20%] break-words border border-slate-300 px-1.5 py-1.5 font-normal sm:px-3 sm:py-2">
                Standard Pembelajaran
              </th>
              <th className="w-[10%] break-words border border-slate-300 px-1.5 py-1.5 font-normal sm:px-2.5 sm:py-2">
                Rujukan
              </th>
              <th className="w-[10%] break-words border border-slate-300 px-1.5 py-1.5 text-center font-normal sm:px-2.5 sm:py-2">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredRows.length > 0 ? (
              filteredRows.map(({ item: row, sourceIndex, stateKey }) => {
                const rowColor = getRotatingWeekColor(row.week);
                const ref = resolveRptReference(row);
                const rowStatus = getEffectiveRowStatus(row, stateKey);
                const isDone = rowStatus === 'Done';
                const isBusy = togglingRowKey === stateKey;
                const isDragging = draggedStateKey === stateKey;
                const isDragOver = dragOverStateKey === stateKey;

                return (
                  <tr
                    key={stateKey}
                    draggable
                    tabIndex={onSelectUnit ? 0 : undefined}
                    onDragStart={(e) => {
                      setDraggedStateKey(stateKey);
                      setDragOverStateKey(stateKey);
                      e.dataTransfer.effectAllowed = 'move';
                      e.dataTransfer.setData('text/plain', stateKey);
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      e.dataTransfer.dropEffect = 'move';
                      if (dragOverStateKey !== stateKey) {
                        setDragOverStateKey(stateKey);
                      }
                    }}
                    onDragLeave={() => {
                      if (dragOverStateKey === stateKey) {
                        setDragOverStateKey(null);
                      }
                    }}
                    onDrop={(e) => {
                      e.preventDefault();
                      const droppedKey =
                        e.dataTransfer.getData('text/plain') || draggedStateKey;
                      if (droppedKey) {
                        handleRowDropToWeek(droppedKey, row.week);
                      }
                      setDraggedStateKey(null);
                      setDragOverStateKey(null);
                    }}
                    onDragEnd={() => {
                      setDraggedStateKey(null);
                      setDragOverStateKey(null);
                    }}
                    onClick={() => {
                      if (activeDataset && onSelectUnit) {
                        onSelectUnit(
                          { ...row, status: rowStatus },
                          activeDataset,
                        );
                      }
                    }}
                    onKeyDown={(e) => {
                      if (!activeDataset || !onSelectUnit) {
                        return;
                      }
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectUnit(
                          { ...row, status: rowStatus },
                          activeDataset,
                        );
                      }
                    }}
                    style={{ backgroundColor: rowColor }}
                    className={`align-top transition ${
                      isDragging ? 'opacity-60' : ''
                    } ${
                      isDragOver ? 'ring-2 ring-inset ring-emerald-600' : ''
                    } ${
                      onSelectUnit
                        ? 'cursor-grab active:cursor-grabbing hover:brightness-95 focus:brightness-95 focus:outline-none'
                        : 'cursor-grab active:cursor-grabbing'
                    }`}
                  >
                    <td className="break-words border border-slate-300 px-1.5 py-1.5 text-center font-normal sm:px-2.5 sm:py-2">
                      {renderHighlightedText(row.week, searchQuery)}
                    </td>
                    <td className="break-words border border-slate-300 px-1.5 py-1.5 font-normal sm:px-3 sm:py-2">
                      {renderHighlightedText(row.theme, searchQuery)}
                    </td>
                    <td className="break-words border border-slate-300 px-1.5 py-1.5 font-normal sm:px-3 sm:py-2">
                      {renderHighlightedText(row.topic, searchQuery)}
                    </td>
                    <td className="break-words whitespace-pre-line border border-slate-300 px-1.5 py-1.5 font-normal sm:px-3 sm:py-2">
                      {renderHighlightedText(row.contentStandard, searchQuery)}
                    </td>
                    <td className="break-words whitespace-pre-line border border-slate-300 px-1.5 py-1.5 font-normal sm:px-3 sm:py-2">
                      {renderHighlightedText(row.learningStandard, searchQuery)}
                    </td>
                    <td className="break-words border border-slate-300 px-1.5 py-1.5 font-normal sm:px-2.5 sm:py-2">
                      {renderHighlightedText(ref, searchQuery)}
                    </td>
                    <td className="break-words border border-slate-300 px-1 py-1.5 text-center font-normal sm:px-2 sm:py-2">
                      <button
                        type="button"
                        role="switch"
                        aria-checked={isDone}
                        aria-label={`Tukar status minggu ${row.week} kepada ${isDone ? 'Progress' : 'Done'}`}
                        disabled={isBusy}
                        onClick={(e) =>
                          void handleToggleStatusClick(
                            e,
                            row,
                            sourceIndex,
                            stateKey,
                            rowStatus,
                          )
                        }
                        className={`inline-flex cursor-pointer items-center justify-center rounded-full border px-2 py-0.5 text-[11px] font-medium transition focus:outline-none disabled:opacity-60 sm:px-2.5 sm:py-1 sm:text-xs ${
                          isDone
                            ? 'border-emerald-700/30 bg-emerald-600 text-white hover:bg-emerald-700'
                            : 'border-amber-700/30 bg-amber-100 text-amber-900 hover:bg-amber-200'
                        }`}
                      >
                        {isDone ? 'Done' : 'Progress'}
                      </button>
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
                  Tiada rekod RPT ditemui untuk pilihan atau carian ini.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default RptMainContainer;