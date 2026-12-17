// src/features/dashboard/components/shared/rp/dskp/DskpMainContainer.tsx
'use client';

import React, { useMemo, useState } from 'react';
import bmTahun1Dskp from './bm/bm_tahun1_dskp.json';
import bmTahun2Dskp from './bm/bm_tahun2_dskp.json';
import bmTahun3Dskp from './bm/bm_tahun3_dskp.json';
import bmTahun4Dskp from './bm/bm_tahun4_dskp.json';
import bmTahun5Dskp from './bm/bm_tahun5_dskp.json';
import bmTahun6Dskp from './bm/bm_tahun6_dskp.json';

export interface DskpStandardRecord {
  id: string;
  subject: string;
  cohortLabel: string;
  skillLabel: string;
  kodSk: string;
  standardKandungan: string;
  kodSp: string;
  standardPembelajaran: string;
}

export interface DskpMainContainerProps {
  className?: string | undefined;
  records?: readonly DskpStandardRecord[] | undefined;
}

interface RawDskpSource {
  rawData: unknown;
  subject: string;
  cohortLabel: string;
}

type RawRecord = Record<string, unknown>;

const ENABLED_SUBJECT = 'Bahasa Melayu';

const DEFAULT_COHORTS: readonly string[] = [
  'Tahun 1',
  'Tahun 2',
  'Tahun 3',
  'Tahun 4',
  'Tahun 5',
  'Tahun 6',
] as const;

const SUBJECT_OPTIONS: ReadonlyArray<{
  label: string;
  disabled: boolean;
}> = [
  { label: 'Bahasa Melayu', disabled: false },
  { label: 'Bahasa Inggeris (Akan Datang)', disabled: true },
  { label: 'Matematik (Akan Datang)', disabled: true },
  { label: 'Sains (Akan Datang)', disabled: true },
] as const;

const BM_DSKP_SOURCES: readonly RawDskpSource[] = [
  { rawData: bmTahun1Dskp, subject: ENABLED_SUBJECT, cohortLabel: 'Tahun 1' },
  { rawData: bmTahun2Dskp, subject: ENABLED_SUBJECT, cohortLabel: 'Tahun 2' },
  { rawData: bmTahun3Dskp, subject: ENABLED_SUBJECT, cohortLabel: 'Tahun 3' },
  { rawData: bmTahun4Dskp, subject: ENABLED_SUBJECT, cohortLabel: 'Tahun 4' },
  { rawData: bmTahun5Dskp, subject: ENABLED_SUBJECT, cohortLabel: 'Tahun 5' },
  { rawData: bmTahun6Dskp, subject: ENABLED_SUBJECT, cohortLabel: 'Tahun 6' },
] as const;

function toCleanText(value: unknown): string {
  if (typeof value === 'string' || typeof value === 'number') {
    return String(value).replace(/\s+/g, ' ').trim();
  }
  if (Array.isArray(value)) {
    return value
      .map((entry) => toCleanText(entry))
      .filter(Boolean)
      .join(', ');
  }
  return '';
}

function pickFirstText(obj: RawRecord, keys: readonly string[]): string {
  for (const key of keys) {
    const val = toCleanText(obj[key]);
    if (val) {
      return val;
    }
  }
  return '';
}

function formatSkillLabel(skill: RawRecord): string {
  const code = pickFirstText(skill, ['code', 'kod']);
  const name = pickFirstText(skill, ['name', 'nama', 'title']);
  if (code && name) {
    return `${code} ${name}`;
  }
  return name || code || '-';
}

