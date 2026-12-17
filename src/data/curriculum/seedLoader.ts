// src/data/curriculum/seedLoader.ts
'use client';

import { z } from 'zod';
import type {
  RptCurriculumDataset,
  RptUnitItem,
  SchoolLevel,
} from '@/data/curriculum/types';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import srBmYear1Data from '@/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-1.json';
import srBmYear2Data from '@/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-2.json';
import srBmYear3Data from '@/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-3.json';
import srBmYear4Data from '@/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-4.json';
import srBmYear5Data from '@/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-5.json';
import srBmYear6Data from '@/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-6.json';
import smBmYear2Data from '@/data/curriculum/rpt/sekolah-menengah/bm/sm-bm-year-2.json';

export interface RptCurriculumInsert {
  school_level: SchoolLevel;
  year_number: number;
  subject: string;
  cohort_label: string;
  week_number: number;
  tema: string;
  unit: string;
  aktiviti_tajuk: string;
  standard_kandungan: string;
  standard_pembelajaran: string;
  rujukan: string;
  fokus: string;
  sort_order: number;
}

export interface ClassRptSeedInsert {
  class_id: string;
  teacher_id: string;
  subject: string;
  cohort_label: string;
  week: number;
  theme: string;
  topic: string;
  content_standard: string;
  learning_standard: string;
  rujukan: string;
  status: 'Progress' | 'Done';
  sort_order: number;
}

const rptUnitSchema = z.object({
  week: z.number().int().nonnegative(),
  theme: z.string().min(1),
  topic: z.string().min(1),
  contentStandard: z.string(),
  learningStandard: z.string(),
});

const rptDatasetSchema = z.object({
  level: z.enum(['sekolah-rendah', 'sekolah-menengah']),
  subject: z.string().min(1),
  cohortLabel: z.string().min(1),
  items: z.array(rptUnitSchema),
});

interface RawRptEntry {
  id?: unknown;
  week?: unknown;
  themeFieldTitle?: unknown;
  tema?: unknown;
  unit?: unknown;
  aktiviti?: unknown;
  standardContent?: unknown;
  standardPembelajaran?: unknown;
}

interface RawRptFile {
  subjectLabel?: unknown;
  schoolLevel?: unknown;
  year?: unknown;
  entries?: unknown;
}

interface RptSourceConfig {
  rawData: unknown;
  level: SchoolLevel;
  subjectLabel: string;
  cohortLabel: string;
}

const SR_BM_SOURCES: readonly RptSourceConfig[] = [
  {
    rawData: srBmYear1Data,
    level: 'sekolah-rendah',
    subjectLabel: 'Bahasa Melayu',
    cohortLabel: 'Tahun 1',
  },
  {
    rawData: srBmYear2Data,
    level: 'sekolah-rendah',
    subjectLabel: 'Bahasa Melayu',
    cohortLabel: 'Tahun 2',
  },
  {
    rawData: srBmYear3Data,
    level: 'sekolah-rendah',
    subjectLabel: 'Bahasa Melayu',
    cohortLabel: 'Tahun 3',
  },
  {
    rawData: srBmYear4Data,
    level: 'sekolah-rendah',
    subjectLabel: 'Bahasa Melayu',
    cohortLabel: 'Tahun 4',
  },
  {
    rawData: srBmYear5Data,
    level: 'sekolah-rendah',
    subjectLabel: 'Bahasa Melayu',
    cohortLabel: 'Tahun 5',
  },
  {
    rawData: srBmYear6Data,
    level: 'sekolah-rendah',
    subjectLabel: 'Bahasa Melayu',
    cohortLabel: 'Tahun 6',
  },
] as const;

const ALL_RPT_SOURCES: readonly RptSourceConfig[] = [
  ...SR_BM_SOURCES,
  {
    rawData: smBmYear2Data,
    level: 'sekolah-menengah',
    subjectLabel: 'Bahasa Melayu',
    cohortLabel: 'Tingkatan 2',
  },
] as const;

function toCleanString(value: unknown): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.replace(/\s+/g, ' ').trim();
}

function parseWeekNumber(rawWeek: unknown): number {
  if (typeof rawWeek === 'number' && Number.isInteger(rawWeek) && rawWeek >= 0) {
    return rawWeek;
  }
  if (typeof rawWeek === 'string') {
    const match = /^\s*(\d+)/.exec(rawWeek);
    if (match && match[1]) {
      const parsed = Number.parseInt(match[1], 10);
      if (Number.isSafeInteger(parsed) && parsed >= 0) {
        return parsed;
      }
    }
  }
  return 0;
}

