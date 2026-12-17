// src/features/authentication/helpers/authenticationMaskEmail.ts
import { maskEmailAddress } from '@/lib/security/secureQuery';

export function formatMaskedEmail(email: string | null | undefined): string {
  if (!email) {
    return '';
  }
  return maskEmailAddress(email);
}