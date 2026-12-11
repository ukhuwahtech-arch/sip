
// src/data/curriculum/seedLoader.ts
import { z } from 'zod';
import type {
  RptCurriculumDataset,
  RptUnitItem,
  SchoolLevel,
} from '@/data/curriculum/types';
import srBmYear1Data from '@/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-1.json';
import srBmYear2Data from '@/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-2.json';
import srBmYear3Data from '@/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-3.json';
import srBmYear4Data from '@/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-4.json';
import srBmYear5Data from '@/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-5.json';
import srBmYear6Data from '@/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-6.json';
import smBmYear2Data from '@/data/curriculum/rpt/sekolah-menengah/bm/sm-bm-year-2.json';

const rptUnitSchema = z.object({
  week: z.number().int().positive(),
  theme: z.string().min(1),
  topic: z.string().min(1),
  contentStandard: z.string().min(1),
  learningStandard: z.string().min(1),
});

const rptDatasetSchema = z.object({
  level: z.enum(['sekolah-rendah', 'sekolah-menengah']),
  subject: z.string().min(1),
  cohortLabel: z.string().min(1),
  items: z.array(rptUnitSchema).min(1),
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

function toNonEmptyString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function parseWeekNumber(rawWeek: unknown, fallbackIndex: number): number | null {
  if (typeof rawWeek === 'number' && Number.isInteger(rawWeek) && rawWeek > 0) {
    return rawWeek;
  }
  if (typeof rawWeek === 'string') {
    const match = /^\s*(\d+)/.exec(rawWeek);
    if (match && match[1]) {
      const parsed = Number.parseInt(match[1], 10);
      if (Number.isSafeInteger(parsed) && parsed > 0) {
        return parsed;
      }
    }
  }
  return fallbackIndex > 0 ? fallbackIndex : null;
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

function normalizeEntriesDataset(
  rawData: unknown,
  fallbackLevel: SchoolLevel,
  fallbackSubjectLabel: string,
  fallbackCohortLabel: string,
): RptCurriculumDataset {
  const root =
    rawData && typeof rawData === 'object' ? (rawData as RawRptFile) : {};
  const rawSchoolLevel = toNonEmptyString(root.schoolLevel);
  const resolvedLevel: SchoolLevel =
    rawSchoolLevel === 'sm' || rawSchoolLevel === 'sekolah-menengah'
      ? 'sekolah-menengah'
      : rawSchoolLevel === 'sr' || rawSchoolLevel === 'sekolah-rendah'
        ? 'sekolah-rendah'
        : fallbackLevel;

  const subjectLabel =
    toNonEmptyString(root.subjectLabel) || fallbackSubjectLabel;
  const yearNum =
    typeof root.year === 'number' && Number.isFinite(root.year)
      ? root.year
      : null;
  const cohortLabel =
    yearNum !== null
      ? `${resolvedLevel === 'sekolah-menengah' ? 'Tingkatan' : 'Tahun'} ${String(yearNum)}`
      : fallbackCohortLabel;
  const subject = `${subjectLabel} ${cohortLabel}`.trim();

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

    const contentStandard = toNonEmptyString(entry.standardContent);
    const learningStandard = toNonEmptyString(entry.standardPembelajaran);
    if (!contentStandard || !learningStandard) {
      continue;
    }

    const week = parseWeekNumber(entry.week, i + 1);
    if (week === null) {
      continue;
    }

    const tema =
      toNonEmptyString(entry.tema) ||
      toNonEmptyString(entry.themeFieldTitle) ||
      'Umum';
    const unit = toNonEmptyString(entry.unit);
    const aktiviti = toNonEmptyString(entry.aktiviti);
    const topic =
      aktiviti && unit
        ? `${unit} — ${aktiviti}`
        : aktiviti || unit || `Minggu ${String(week)}`;

    sortableRows.push({
      sortOrder: parseSortOrder(entry.id, i),
      rowIndex: i,
      item: {
        week,
        theme: tema,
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

  const items = sortableRows.map((entry) => entry.item);

  return rptDatasetSchema.parse({
    level: resolvedLevel,
    subject,
    cohortLabel,
    items,
  });
}

export function loadDefaultRptDatasets(): RptCurriculumDataset[] {
  const primaryDatasets = SR_BM_SOURCES.map((cfg) =>
    normalizeEntriesDataset(
      cfg.rawData,
      cfg.level,
      cfg.subjectLabel,
      cfg.cohortLabel,
    ),
  );

  const secondary = normalizeEntriesDataset(
    smBmYear2Data,
    'sekolah-menengah',
    'Bahasa Melayu',
    'Tingkatan 2',
  );

  return [...primaryDatasets, secondary];
}
