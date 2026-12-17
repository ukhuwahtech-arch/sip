// src/features/authentication/authenticationTypes.ts
import type { UserRole } from '@/lib/authz/roles';
import type { NormalizedAppError } from '@/lib/security/errorNormalization';

export type AuthActionResult<TData = undefined> =
  | { ok: true; data: TData; redirectTo?: string | undefined }
  | { ok: false; error: NormalizedAppError };

export interface LoginInput {
  email: string;
  password: string;
  next?: string | undefined;
}

export interface SignupInput {
  email: string;
  password: string;
  fullName: string;
  schoolName?: string | undefined;
  role?: UserRole | undefined;
}

export interface ForgotPasswordInput {
  email: string;
}

export interface ResetPasswordInput {
  password: string;
}

export interface ResendVerificationInput {
  email: string;
}

export interface AuthSessionSummary {
  userId: string;
  email: string | null;
  role: UserRole;
  emailConfirmed: boolean;
}