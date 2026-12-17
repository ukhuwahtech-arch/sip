// src/lib/supabase/kelasRepository.ts
'use client';

import type { z } from 'zod';
import { getSupabaseBrowserClient } from './client';
import { JADUAL_RPM_SYNC_EVENT } from './jadualRepository';
import { syncKelasMuridList } from './kelasMuridRepository';
import {
  createKelasInputSchema,
  extractYearNumber,
  formatCohortLabel,
  KELAS_JADUAL_COLUMNS,
  type KelasRecordView,
  MAX_CLASSES_PER_USER,
  MAX_JADUAL_PER_FETCH,
  MAX_MURID_PER_FETCH,
  MURID_COLUMNS,
  mapTeacherClassToView,
  parseOptionalMarkah,
  resolveColorHexFromTheme,
  TEACHER_CLASS_COLUMNS,
  type Tables,
  type TeacherClassWithColorRow,
  updateKelasInputSchema,
} from './kelasTypes';
import type { KelasJadualRow, MuridRow } from './types';

export type {
  KelasJadualInput,
  KelasMuridInput,
  KelasRecordView,
  KelasRpmViewItem,
  KelasRptStatusValue,
  MuridRecordView,
} from './kelasTypes';
export {
  createMuridRow,
  deleteMuridRow,
  updateMuridRow,
} from './kelasMuridRepository';
export {
  fetchKelasWeeklyRpm,
  setKelasRptItemDone,
} from './kelasRpmRepository';

export async function fetchUserKelasList(
  userId: string,
): Promise<KelasRecordView[]> {
  if (!userId.trim()) {
    throw new Error('Cannot fetch classes without a user ID.');
  }

  const supabase = getSupabaseBrowserClient();

  const { data: kelasData, error: kelasError } = await supabase
    .from('teacher_classes')
    .select(TEACHER_CLASS_COLUMNS)
    .eq('teacher_id', userId)
    .order('created_at', { ascending: true })
    .range(0, MAX_CLASSES_PER_USER - 1);

  if (kelasError) {
    throw new Error(`Failed to fetch teacher_classes: ${kelasError.message}`);
  }

  const classes = (kelasData ?? []) as TeacherClassWithColorRow[];
  if (classes.length === 0) {
    return [];
  }

  const kelasIds = classes.map((item) => item.id);

  const [jadualRes, muridRes] = await Promise.all([
    supabase
      .from('kelas_jadual')
      .select(KELAS_JADUAL_COLUMNS)
      .eq('user_id', userId)
      .in('kelas_id', kelasIds)
      .order('sort_order', { ascending: true })
      .range(0, MAX_JADUAL_PER_FETCH - 1),
    supabase
      .from('murid')
      .select(MURID_COLUMNS)
      .eq('user_id', userId)
      .in('kelas_id', kelasIds)
      .order('sort_order', { ascending: true })
      .range(0, MAX_MURID_PER_FETCH - 1),
  ]);

  if (jadualRes.error) {
    throw new Error(`Failed to fetch kelas_jadual: ${jadualRes.error.message}`);
  }
  if (muridRes.error) {
    throw new Error(`Failed to fetch murid: ${muridRes.error.message}`);
  }

  const jadualByKelas = new Map<string, KelasJadualRow[]>();
  for (const row of (jadualRes.data ?? []) as KelasJadualRow[]) {
    const existing = jadualByKelas.get(row.kelas_id) ?? [];
    existing.push(row);
    jadualByKelas.set(row.kelas_id, existing);
  }

  const muridByKelas = new Map<string, MuridRow[]>();
  for (const row of (muridRes.data ?? []) as MuridRow[]) {
    const existing = muridByKelas.get(row.kelas_id) ?? [];
    existing.push(row);
    muridByKelas.set(row.kelas_id, existing);
  }

  return classes.map((row) =>
    mapTeacherClassToView(
      row,
      jadualByKelas.get(row.id) ?? [],
      muridByKelas.get(row.id) ?? [],
    ),
  );
}

