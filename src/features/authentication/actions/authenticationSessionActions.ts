// src/features/authentication/actions/authenticationSessionActions.ts
'use server';

import { z } from 'zod';
import { normalizeUserRole, type UserRole } from '@/lib/authz/roles';
import { normalizeAppError } from '@/lib/security/errorNormalization';
import { checkRateLimit } from '@/lib/security/rateLimit';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import type {
  AuthActionResult,
  AuthSessionSummary,
} from '@/features/authentication/authenticationTypes';
import { resolveAuthErrorMessage } from '@/features/authentication/helpers/authenticationErrors';
import {
  getDefaultRouteForRole,
  sanitizeRedirectPath,
} from '@/features/authentication/helpers/authenticationRedirect';
import { supabaseUserRepository } from '@/repositories/supabaseUserRepository';

const loginSchema = z.object({
  email: z.string().trim().email('Sila masukkan alamat emel yang sah.'),
  password: z.string().min(6, 'Kata laluan sekurang-kurangnya 6 aksara.'),
  next: z.string().optional(),
});

const signupSchema = z.object({
  email: z.string().trim().email('Sila masukkan alamat emel yang sah.'),
  password: z.string().min(8, 'Kata laluan sekurang-kurangnya 8 aksara.'),
  fullName: z.string().trim().min(2, 'Sila masukkan nama penuh anda.'),
  schoolName: z.string().trim().optional(),
  role: z.enum(['teacher', 'member']).optional(),
});

function readRoleFromMetadata(
  appMetadata: unknown,
  userMetadata: unknown,
  fallback: UserRole
): UserRole {
  const appRole =
    typeof appMetadata === 'object' && appMetadata !== null && 'role' in appMetadata
      ? (appMetadata as { role?: unknown }).role
      : undefined;

  const userRole =
    typeof userMetadata === 'object' && userMetadata !== null && 'role' in userMetadata
      ? (userMetadata as { role?: unknown }).role
      : undefined;

  return normalizeUserRole(appRole ?? userRole, fallback);
}

function readMetadataFields(userMetadata: unknown): {
  fullName: string;
  schoolName: string | null;
} {
  const meta =
    typeof userMetadata === 'object' && userMetadata !== null
      ? (userMetadata as {
          full_name?: unknown;
          school_name?: unknown;
        })
      : {};

  const fullName =
    typeof meta.full_name === 'string' && meta.full_name.trim().length > 0
      ? meta.full_name.trim()
      : 'Guru';

  const schoolName =
    typeof meta.school_name === 'string' && meta.school_name.trim().length > 0
      ? meta.school_name.trim()
      : null;

  return { fullName, schoolName };
}

export async function loginWithEmailAction(
  rawInput: unknown
): Promise<AuthActionResult<AuthSessionSummary>> {
  try {
    const parsed = loginSchema.safeParse(rawInput);
    if (!parsed.success) {
      return {
        ok: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: parsed.error.issues[0]?.message ?? 'Maklumat log masuk tidak sah.',
          status: 400,
        },
      };
    }

    const rate = checkRateLimit(
      `login:${parsed.data.email.toLowerCase()}`,
      10,
      15 * 60 * 1000
    );
    if (!rate.allowed) {
      throw new Error('RATE_LIMITED');
    }

    const supabase = createServerSupabaseClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: parsed.data.email,
      password: parsed.data.password,
    });

    if (error || !data.user) {
      throw error ?? new Error('INVALID_CREDENTIALS');
    }

    if (!data.user.email_confirmed_at) {
      await supabase.auth.signOut();
      return {
        ok: false,
        error: {
          code: 'EMAIL_NOT_VERIFIED',
          message:
            resolveAuthErrorMessage('email_not_verified') ??
            'Emel anda belum disahkan. Sila semak peti masuk emel (termasuk folder Spam) dan klik pautan pengesahan sebelum log masuk.',
          status: 403,
        },
      };
    }

    const role = readRoleFromMetadata(
      data.user.app_metadata,
      data.user.user_metadata,
      'teacher'
    );
    const { fullName, schoolName } = readMetadataFields(data.user.user_metadata);

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('id')
      .eq('id', data.user.id)
      .maybeSingle<{ id: string }>();

    if (profileError) {
      throw new Error(`PROFILE_LOOKUP_FAILED:${profileError.message}`);
    }

    if (!profile) {
      await supabaseUserRepository.upsertUserProfile({
        id: data.user.id,
        email: data.user.email ?? parsed.data.email,
        fullName,
        schoolName,
        role,
      });
    }

    const redirectTo = sanitizeRedirectPath(
      parsed.data.next,
      getDefaultRouteForRole(role)
    );

    return {
      ok: true,
      redirectTo,
      data: {
        userId: data.user.id,
        email: data.user.email ?? null,
        role,
        emailConfirmed: Boolean(data.user.email_confirmed_at),
      },
    };
  } catch (error) {
    return {
      ok: false,
      error: normalizeAppError(error),
    };
  }
}

