// src/repositories/supabaseUserRepository.ts
import { normalizeUserRole, type UserRole } from '@/lib/authz/roles';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import type { Database } from '@/lib/supabase/types';
import type {
  SubscriptionTier,
  UpsertUserProfileInput,
  UserProfileDTO,
  UserRepository,
} from '@/repositories/interfaces';

type ProfileRow = Database['public']['Tables']['profiles']['Row'];

function extractRole(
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

function normalizeTier(raw: unknown): SubscriptionTier {
  if (raw === 'pro' || raw === 'free') {
    return raw;
  }
  return 'free';
}

function mapRowToProfile(
  row: ProfileRow,
  fallbackEmail: string,
  fallbackRole: UserRole = 'teacher'
): UserProfileDTO {
  const rowRecord = row as unknown as Record<string, unknown>;
  const rowEmail =
    typeof rowRecord.email === 'string' && rowRecord.email.length > 0
      ? rowRecord.email
      : fallbackEmail;

  return {
    id: row.id,
    email: rowEmail,
    fullName: row.full_name ?? null,
    schoolName: row.school_name ?? null,
    role: normalizeUserRole(row.role, fallbackRole),
    subscriptionTier: normalizeTier(
      rowRecord.subscription_tier ?? rowRecord.subscriptionTier
    ),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export class SupabaseUserRepository implements UserRepository {
  async getCurrentUserProfile(): Promise<UserProfileDTO | null> {
    const supabase = createServerSupabaseClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return null;
    }

    const fallbackRole = extractRole(
      user.app_metadata,
      user.user_metadata,
      'teacher'
    );

    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .maybeSingle();

    if (error) {
      throw new Error(`PROFILE_FETCH_FAILED:${error.message}`);
    }

    if (!data) {
      return null;
    }

    return mapRowToProfile(data, user.email ?? '', fallbackRole);
  }

  async getUserProfileById(userId: string): Promise<UserProfileDTO | null> {
    const supabase = createServerSupabaseClient();
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    if (error) {
      throw new Error(`PROFILE_BY_ID_FAILED:${error.message}`);
    }

    if (!data) {
      return null;
    }

    return mapRowToProfile(data, '', 'teacher');
  }

  async upsertUserProfile(
    input: UpsertUserProfileInput
  ): Promise<UserProfileDTO> {
    const supabase = createServerSupabaseClient();
    const normalizedRole = normalizeUserRole(input.role, 'teacher');
    const nowIso = new Date().toISOString();

    const payload = {
      id: input.id,
      full_name: input.fullName,
      school_name: input.schoolName ?? null,
      role: normalizedRole,
      updated_at: nowIso,
    };

    const { data, error } = await supabase
      .from('profiles')
      .upsert(payload as never, { onConflict: 'id' })
      .select('*')
      .single();

    if (error || !data) {
      throw new Error(
        `PROFILE_UPSERT_FAILED:${error?.message ?? 'NO_ROW_RETURNED'}`
      );
    }

    return mapRowToProfile(data, input.email, normalizedRole);
  }

  async updateTeacherProfile(
    userId: string,
    patch: { fullName?: string; schoolName?: string | null }
  ): Promise<UserProfileDTO> {
    const supabase = createServerSupabaseClient();
    const nowIso = new Date().toISOString();

    const updatePayload: Record<string, unknown> = {
      updated_at: nowIso,
    };
    if (patch.fullName !== undefined) {
      updatePayload.full_name = patch.fullName;
    }
    if (patch.schoolName !== undefined) {
      updatePayload.school_name = patch.schoolName;
    }

    const { data, error } = await supabase
      .from('profiles')
      .update(updatePayload as never)
      .eq('id', userId)
      .select('*')
      .single();

    if (error || !data) {
      throw new Error(
        `PROFILE_UPDATE_FAILED:${error?.message ?? 'NO_ROW_RETURNED'}`
      );
    }

    return mapRowToProfile(data, '', 'teacher');
  }
}

export const supabaseUserRepository = new SupabaseUserRepository();