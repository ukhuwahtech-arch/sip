// src/lib/security/secureQuery.ts
export function assertResourceOwner(
  ownerUserId: string | null | undefined,
  actorUserId: string
): void {
  if (!ownerUserId || ownerUserId !== actorUserId) {
    throw new Error('FORBIDDEN_RESOURCE');
  }
}

export function maskEmailAddress(email: string): string {
  const atIndex = email.indexOf('@');
  if (atIndex <= 0) {
    return '***';
  }

  const localPart = email.slice(0, atIndex);
  const domainPart = email.slice(atIndex);
  const visiblePrefix = localPart.slice(0, 2);

  return `${visiblePrefix}***${domainPart}`;
}