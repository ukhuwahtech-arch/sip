// src/lib/supabase/kelasMuridRepository.ts
'use client';

import type { z } from 'zod';
import { getSupabaseBrowserClient } from './client';
import {
  type KelasMuridInput,
  MAX_MURID_PER_FETCH,
  MURID_COLUMNS,
  type MuridRecordView,
  mapMuridRowToView,
  muridMutationInputSchema,
  parseOptionalMarkah,
  type Tables,
} from './kelasTypes';
import type { MuridRow } from './types';

export async function syncKelasMuridList(params: {
  kelasId: string;
  userId: string;
  muridList: KelasMuridInput[];
  fallbackKumpulan: string;
}): Promise<void> {
  const supabase = getSupabaseBrowserClient();

  const { data: existingMuridData, error: existingMuridError } = await supabase
    .from('murid')
    .select(MURID_COLUMNS)
    .eq('kelas_id', params.kelasId)
    .eq('user_id', params.userId)
    .order('sort_order', { ascending: true })
    .range(0, MAX_MURID_PER_FETCH - 1);

  if (existingMuridError) {
    throw new Error(
      `Failed to read existing murid rows before sync: ${existingMuridError.message}`,
    );
  }

  const existingMuridRows = (existingMuridData ?? []) as MuridRow[];
  const existingById = new Map<string, MuridRow>(
    existingMuridRows.map((row) => [row.id, row]),
  );

  const resolvedKumpulan =
    params.fallbackKumpulan || existingMuridRows[0]?.tahap_penguasaan || 'Kumpulan 2';

  const keptIds = new Set<string>();
  const toUpdate: {
    id: string;
    payload: Tables['murid']['Update'];
  }[] = [];
  const toInsert: Tables['murid']['Insert'][] = [];

  params.muridList.forEach((student, index) => {
    const matchedExisting = student.id ? existingById.get(student.id) : undefined;
    const nextTahap =
      student.tahapPenguasaan ??
      matchedExisting?.tahap_penguasaan ??
      resolvedKumpulan;
    const nextMarkah =
      student.markah !== undefined
        ? parseOptionalMarkah(student.markah)
        : (matchedExisting?.markah ?? null);
    const nextCatatan =
      student.catatan !== undefined
        ? student.catatan
        : (matchedExisting?.catatan ?? '');

    if (matchedExisting) {
      keptIds.add(matchedExisting.id);
      toUpdate.push({
        id: matchedExisting.id,
        payload: {
          nama: student.nama,
          markah: nextMarkah,
          tahap_penguasaan: nextTahap,
          catatan: nextCatatan,
          sort_order: index,
        },
      });
    } else {
      toInsert.push({
        kelas_id: params.kelasId,
        user_id: params.userId,
        nama: student.nama,
        markah: nextMarkah,
        tahap_penguasaan: nextTahap,
        catatan: nextCatatan,
        sort_order: index,
      });
    }
  });

  const removedIds = existingMuridRows
    .filter((row) => !keptIds.has(row.id))
    .map((row) => row.id);

  if (removedIds.length > 0) {
    const { error: deleteMuridError } = await supabase
      .from('murid')
      .delete()
      .in('id', removedIds)
      .eq('kelas_id', params.kelasId)
      .eq('user_id', params.userId);

    if (deleteMuridError) {
      throw new Error(
        `Failed to delete removed murid rows: ${deleteMuridError.message}`,
      );
    }
  }

  if (toUpdate.length > 0) {
    const updateResults = await Promise.all(
      toUpdate.map((entry) =>
        supabase
          .from('murid')
          .update(entry.payload as never)
          .eq('id', entry.id)
          .eq('kelas_id', params.kelasId)
          .eq('user_id', params.userId),
      ),
    );
    const failedUpdate = updateResults.find((res) => res.error);
    if (failedUpdate?.error) {
      throw new Error(
        `Failed to update murid rows: ${failedUpdate.error.message}`,
      );
    }
  }

  if (toInsert.length > 0) {
    const { error: insertMuridError } = await supabase
      .from('murid')
      .insert(toInsert as never);

    if (insertMuridError) {
      throw new Error(
        `Failed to insert new murid rows: ${insertMuridError.message}`,
      );
    }
  }
}

export async function createMuridRow(
  rawInput: z.infer<typeof muridMutationInputSchema>,
): Promise<MuridRecordView> {
  const parsed = muridMutationInputSchema.safeParse(rawInput);
  if (!parsed.success) {
    const message = parsed.error.issues.map((i) => i.message).join('; ');
    throw new Error(`Invalid murid payload: ${message}`);
  }

  const input = parsed.data;
  const supabase = getSupabaseBrowserClient();

  const insertPayload: Tables['murid']['Insert'] = {
    kelas_id: input.kelasId,
    user_id: input.userId,
    nama: input.nama,
    markah: parseOptionalMarkah(input.markah),
    tahap_penguasaan: input.tahapPenguasaan ?? '',
    catatan: input.catatan ?? '',
    sort_order: input.sortOrder ?? 0,
  };

  const { data, error } = await supabase
    .from('murid')
    .insert(insertPayload as never)
    .select(MURID_COLUMNS)
    .single();

  if (error || !data) {
    throw new Error(
      `Failed to insert murid: ${error?.message ?? 'No row returned'}`,
    );
  }

  return mapMuridRowToView(data);
}

export async function updateMuridRow(
  muridId: string,
  rawInput: z.infer<typeof muridMutationInputSchema>,
): Promise<MuridRecordView> {
  if (!muridId.trim()) {
    throw new Error('Cannot update murid without an ID.');
  }

  const parsed = muridMutationInputSchema.safeParse(rawInput);
  if (!parsed.success) {
    const message = parsed.error.issues.map((i) => i.message).join('; ');
    throw new Error(`Invalid murid payload: ${message}`);
  }

  const input = parsed.data;
  const supabase = getSupabaseBrowserClient();

  const updatePayload: Tables['murid']['Update'] = {
    nama: input.nama,
    markah: parseOptionalMarkah(input.markah),
    tahap_penguasaan: input.tahapPenguasaan ?? '',
    catatan: input.catatan ?? '',
    ...(input.sortOrder !== undefined ? { sort_order: input.sortOrder } : {}),
  };

  const { data, error } = await supabase
    .from('murid')
    .update(updatePayload as never)
    .eq('id', muridId)
    .eq('user_id', input.userId)
    .select(MURID_COLUMNS)
    .single();

  if (error || !data) {
    throw new Error(
      `Failed to update murid: ${error?.message ?? 'No row returned'}`,
    );
  }

  return mapMuridRowToView(data);
}

export async function deleteMuridRow(muridId: string): Promise<void> {
  if (!muridId.trim()) {
    throw new Error('Cannot delete murid without an ID.');
  }

  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase.from('murid').delete().eq('id', muridId);
  if (error) {
    throw new Error(`Failed to delete murid: ${error.message}`);
  }
}