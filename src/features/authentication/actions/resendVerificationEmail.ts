// src/features/authentication/actions/resendVerificationEmail.ts
'use server';

import { headers } from 'next/headers';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export interface ResendVerificationResult {
  ok: boolean;
  message: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function resolveOrigin(): string {
  const headerStore = headers();
  const origin = headerStore.get('origin');
  if (origin) {
    return origin;
  }

  const host = headerStore.get('x-forwarded-host') ?? headerStore.get('host');
  const proto = headerStore.get('x-forwarded-proto') ?? 'http';
  if (host) {
    return `${proto}://${host}`;
  }

  return 'http://localhost:3000';
}

export async function resendVerificationEmail(
  submittedEmail?: string
): Promise<ResendVerificationResult> {
  const supabase = createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const normalizedSubmitted = (submittedEmail ?? '').trim().toLowerCase();
  const normalizedSessionEmail = (user?.email ?? '').trim().toLowerCase();
  const targetEmail = normalizedSubmitted || normalizedSessionEmail;

  if (!targetEmail || !EMAIL_PATTERN.test(targetEmail)) {
    return {
      ok: false,
      message: 'Sila masukkan alamat emel yang sah terlebih dahulu sebelum menghantar semula.',
    };
  }

  const emailRedirectTo = `${resolveOrigin()}/auth/callback?next=%2Fdashboard`;

  const { error } = await supabase.auth.resend({
    type: 'signup',
    email: targetEmail,
    options: {
      emailRedirectTo,
    },
  });

  if (error) {
    return {
      ok: false,
      message:
        error.message ||
        'Gagal menghantar semula emel pengesahan. Sila cuba sebentar lagi.',
    };
  }

  return {
    ok: true,
    message:
      'Permintaan hantar semula telah diproses. Sila semak peti masuk, folder spam, atau log SMTP Supabase anda.',
  };
}