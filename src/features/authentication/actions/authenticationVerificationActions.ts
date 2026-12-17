// src/features/authentication/actions/authenticationVerificationActions.ts
'use server';

import { z } from 'zod';
import { normalizeAppError } from '@/lib/security/errorNormalization';
import { checkRateLimit } from '@/lib/security/rateLimit';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import type { AuthActionResult } from '@/features/authentication/authenticationTypes';

const resendSchema = z.object({
  email: z.string().trim().email('Sila masukkan alamat emel yang sah.'),
});

export async function resendVerificationEmailAction(
  rawInput: unknown
): Promise<AuthActionResult<{ email: string }>> {
  try {
    const parsed = resendSchema.safeParse(rawInput);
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

    const normalizedEmail = parsed.data.email.toLowerCase();
    const rate = checkRateLimit(
      `resend-verify:${normalizedEmail}`,
      5,
      10 * 60 * 1000
    );
    if (!rate.allowed) {
      return {
        ok: false,
        error: {
          code: 'RATE_LIMITED',
          message:
            'Terlalu banyak permintaan hantar semula. Sila tunggu beberapa minit sebelum mencuba lagi.',
          status: 429,
        },
      };
    }

    const origin =
      process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';
    const emailRedirectTo = `${origin.replace(/\/$/, '')}/auth/callback?next=/dashboard`;

    const supabase = createServerSupabaseClient();
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email: normalizedEmail,
      options: {
        emailRedirectTo,
      },
    });

    if (error) {
      const lowerMsg = error.message.toLowerCase();
      if (lowerMsg.includes('rate limit') || lowerMsg.includes('too many requests')) {
        return {
          ok: false,
          error: {
            code: 'RATE_LIMITED',
            message:
              'Had penghantaran emel Supabase telah dicapai. Sila tunggu sebentar sebelum menghantar semula.',
            status: 429,
          },
        };
      }
      if (lowerMsg.includes('already confirmed') || lowerMsg.includes('email confirmed')) {
        return {
          ok: false,
          error: {
            code: 'ALREADY_VERIFIED',
            message: 'Alamat emel ini sudah disahkan. Sila log masuk ke akaun anda.',
            status: 400,
          },
        };
      }
      throw error;
    }

    return {
      ok: true,
      data: { email: normalizedEmail },
    };
  } catch (error) {
    return {
      ok: false,
      error: normalizeAppError(error),
    };
  }
}