// src/lib/security/cryptoOtp.ts
import { createHash, randomBytes, randomInt, timingSafeEqual } from 'node:crypto';

export function generateNumericOtp(digits = 6): string {
  const safeDigits = Math.min(Math.max(digits, 4), 10);
  const min = 10 ** (safeDigits - 1);
  const max = 10 ** safeDigits;
  return String(randomInt(min, max));
}

export function generateSecureToken(byteLength = 32): string {
  return randomBytes(byteLength).toString('hex');
}

export function hashTokenSha256(rawToken: string): string {
  return createHash('sha256').update(rawToken).digest('hex');
}

export function verifySha256Token(
  rawToken: string,
  expectedHexHash: string
): boolean {
  const actualBuf = Buffer.from(hashTokenSha256(rawToken), 'hex');
  const expectedBuf = Buffer.from(expectedHexHash, 'hex');

  if (actualBuf.length !== expectedBuf.length) {
    return false;
  }

  return timingSafeEqual(actualBuf, expectedBuf);
}