// src/app/auth/callback/route.ts
import { NextResponse, type NextRequest } from 'next/server';
import type { EmailOtpType } from '@supabase/supabase-js';
import { normalizeUserRole } from '@/lib/authz/roles';
import { sanitizeRedirectPath } from '@/features/authentication/helpers/authenticationRedirect';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { supabaseUserRepository } from '@/repositories/supabaseUserRepository';

const VALID_OTP_TYPES: readonly EmailOtpType[] = [
  'signup',
  'invite',
  'magiclink',
  'recovery',
  'email_change',
  'email',
];

function parseOtpType(rawType: string | null): EmailOtpType | null {
  if (!rawType) {
    return null;
  }
  const matched = VALID_OTP_TYPES.find((otp) => otp === rawType);
  return matched ?? null;
}

type VerifiedUser = {
  id: string;
  email?: string | null;
  app_metadata?: unknown;
  user_metadata?: unknown;
  email_confirmed_at?: string | null;
};

async function ensureProfileOnVerify(user: VerifiedUser): Promise<void> {
  const meta =
    typeof user.user_metadata === 'object' && user.user_metadata !== null
      ? (user.user_metadata as {
          full_name?: unknown;
          school_name?: unknown;
          role?: unknown;
        })
      : {};

  const appMeta =
    typeof user.app_metadata === 'object' && user.app_metadata !== null
      ? (user.app_metadata as { role?: unknown })
      : {};

  const role = normalizeUserRole(appMeta.role ?? meta.role, 'teacher');
  const fullName =
    typeof meta.full_name === 'string' && meta.full_name.trim().length > 0
      ? meta.full_name.trim()
      : 'Guru';
  const schoolName =
    typeof meta.school_name === 'string' && meta.school_name.trim().length > 0
      ? meta.school_name.trim()
      : null;

  try {
    await supabaseUserRepository.upsertUserProfile({
      id: user.id,
      email: user.email ?? '',
      fullName,
      schoolName,
      role,
    });
  } catch {
    // Do not block sign-in redirect if profile sync encounters a transient issue
  }
}

export async function GET(request: NextRequest): Promise<NextResponse> {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get('code');
  const tokenHash = searchParams.get('token_hash');
  const parsedOtpType = parseOtpType(searchParams.get('type'));
  const errorCode = searchParams.get('error_code');
  const rawNext = sanitizeRedirectPath(searchParams.get('next'), '/dashboard');
  const nextPath = rawNext.startsWith('/') ? rawNext : `/${rawNext}`;

  if (!errorCode) {
    const supabase = createServerSupabaseClient();

    if (code) {
      const { data, error } = await supabase.auth.exchangeCodeForSession(code);
      if (!error && data.session && data.user) {
        if (data.user.email_confirmed_at) {
          await ensureProfileOnVerify(data.user);
        }
        return NextResponse.redirect(new URL(nextPath, origin));
      }

      // If PKCE code_verifier cookie is missing (opened in another browser/app),
      // Supabase has already confirmed the email before redirecting here.
      const lowerMsg = error?.message.toLowerCase() ?? '';
      if (
        lowerMsg.includes('code verifier') ||
        lowerMsg.includes('pkce') ||
        lowerMsg.includes('both auth code and code verifier')
      ) {
        const verifiedLoginUrl = new URL('/login', origin);
        verifiedLoginUrl.searchParams.set('verified', '1');
        return NextResponse.redirect(verifiedLoginUrl);
      }
    } else if (tokenHash && parsedOtpType) {
      const { data, error } = await supabase.auth.verifyOtp({
        token_hash: tokenHash,
        type: parsedOtpType,
      });

      if (!error && data.session && data.user) {
        await ensureProfileOnVerify(data.user);
        return NextResponse.redirect(new URL(nextPath, origin));
      }
    }
  }

  const loginUrl = new URL('/login', origin);
  loginUrl.searchParams.set('error', errorCode ?? 'callback_failed');
  return NextResponse.redirect(loginUrl);
}