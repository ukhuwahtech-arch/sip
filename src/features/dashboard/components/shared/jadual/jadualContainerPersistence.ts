// src/features/dashboard/components/shared/jadual/jadualContainerPersistence.ts
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import {
  syncClassRptEntriesOnCreate,
} from '@/lib/supabase/rptSync';
import type {
  KelasCardData,
  KelasMuridEntry,
} from '../kelas/KelasCard';

export const MAX_AUTO_MURID_COUNT = 200;

export type MuridByClassMap = Map<string, KelasMuridEntry[]>;

export interface TeacherClassInsertRow {
  teacher_id: string;
  class_name: string;
  singkatan: string;
  cohort_label: string;
  subject: string;
  school_level: string;
  academic_year: number;
  color_hex: string;
}

export interface KelasJadualInsertRow {
  kelas_id: string;
  user_id: string;
  hari: string;
  masa: string;
  subjek: string;
  catatan: string | null;
  sort_order: number;
}

export interface MuridInsertRow {
  kelas_id: string;
  user_id: string;
  nama: string;
  markah: number | null;
  tahap_penguasaan: string;
  catatan: string;
  sort_order: number;
}

export interface MuridDbRow {
  id: string;
  kelas_id: string;
  user_id: string;
  nama: string;
  markah: number | string | null;
  tahap_penguasaan: string | null;
  sort_order: number;
}

export interface DbError {
  message: string;
}

export interface ClassInsertQuery {
  insert(values: TeacherClassInsertRow): {
    select(columns: 'id'): {
      single(): Promise<{
        data: { id?: string } | null;
        error: DbError | null;
      }>;
    };
  };
}

export interface JadualInsertQuery {
  insert(values: KelasJadualInsertRow[]): Promise<{
    error: DbError | null;
  }>;
}

export interface MuridSelectFilter {
  eq(
    column: 'user_id',
    value: string,
  ): {
    order(
      column: 'sort_order',
      options: { ascending: boolean },
    ): {
      order(
        column: 'nama',
        options: { ascending: boolean },
      ): Promise<{
        data: MuridDbRow[] | null;
        error: DbError | null;
      }>;
    };
  };
}

export interface MuridQueryBuilder {
  select(
    columns: 'id, kelas_id, user_id, nama, markah, tahap_penguasaan, sort_order',
  ): {
    in(column: 'kelas_id', values: readonly string[]): MuridSelectFilter;
    eq(column: 'kelas_id', value: string): MuridSelectFilter;
  };
  insert(values: MuridInsertRow[]): Promise<{
    error: DbError | null;
  }>;
}

export interface JadualDbClient {
  from(table: 'teacher_classes'): ClassInsertQuery;
  from(table: 'kelas_jadual'): JadualInsertQuery;
  from(table: 'murid'): MuridQueryBuilder;
}

export function normalizeHexColor(rawHex: unknown): string | undefined {
  if (typeof rawHex !== 'string') {
    return undefined;
  }
  const trimmed = rawHex.trim();
  if (!trimmed) {
    return undefined;
  }
  const withHash = trimmed.startsWith('#') ? trimmed : `#${trimmed}`;
  if (/^#[0-9a-fA-F]{3}([0-9a-fA-F]{3})?$/.test(withHash)) {
    return withHash;
  }
  return undefined;
}

export function parseNumericMarkah(
  raw: number | string | null | undefined,
): number | undefined {
  if (raw === null || raw === undefined || raw === '') {
    return undefined;
  }
  const num = typeof raw === 'number' ? raw : Number(raw);
  return Number.isFinite(num) ? num : undefined;
}

function parsePositiveStudentCount(raw: unknown): number {
  if (typeof raw === 'number' && Number.isFinite(raw)) {
    return Math.min(MAX_AUTO_MURID_COUNT, Math.max(0, Math.floor(raw)));
  }
  if (typeof raw === 'string') {
    const match = raw.trim().match(/\d+/);
    if (!match) {
      return 0;
    }
    const parsed = Number.parseInt(match[0], 10);
    if (!Number.isFinite(parsed)) {
      return 0;
    }
    return Math.min(MAX_AUTO_MURID_COUNT, Math.max(0, parsed));
  }
  return 0;
}

export function resolveTargetMuridCount(newKelas: KelasCardData): number {
  const rec = newKelas as unknown as Record<string, unknown>;
  const countCandidates = [
    rec.jumlahMurid,
    rec.jumlah_murid,
    rec.muridCount,
    rec.murid_count,
    rec.studentCount,
    rec.student_count,
  ];

  for (const candidate of countCandidates) {
    const parsed = parsePositiveStudentCount(candidate);
    if (parsed > 0) {
      return parsed;
    }
  }

  return Array.isArray(newKelas.muridList) ? newKelas.muridList.length : 0;
}

