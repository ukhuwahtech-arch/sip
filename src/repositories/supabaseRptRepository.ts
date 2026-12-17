// src/repositories/supabaseRptRepository.ts
import type {
  RptCurriculumDataset,
  RptUnitItem,
  SchoolLevel,
} from '@/data/curriculum/types';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export type RptEntryStatus = 'Progress' | 'Done';

export interface ClassRptRecordInput {
  classId: string;
  teacherId: string;
  subject: string;
  cohortLabel: string;
  items: readonly RptUnitItem[];
}

interface ClassRptDbRow {
  id: string;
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
  status?: string | null;
  sort_order: number;
}

interface ClassRptUpsertRow {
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
  status: RptEntryStatus;
  sort_order: number;
  updated_at: string;
}

export type SyncedRptUnitItem = RptUnitItem & {
  id?: string | undefined;
  status?: RptEntryStatus | undefined;
};

function normalizeRptStatus(raw: unknown): RptEntryStatus {
  return raw === 'Done' ? 'Done' : 'Progress';
}

function resolveSchoolLevel(cohortLabel: string): SchoolLevel {
  return cohortLabel.toLowerCase().includes('tingkatan')
    ? 'sekolah-menengah'
    : 'sekolah-rendah';
}

function extractRujukan(item: RptUnitItem): string {
  const raw = item as RptUnitItem & {
    bt?: unknown;
    ba?: unknown;
    rujukan?: unknown;
  };
  const parts: string[] = [];
  if (typeof raw.bt === 'string' && raw.bt.trim()) {
    parts.push(
      raw.bt.trim().toUpperCase().startsWith('BT')
        ? raw.bt.trim()
        : `BT ${raw.bt.trim()}`
    );
  }
  if (typeof raw.ba === 'string' && raw.ba.trim()) {
    parts.push(
      raw.ba.trim().toUpperCase().startsWith('BA')
        ? raw.ba.trim()
        : `BA ${raw.ba.trim()}`
    );
  }
  if (parts.length > 0) {
    return parts.join(' / ');
  }
  return typeof raw.rujukan === 'string' ? raw.rujukan.trim() : '';
}

export class SupabaseRptRepository {
  async seedClassRptFromCurriculum(input: ClassRptRecordInput): Promise<void> {
    if (input.items.length === 0) {
      return;
    }

    const supabase = createServerSupabaseClient();
    const nowIso = new Date().toISOString();

    const rows: ClassRptUpsertRow[] = input.items.map((item, idx) => ({
      class_id: input.classId,
      teacher_id: input.teacherId,
      subject: input.subject,
      cohort_label: input.cohortLabel,
      week: item.week,
      theme: item.theme ?? '',
      topic: item.topic ?? '',
      content_standard: item.contentStandard ?? '',
      learning_standard: item.learningStandard ?? '',
      rujukan: extractRujukan(item),
      status: 'Progress',
      sort_order: idx,
      updated_at: nowIso,
    }));

    const { error } = await supabase
      .from('class_rpt_items')
      .upsert(rows as never, { onConflict: 'class_id,week,sort_order' });

    if (error) {
      throw new Error(`CLASS_RPT_SEED_FAILED:${error.message}`);
    }
  }

  async getTeacherClassRptDatasets(
    teacherId: string,
    classId?: string
  ): Promise<RptCurriculumDataset[]> {
    const supabase = createServerSupabaseClient();
    let query = supabase
      .from('class_rpt_items')
      .select('*')
      .eq('teacher_id', teacherId)
      .order('week', { ascending: true })
      .order('sort_order', { ascending: true });

    if (classId) {
      query = query.eq('class_id', classId);
    }

    const { data, error } = await query;
    if (error) {
      throw new Error(`CLASS_RPT_FETCH_FAILED:${error.message}`);
    }

    const rows = (data ?? []) as unknown as ClassRptDbRow[];
    if (rows.length === 0) {
      return [];
    }

    const grouped = new Map<string, ClassRptDbRow[]>();
    for (const row of rows) {
      const key = `${row.class_id}::${row.subject}::${row.cohort_label}`;
      const list = grouped.get(key) ?? [];
      list.push(row);
      grouped.set(key, list);
    }

    const datasets: RptCurriculumDataset[] = [];
    for (const [, groupRows] of grouped.entries()) {
      const first = groupRows[0];
      if (!first) {
        continue;
      }

      const items: SyncedRptUnitItem[] = groupRows.map((r) => ({
        id: r.id,
        week: r.week,
        theme: r.theme,
        topic: r.topic,
        contentStandard: r.content_standard,
        learningStandard: r.learning_standard,
        status: normalizeRptStatus(r.status),
        ...(r.rujukan ? { rujukan: r.rujukan } : {}),
      }));

      datasets.push({
        level: resolveSchoolLevel(first.cohort_label),
        subject: first.subject,
        cohortLabel: first.cohort_label,
        items,
      });
    }

    return datasets;
  }

  async toggleClassRptItemStatus(
    itemId: string,
    teacherId: string,
    nextStatus: RptEntryStatus
  ): Promise<{ id: string; status: RptEntryStatus }> {
    const supabase = createServerSupabaseClient();
    const { data, error } = await supabase
      .from('class_rpt_items')
      .update({
        status: nextStatus,
        updated_at: new Date().toISOString(),
      } as never)
      .eq('id', itemId)
      .eq('teacher_id', teacherId)
      .select('id, status')
      .single<{ id: string; status: string }>();

    if (error || !data) {
      throw new Error(
        `CLASS_RPT_STATUS_UPDATE_FAILED:${error?.message ?? 'NO_ROW_RETURNED'}`
      );
    }

    return {
      id: data.id,
      status: normalizeRptStatus(data.status),
    };
  }

  async deleteClassRptByClassId(classId: string, teacherId: string): Promise<void> {
    const supabase = createServerSupabaseClient();
    const { error } = await supabase
      .from('class_rpt_items')
      .delete()
      .eq('class_id', classId)
      .eq('teacher_id', teacherId);

    if (error) {
      throw new Error(`CLASS_RPT_DELETE_FAILED:${error.message}`);
    }
  }
}

export const supabaseRptRepository = new SupabaseRptRepository();