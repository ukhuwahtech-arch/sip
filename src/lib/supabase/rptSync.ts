// src/lib/supabase/rptSync.ts
import { loadDefaultRptDatasets } from '@/data/curriculum/seedLoader';
import type { RptCurriculumDataset, RptUnitItem } from '@/data/curriculum/types';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import type { Database } from '@/lib/supabase/types';
import type { RptContainerUnitItem, RptRowStatus } from '@/features/dashboard/components/shared/rp/rpt/RptMainContainer';

type ClassRptItemInsert = Database['public']['Tables']['class_rpt_items']['Insert'];
type ClassRptItemUpdate = Database['public']['Tables']['class_rpt_items']['Update'];

const TAHUN_OPTIONS = [
  'Tahun 1',
  'Tahun 2',
  'Tahun 3',
  'Tahun 4',
  'Tahun 5',
  'Tahun 6',
] as const;

const SUBJECT_OPTIONS = [
  'Bahasa Melayu',
  'Bahasa Inggeris',
  'Matematik',
  'Sejarah',
  'Sains',
] as const;

function normalizeLabel(value?: string): string {
  return (value ?? '').trim().toLowerCase().replace(/\s+/g, ' ');
}

export function normalizeCohortLabelForRpt(tahun: number | string | undefined): string {
  if (tahun === undefined || tahun === null) {
    return 'Tahun 1';
  }
  const raw = String(tahun).trim();
  if (!raw) {
    return 'Tahun 1';
  }
  const digits = raw.match(/\d+/)?.[0];
  if (digits) {
    const candidate = `Tahun ${digits}`;
    if (TAHUN_OPTIONS.includes(candidate as (typeof TAHUN_OPTIONS)[number])) {
      return candidate;
    }
  }
  if (TAHUN_OPTIONS.includes(raw as (typeof TAHUN_OPTIONS)[number])) {
    return raw;
  }
  return 'Tahun 1';
}

export function normalizeSubjectForRpt(subjek: string | undefined): string {
  const raw = (subjek ?? '').trim();
  if (!raw) {
    return '';
  }
  const exact = SUBJECT_OPTIONS.find(
    (s) => normalizeLabel(s) === normalizeLabel(raw),
  );
  if (exact) {
    return exact;
  }
  const lower = normalizeLabel(raw);
  if (lower.includes('melayu') || lower === 'bm') return 'Bahasa Melayu';
  if (lower.includes('inggeris') || lower.includes('english') || lower === 'bi') {
    return 'Bahasa Inggeris';
  }
  if (lower.includes('matematik') || lower.includes('math') || lower === 'mt') {
    return 'Matematik';
  }
  if (lower.includes('sejarah') || lower === 'sj') return 'Sejarah';
  if (lower.includes('sains') || lower.includes('science') || lower === 'sn') {
    return 'Sains';
  }
  return raw;
}

function resolveReferenceFromItem(item: RptUnitItem): string {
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
        : `BT ${raw.bt.trim()}`,
    );
  }
  if (typeof raw.ba === 'string' && raw.ba.trim()) {
    parts.push(
      raw.ba.trim().toUpperCase().startsWith('BA')
        ? raw.ba.trim()
        : `BA ${raw.ba.trim()}`,
    );
  }
  if (parts.length > 0) {
    return parts.join(' / ');
  }
  return typeof raw.rujukan === 'string' ? raw.rujukan.trim() : '';
}

function isValidDbWeek(week: unknown): week is number {
  const num = Number(week);
  return Number.isInteger(num) && num >= 1 && num <= 52;
}

function sanitizeRptItemsForDb(
  items: readonly RptUnitItem[],
  context: { classId: string; cohortLabel: string; subjectLabel: string },
): RptUnitItem[] {
  const valid: RptUnitItem[] = [];
  const invalidWeeks: unknown[] = [];

  for (const item of items) {
    if (isValidDbWeek(item.week)) {
      valid.push({ ...item, week: Number(item.week) });
    } else {
      invalidWeeks.push(item.week);
    }
  }

  if (invalidWeeks.length > 0) {
    console.warn(
      '[rptSync] Skipped class_rpt_items outside week 1..52 check:',
      { ...context, invalidWeeks },
    );
  }

  return valid;
}

export function findRptDatasetForClass(
  tahun: number | string | undefined,
  subjek: string | undefined,
  datasets?: readonly RptCurriculumDataset[],
): RptCurriculumDataset | null {
  const catalog =
    datasets && datasets.length > 0 ? datasets : loadDefaultRptDatasets();
  const cohort = normalizeCohortLabelForRpt(tahun);
  const subject = normalizeSubjectForRpt(subjek);

  if (!subject) {
    return null;
  }

  return (
    catalog.find(
      (d) =>
        normalizeLabel(d.subject) === normalizeLabel(subject) &&
        normalizeLabel(d.cohortLabel) === normalizeLabel(cohort),
    ) ??
    catalog.find(
      (d) =>
        normalizeLabel(d.subject).includes(normalizeLabel(subject)) &&
        normalizeLabel(d.cohortLabel).includes(normalizeLabel(cohort)),
    ) ??
    catalog.find(
      (d) => normalizeLabel(d.subject) === normalizeLabel(subject),
    ) ??
    null
  );
}

