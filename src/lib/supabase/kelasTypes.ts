// src/lib/supabase/kelasTypes.ts
'use client';

import { z } from 'zod';
import { buildColorToneSet } from '@/features/dashboard/components/shared/kelas/CreateClassColorPick';
import type {
  Database,
  KelasJadualRow,
  MuridRow,
  TeacherClassRow,
} from './types';

export type KelasRptStatusValue = 'Progress' | 'Done';

export const MAX_CLASSES_PER_USER = 100;
export const MAX_JADUAL_PER_FETCH = 3000;
export const MAX_MURID_PER_FETCH = 20000;
export const MAX_RPT_ITEMS_PER_CLASS = 250;
export const DEFAULT_CLASS_COLOR_HEX = '#22c55e';

export type Tables = Database['public']['Tables'];
export type TeacherClassWithColorRow = TeacherClassRow & {
  color_hex?: string | null;
};

export interface KelasJadualInput {
  id?: string | undefined;
  hari: string;
  masa: string;
  subjek: string;
  catatan?: string | undefined;
}

export interface KelasMuridInput {
  id?: string | undefined;
  nama: string;
  markah?: number | string | null | undefined;
  tahapPenguasaan?: string | undefined;
  catatan?: string | undefined;
}

export interface KelasRpmViewItem {
  id: string;
  rptId: string;
  minggu: string;
  weekNumber: number;
  tema: string;
  unit: string;
  tajuk: string;
  standardKandungan: string;
  standardPembelajaran: string;
  rujukan: string;
  fokus: string;
  isDone: boolean;
  status: KelasRptStatusValue;
}

export interface KelasRecordView {
  id: string;
  userId: string;
  namaKelas: string;
  tahun: string;
  subjek: string;
  schoolLevel: string;
  academicYear: number;
  jumlahMurid: number;
  kumpulan: string;
  jadual: KelasJadualInput[];
  muridList: KelasMuridInput[];
  theme: {
    surfaceHex: string;
    headerHex: string;
    badgeClass: string;
  };
}

export interface MuridRecordView {
  id: string;
  kelasId: string;
  userId: string;
  nama: string;
  markah: number | null;
  tahapPenguasaan: string;
  catatan: string;
  sortOrder: number;
}

export const DEFAULT_THEME = buildColorToneSet(DEFAULT_CLASS_COLOR_HEX).cardTheme;

export const TEACHER_CLASS_COLUMNS =
  'id, teacher_id, class_name, subject, cohort_label, school_level, academic_year, color_hex, created_at, updated_at';

export const KELAS_JADUAL_COLUMNS =
  'id, kelas_id, user_id, hari, masa, start_minutes, end_minutes, subjek, catatan, sort_order, created_at';

export const MURID_COLUMNS =
  'id, kelas_id, user_id, nama, markah, tahap_penguasaan, catatan, sort_order, created_at, updated_at';

export const CLASS_RPT_ITEM_COLUMNS =
  'id, class_id, teacher_id, subject, cohort_label, week, theme, topic, content_standard, learning_standard, rujukan, status, sort_order, created_at, updated_at';

export const themeSchema = z.object({
  surfaceHex: z.string().trim().min(1),
  headerHex: z.string().trim().min(1),
  badgeClass: z.string().trim().min(1),
});

export const createKelasInputSchema = z.object({
  userId: z.string().trim().min(1, 'User ID is required'),
  namaKelas: z.string().trim().min(1, 'Class name is required').max(120),
  tahun: z.union([z.string().trim().min(1), z.number().int().positive()]),
  subjek: z.string().trim().min(1, 'Subject is required').max(120),
  schoolLevel: z.string().trim().min(1).max(60).optional(),
  academicYear: z.number().int().min(2000).max(2100).optional(),
  kumpulan: z.string().trim().max(80).optional(),
  jadual: z
    .array(
      z.object({
        hari: z.string().trim().min(1),
        masa: z.string().trim().min(1),
        subjek: z.string().trim().min(1),
        catatan: z.string().optional(),
      }),
    )
    .optional(),
  muridList: z
    .array(
      z.object({
        nama: z.string().trim().min(1),
        markah: z.union([z.number(), z.string(), z.null()]).optional(),
        tahapPenguasaan: z.string().optional(),
        catatan: z.string().optional(),
      }),
    )
    .optional(),
  theme: themeSchema.optional(),
});

export const updateKelasInputSchema = z.object({
  kelasId: z.string().trim().min(1, 'Kelas ID is required'),
  userId: z.string().trim().min(1, 'User ID is required'),
  namaKelas: z.string().trim().min(1, 'Class name is required').max(120).optional(),
  tahun: z.union([z.string().trim().min(1), z.number().int().positive()]).optional(),
  subjek: z.string().trim().min(1, 'Subject is required').max(120).optional(),
  schoolLevel: z.string().trim().min(1).max(60).optional(),
  academicYear: z.number().int().min(2000).max(2100).optional(),
  kumpulan: z.string().trim().max(80).optional(),
  jadual: z
    .array(
      z.object({
        id: z.string().optional(),
        hari: z.string().trim().min(1),
        masa: z.string().trim().min(1),
        subjek: z.string().trim().min(1),
        catatan: z.string().optional(),
      }),
    )
    .optional(),
  muridList: z
    .array(
      z.object({
        id: z.string().optional(),
        nama: z.string().trim().min(1),
        markah: z.union([z.number(), z.string(), z.null()]).optional(),
        tahapPenguasaan: z.string().optional(),
        catatan: z.string().optional(),
      }),
    )
    .optional(),
  theme: themeSchema.optional(),
});