function parseYearNumber(rawYear: unknown, fallbackCohort: string): number {
  if (typeof rawYear === 'number' && Number.isInteger(rawYear) && rawYear > 0) {
    return rawYear;
  }
  const match = /\d+/.exec(fallbackCohort);
  if (match && match[0]) {
    const parsed = Number.parseInt(match[0], 10);
    if (Number.isSafeInteger(parsed) && parsed > 0) {
      return parsed;
    }
  }
  return 1;
}

function parseSortOrder(rawId: unknown, fallbackIndex: number): number {
  if (typeof rawId === 'string') {
    const match = /-(\d+)$/.exec(rawId.trim());
    if (match && match[1]) {
      const parsed = Number.parseInt(match[1], 10);
      if (Number.isSafeInteger(parsed) && parsed >= 0) {
        return parsed;
      }
    }
  }
  return fallbackIndex;
}

function resolveMetadata(
  rawData: unknown,
  fallbackLevel: SchoolLevel,
  fallbackSubjectLabel: string,
  fallbackCohortLabel: string,
): {
  level: SchoolLevel;
  subject: string;
  yearNumber: number;
  cohortLabel: string;
} {
  const root =
    rawData && typeof rawData === 'object' ? (rawData as RawRptFile) : {};
  const rawSchoolLevel = toCleanString(root.schoolLevel).toLowerCase();
  const level: SchoolLevel =
    rawSchoolLevel === 'sm' || rawSchoolLevel === 'sekolah-menengah'
      ? 'sekolah-menengah'
      : rawSchoolLevel === 'sr' || rawSchoolLevel === 'sekolah-rendah'
        ? 'sekolah-rendah'
        : fallbackLevel;

  const subject = toCleanString(root.subjectLabel) || fallbackSubjectLabel;
  const yearNumber = parseYearNumber(root.year, fallbackCohortLabel);
  const cohortLabel =
    typeof root.year === 'number' && Number.isFinite(root.year)
      ? `${level === 'sekolah-menengah' ? 'Tingkatan' : 'Tahun'} ${String(yearNumber)}`
      : fallbackCohortLabel;

  return { level, subject, yearNumber, cohortLabel };
}

function normalizeEntriesDataset(
  rawData: unknown,
  fallbackLevel: SchoolLevel,
  fallbackSubjectLabel: string,
  fallbackCohortLabel: string,
): RptCurriculumDataset {
  const meta = resolveMetadata(
    rawData,
    fallbackLevel,
    fallbackSubjectLabel,
    fallbackCohortLabel,
  );
  const root =
    rawData && typeof rawData === 'object' ? (rawData as RawRptFile) : {};
  const rawEntries = Array.isArray(root.entries)
    ? (root.entries as RawRptEntry[])
    : [];

  const sortableRows: Array<{
    sortOrder: number;
    rowIndex: number;
    item: RptUnitItem;
  }> = [];

  for (let i = 0; i < rawEntries.length; i += 1) {
    const entry = rawEntries[i];
    if (!entry || typeof entry !== 'object') {
      continue;
    }

    const week = parseWeekNumber(entry.week);
    const theme =
      toCleanString(entry.tema) ||
      toCleanString(entry.themeFieldTitle) ||
      'Umum';
    const unit = toCleanString(entry.unit);
    const aktiviti = toCleanString(entry.aktiviti);
    const contentStandard = toCleanString(entry.standardContent);
    const learningStandard = toCleanString(entry.standardPembelajaran);

    const topic =
      aktiviti && unit
        ? `${unit} — ${aktiviti}`
        : aktiviti || unit || theme || `Minggu ${String(week)}`;

    sortableRows.push({
      sortOrder: parseSortOrder(entry.id, i),
      rowIndex: i,
      item: {
        week,
        theme,
        topic,
        contentStandard,
        learningStandard,
      },
    });
  }

  sortableRows.sort((a, b) => {
    if (a.item.week !== b.item.week) {
      return a.item.week - b.item.week;
    }
    if (a.sortOrder !== b.sortOrder) {
      return a.sortOrder - b.sortOrder;
    }
    return a.rowIndex - b.rowIndex;
  });

  const seenKeys = new Set<string>();
  const items: RptUnitItem[] = [];

  for (const entry of sortableRows) {
    const dedupeKey = [
      String(entry.item.week),
      entry.item.theme,
      entry.item.topic,
      entry.item.contentStandard,
      entry.item.learningStandard,
    ].join('||');

    if (seenKeys.has(dedupeKey)) {
      continue;
    }
    seenKeys.add(dedupeKey);
    items.push(entry.item);
  }

  return rptDatasetSchema.parse({
    level: meta.level,
    subject: meta.subject,
    cohortLabel: meta.cohortLabel,
    items,
  });
}

