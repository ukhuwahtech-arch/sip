// src/lib/authz/permissions.ts
import { hasMinimumRole, type UserRole } from '@/lib/authz/roles';

export type AppPermission =
  | 'dashboard:view'
  | 'rph:manage'
  | 'kelas:manage'
  | 'jadual:manage'
  | 'murid:manage'
  | 'rpt:customize'
  | 'submission:create'
  | 'submission:review'
  | 'feedback:post'
  | 'admin:manage';

const PERMISSION_MIN_ROLE: Record<AppPermission, UserRole> = {
  'dashboard:view': 'member',
  'rph:manage': 'teacher',
  'kelas:manage': 'teacher',
  'jadual:manage': 'teacher',
  'murid:manage': 'teacher',
  'rpt:customize': 'teacher',
  'submission:create': 'teacher',
  'submission:review': 'moderator',
  'feedback:post': 'member',
  'admin:manage': 'admin',
};

export function hasPermission(
  role: UserRole,
  permission: AppPermission
): boolean {
  const minRole = PERMISSION_MIN_ROLE[permission];
  return hasMinimumRole(role, minRole);
}

export function assertPermission(
  role: UserRole,
  permission: AppPermission
): void {
  if (!hasPermission(role, permission)) {
    throw new Error('FORBIDDEN_ACTION');
  }
}