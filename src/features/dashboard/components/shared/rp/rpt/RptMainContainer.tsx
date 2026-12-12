// src/features/dashboard/components/shared/rp/rpt/RptMainContainer.tsx
'use client';

import React, { useMemo, useState } from 'react';
import { loadDefaultRptDatasets } from '@/data/curriculum/seedLoader';
import type {
  RptCurriculumDataset,
  RptUnitItem,
  SchoolLevel,
} from '@/data/curriculum/types';

export interface RptMainContainerProps {
  className?: string | undefined;
  title?: string | undefined;
  datasets?: readonly RptCurriculumDataset[] | undefined;
  defaultLevel?: SchoolLevel | undefined;
  defaultSubject?: string | undefined;
  defaultCohortLabel?: string | undefined;
  onSelectUnit?: ((item: RptUnitItem, dataset: RptCurriculumDataset) => void) | undefined;
}

export function RptMainContainer({
  className = '',
  title = 'Rancangan Pengajaran Tahunan (RPT)',
  datasets,
  defaultLevel,
  defaultSubject,
  defaultCohortLabel,
  onSelectUnit,
}: RptMainContainerProps) {
  const [searchQuery, setSearchQuery] = useState('');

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
    const cohorts = Array.from(
      new Set(
        catalog
          .filter((d) => d.level === activeLevel)
          .map((d) => d.cohortLabel),
      ),
    );
    return cohorts;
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

  const rows: readonly RptUnitItem[] = activeDataset ? activeDataset.items : [];

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredRows = normalizedQuery
    ? rows.filter(
        (item) =>
          `minggu ${item.week}`.toLowerCase().includes(normalizedQuery) ||
          String(item.week).includes(normalizedQuery) ||
          item.theme.toLowerCase().includes(normalizedQuery) ||
          item.topic.toLowerCase().includes(normalizedQuery) ||
          item.contentStandard.toLowerCase().includes(normalizedQuery) ||
          item.learningStandard.toLowerCase().includes(normalizedQuery),
      )
    : rows;

  return (
    <section
      aria-label={title}
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className={`uni-font-scope neu-card -mx-4 flex w-[calc(100%+2rem)] min-w-0 flex-col gap-4 rounded-none bg-white p-1.5 font-normal sm:mx-auto sm:w-[210mm] sm:max-w-full sm:shrink-0 sm:p-[1.5rem] ${className}`.trim()}
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h3 className="font-normal text-slate-900">{title}</h3>
          <p className="font-normal text-slate-600">
            Data RPT dimuatkan terus daripada fail JSON kurikulum melalui seedLoader.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
          <label className="flex items-center gap-2 font-normal text-slate-700">
            <span>Peringkat</span>
            <select
              value={activeLevel}
              onChange={(e) => setSelectedLevel(e.target.value as SchoolLevel)}
              aria-label="Pilih Peringkat"
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-normal text-slate-900 focus:border-slate-500 focus:outline-none"
            >
              <option value="sekolah-rendah">Sekolah Rendah</option>
              <option value="sekolah-menengah">Sekolah Menengah</option>
            </select>
          </label>

          <label className="flex items-center gap-2 font-normal text-slate-700">
            <span>Kohort</span>
            <select
              value={activeCohort}
              onChange={(e) => setSelectedCohort(e.target.value)}
              aria-label="Pilih Kohort"
              disabled={cohortOptions.length === 0}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-normal text-slate-900 focus:border-slate-500 focus:outline-none disabled:opacity-50"
            >
              {cohortOptions.map((cohort) => (
                <option key={cohort} value={cohort}>
                  {cohort}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-2 font-normal text-slate-700">
            <span>Subjek</span>
            <select
              value={activeSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              aria-label="Pilih Subjek"
              disabled={subjectOptions.length === 0}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-normal text-slate-900 focus:border-slate-500 focus:outline-none disabled:opacity-50"
            >
              {subjectOptions.map((subj) => (
                <option key={subj} value={subj}>
                  {subj}
                </option>
              ))}
            </select>
          </label>

          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Cari RPT"
            placeholder="Cari minggu, tema, tajuk, SK atau SP..."
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-normal text-slate-900 focus:border-slate-500 focus:outline-none sm:w-64"
          />
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="w-full border-collapse border border-slate-300 bg-white text-left font-normal text-slate-900">
          <thead>
            <tr className="bg-slate-100">
              <th className="w-28 border border-slate-300 px-3 py-2 font-normal">
                Minggu
              </th>
              <th className="border border-slate-300 px-3 py-2 font-normal">
                Tema
              </th>
              <th className="border border-slate-300 px-3 py-2 font-normal">
                Tajuk / Aktiviti
              </th>
              <th className="border border-slate-300 px-3 py-2 font-normal">
                Standard Kandungan
              </th>
              <th className="border border-slate-300 px-3 py-2 font-normal">
                Standard Pembelajaran
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredRows.length > 0 ? (
              filteredRows.map((row, index) => (
                <tr
                  key={`${row.week}-${row.topic}-${index}`}
                  onClick={() => {
                    if (activeDataset && onSelectUnit) {
                      onSelectUnit(row, activeDataset);
                    }
                  }}
                  className={`align-top ${onSelectUnit ? 'cursor-pointer hover:bg-slate-50' : ''}`}
                >
                  <td className="border border-slate-300 px-3 py-2 font-normal">
                    Minggu {row.week}
                  </td>
                  <td className="border border-slate-300 px-3 py-2 font-normal">
                    {row.theme}
                  </td>
                  <td className="border border-slate-300 px-3 py-2 font-normal">
                    {row.topic}
                  </td>
                  <td className="border border-slate-300 px-3 py-2 font-normal whitespace-pre-line">
                    {row.contentStandard}
                  </td>
                  <td className="border border-slate-300 px-3 py-2 font-normal whitespace-pre-line">
                    {row.learningStandard}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={5}
                  className="border border-slate-300 px-3 py-6 text-center font-normal text-slate-500"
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
