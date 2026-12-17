// src/features/dashboard/actions/teacherDashboardActions.ts
'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { loadDefaultRptDatasets } from '@/data/curriculum/seedLoader';
import { normalizeAppError } from '@/lib/security/errorNormalization';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { supabaseRptRepository } from '@/repositories/supabaseRptRepository';

const createClassSchema = z.object({
  className: z.string().trim().min(1, 'Nama kelas wajib diisi.'),
  subject: z.string().trim().min(1, 'Subjek wajib dipilih.'),
  cohortLabel: z.string().trim().min(1, 'Tahun wajib dipilih.'),
});

const deleteClassSchema = z.string().uuid('ID kelas tidak sah.');

const toggleStatusSchema = z.object({
  itemId: z.string().uuid('ID rekod RPT tidak sah.'),
  nextStatus: z.enum(['Progress', 'Done']),
});

function normalizeText(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

export async function createTeacherClassAction(rawInput: unknown) {
  try {
    const parsed = createClassSchema.safeParse(rawInput);
    if (!parsed.success) {
      return {
        ok: false as const,
        error: {
          code: 'VALIDATION_ERROR',
          message: parsed.error.issues[0]?.message ?? 'Maklumat kelas tidak sah.',
          status: 400,
        },
      };
    }

    const supabase = createServerSupabaseClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      throw new Error('UNAUTHENTICATED');
    }

    const { data: createdClass, error: insertError } = await supabase
      .from('teacher_classes')
      .insert({
        teacher_id: user.id,
        class_name: parsed.data.className,
        subject: parsed.data.subject,
        cohort_label: parsed.data.cohortLabel,
      } as never)
      .select('id, class_name, subject, cohort_label')
      .single<{
        id: string;
        class_name: string;
        subject: string;
        cohort_label: string;
      }>();

    if (insertError || !createdClass) {
      throw new Error(`CLASS_CREATE_FAILED:${insertError?.message ?? 'UNKNOWN'}`);
    }

    const allDatasets = loadDefaultRptDatasets();
    const matchedDataset = allDatasets.find(
      (ds) =>
        normalizeText(ds.subject) === normalizeText(parsed.data.subject) &&
        normalizeText(ds.cohortLabel) === normalizeText(parsed.data.cohortLabel)
    );

    if (matchedDataset && matchedDataset.items.length > 0) {
      await supabaseRptRepository.seedClassRptFromCurriculum({
        classId: createdClass.id,
        teacherId: user.id,
        subject: createdClass.subject,
        cohortLabel: createdClass.cohort_label,
        items: matchedDataset.items,
      });
    }

    revalidatePath('/dashboard');

    return {
      ok: true as const,
      data: createdClass,
    };
  } catch (error) {
    return {
      ok: false as const,
      error: normalizeAppError(error),
    };
  }
}

export async function deleteTeacherClassAction(classId: string) {
  try {
    const parsedId = deleteClassSchema.safeParse(classId);
    if (!parsedId.success) {
      return {
        ok: false as const,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'ID kelas tidak sah.',
          status: 400,
        },
      };
    }

    const supabase = createServerSupabaseClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      throw new Error('UNAUTHENTICATED');
    }

    const { error } = await supabase
      .from('teacher_classes')
      .delete()
      .eq('id', parsedId.data)
      .eq('teacher_id', user.id);

    if (error) {
      throw new Error(`CLASS_DELETE_FAILED:${error.message}`);
    }

    revalidatePath('/dashboard');

    return {
      ok: true as const,
      data: { id: parsedId.data },
    };
  } catch (error) {
    return {
      ok: false as const,
      error: normalizeAppError(error),
    };
  }
}

export async function toggleClassRptItemStatusAction(rawInput: unknown) {
  try {
    const parsed = toggleStatusSchema.safeParse(rawInput);
    if (!parsed.success) {
      return {
        ok: false as const,
        error: {
          code: 'VALIDATION_ERROR',
          message: parsed.error.issues[0]?.message ?? 'Status RPT tidak sah.',
          status: 400,
        },
      };
    }

    const supabase = createServerSupabaseClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      throw new Error('UNAUTHENTICATED');
    }

    const updated = await supabaseRptRepository.toggleClassRptItemStatus(
      parsed.data.itemId,
      user.id,
      parsed.data.nextStatus
    );

    revalidatePath('/dashboard');

    return {
      ok: true as const,
      data: updated,
    };
  } catch (error) {
    return {
      ok: false as const,
      error: normalizeAppError(error),
    };
  }
}