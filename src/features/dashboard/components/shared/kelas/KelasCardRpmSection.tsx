// src/features/dashboard/components/shared/kelas/KelasCardRpmSection.tsx
'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  fetchJadualClassRpmList,
  JADUAL_RPM_SYNC_EVENT,
  updateJadualRpmStatus,
  type JadualRpmItemView,
} from '@/lib/supabase/jadualRepository';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import type { KelasRpmEntry } from './KelasCard';

export interface KelasCardRpmSectionProps {
  classId?: string | undefined;
  rptId?: string | undefined;
  namaKelas: string;
  tahun: number | string;
  subjek: string;
  rpmEntries: readonly KelasRpmEntry[];
  accentHex?: string | undefined;
  defaultExpanded?: boolean | undefined;
}

type PlanScopeMode = 'Mingguan' | 'Tahunan';

const TOTAL_SCHOOL_WEEKS = 52;

const ALL_WEEK_OPTIONS: readonly string[] = Array.from(
  { length: TOTAL_SCHOOL_WEEKS },
  (_, idx) => `Minggu ${String(idx + 1)}`,
);

function extractWeekNumber(mingguLabel: string): number | null {
  const match = mingguLabel.match(/\d+/);
  if (!match?.[0]) {
    return null;
  }
  const parsed = Number.parseInt(match[0], 10);
  return Number.isFinite(parsed) ? parsed : null;
}

function DownTriangleIcon() {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="currentColor"
      aria-hidden="true"
      className="pointer-events-none h-2.5 w-2.5 shrink-0 text-slate-700"
    >
      <path d="M2.1 4.2L6 8.4L9.9 4.2H2.1Z" />
    </svg>
  );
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

function mapPropEntriesToView(
  entries: readonly KelasRpmEntry[],
  fallbackCohort: string,
): JadualRpmItemView[] {
  return entries.map((entry, idx) => {
    const weekMatch = entry.minggu.match(/\d+/);
    const weekNumber = weekMatch ? Number.parseInt(weekMatch[0], 10) : idx + 1;
    const normalizedStatus = (entry.status ?? '').trim().toLowerCase();
    const isDone =
      normalizedStatus === 'done' || normalizedStatus === 'selesai';

    return {
      id: entry.id || `rpm-${idx}`,
      rptId: entry.rptId || entry.id || `rpm-${idx}`,
      minggu: entry.minggu || `Minggu ${String(weekNumber)}`,
      weekNumber: Number.isFinite(weekNumber) ? weekNumber : idx + 1,
      tema: entry.tema ?? '',
      unit: fallbackCohort,
      tajuk: entry.tajuk,
      standardKandungan: entry.standardKandungan ?? '',
      standardPembelajaran: entry.standardPembelajaran ?? '',
      rujukan: entry.rujukan ?? '',
      fokus: entry.fokus,
      isDone,
      status: isDone ? 'Done' : 'Progress',
    };
  });
}