export const muridMutationInputSchema = z.object({
  userId: z.string().trim().min(1, 'User ID is required'),
  kelasId: z.string().trim().min(1, 'Kelas ID is required'),
  nama: z.string().trim().min(1, 'Student name is required').max(160),
  markah: z.union([z.number(), z.string(), z.null()]).optional(),
  tahapPenguasaan: z.string().trim().max(60).optional(),
  catatan: z.string().trim().max(400).optional(),
  sortOrder: z.number().int().nonnegative().optional(),
});

export const setRptItemDoneSchema = z.object({
  userId: z.string().trim().min(1, 'User ID is required'),
  kelasId: z.string().trim().min(1, 'Kelas ID is required'),
  rptItemId: z.string().trim().min(1, 'RPT item ID is required'),
  weekNumber: z.number().int().nonnegative('Week number must be 0 or greater'),
  isDone: z.boolean(),
  namaKelas: z.string().trim().optional(),
  tahun: z.union([z.string().trim(), z.number().int()]).optional(),
  subjek: z.string().trim().optional(),
});

export function extractYearNumber(tahun: string | number): number | null {
  const match = String(tahun).match(/\d+/);
  if (!match) {
    return null;
  }
  const parsed = Number.parseInt(match[0], 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

export function formatCohortLabel(tahun: string | number): string {
  const raw = String(tahun).trim();
  if (!raw) {
    return 'Tahun 1';
  }
  if (/^tahun\s+\d+/i.test(raw)) {
    return raw;
  }
  const num = extractYearNumber(raw);
  return num !== null ? `Tahun ${num}` : raw;
}

export function parseOptionalMarkah(
  value: number | string | null | undefined,
): number | null {
  if (value === null || value === undefined || value === '') {
    return null;
  }
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : null;
  }
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : null;
}

export function resolveColorHexFromTheme(
  theme?: {
    surfaceHex: string;
    headerHex: string;
    badgeClass: string;
  },
  fallbackHex: string = DEFAULT_CLASS_COLOR_HEX,
): string {
  const candidate = theme?.headerHex?.trim() || fallbackHex.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(candidate)) {
    return candidate.toLowerCase();
  }
  return DEFAULT_CLASS_COLOR_HEX;
}

export function buildThemeFromRowOrInput(
  rowColorHex: string | null | undefined,
  explicitTheme?: {
    surfaceHex: string;
    headerHex: string;
    badgeClass: string;
  },
): {
  surfaceHex: string;
  headerHex: string;
  badgeClass: string;
} {
  const trimmedRowHex = rowColorHex?.trim();
  if (trimmedRowHex && /^#[0-9a-fA-F]{6}$/.test(trimmedRowHex)) {
    const toneSet = buildColorToneSet(trimmedRowHex, explicitTheme);
    return {
      surfaceHex: explicitTheme?.surfaceHex || toneSet.cardTheme.surfaceHex,
      headerHex: toneSet.cardTheme.headerHex,
      badgeClass: explicitTheme?.badgeClass || toneSet.cardTheme.badgeClass,
    };
  }

  if (explicitTheme) {
    return explicitTheme;
  }

  return { ...DEFAULT_THEME };
}

export function mapTeacherClassToView(
  classRow: TeacherClassWithColorRow,
  jadualRows: KelasJadualRow[],
  muridRows: MuridRow[],
  options?: {
    kumpulan?: string | undefined;
    theme?:
      | {
          surfaceHex: string;
          headerHex: string;
          badgeClass: string;
        }
      | undefined;
  },
): KelasRecordView {
  const sortedMurid = [...muridRows].sort((a, b) => a.sort_order - b.sort_order);
  const derivedKumpulan =
    options?.kumpulan || sortedMurid[0]?.tahap_penguasaan || 'Kumpulan 2';

  return {
    id: classRow.id,
    userId: classRow.teacher_id,
    namaKelas: classRow.class_name,
    tahun: classRow.cohort_label,
    subjek: classRow.subject,
    schoolLevel: classRow.school_level,
    academicYear: classRow.academic_year,
    jumlahMurid: sortedMurid.length,
    kumpulan: derivedKumpulan,
    jadual: [...jadualRows]
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((slot) => ({
        id: slot.id,
        hari: slot.hari,
        masa: slot.masa,
        subjek: slot.subjek,
        catatan: slot.catatan,
      })),
    muridList: sortedMurid.map((student) => ({
      id: student.id,
      nama: student.nama,
      markah: student.markah,
      tahapPenguasaan: student.tahap_penguasaan,
      catatan: student.catatan,
    })),
    theme: buildThemeFromRowOrInput(classRow.color_hex, options?.theme),
  };
}

export function mapMuridRowToView(row: MuridRow): MuridRecordView {
  return {
    id: row.id,
    kelasId: row.kelas_id,
    userId: row.user_id,
    nama: row.nama,
    markah: row.markah,
    tahapPenguasaan: row.tahap_penguasaan,
    catatan: row.catatan,
    sortOrder: row.sort_order,
  };
}