function buildDskpRecords(): DskpStandardRecord[] {
  const results: DskpStandardRecord[] = [];
  const seen = new Set<string>();

  BM_DSKP_SOURCES.forEach((source, srcIdx) => {
    const root =
      source.rawData && typeof source.rawData === 'object'
        ? (source.rawData as RawRecord)
        : {};

    const subject =
      pickFirstText(root, ['subject', 'subjek']) || source.subject;
    const rawYear = pickFirstText(root, ['year', 'tahun']);
    const cohortLabel = rawYear
      ? rawYear.startsWith('Tahun')
        ? rawYear
        : `Tahun ${rawYear}`
      : source.cohortLabel;

    const skills = Array.isArray(root.skills) ? root.skills : [];

    skills.forEach((skillNode, skillIdx) => {
      if (!skillNode || typeof skillNode !== 'object') {
        return;
      }
      const skill = skillNode as RawRecord;
      const skillLabel = formatSkillLabel(skill);

      const skList = Array.isArray(skill.standard_kandungan)
        ? skill.standard_kandungan
        : [];

      skList.forEach((skNode, skIdx) => {
        if (!skNode || typeof skNode !== 'object') {
          return;
        }
        const sk = skNode as RawRecord;
        const kodSk = pickFirstText(sk, ['code', 'kod_sk', 'kodSk']) || '-';
        const standardKandungan =
          pickFirstText(sk, [
            'name',
            'standard_kandungan',
            'standardKandungan',
            'text',
          ]) || '-';

        const spList = Array.isArray(sk.standard_pembelajaran)
          ? sk.standard_pembelajaran
          : [];

        if (spList.length === 0) {
          const dedupeKey = [
            subject,
            cohortLabel,
            skillLabel,
            kodSk,
            standardKandungan,
            '-',
            '-',
          ].join('||');

          if (!seen.has(dedupeKey)) {
            seen.add(dedupeKey);
            results.push({
              id: `dskp-${srcIdx}-${skillIdx}-${skIdx}`,
              subject,
              cohortLabel,
              skillLabel,
              kodSk,
              standardKandungan,
              kodSp: '-',
              standardPembelajaran: '-',
            });
          }
          return;
        }

        spList.forEach((spNode, spIdx) => {
          if (!spNode || typeof spNode !== 'object') {
            return;
          }
          const sp = spNode as RawRecord;
          const kodSp =
            pickFirstText(sp, ['code', 'kod_sp', 'kodSp']) || '-';

          const baseText = pickFirstText(sp, [
            'text',
            'name',
            'standard_pembelajaran',
            'standardPembelajaran',
          ]);
          const itemsText = toCleanText(sp.items);
          const standardPembelajaran = itemsText
            ? `${baseText}: ${itemsText}`.trim()
            : baseText || '-';

          const dedupeKey = [
            subject,
            cohortLabel,
            skillLabel,
            kodSk,
            standardKandungan,
            kodSp,
            standardPembelajaran,
          ].join('||');

          if (seen.has(dedupeKey)) {
            return;
          }
          seen.add(dedupeKey);

          results.push({
            id: `dskp-${srcIdx}-${skillIdx}-${skIdx}-${spIdx}`,
            subject,
            cohortLabel,
            skillLabel,
            kodSk,
            standardKandungan,
            kodSp,
            standardPembelajaran,
          });
        });
      });
    });
  });

  return results;
}

interface RenderedDskpRow {
  record: DskpStandardRecord;
  skillRowSpan: number;
  skRowSpan: number;
  skDescRowSpan: number;
}

function buildMergedRows(
  rows: readonly DskpStandardRecord[],
): RenderedDskpRow[] {
  const rendered: RenderedDskpRow[] = rows.map((record) => ({
    record,
    skillRowSpan: 1,
    skRowSpan: 1,
    skDescRowSpan: 1,
  }));

  for (let i = rendered.length - 1; i > 0; i -= 1) {
    const curr = rendered[i];
    const prev = rendered[i - 1];
    if (!curr || !prev) {
      continue;
    }

    const sameSkill =
      prev.record.cohortLabel === curr.record.cohortLabel &&
      prev.record.skillLabel === curr.record.skillLabel;

    if (sameSkill && curr.skillRowSpan > 0) {
      prev.skillRowSpan += curr.skillRowSpan;
      curr.skillRowSpan = 0;
    }

    const sameKodSk =
      sameSkill && prev.record.kodSk === curr.record.kodSk;

    if (sameKodSk && curr.skRowSpan > 0) {
      prev.skRowSpan += curr.skRowSpan;
      curr.skRowSpan = 0;
    }

    const sameSkDesc =
      sameKodSk &&
      prev.record.standardKandungan === curr.record.standardKandungan;

    if (sameSkDesc && curr.skDescRowSpan > 0) {
      prev.skDescRowSpan += curr.skDescRowSpan;
      curr.skDescRowSpan = 0;
    }
  }

  return rendered;
}

const ALL_BM_DSKP_RECORDS: readonly DskpStandardRecord[] = buildDskpRecords();

