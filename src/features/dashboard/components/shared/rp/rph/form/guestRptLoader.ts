// src/features/dashboard/components/shared/rp/rph/form/guestRptLoader.ts
import srBmYear1Data from "@/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-1.json";
import srBmYear2Data from "@/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-2.json";
import srBmYear3Data from "@/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-3.json";
import srBmYear4Data from "@/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-4.json";
import srBmYear5Data from "@/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-5.json";
import srBmYear6Data from "@/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-6.json";
import {
  formatNumberedSubItems,
  type TraceRptItemRow,
} from "./rphFormHelperTemaTrace";

export type SchoolLevel = "sekolah-rendah" | "sekolah-menengah";
export type SupportedRptSubject = "bm";

export interface RptUnitItem {
  week: number;
  theme: string;
  topic: string;
  contentStandard: string;
  learningStandard: string;
}

export interface RptCurriculumDataset {
  level: SchoolLevel;
  subject: string;
  cohortLabel: string;
  items: RptUnitItem[];
}

export interface ParsedKelasYear {
  year: 1 | 2 | 3 | 4 | 5 | 6;
  remainder: string;
}

export const GUEST_MISSING_YEAR_MESSAGE =
  "Sila masukkan tahun di awal kelas (cth: 5 Cendawan)";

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

interface SrBmSourceConfig {
  year: 1 | 2 | 3 | 4 | 5 | 6;
  rawData: unknown;
}

const SR_BM_SOURCES: readonly SrBmSourceConfig[] = [
  { year: 1, rawData: srBmYear1Data },
  { year: 2, rawData: srBmYear2Data },
  { year: 3, rawData: srBmYear3Data },
  { year: 4, rawData: srBmYear4Data },
  { year: 5, rawData: srBmYear5Data },
  { year: 6, rawData: srBmYear6Data },
] as const;

function toCleanString(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim();
}

function parseWeekNumber(rawWeek: unknown): number {
  if (typeof rawWeek === "number" && Number.isInteger(rawWeek) && rawWeek >= 0) {
    return rawWeek;
  }
  if (typeof rawWeek === "string") {
    const match = /^\s*(\d+)/.exec(rawWeek);
    if (match?.[1]) {
      const parsed = Number.parseInt(match[1], 10);
      if (Number.isSafeInteger(parsed) && parsed >= 0) return parsed;
    }
  }
  return 0;
}

function parseSortOrder(rawId: unknown, fallbackIndex: number): number {
  if (typeof rawId === "string") {
    const match = /-(\d+)$/.exec(rawId.trim());
    if (match?.[1]) {
      const parsed = Number.parseInt(match[1], 10);
      if (Number.isSafeInteger(parsed) && parsed >= 0) return parsed;
    }
  }
  return fallbackIndex;
}

function normalizeSrBmDataset(cfg: SrBmSourceConfig): RptCurriculumDataset {
  const root =
    cfg.rawData && typeof cfg.rawData === "object"
      ? (cfg.rawData as RawRptFile)
      : {};
  const subject = toCleanString(root.subjectLabel) || "Bahasa Melayu";
  const cohortLabel = `Tahun ${String(cfg.year)}`;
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
    if (!entry || typeof entry !== "object") continue;

    const week = parseWeekNumber(entry.week);
    const theme =
      toCleanString(entry.tema) ||
      toCleanString(entry.themeFieldTitle) ||
      "Umum";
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
    if (a.item.week !== b.item.week) return a.item.week - b.item.week;
    if (a.sortOrder !== b.sortOrder) return a.sortOrder - b.sortOrder;
    return a.rowIndex - b.rowIndex;
  });

  const seenKeys = new Set<string>();
  const items: RptUnitItem[] = [];

  for (const row of sortableRows) {
    const dedupeKey = [
      String(row.item.week),
      row.item.theme,
      row.item.topic,
      row.item.contentStandard,
      row.item.learningStandard,
    ].join("||");

    if (seenKeys.has(dedupeKey)) continue;
    seenKeys.add(dedupeKey);
    items.push(row.item);
  }

  return {
    level: "sekolah-rendah",
    subject,
    cohortLabel,
    items,
  };
}

const SR_BM_DATASETS_BY_YEAR = new Map<number, RptCurriculumDataset>(
  SR_BM_SOURCES.map((cfg) => [cfg.year, normalizeSrBmDataset(cfg)]),
);

export function parseYearFromKelas(kelasValue: string): ParsedKelasYear | null {
  const trimmed = kelasValue.trim();
  if (!trimmed) return null;

  const match = /^([1-6])(?:\s+|[-–—]|$)(.*)$/.exec(trimmed);
  if (!match) return null;

  const yearNum = Number(match[1]) as 1 | 2 | 3 | 4 | 5 | 6;
  return {
    year: yearNum,
    remainder: (match[2] ?? "").trim(),
  };
}

export function normalizeGuestSubject(
  subjectValue: string,
): SupportedRptSubject | null {
  const lower = subjectValue.trim().toLowerCase();
  if (!lower) return null;
  if (
    lower === "bm" ||
    lower === "b. melayu" ||
    lower === "b.melayu" ||
    lower === "bahasa melayu"
  ) {
    return "bm";
  }
  return null;
}

export function loadGuestRptItems(params: {
  subject: string;
  kelas: string;
  minggu?: number | string | undefined;
}): {
  items: TraceRptItemRow[];
  errorMessage: string | null;
} {
  const subjectKey = normalizeGuestSubject(params.subject);
  if (!subjectKey) {
    return { items: [], errorMessage: null };
  }

  const parsedYear = parseYearFromKelas(params.kelas);
  if (!parsedYear) {
    return {
      items: [],
      errorMessage: params.kelas.trim() ? GUEST_MISSING_YEAR_MESSAGE : null,
    };
  }

  const dataset = SR_BM_DATASETS_BY_YEAR.get(parsedYear.year);
  if (!dataset) {
    return { items: [], errorMessage: null };
  }

  const allRows: TraceRptItemRow[] = dataset.items.map((item, idx) => ({
    id: `guest-sr-bm-y${String(parsedYear.year)}-w${String(item.week)}-${String(idx)}`,
    week: item.week > 0 ? item.week : null,
    theme: item.theme,
    topic: item.topic,
    content_standard: formatNumberedSubItems(item.contentStandard),
    learning_standard: formatNumberedSubItems(item.learningStandard),
    status: "progress",
  }));

  const targetWeek =
    typeof params.minggu === "number"
      ? params.minggu
      : typeof params.minggu === "string"
        ? Number.parseInt(params.minggu.replace(/\D+/g, ""), 10)
        : Number.NaN;

  if (Number.isFinite(targetWeek)) {
    return {
      items: allRows.filter((r) => r.week === targetWeek),
      errorMessage: null,
    };
  }

  return { items: allRows, errorMessage: null };
}