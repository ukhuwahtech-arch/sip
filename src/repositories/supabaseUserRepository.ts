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

  const username =
    typeof rowRecord.username === 'string' ? rowRecord.username : null;
  const alamatSekolah =
    typeof rowRecord.alamat_sekolah === 'string' ? rowRecord.alamat_sekolah : null;
  const avatarUrl =
    typeof rowRecord.avatar_url === 'string' ? rowRecord.avatar_url : null;
  const isVerified =
    typeof rowRecord.is_verified === 'boolean' ? rowRecord.is_verified : null;
  const verifiedAt =
    typeof rowRecord.verified_at === 'string' ? rowRecord.verified_at : null;

  return {
    id: row.id,
    email: rowEmail,
    fullName: row.full_name ?? null,
    username,
    role: normalizeUserRole(row.role, fallbackRole),
    schoolName: row.school_name ?? null,
    alamatSekolah,
    avatarUrl,
    isVerified,
    verifiedAt,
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

    const payload: Record<string, unknown> = {
      id: input.id,
      full_name: input.fullName ?? null,
      school_name: input.schoolName ?? null,
      role: normalizedRole,
      updated_at: nowIso,
    };

    if (input.username !== undefined) {
      payload.username = input.username;
    }
    if (input.alamatSekolah !== undefined) {
      payload.alamat_sekolah = input.alamatSekolah;
    }
    if (input.avatarUrl !== undefined) {
      payload.avatar_url = input.avatarUrl;
    }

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
    patch: {
      fullName?: string | null | undefined;
      username?: string | null | undefined;
      schoolName?: string | null | undefined;
      alamatSekolah?: string | null | undefined;
      avatarUrl?: string | null | undefined;
    }
  ): Promise<UserProfileDTO> {
    const supabase = createServerSupabaseClient();
    const nowIso = new Date().toISOString();

    const updatePayload: Record<string, unknown> = {
      updated_at: nowIso,
    };
    if (patch.fullName !== undefined) {
      updatePayload.full_name = patch.fullName;
    }
    if (patch.username !== undefined) {
      updatePayload.username = patch.username;
    }
    if (patch.schoolName !== undefined) {
      updatePayload.school_name = patch.schoolName;
    }
    if (patch.alamatSekolah !== undefined) {
      updatePayload.alamat_sekolah = patch.alamatSekolah;
    }
    if (patch.avatarUrl !== undefined) {
      updatePayload.avatar_url = patch.avatarUrl;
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