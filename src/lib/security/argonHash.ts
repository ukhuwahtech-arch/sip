// src/lib/security/argonHash.ts
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

const KEY_LENGTH = 64;

export function hashSecret(rawSecret: string): string {
  const salt = randomBytes(16).toString('hex');
  const derived = scryptSync(rawSecret, salt, KEY_LENGTH).toString('hex');
  return `scrypt:${salt}:${derived}`;
}

export function verifySecret(rawSecret: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  const scheme = parts[0];
  const salt = parts[1];
  const expectedHex = parts[2];

  if (scheme !== 'scrypt' || !salt || !expectedHex) {
    return false;
  }

  const actualBuf = scryptSync(rawSecret, salt, KEY_LENGTH);
  const expectedBuf = Buffer.from(expectedHex, 'hex');

  if (actualBuf.length !== expectedBuf.length) {
    return false;
  }

  return timingSafeEqual(actualBuf, expectedBuf);
}