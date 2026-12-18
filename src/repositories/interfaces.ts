// src/repositories/interfaces.ts
import type { UserRole } from '@/lib/authz/roles';

export type SubscriptionTier = 'free' | 'pro';

export interface UserProfileDTO {
  id: string;
  email: string;
  fullName: string | null;
  username: string | null;
  role: UserRole;
  schoolName: string | null;
  alamatSekolah: string | null;
  avatarUrl: string | null;
  isVerified: boolean | null;
  verifiedAt: string | null;
  subscriptionTier: SubscriptionTier;
  createdAt: string;
  updatedAt: string;
}

export interface UpsertUserProfileInput {
  id: string;
  email: string;
  fullName?: string | null | undefined;
  username?: string | null | undefined;
  role?: UserRole | undefined;
  schoolName?: string | null | undefined;
  alamatSekolah?: string | null | undefined;
  avatarUrl?: string | null | undefined;
}

export interface UserRepository {
  getCurrentUserProfile(): Promise<UserProfileDTO | null>;
  getUserProfileById(userId: string): Promise<UserProfileDTO | null>;
  upsertUserProfile(input: UpsertUserProfileInput): Promise<UserProfileDTO>;
  updateTeacherProfile(
    userId: string,
    patch: {
      fullName?: string | null | undefined;
      username?: string | null | undefined;
      schoolName?: string | null | undefined;
      alamatSekolah?: string | null | undefined;
      avatarUrl?: string | null | undefined;
    }
  ): Promise<UserProfileDTO>;
}