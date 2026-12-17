// src/actions/getUserAction.ts
'use server';

import { normalizeUserRole, type UserRole } from '@/lib/authz/roles';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { supabaseUserRepository } from '@/repositories/supabaseUserRepository';

export interface CurrentUserSnapshot {
  authenticated: boolean;
  userId: string | null;
  email: string | null;
  role: UserRole;
  fullName: string | null;
  schoolName: string | null;
}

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

export async function getUserAction(): Promise<CurrentUserSnapshot> {
  const supabase = createServerSupabaseClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return {
      authenticated: false,
      userId: null,
      email: null,
      role: 'guest',
      fullName: null,
      schoolName: null,
    };
  }

  const profile = await supabaseUserRepository.getCurrentUserProfile();
  const fallbackRole = readRoleFromMetadata(
    user.app_metadata,
    user.user_metadata,
    'teacher'
  );

  return {
    authenticated: true,
    userId: user.id,
    email: user.email ?? profile?.email ?? null,
    role: profile?.role ?? fallbackRole,
    fullName: profile?.fullName ?? null,
    schoolName: profile?.schoolName ?? null,
  };
}