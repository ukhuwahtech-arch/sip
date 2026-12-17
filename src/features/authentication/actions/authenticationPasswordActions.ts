// src/features/authentication/actions/authenticationPasswordActions.ts
'use server';

import { z } from 'zod';
import { normalizeAppError } from '@/lib/security/errorNormalization';
import { checkRateLimit } from '@/lib/security/rateLimit';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import type { AuthActionResult } from '@/features/authentication/authenticationTypes';

const forgotPasswordSchema = z.object({
  email: z.string().trim().email('Sila masukkan alamat emel yang sah.'),
});

const resetPasswordSchema = z.object({
  password: z.string().min(8, 'Kata laluan baharu sekurang-kurangnya 8 aksara.'),
});

export async function requestPasswordResetAction(
  rawInput: unknown
): Promise<AuthActionResult<{ email: string }>> {
  try {
    const parsed = forgotPasswordSchema.safeParse(rawInput);
    if (!parsed.success) {
      return {
        ok: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: parsed.error.issues[0]?.message ?? 'Emel tidak sah.',
          status: 400,
        },
      };
    }

    const rate = checkRateLimit(
      `forgot-pw:${parsed.data.email.toLowerCase()}`,
      4,
      15 * 60 * 1000
    );
    if (!rate.allowed) {
      throw new Error('RATE_LIMITED');
    }

    const origin =
      process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';
    const redirectTo = `${origin.replace(/\/$/, '')}/auth/callback?next=/reset-password`;

    const supabase = createServerSupabaseClient();
    const { error } = await supabase.auth.resetPasswordForEmail(
      parsed.data.email,
      { redirectTo }
    );

    if (error) {
      throw error;
    }

    return {
      ok: true,
      data: { email: parsed.data.email },
    };
  } catch (error) {
    return {
      ok: false,
      error: normalizeAppError(error),
    };
  }
}

export async function updatePasswordAction(
  rawInput: unknown
): Promise<AuthActionResult<undefined>> {
  try {
    const parsed = resetPasswordSchema.safeParse(rawInput);
    if (!parsed.success) {
      return {
        ok: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: parsed.error.issues[0]?.message ?? 'Kata laluan tidak sah.',
          status: 400,
        },
      };
    }

    const supabase = createServerSupabaseClient();
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      throw new Error('UNAUTHENTICATED');
    }

    const { error } = await supabase.auth.updateUser({
      password: parsed.data.password,
    });

    if (error) {
      throw error;
    }

    return {
      ok: true,
      data: undefined,
      redirectTo: '/dashboard',
    };
  } catch (error) {
    return {
      ok: false,
      error: normalizeAppError(error),
    };
  }
}