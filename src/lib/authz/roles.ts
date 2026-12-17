// src/lib/authz/roles.ts
export const USER_ROLES = [
  'guest',
  'member',
  'teacher',
  'moderator',
  'admin',
] as const;

export type UserRole = (typeof USER_ROLES)[number];

const ROLE_RANK: Record<UserRole, number> = {
  guest: 0,
  member: 1,
  teacher: 2,
  moderator: 3,
  admin: 4,
};

export function isUserRole(value: unknown): value is UserRole {
  return (
    typeof value === 'string' &&
    (USER_ROLES as readonly string[]).includes(value)
  );
}

export function normalizeUserRole(
  value: unknown,
  fallback: UserRole = 'teacher'
): UserRole {
  return isUserRole(value) ? value : fallback;
}

export function hasMinimumRole(
  currentRole: UserRole,
  requiredRole: UserRole
): boolean {
  return ROLE_RANK[currentRole] >= ROLE_RANK[requiredRole];
}