export async function signupWithEmailAction(
  rawInput: unknown
): Promise<
  AuthActionResult<{
    requiresEmailVerification: boolean;
    email: string;
    role: string;
  }>
> {
  try {
    const parsed = signupSchema.safeParse(rawInput);
    if (!parsed.success) {
      return {
        ok: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: parsed.error.issues[0]?.message ?? 'Maklumat pendaftaran tidak sah.',
          status: 400,
        },
      };
    }

    const normalizedEmail = parsed.data.email.toLowerCase();
    const rate = checkRateLimit(
      `signup:${normalizedEmail}`,
      5,
      15 * 60 * 1000
    );
    if (!rate.allowed) {
      throw new Error('RATE_LIMITED');
    }

    const assignedRole = parsed.data.role ?? 'teacher';
    const origin =
      process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';
    const emailRedirectTo = `${origin.replace(/\/$/, '')}/auth/callback?next=/dashboard`;

    const supabase = createServerSupabaseClient();
    const { data, error } = await supabase.auth.signUp({
      email: normalizedEmail,
      password: parsed.data.password,
      options: {
        emailRedirectTo,
        data: {
          full_name: parsed.data.fullName,
          school_name: parsed.data.schoolName ?? null,
          role: assignedRole,
        },
      },
    });

    if (error) {
      const lowerMessage = error.message.toLowerCase();
      if (lowerMessage.includes('already registered') || lowerMessage.includes('exists')) {
        return {
          ok: false,
          error: {
            code: 'EMAIL_ALREADY_EXISTS',
            message:
              'Emel ini sudah digunakan untuk pendaftaran. Sila log masuk atau hantar semula emel pengesahan jika belum disahkan.',
            status: 409,
          },
        };
      }
      throw error;
    }

    // Supabase returns a user with empty identities when an account already exists
    // (commonly unverified when email enumeration protection is enabled).
    const isExistingAccount =
      Boolean(data.user) &&
      Array.isArray(data.user?.identities) &&
      data.user.identities.length === 0;

    if (isExistingAccount) {
      return {
        ok: false,
        error: {
          code: 'EMAIL_UNVERIFIED',
          message:
            'Emel ini sudah digunakan untuk pendaftaran tetapi belum disahkan. Gunakan pilihan hantar semula emel pengesahan.',
          status: 409,
        },
      };
    }

    if (data.user && data.session) {
      await supabaseUserRepository.upsertUserProfile({
        id: data.user.id,
        email: normalizedEmail,
        fullName: parsed.data.fullName,
        schoolName: parsed.data.schoolName ?? null,
        role: assignedRole,
      });
    }

    const requiresEmailVerification = !data.session;

    return {
      ok: true,
      redirectTo: requiresEmailVerification
        ? `/verify-email?email=${encodeURIComponent(normalizedEmail)}`
        : '/dashboard',
      data: {
        requiresEmailVerification,
        email: normalizedEmail,
        role: assignedRole,
      },
    };
  } catch (error) {
    return {
      ok: false,
      error: normalizeAppError(error),
    };
  }
}

export async function signOutAction(): Promise<AuthActionResult<undefined>> {
  try {
    const supabase = createServerSupabaseClient();
    const { error } = await supabase.auth.signOut();
    if (error) {
      throw error;
    }

    return {
      ok: true,
      data: undefined,
      redirectTo: '/login',
    };
  } catch (error) {
    return {
      ok: false,
      error: normalizeAppError(error),
    };
  }
}