export async function createUserKelas(
  rawInput: z.infer<typeof createKelasInputSchema>,
): Promise<KelasRecordView> {
  const parsed = createKelasInputSchema.safeParse(rawInput);
  if (!parsed.success) {
    const message = parsed.error.issues.map((i) => i.message).join('; ');
    throw new Error(`Invalid kelas payload: ${message}`);
  }

  const input = parsed.data;
  const supabase = getSupabaseBrowserClient();
  const muridEntries = input.muridList ?? [];
  const jadualSlots = input.jadual ?? [];
  const cohortLabel = formatCohortLabel(input.tahun);
  const yearNum = extractYearNumber(input.tahun) ?? 1;
  const schoolLevel =
    input.schoolLevel ?? (yearNum >= 7 ? 'sekolah-menengah' : 'sekolah-rendah');
  const academicYear = input.academicYear ?? new Date().getFullYear();
  const kumpulan =
    input.kumpulan || muridEntries[0]?.tahapPenguasaan || 'Kumpulan 2';
  const resolvedColorHex = resolveColorHexFromTheme(input.theme);

  const classPayload: Tables['teacher_classes']['Insert'] & {
    color_hex: string;
  } = {
    teacher_id: input.userId,
    class_name: input.namaKelas,
    subject: input.subjek,
    cohort_label: cohortLabel,
    school_level: schoolLevel,
    academic_year: academicYear,
    color_hex: resolvedColorHex,
  };

  const { data: insertedClass, error: classError } = await supabase
    .from('teacher_classes')
    .insert(classPayload as never)
    .select(TEACHER_CLASS_COLUMNS)
    .single();

  if (classError || !insertedClass) {
    throw new Error(
      `Failed to create teacher_classes row: ${classError?.message ?? 'No row returned'}`,
    );
  }

  const createdClass = insertedClass as TeacherClassWithColorRow;

  const jadualPayload: Tables['kelas_jadual']['Insert'][] = jadualSlots.map(
    (slot, index) => ({
      kelas_id: createdClass.id,
      user_id: input.userId,
      hari: slot.hari,
      masa: slot.masa,
      subjek: slot.subjek || createdClass.subject,
      catatan: slot.catatan ?? '',
      sort_order: index,
    }),
  );

  const muridPayload: Tables['murid']['Insert'][] = muridEntries.map(
    (student, index) => ({
      kelas_id: createdClass.id,
      user_id: input.userId,
      nama: student.nama,
      markah: parseOptionalMarkah(student.markah),
      tahap_penguasaan: student.tahapPenguasaan ?? kumpulan,
      catatan: student.catatan ?? '',
      sort_order: index,
    }),
  );

  const jadualPromise =
    jadualPayload.length > 0
      ? supabase
          .from('kelas_jadual')
          .insert(jadualPayload as never)
          .select(KELAS_JADUAL_COLUMNS)
      : Promise.resolve({ data: [] as KelasJadualRow[], error: null });

  const muridPromise =
    muridPayload.length > 0
      ? supabase
          .from('murid')
          .insert(muridPayload as never)
          .select(MURID_COLUMNS)
      : Promise.resolve({ data: [] as MuridRow[], error: null });

  const [jadualRes, muridRes] = await Promise.all([jadualPromise, muridPromise]);

  if (jadualRes.error) {
    throw new Error(`Failed to insert kelas_jadual: ${jadualRes.error.message}`);
  }
  if (muridRes.error) {
    throw new Error(`Failed to insert murid: ${muridRes.error.message}`);
  }

  return mapTeacherClassToView(
    createdClass,
    (jadualRes.data ?? []) as KelasJadualRow[],
    (muridRes.data ?? []) as MuridRow[],
    {
      kumpulan,
      theme: input.theme,
    },
  );
}

