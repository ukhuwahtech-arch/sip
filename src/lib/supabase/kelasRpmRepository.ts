// src/lib/supabase/kelasRpmRepository.ts
'use client';

import { getSupabaseBrowserClient } from './client';
import { JADUAL_RPM_SYNC_EVENT } from './jadualRepository';
import {
  CLASS_RPT_ITEM_COLUMNS,
  type KelasRpmViewItem,
  type KelasRptStatusValue,
  MAX_RPT_ITEMS_PER_CLASS,
  setRptItemDoneSchema,
  type Tables,
} from './kelasTypes';
import type { ClassRptItemRow } from './types';

export async function fetchKelasWeeklyRpm(params: {
  kelasId: string;
  tahun: string | number;
  subjek: string;
  weekNumber?: number;
}): Promise<KelasRpmViewItem[]> {
  if (!params.kelasId.trim() || !params.subjek.trim()) {
    return [];
  }

  const supabase = getSupabaseBrowserClient();

  let query = supabase
    .from('class_rpt_items')
    .select(CLASS_RPT_ITEM_COLUMNS)
    .eq('class_id', params.kelasId)
    .order('week', { ascending: true })
    .order('sort_order', { ascending: true })
    .range(0, MAX_RPT_ITEMS_PER_CLASS - 1);

  if (typeof params.weekNumber === 'number') {
    query = query.eq('week', params.weekNumber);
  }

  const { data, error } = await query;

  if (error) {
    throw new Error(`Failed to fetch class_rpt_items: ${error.message}`);
  }

  const rows = (data ?? []) as ClassRptItemRow[];
  return rows.map((item) => {
    const normalized = item.status.trim().toLowerCase();
    const isDone = normalized === 'done' || normalized === 'selesai';
    const status: KelasRptStatusValue = isDone ? 'Done' : 'Progress';

    return {
      id: item.id,
      rptId: item.id,
      minggu: `Minggu ${item.week}`,
      weekNumber: item.week,
      tema: item.theme,
      unit: item.cohort_label,
      tajuk: item.topic,
      standardKandungan: item.content_standard,
      standardPembelajaran: item.learning_standard,
      rujukan: item.rujukan,
      fokus: item.topic,
      isDone,
      status,
    };
  });
}

export async function setKelasRptItemDone(params: {
  userId: string;
  kelasId: string;
  rptItemId: string;
  weekNumber: number;
  isDone: boolean;
  namaKelas?: string;
  tahun?: string | number;
  subjek?: string;
}): Promise<void> {
  const parsed = setRptItemDoneSchema.safeParse(params);
  if (!parsed.success) {
    const message = parsed.error.issues.map((i) => i.message).join('; ');
    throw new Error(`Invalid RPT progress payload: ${message}`);
  }

  const valid = parsed.data;
  const supabase = getSupabaseBrowserClient();
  const nextStatus: KelasRptStatusValue = valid.isDone ? 'Done' : 'Progress';

  const rptUpdatePayload: Tables['class_rpt_items']['Update'] = {
    status: nextStatus,
  };

  const { error } = await supabase
    .from('class_rpt_items')
    .update(rptUpdatePayload as never)
    .eq('id', valid.rptItemId)
    .eq('class_id', valid.kelasId)
    .eq('teacher_id', valid.userId);

  if (error) {
    throw new Error(`Failed to update class_rpt_items status: ${error.message}`);
  }

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(JADUAL_RPM_SYNC_EVENT));
  }
}