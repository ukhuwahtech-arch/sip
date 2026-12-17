// src/features/authentication/helpers/authenticationTokens.ts
import {
  generateNumericOtp,
  generateSecureToken,
  hashTokenSha256,
  verifySha256Token,
} from '@/lib/security/cryptoOtp';

export interface IssuedAuthToken {
  rawToken: string;
  tokenHash: string;
  expiresAtIso: string;
}

const DEFAULT_TTL_MINUTES = 15;

export function issueAuthToken(
  ttlMinutes = DEFAULT_TTL_MINUTES
): IssuedAuthToken {
  const safeMinutes = Math.min(Math.max(ttlMinutes, 1), 1440);
  const rawToken = generateSecureToken(32);
  const tokenHash = hashTokenSha256(rawToken);
  const expiresAtIso = new Date(
    Date.now() + safeMinutes * 60 * 1000
  ).toISOString();

  return {
    rawToken,
    tokenHash,
    expiresAtIso,
  };
}

export function issueVerificationOtp(ttlMinutes = DEFAULT_TTL_MINUTES): {
  code: string;
  codeHash: string;
  expiresAtIso: string;
} {
  const safeMinutes = Math.min(Math.max(ttlMinutes, 1), 1440);
  const code = generateNumericOtp(6);
  const codeHash = hashTokenSha256(code);
  const expiresAtIso = new Date(
    Date.now() + safeMinutes * 60 * 1000
  ).toISOString();

  return {
    code,
    codeHash,
    expiresAtIso,
  };
}

export function isAuthTokenValid(params: {
  rawToken: string;
  expectedHash: string;
  expiresAtIso: string;
}): boolean {
  const expiresMs = Date.parse(params.expiresAtIso);
  if (Number.isNaN(expiresMs) || expiresMs <= Date.now()) {
    return false;
  }

  return verifySha256Token(params.rawToken, params.expectedHash);
}