export async function syncClassRptEntriesOnCreate(params: {
  classId: string;
  teacherId: string;
  tahun: number | string;
  subjek: string;
}): Promise<void> {
  const dataset = findRptDatasetForClass(params.tahun, params.subjek);
  if (!dataset || dataset.items.length === 0) {
    return;
  }

  const supabase = getSupabaseBrowserClient();
  const cohortLabel = normalizeCohortLabelForRpt(params.tahun);
  const subjectLabel = normalizeSubjectForRpt(params.subjek);

  const validItems = sanitizeRptItemsForDb(dataset.items, {
    classId: params.classId,
    cohortLabel,
    subjectLabel,
  });
  if (validItems.length === 0) {
    return;
  }

  const sortedItems = [...validItems].sort((a, b) => a.week - b.week);
  const payload: ClassRptItemInsert[] = sortedItems.map((item, index) => ({
    class_id: params.classId,
    teacher_id: params.teacherId,
    subject: subjectLabel,
    cohort_label: cohortLabel,
    week: item.week,
    theme: item.theme ?? '',
    topic: item.topic ?? '',
    content_standard: item.contentStandard ?? '',
    learning_standard: item.learningStandard ?? '',
    rujukan: resolveReferenceFromItem(item),
    status: 'Progress',
    sort_order: index,
  }));

  const { error } = await supabase
    .from('class_rpt_items')
    .insert(payload as never);

  if (error) {
    throw new Error(error.message);
  }
}

export async function syncClassRptEntriesOnUpdate(params: {
  classId: string;
  teacherId: string;
  tahun: number | string;
  subjek: string;
}): Promise<void> {
  const supabase = getSupabaseBrowserClient();
  const nextCohort = normalizeCohortLabelForRpt(params.tahun);
  const nextSubject = normalizeSubjectForRpt(params.subjek);

  const { data: existingRows, error: fetchError } = await supabase
    .from('class_rpt_items')
    .select('week, status')
    .eq('class_id', params.classId);

  if (fetchError) {
    throw new Error(fetchError.message);
  }

  const previousStatusByWeek = new Map<number, RptRowStatus>();
  for (const row of existingRows ?? []) {
    const rec = row as { week?: unknown; status?: unknown };
    if (isValidDbWeek(rec.week)) {
      previousStatusByWeek.set(
        Number(rec.week),
        rec.status === 'Done' ? 'Done' : 'Progress',
      );
    }
  }

  const { error: deleteError } = await supabase
    .from('class_rpt_items')
    .delete()
    .eq('class_id', params.classId);

  if (deleteError) {
    throw new Error(deleteError.message);
  }

  const dataset = findRptDatasetForClass(nextCohort, nextSubject);
  if (!dataset || dataset.items.length === 0) {
    return;
  }

  const validItems = sanitizeRptItemsForDb(dataset.items, {
    classId: params.classId,
    cohortLabel: nextCohort,
    subjectLabel: nextSubject,
  });
  if (validItems.length === 0) {
    return;
  }

  const sortedItems = [...validItems].sort((a, b) => a.week - b.week);
  const payload: ClassRptItemInsert[] = sortedItems.map((item, index) => ({
    class_id: params.classId,
    teacher_id: params.teacherId,
    subject: nextSubject,
    cohort_label: nextCohort,
    week: item.week,
    theme: item.theme ?? '',
    topic: item.topic ?? '',
    content_standard: item.contentStandard ?? '',
    learning_standard: item.learningStandard ?? '',
    rujukan: resolveReferenceFromItem(item),
    status: previousStatusByWeek.get(item.week) ?? 'Progress',
    sort_order: index,
  }));

  const { error: insertError } = await supabase
    .from('class_rpt_items')
    .insert(payload as never);

  if (insertError) {
    throw new Error(insertError.message);
  }
}

export async function deleteClassRptEntries(classId: string): Promise<void> {
  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase
    .from('class_rpt_items')
    .delete()
    .eq('class_id', classId);

  if (error) {
    throw new Error(error.message);
  }
}

export async function fetchClassRptItemsFromDb(
  classId: string,
): Promise<RptContainerUnitItem[]> {
  const supabase = getSupabaseBrowserClient();
  const { data, error } = await supabase
    .from('class_rpt_items')
    .select(
      'id, week, theme, topic, content_standard, learning_standard, rujukan, status, sort_order',
    )
    .eq('class_id', classId)
    .order('week', { ascending: true })
    .order('sort_order', { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []).map((row) => {
    const rec = row as {
      id: string;
      week: number;
      theme?: string | null;
      topic?: string | null;
      content_standard?: string | null;
      learning_standard?: string | null;
      rujukan?: string | null;
      status?: string | null;
    };

    return {
      id: rec.id,
      week: rec.week,
      theme: rec.theme ?? '',
      topic: rec.topic ?? '',
      contentStandard: rec.content_standard ?? '',
      learningStandard: rec.learning_standard ?? '',
      rujukan: rec.rujukan ?? '',
      status: rec.status === 'Done' ? 'Done' : 'Progress',
    };
  });
}

export async function updateClassRptRowStatusInDb(params: {
  classId: string;
  rowId?: string | undefined;
  week: number;
  status: RptRowStatus;
}): Promise<void> {
  const supabase = getSupabaseBrowserClient();
  const updatePayload: ClassRptItemUpdate = {
    status: params.status,
    updated_at: new Date().toISOString(),
  };

  let query = supabase
    .from('class_rpt_items')
    .update(updatePayload as never)
    .eq('class_id', params.classId);

  if (params.rowId) {
    query = query.eq('id', params.rowId);
  } else {
    query = query.eq('week', params.week);
  }

  const { error } = await query;
  if (error) {
    throw new Error(error.message);
  }
}