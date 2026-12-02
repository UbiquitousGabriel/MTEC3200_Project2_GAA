import * as Crypto from 'expo-crypto';

/**
 * Accounts are stored on this phone only (see docs/PRD.md, "Limits").
 * We never store the password itself: we store a SHA-256 hash of the
 * email + password, and compare hashes when someone signs in.
 */
export async function hashPassword(email: string, password: string): Promise<string> {
  return Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    `${email.trim().toLowerCase()}::${password}`,
  );
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

/** Short random id for users, requests, threads and messages. */
export function newId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