export function DskpMainContainer({
  className = '',
  records,
}: DskpMainContainerProps) {
  const sourceRecords = records ?? ALL_BM_DSKP_RECORDS;

  const [selectedSubject, setSelectedSubject] =
    useState<string>(ENABLED_SUBJECT);
  const [selectedCohort, setSelectedCohort] = useState<string>('ALL');
  const [keyword, setKeyword] = useState<string>('');

  const cohorts = useMemo(() => {
    const unique = new Set<string>(DEFAULT_COHORTS);
    sourceRecords.forEach((rec) => {
      if (rec.cohortLabel) {
        unique.add(rec.cohortLabel);
      }
    });
    return Array.from(unique);
  }, [sourceRecords]);

  const matchingRecords = useMemo(() => {
    const query = keyword.trim().toLowerCase();

    return sourceRecords.filter((rec) => {
      if (rec.subject.toLowerCase() !== selectedSubject.toLowerCase()) {
        return false;
      }

      if (
        selectedCohort !== 'ALL' &&
        rec.cohortLabel.toLowerCase() !== selectedCohort.toLowerCase()
      ) {
        return false;
      }

      if (!query) {
        return true;
      }

      return (
        rec.subject.toLowerCase().includes(query) ||
        rec.cohortLabel.toLowerCase().includes(query) ||
        rec.skillLabel.toLowerCase().includes(query) ||
        rec.kodSk.toLowerCase().includes(query) ||
        rec.standardKandungan.toLowerCase().includes(query) ||
        rec.kodSp.toLowerCase().includes(query) ||
        rec.standardPembelajaran.toLowerCase().includes(query)
      );
    });
  }, [sourceRecords, selectedSubject, selectedCohort, keyword]);

  const mergedRows = useMemo(
    () => buildMergedRows(matchingRecords),
    [matchingRecords],
  );

  const handleSubjectChange = (nextSubject: string) => {
    if (nextSubject !== ENABLED_SUBJECT) {
      return;
    }
    setSelectedSubject(nextSubject);
    setSelectedCohort('ALL');
  };

  return (
    <section
      aria-label="Rujukan DSKP"
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className={`uni-font-scope neu-card -mx-4 flex w-[calc(100%+2rem)] min-w-0 flex-col gap-4 rounded-none bg-white p-1.5 font-normal sm:mx-auto sm:w-[210mm] sm:max-w-full sm:shrink-0 sm:p-[1.5rem] ${className}`.trim()}
    >
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-normal text-slate-900">
              Rujukan DSKP (Kemahiran, SK & SP)
            </h3>
            <p className="font-normal text-slate-600">
              Semak kemahiran, kod Standard Kandungan dan Standard Pembelajaran mengikut subjek dan tahun sebelum mengisi RPH.
            </p>
          </div>
          <span className="font-normal text-slate-500">
            {matchingRecords.length} rekod
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="dskp-subject-select"
              className="font-normal text-slate-700"
            >
              Subjek
            </label>
            <select
              id="dskp-subject-select"
              value={selectedSubject}
              onChange={(e) => handleSubjectChange(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-normal text-slate-900 focus:border-slate-500 focus:outline-none"
            >
              {SUBJECT_OPTIONS.map((opt) => (
                <option
                  key={opt.label}
                  value={opt.label}
                  disabled={opt.disabled}
                >
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="dskp-cohort-select"
              className="font-normal text-slate-700"
            >
              Tahun
            </label>
            <select
              id="dskp-cohort-select"
              value={selectedCohort}
              onChange={(e) => setSelectedCohort(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-normal text-slate-900 focus:border-slate-500 focus:outline-none"
            >
              <option value="ALL">Semua Tahun</option>
              {cohorts.map((cohort) => (
                <option key={cohort} value={cohort}>
                  {cohort}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="dskp-search-input"
              className="font-normal text-slate-700"
            >
              Carian Kata Kunci
            </label>
            <input
              id="dskp-search-input"
              type="search"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              aria-label="Cari kemahiran, kod atau pernyataan DSKP"
              placeholder="Kemahiran, kod SK / SP atau kata kunci..."
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-normal text-slate-900 focus:border-slate-500 focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="w-full border-collapse border border-slate-300 bg-white text-left font-normal text-slate-900">
          <thead>
            <tr className="bg-slate-100">
              <th className="w-44 border border-slate-300 px-3 py-2 font-normal">
                Kemahiran
              </th>
              <th className="w-20 border border-slate-300 px-3 py-2 font-normal">
                Kod SK
              </th>
              <th className="border border-slate-300 px-3 py-2 font-normal">
                Standard Kandungan
              </th>
              <th className="w-20 border border-slate-300 px-3 py-2 font-normal">
                Kod SP
              </th>
              <th className="border border-slate-300 px-3 py-2 font-normal">
                Standard Pembelajaran
              </th>
            </tr>
          </thead>
          <tbody>
            {mergedRows.length > 0 ? (
              mergedRows.map(
                ({ record, skillRowSpan, skRowSpan, skDescRowSpan }) => (
                  <tr key={record.id} className="align-top">
                    {skillRowSpan > 0 ? (
                      <td
                        rowSpan={skillRowSpan}
                        className="border border-slate-300 px-3 py-2 font-normal"
                      >
                        {record.skillLabel}
                      </td>
                    ) : null}
                    {skRowSpan > 0 ? (
                      <td
                        rowSpan={skRowSpan}
                        className="border border-slate-300 px-3 py-2 font-mono font-normal"
                      >
                        {record.kodSk}
                      </td>
                    ) : null}
                    {skDescRowSpan > 0 ? (
                      <td
                        rowSpan={skDescRowSpan}
                        className="border border-slate-300 px-3 py-2 font-normal"
                      >
                        {record.standardKandungan}
                      </td>
                    ) : null}
                    <td className="border border-slate-300 px-3 py-2 font-mono font-normal">
                      {record.kodSp}
                    </td>
                    <td className="border border-slate-300 px-3 py-2 font-normal">
                      {record.standardPembelajaran}
                    </td>
                  </tr>
                ),
              )
            ) : (
              <tr>
                <td
                  colSpan={5}
                  className="border border-slate-300 px-3 py-6 text-center font-normal text-slate-500"
                >
                  Tiada rekod DSKP sepadan dengan pilihan atau carian.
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