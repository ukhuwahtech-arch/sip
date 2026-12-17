// src/features/authentication/actions/authenticationOAuthActions.ts
'use server';

import { z } from 'zod';
import { normalizeAppError } from '@/lib/security/errorNormalization';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import type { AuthActionResult } from '@/features/authentication/authenticationTypes';
import { sanitizeRedirectPath } from '@/features/authentication/helpers/authenticationRedirect';

const oauthSchema = z.object({
  provider: z.enum(['google']),
  next: z.string().optional(),
});

export async function startOAuthSignInAction(
  rawInput: unknown
): Promise<AuthActionResult<{ url: string }>> {
  try {
    const parsed = oauthSchema.safeParse(rawInput);
    if (!parsed.success) {
      return {
        ok: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Penyedia log masuk tidak sah.',
          status: 400,
        },
      };
    }

    const origin =
      process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';
    const nextPath = sanitizeRedirectPath(parsed.data.next, '/dashboard');
    const redirectTo = `${origin.replace(/\/$/, '')}/auth/callback?next=${encodeURIComponent(nextPath)}`;

    const supabase = createServerSupabaseClient();
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: parsed.data.provider,
      options: {
        redirectTo,
      },
    });

    if (error || !data.url) {
      throw error ?? new Error('OAUTH_INIT_FAILED');
    }

    return {
      ok: true,
      data: { url: data.url },
    };
  } catch (error) {
    return {
      ok: false,
      error: normalizeAppError(error),
    };
  }
}