export function KelasCardRpmSection({
  classId,
  rptId,
  namaKelas,
  tahun,
  rpmEntries,
  accentHex = '#cbd5e1',
  defaultExpanded = false,
}: KelasCardRpmSectionProps) {
  const effectiveClassId = classId || rptId;
  const [showRpm, setShowRpm] = useState<boolean>(defaultExpanded);
  const [planScope, setPlanScope] = useState<PlanScopeMode>('Mingguan');
  const [selectedWeekFilter, setSelectedWeekFilter] = useState<string>(
    ALL_WEEK_OPTIONS[0]!,
  );
  const [items, setItems] = useState<JadualRpmItemView[]>(() =>
    mapPropEntriesToView(rpmEntries, String(tahun ?? '')),
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const loadRpmItems = useCallback(
    async (isCancelled?: () => boolean): Promise<void> => {
      if (!effectiveClassId) {
        if (!isCancelled?.()) {
          setItems(mapPropEntriesToView(rpmEntries, String(tahun ?? '')));
        }
        return;
      }

      setIsLoading(true);
      setErrorMsg(null);
      try {
        const rows = await fetchJadualClassRpmList({
          classId: effectiveClassId,
        });
        if (isCancelled?.()) {
          return;
        }
        if (rows.length > 0) {
          setItems(rows);
        } else if (rpmEntries.length > 0) {
          setItems(mapPropEntriesToView(rpmEntries, String(tahun ?? '')));
        } else {
          setItems([]);
        }
      } catch (err) {
        if (isCancelled?.()) {
          return;
        }
        if (rpmEntries.length > 0) {
          setItems(mapPropEntriesToView(rpmEntries, String(tahun ?? '')));
        } else {
          setErrorMsg(
            err instanceof Error
              ? err.message
              : 'Gagal memuatkan Rancangan Pengajaran Mingguan.',
          );
        }
      } finally {
        if (!isCancelled?.()) {
          setIsLoading(false);
        }
      }
    },
    [effectiveClassId, rpmEntries, tahun],
  );

  useEffect(() => {
    if (!showRpm) {
      return;
    }
    let active = true;
    const isCancelled = () => !active;

    void loadRpmItems(isCancelled);

    const handleSync = () => {
      if (active) {
        void loadRpmItems(isCancelled);
      }
    };

    window.addEventListener(JADUAL_RPM_SYNC_EVENT, handleSync);
    return () => {
      active = false;
      window.removeEventListener(JADUAL_RPM_SYNC_EVENT, handleSync);
    };
  }, [showRpm, loadRpmItems]);

  const weekOptions = useMemo(() => {
    const extraWeeks = new Set<number>();
    items.forEach((rpm) => {
      const weekNum = rpm.weekNumber ?? extractWeekNumber(rpm.minggu);
      if (weekNum !== null && weekNum > TOTAL_SCHOOL_WEEKS) {
        extraWeeks.add(weekNum);
      }
    });
    const sortedExtra = Array.from(extraWeeks)
      .sort((a, b) => a - b)
      .map((num) => `Minggu ${String(num)}`);
    return [...ALL_WEEK_OPTIONS, ...sortedExtra];
  }, [items]);

  useEffect(() => {
    if (weekOptions.length > 0 && !weekOptions.includes(selectedWeekFilter)) {
      setSelectedWeekFilter(weekOptions[0]!);
    }
  }, [weekOptions, selectedWeekFilter]);

  const filteredItems = useMemo(() => {
    if (planScope === 'Tahunan') {
      return items;
    }
    const targetWeek = extractWeekNumber(selectedWeekFilter);
    return items.filter((rpm) => {
      const itemWeek = rpm.weekNumber ?? extractWeekNumber(rpm.minggu);
      if (targetWeek !== null && itemWeek !== null) {
        return itemWeek === targetWeek;
      }
      return (
        rpm.minggu.trim().toLowerCase() ===
        selectedWeekFilter.trim().toLowerCase()
      );
    });
  }, [items, planScope, selectedWeekFilter]);

  const handleToggleStatus = async (item: JadualRpmItemView): Promise<void> => {
    const nextIsDone = !item.isDone;
    const nextStatus: 'Done' | 'Progress' = nextIsDone ? 'Done' : 'Progress';

    setItems((prev) =>
      prev.map((row) =>
        row.id === item.id
          ? { ...row, isDone: nextIsDone, status: nextStatus }
          : row,
      ),
    );

    if (!effectiveClassId) {
      return;
    }

    setTogglingId(item.id);
    setErrorMsg(null);
    try {
      const supabase = getSupabaseBrowserClient();
      const { data } = await supabase.auth.getUser();
      const userId = data.user?.id;
      if (!userId) {
        return;
      }

      await updateJadualRpmStatus({
        userId,
        classId: effectiveClassId,
        rptItemId: item.rptId || item.id,
        isDone: nextIsDone,
        weekNumber: item.weekNumber,
      });
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Gagal mengemas kini status RPM.',
      );
      await loadRpmItems();
    } finally {
      setTogglingId(null);
    }
  };

  const controlSurfaceStyle: React.CSSProperties = {
    borderColor: accentHex,
  };

  return (
    <div className="min-w-0 space-y-2 border-t border-slate-300/70 pt-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 flex-wrap items-center gap-1.5">
          <label
            htmlFor={`kelas-rpm-scope-${effectiveClassId ?? namaKelas}`}
            className="m-0 font-normal text-slate-800"
          >
            Rancangan Pengajaran
          </label>
          <div className="relative inline-flex items-center">
            <select
              id={`kelas-rpm-scope-${effectiveClassId ?? namaKelas}`}
              aria-label="Pilih jenis Rancangan Pengajaran"
              value={planScope}
              onChange={(e) => setPlanScope(e.target.value as PlanScopeMode)}
              style={controlSurfaceStyle}
              className="appearance-none rounded-[var(--neu-border-radius-sm)] border bg-white/95 py-1 pr-6 pl-2.5 text-xs font-normal text-slate-800 shadow-[2px_2px_6px_rgba(15,23,42,0.08),-2px_-2px_6px_rgba(255,255,255,0.9)] transition hover:bg-white focus:border-slate-500 focus:outline-none"
            >
              <option value="Mingguan">Mingguan</option>
              <option value="Tahunan">Tahunan</option>
            </select>
            <span className="pointer-events-none absolute right-2 flex items-center">
              <DownTriangleIcon />
            </span>
          </div>
          {showRpm && filteredItems.length > 0 ? (
            <span className="shrink-0 font-normal text-slate-500">
              ({filteredItems.length})
            </span>
          ) : null}
        </div>

        <div className="flex items-center gap-2">
          {planScope === 'Mingguan' ? (
            <div className="relative inline-flex items-center">
              <select
                aria-label="Pilih minggu"
                value={selectedWeekFilter}
                onChange={(e) => setSelectedWeekFilter(e.target.value)}
                style={controlSurfaceStyle}
                className="appearance-none rounded-[var(--neu-border-radius-sm)] border bg-white/95 py-1 pr-6 pl-2.5 text-xs font-normal text-slate-800 shadow-[2px_2px_6px_rgba(15,23,42,0.08),-2px_-2px_6px_rgba(255,255,255,0.9)] transition hover:bg-white focus:border-slate-500 focus:outline-none"
              >
                {weekOptions.map((weekOption) => (
                  <option key={weekOption} value={weekOption}>
                    {weekOption}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute right-2 flex items-center">
                <DownTriangleIcon />
              </span>
            </div>
          ) : null}

          <button
            type="button"
            onClick={() => setShowRpm((prev) => !prev)}
            aria-expanded={showRpm}
            aria-pressed={showRpm}
            aria-label={`Togol Rancangan Pengajaran ${planScope} ${namaKelas}`}
            title={showRpm ? 'Sembunyi' : 'Papar'}
            style={controlSurfaceStyle}
            className={`inline-flex h-7 w-7 items-center justify-center rounded-[var(--neu-border-radius-sm)] border transition focus:outline-none ${
              showRpm
                ? 'bg-emerald-600 text-white shadow-inner hover:bg-emerald-700'
                : 'bg-white/95 text-slate-700 shadow-[2px_2px_6px_rgba(15,23,42,0.08),-2px_-2px_6px_rgba(255,255,255,0.9)] hover:bg-white active:shadow-inner'
            }`}
          >
            <HideIcon />
          </button>
        </div>
      </div>

      {showRpm ? (
        <div className="space-y-2">
          {errorMsg ? (
            <p className="m-0 text-xs font-normal text-rose-600">{errorMsg}</p>
          ) : null}

          {isLoading ? (
            <div className="rounded-[var(--neu-border-radius-md)] border border-slate-300/80 bg-white/80 px-3 py-3 text-center font-normal text-slate-500">
              Memuatkan RPM...
            </div>
          ) : filteredItems.length > 0 ? (
            <div className="divide-y divide-slate-200 rounded-[var(--neu-border-radius-md)] border border-slate-300/80 bg-white/90 font-normal text-slate-900">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-1.5 px-3 py-2 sm:flex-row sm:items-start sm:justify-between sm:gap-3"
                >
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-slate-100 px-2 py-0.5 text-xs font-normal text-slate-800">
                        {item.minggu}
                      </span>
                      {item.tema ? (
                        <span className="text-xs font-normal text-slate-500">
                          {item.tema}
                        </span>
                      ) : null}
                    </div>

                    <div className="font-normal text-slate-900">
                      {item.tajuk || item.fokus}
                    </div>

                    {item.standardKandungan ? (
                      <div className="text-xs font-normal text-slate-600">
                        SK: {item.standardKandungan}
                      </div>
                    ) : null}

                    {item.standardPembelajaran ? (
                      <div className="text-xs font-normal text-slate-600">
                        SP: {item.standardPembelajaran}
                      </div>
                    ) : null}

                    {item.rujukan ? (
                      <div className="text-xs font-normal text-slate-500">
                        Rujukan: {item.rujukan}
                      </div>
                    ) : null}
                  </div>

                  <button
                    type="button"
                    disabled={togglingId === item.id}
                    onClick={() => {
                      void handleToggleStatus(item);
                    }}
                    className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-normal transition focus:outline-none disabled:opacity-50 ${
                      item.isDone
                        ? 'border-emerald-700/30 bg-emerald-600 text-white hover:bg-emerald-700'
                        : 'border-amber-700/30 bg-amber-100 text-amber-900 hover:bg-amber-200/80'
                    }`}
                  >
                    {item.status}
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-[var(--neu-border-radius-md)] border border-slate-300/80 bg-white/80 px-3 py-3 text-center font-normal text-slate-500">
              {planScope === 'Tahunan'
                ? 'Tiada rekod RPT untuk kelas ini.'
                : `Tiada rekod RPM untuk ${selectedWeekFilter} pada kelas ini.`}
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}

export default KelasCardRpmSection;