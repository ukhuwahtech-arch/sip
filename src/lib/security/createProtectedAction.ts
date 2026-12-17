// src/lib/security/createProtectedAction.ts
'use server';

import type { z } from 'zod';
import { hasPermission, type AppPermission } from '@/lib/authz/permissions';
import { normalizeUserRole, type UserRole } from '@/lib/authz/roles';
import { normalizeAppError } from '@/lib/security/errorNormalization';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export interface ProtectedActionContext<TInput> {
  input: TInput;
  userId: string;
  email: string | null;
  role: UserRole;
}

export type ProtectedActionResult<TOutput> =
  | { ok: true; data: TOutput }
  | {
      ok: false;
      error: {
        code: string;
        message: string;
        status: number;
      };
    };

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

export function createProtectedAction<TInput, TOutput>(options: {
  schema: z.ZodType<TInput>;
  permission?: AppPermission;
  handler: (ctx: ProtectedActionContext<TInput>) => Promise<TOutput> | TOutput;
}): (rawInput: unknown) => Promise<ProtectedActionResult<TOutput>> {
  return async (rawInput: unknown): Promise<ProtectedActionResult<TOutput>> => {
    try {
      const parsed = options.schema.safeParse(rawInput);
      if (!parsed.success) {
        return {
          ok: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: parsed.error.issues[0]?.message ?? 'Input tidak sah.',
            status: 400,
          },
        };
      }

      const supabase = createServerSupabaseClient();
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      if (error || !user) {
        throw new Error('UNAUTHENTICATED');
      }

      const role = extractRole(
        user.app_metadata,
        user.user_metadata,
        'guest'
      );

      if (options.permission && !hasPermission(role, options.permission)) {
        throw new Error('FORBIDDEN');
      }

      const result = await options.handler({
        input: parsed.data,
        userId: user.id,
        email: user.email ?? null,
        role,
      });

      return {
        ok: true,
        data: result,
      };
    } catch (error) {
      return {
        ok: false,
        error: normalizeAppError(error),
      };
    }
  };
}