export function loadDefaultRptDatasets(): RptCurriculumDataset[] {
  return ALL_RPT_SOURCES.map((cfg) =>
    normalizeEntriesDataset(
      cfg.rawData,
      cfg.level,
      cfg.subjectLabel,
      cfg.cohortLabel,
    ),
  );
}

export function buildRptCurriculumRows(): RptCurriculumInsert[] {
  const rows: RptCurriculumInsert[] = [];
  const seenSlots = new Set<string>();

  for (const cfg of ALL_RPT_SOURCES) {
    const meta = resolveMetadata(
      cfg.rawData,
      cfg.level,
      cfg.subjectLabel,
      cfg.cohortLabel,
    );
    const root =
      cfg.rawData && typeof cfg.rawData === 'object'
        ? (cfg.rawData as RawRptFile)
        : {};
    const rawEntries = Array.isArray(root.entries)
      ? (root.entries as RawRptEntry[])
      : [];

    for (let i = 0; i < rawEntries.length; i += 1) {
      const entry = rawEntries[i];
      if (!entry || typeof entry !== 'object') {
        continue;
      }

      const weekNumber = parseWeekNumber(entry.week);
      const tema =
        toCleanString(entry.tema) ||
        toCleanString(entry.themeFieldTitle) ||
        'Umum';
      const unit = toCleanString(entry.unit);
      const aktiviti = toCleanString(entry.aktiviti);
      const standardKandungan = toCleanString(entry.standardContent);
      const standardPembelajaran = toCleanString(entry.standardPembelajaran);
      const aktivitiTajuk =
        aktiviti || unit || tema || `Minggu ${String(weekNumber)}`;
      const sortOrder = parseSortOrder(entry.id, i);

      const slotKey = [
        meta.level,
        String(meta.yearNumber),
        meta.subject,
        String(weekNumber),
        tema,
        aktivitiTajuk,
        standardKandungan,
        standardPembelajaran,
      ].join('||');

      if (seenSlots.has(slotKey)) {
        continue;
      }
      seenSlots.add(slotKey);

      rows.push({
        school_level: meta.level,
        year_number: meta.yearNumber,
        subject: meta.subject,
        cohort_label: meta.cohortLabel,
        week_number: weekNumber,
        tema,
        unit,
        aktiviti_tajuk: aktivitiTajuk,
        standard_kandungan: standardKandungan,
        standard_pembelajaran: standardPembelajaran,
        rujukan: '',
        fokus: '',
        sort_order: sortOrder,
      });
    }
  }

  return rows;
}

export async function seedClassRptItemsToSupabase(params: {
  classId: string;
  teacherId: string;
  subject?: string;
  cohortLabel?: string;
}): Promise<{ totalRows: number }> {
  const classId = params.classId.trim();
  const teacherId = params.teacherId.trim();
  if (!classId || !teacherId) {
    return { totalRows: 0 };
  }

  const normalizedSubject = params.subject?.trim().toLowerCase() ?? '';
  const normalizedCohort = params.cohortLabel?.trim().toLowerCase() ?? '';

  const matchingRows = buildRptCurriculumRows().filter((row) => {
    const matchesSubject =
      !normalizedSubject || row.subject.toLowerCase() === normalizedSubject;
    const matchesCohort =
      !normalizedCohort || row.cohort_label.toLowerCase() === normalizedCohort;
    return matchesSubject && matchesCohort;
  });

  if (matchingRows.length === 0) {
    return { totalRows: 0 };
  }

  const payload: ClassRptSeedInsert[] = matchingRows.map((row, idx) => ({
    class_id: classId,
    teacher_id: teacherId,
    subject: row.subject,
    cohort_label: row.cohort_label,
    week: row.week_number,
    theme: row.tema,
    topic: row.aktiviti_tajuk,
    content_standard: row.standard_kandungan,
    learning_standard: row.standard_pembelajaran,
    rujukan: row.rujukan,
    status: 'Progress',
    sort_order: row.sort_order > 0 ? row.sort_order : idx,
  }));

  const supabase = getSupabaseBrowserClient();
  const chunkSize = 250;
  const chunks: ClassRptSeedInsert[][] = [];

  for (let start = 0; start < payload.length; start += chunkSize) {
    chunks.push(payload.slice(start, start + chunkSize));
  }

  await Promise.all(
    chunks.map(async (chunk) => {
      const { error } = await supabase
        .from('class_rpt_items')
        .upsert(chunk as never, {
          onConflict: 'class_id,week,sort_order',
          ignoreDuplicates: true,
        });

      if (error) {
        throw new Error(`Failed to seed class_rpt_items: ${error.message}`);
      }
    }),
  );

  return { totalRows: payload.length };
}