export async function updateUserKelas(
  rawInput: z.infer<typeof updateKelasInputSchema>,
): Promise<KelasRecordView> {
  const parsed = updateKelasInputSchema.safeParse(rawInput);
  if (!parsed.success) {
    const message = parsed.error.issues.map((i) => i.message).join('; ');
    throw new Error(`Invalid kelas update payload: ${message}`);
  }

  const input = parsed.data;
  const supabase = getSupabaseBrowserClient();

  const updatePayload: Tables['teacher_classes']['Update'] & {
    color_hex?: string;
  } = {
    ...(input.namaKelas !== undefined ? { class_name: input.namaKelas } : {}),
    ...(input.subjek !== undefined ? { subject: input.subjek } : {}),
    ...(input.tahun !== undefined
      ? { cohort_label: formatCohortLabel(input.tahun) }
      : {}),
    ...(input.schoolLevel !== undefined
      ? { school_level: input.schoolLevel }
      : {}),
    ...(input.academicYear !== undefined
      ? { academic_year: input.academicYear }
      : {}),
    ...(input.theme !== undefined
      ? { color_hex: resolveColorHexFromTheme(input.theme) }
      : {}),
  };

  const { data: updatedClassRow, error: classError } = await supabase
    .from('teacher_classes')
    .update(updatePayload as never)
    .eq('id', input.kelasId)
    .eq('teacher_id', input.userId)
    .select(TEACHER_CLASS_COLUMNS)
    .single();

  if (classError || !updatedClassRow) {
    throw new Error(
      `Failed to update teacher_classes row: ${classError?.message ?? 'No row returned'}`,
    );
  }

  const updatedClass = updatedClassRow as TeacherClassWithColorRow;

  if (input.jadual !== undefined) {
    const { error: deleteJadualError } = await supabase
      .from('kelas_jadual')
      .delete()
      .eq('kelas_id', updatedClass.id)
      .eq('user_id', input.userId);

    if (deleteJadualError) {
      throw new Error(
        `Failed to clear kelas_jadual before sync: ${deleteJadualError.message}`,
      );
    }

    if (input.jadual.length > 0) {
      const jadualInsertPayload: Tables['kelas_jadual']['Insert'][] =
        input.jadual.map((slot, index) => ({
          kelas_id: updatedClass.id,
          user_id: input.userId,
          hari: slot.hari,
          masa: slot.masa,
          subjek: slot.subjek || updatedClass.subject,
          catatan: slot.catatan ?? input.kumpulan ?? '',
          sort_order: index,
        }));

      const { error: insertJadualError } = await supabase
        .from('kelas_jadual')
        .insert(jadualInsertPayload as never);

      if (insertJadualError) {
        throw new Error(
          `Failed to sync kelas_jadual slots: ${insertJadualError.message}`,
        );
      }
    }
  }

  if (input.muridList !== undefined) {
    await syncKelasMuridList({
      kelasId: updatedClass.id,
      userId: input.userId,
      muridList: input.muridList,
      fallbackKumpulan: input.kumpulan ?? '',
    });
  }

  const [jadualRes, muridRes] = await Promise.all([
    supabase
      .from('kelas_jadual')
      .select(KELAS_JADUAL_COLUMNS)
      .eq('user_id', input.userId)
      .eq('kelas_id', updatedClass.id)
      .order('sort_order', { ascending: true })
      .range(0, MAX_JADUAL_PER_FETCH - 1),
    supabase
      .from('murid')
      .select(MURID_COLUMNS)
      .eq('user_id', input.userId)
      .eq('kelas_id', updatedClass.id)
      .order('sort_order', { ascending: true })
      .range(0, MAX_MURID_PER_FETCH - 1),
  ]);

  if (jadualRes.error) {
    throw new Error(`Failed to fetch kelas_jadual: ${jadualRes.error.message}`);
  }
  if (muridRes.error) {
    throw new Error(`Failed to fetch murid: ${muridRes.error.message}`);
  }

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(JADUAL_RPM_SYNC_EVENT));
  }

  return mapTeacherClassToView(
    updatedClass,
    jadualRes.data ?? [],
    muridRes.data ?? [],
    {
      kumpulan: input.kumpulan,
      theme: input.theme,
    },
  );
}

export async function deleteUserKelas(kelasId: string): Promise<void> {
  if (!kelasId.trim()) {
    throw new Error('Cannot delete kelas without an ID.');
  }

  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase
    .from('teacher_classes')
    .delete()
    .eq('id', kelasId);

  if (error) {
    throw new Error(`Failed to delete teacher_classes row: ${error.message}`);
  }

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(JADUAL_RPM_SYNC_EVENT));
  }
}