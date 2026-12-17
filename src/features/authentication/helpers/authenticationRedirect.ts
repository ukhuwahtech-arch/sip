// src/features/authentication/helpers/authenticationRedirect.ts
import type { UserRole } from '@/lib/authz/roles';

const ALLOWED_REDIRECT_PREFIXES = [
  '/dashboard',
  '/login',
  '/signup',
  '/verify-email',
  '/forgot-password',
  '/reset-password',
] as const;

export function getDefaultRouteForRole(role: UserRole): string {
  switch (role) {
    case 'teacher':
    case 'member':
    case 'moderator':
    case 'admin':
      return '/dashboard';
    case 'guest':
    default:
      return '/';
  }
}

export function sanitizeRedirectPath(
  candidate: string | null | undefined,
  fallback = '/dashboard'
): string {
  if (!candidate || typeof candidate !== 'string') {
    return fallback;
  }

  const trimmed = candidate.trim();
  if (!trimmed.startsWith('/') || trimmed.startsWith('//')) {
    return fallback;
  }

  const pathname = trimmed.split('?')[0]?.split('#')[0] ?? '/';
  const isAllowed = ALLOWED_REDIRECT_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );

  return isAllowed ? trimmed : fallback;
}