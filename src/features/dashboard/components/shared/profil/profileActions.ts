// src/features/dashboard/components/shared/profil/profileActions.ts
'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { supabaseUserRepository } from '@/repositories/supabaseUserRepository';

const avatarUrlSchema = z
  .string()
  .trim()
  .max(350_000, 'Saiz gambar avatar terlalu besar.')
  .refine(
    (val) =>
      val.startsWith('data:image/jpeg;base64,') ||
      val.startsWith('data:image/png;base64,') ||
      val.startsWith('data:image/webp;base64,') ||
      val.startsWith('https://') ||
      val.startsWith('http://'),
    'Format avatar tidak sah.'
  );

const updateSchoolProfileSchema = z.object({
  fullName: z.string().trim().min(1, 'Nama penuh wajib diisi.').max(150),
  schoolName: z.string().trim().max(200),
  alamatSekolah: z.string().trim().max(500),
  avatarUrl: avatarUrlSchema.nullable().optional(),
});

export interface UpdateSchoolProfileResult {
  ok: boolean;
  message: string;
  data?: {
    fullName: string;
    schoolName: string | null;
    alamatSekolah: string | null;
    avatarUrl: string | null;
  };
}

export async function updateSchoolProfileAction(
  rawInput: unknown
): Promise<UpdateSchoolProfileResult> {
  const parsed = updateSchoolProfileSchema.safeParse(rawInput);
  if (!parsed.success) {
    return {
      ok: false,
      message:
        parsed.error.issues[0]?.message ??
        'Maklumat profil tidak sah. Sila semak semula.',
    };
  }

  const supabase = createServerSupabaseClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      ok: false,
      message: 'Sesi tidak sah. Sila log masuk semula.',
    };
  }

  const fullName = parsed.data.fullName;
  const schoolName =
    parsed.data.schoolName.length > 0 ? parsed.data.schoolName : null;
  const alamatSekolah =
    parsed.data.alamatSekolah.length > 0 ? parsed.data.alamatSekolah : null;
  const avatarUrl =
    parsed.data.avatarUrl !== undefined ? parsed.data.avatarUrl : undefined;

  try {
    const patch: {
      fullName: string;
      schoolName: string | null;
      alamatSekolah: string | null;
      avatarUrl?: string | null;
    } = {
      fullName,
      schoolName,
      alamatSekolah,
    };

    if (avatarUrl !== undefined) {
      patch.avatarUrl = avatarUrl;
    }

    const updated = await supabaseUserRepository.updateTeacherProfile(
      user.id,
      patch
    );

    revalidatePath('/dashboard');
    revalidatePath('/profil');

    return {
      ok: true,
      message: 'Maklumat profil berjaya dikemaskini.',
      data: {
        fullName: updated.fullName?.trim() || fullName,
        schoolName: updated.schoolName ?? schoolName,
        alamatSekolah: updated.alamatSekolah ?? alamatSekolah,
        avatarUrl:
          avatarUrl !== undefined ? (updated.avatarUrl ?? avatarUrl) : updated.avatarUrl,
      },
    };
  } catch (error) {
    const detail = error instanceof Error ? error.message : '';
    return {
      ok: false,
      message: detail
        ? `Gagal mengemaskini profil (${detail}).`
        : 'Gagal mengemaskini profil. Sila cuba lagi.',
    };
  }
}