export async function fetchMuridByClassIds(
  db: JadualDbClient,
  userId: string,
  classIds: readonly string[],
): Promise<MuridByClassMap> {
  const muridMap: MuridByClassMap = new Map();
  if (classIds.length === 0) {
    return muridMap;
  }

  const { data, error } = await db
    .from('murid')
    .select('id, kelas_id, user_id, nama, markah, tahap_penguasaan, sort_order')
    .in('kelas_id', classIds)
    .eq('user_id', userId)
    .order('sort_order', { ascending: true })
    .order('nama', { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  for (const row of data ?? []) {
    const list = muridMap.get(row.kelas_id) ?? [];
    const numericMarkah = parseNumericMarkah(row.markah);
    const entry: KelasMuridEntry = {
      id: row.id,
      nama: row.nama,
      ...(numericMarkah !== undefined ? { markah: numericMarkah } : {}),
      ...(row.tahap_penguasaan ? { tahapPenguasaan: row.tahap_penguasaan } : {}),
    };
    list.push(entry);
    muridMap.set(row.kelas_id, list);
  }

  return muridMap;
}

export async function syncAutoGeneratedMuridOnCreate(params: {
  db: JadualDbClient;
  kelasId: string;
  userId: string;
  count: number;
}): Promise<void> {
  const { db, kelasId, userId, count } = params;
  if (count <= 0) {
    return;
  }

  const { data: existingRows, error: fetchError } = await db
    .from('murid')
    .select('id, kelas_id, user_id, nama, markah, tahap_penguasaan, sort_order')
    .eq('kelas_id', kelasId)
    .eq('user_id', userId)
    .order('sort_order', { ascending: true })
    .order('nama', { ascending: true });

  if (fetchError) {
    throw new Error(fetchError.message);
  }

  const existingNames = new Set<string>();
  const existingOrders = new Set<number>();

  for (const row of existingRows ?? []) {
    if (typeof row.nama === 'string' && row.nama.trim()) {
      existingNames.add(row.nama.trim().toLowerCase());
    }
    if (typeof row.sort_order === 'number') {
      existingOrders.add(row.sort_order);
    }
  }

  const rowsToInsert: MuridInsertRow[] = [];
  for (let i = 1; i <= count; i += 1) {
    const defaultName = `Murid ${String(i)}`;
    const sortOrder = i - 1;

    if (
      existingNames.has(defaultName.toLowerCase()) ||
      existingOrders.has(sortOrder)
    ) {
      continue;
    }

    existingNames.add(defaultName.toLowerCase());
    existingOrders.add(sortOrder);

    rowsToInsert.push({
      kelas_id: kelasId,
      user_id: userId,
      nama: defaultName,
      markah: null,
      tahap_penguasaan: '',
      catatan: '',
      sort_order: sortOrder,
    });
  }

  if (rowsToInsert.length === 0) {
    return;
  }

  const { error: insertError } = await db.from('murid').insert(rowsToInsert);
  if (insertError) {
    throw new Error(insertError.message);
  }
}

export async function persistNewKelasInJadualToSupabase(
  activeUserId: string,
  newKelas: KelasCardData,
): Promise<string> {
  const db = getSupabaseBrowserClient() as unknown as JadualDbClient;
  const cohortLabel = String(newKelas.tahun).trim() || 'Tahun 1';
  const colorHex = normalizeHexColor(newKelas.theme?.headerHex) ?? '#22c55e';
  const rec = newKelas as unknown as Record<string, unknown>;
  const singkatanVal =
    typeof rec.singkatan === 'string' && rec.singkatan.trim()
      ? rec.singkatan.trim()
      : newKelas.namaKelas.trim();

  const classPayload: TeacherClassInsertRow = {
    teacher_id: activeUserId,
    class_name: newKelas.namaKelas.trim(),
    singkatan: singkatanVal,
    cohort_label: cohortLabel,
    subject: newKelas.subjek.trim(),
    school_level: 'sekolah-rendah',
    academic_year: new Date().getFullYear(),
    color_hex: colorHex,
  };

  const { data: insertedClass, error: classError } = await db
    .from('teacher_classes')
    .insert(classPayload)
    .select('id')
    .single();

  if (classError || !insertedClass?.id) {
    throw new Error(classError?.message ?? 'Gagal menyimpan kelas baharu.');
  }

  const persistedClassId = insertedClass.id;

  if (newKelas.jadual && newKelas.jadual.length > 0) {
    const slotRows: KelasJadualInsertRow[] = newKelas.jadual.map((slot, idx) => ({
      kelas_id: persistedClassId,
      user_id: activeUserId,
      hari: slot.hari,
      masa: slot.masa,
      subjek: slot.subjek || newKelas.subjek.trim(),
      catatan: slot.catatan ?? singkatanVal,
      sort_order: idx,
    }));

    const { error: slotError } = await db
      .from('kelas_jadual')
      .insert(slotRows);

    if (slotError) {
      throw new Error(slotError.message);
    }
  }

  const targetMuridCount = resolveTargetMuridCount(newKelas);
  await syncAutoGeneratedMuridOnCreate({
    db,
    kelasId: persistedClassId,
    userId: activeUserId,
    count: targetMuridCount,
  });

  await syncClassRptEntriesOnCreate({
    classId: persistedClassId,
    teacherId: activeUserId,
    tahun: cohortLabel,
    subjek: newKelas.subjek.trim(),
  });

  return persistedClassId;
}