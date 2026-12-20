import crypto from 'crypto';

const ALGO = 'aes-256-gcm';
const IV_LENGTH = 12;

function getEncryptionKey(): Buffer {
  const secret = process.env.DATA_ENCRYPTION_KEY;
  if (!secret || secret.length < 16) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('DATA_ENCRYPTION_KEY fehlt oder ist zu kurz (mind. 16 Zeichen).');
    }
    // Only for local development fallback when .env.local isn't created yet
    return crypto.scryptSync('dev-only-insecure-fallback-key-change-me', 'family-fitness-salt-v1', 32);
  }
  // Support 64-char hex keys directly, otherwise derive 32 bytes via scrypt
  if (/^[0-9a-fA-F]{64}$/.test(secret)) {
    return Buffer.from(secret, 'hex');
  }
  return crypto.scryptSync(secret, 'family-fitness-enc-salt-v1', 32);
}

/**
 * Encrypts a JSON-serializable payload with AES-256-GCM.
 * Format: v1:<ivBase64>:<authTagBase64>:<ciphertextBase64>
 */
export function encryptPayload(data: unknown): string {
  const key = getEncryptionKey();
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv(ALGO, key, iv);
  const plaintext = Buffer.from(JSON.stringify(data), 'utf8');
  const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  const tag = cipher.getAuthTag();

  return `v1:${iv.toString('base64')}:${tag.toString('base64')}:${encrypted.toString('base64')}`;
}

/**
 * Decrypts a payload produced by encryptPayload().
 */
export function decryptPayload<T>(envelope: string): T {
  const parts = envelope.split(':');
  if (parts.length !== 4 || parts[0] !== 'v1') {
    throw new Error('Ungültiges Verschlüsselungsformat.');
  }
  const key = getEncryptionKey();
  const iv = Buffer.from(parts[1], 'base64');
  const tag = Buffer.from(parts[2], 'base64');
  const ciphertext = Buffer.from(parts[3], 'base64');

  const decipher = crypto.createDecipheriv(ALGO, key, iv);
  decipher.setAuthTag(tag);
  const decrypted = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
  return JSON.parse(decrypted.toString('utf8')) as T;
}

export function timingSafeEquals(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) {
    // Compare against dummy buffer to keep timing constant
    const dummy = Buffer.alloc(bufA.length);
    crypto.timingSafeEqual(bufA, dummy);
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Verifies a password against either:
 * - a scrypt hash string "scrypt:<saltHex>:<hashHex>", or
 * - a plaintext env secret (hashed on the fly and compared timing-safely)
 */
export function verifySecret(input: string, storedOrEnv: string): boolean {
  if (!input || !storedOrEnv) return false;
  if (storedOrEnv.startsWith('scrypt:')) {
    const [, saltHex, hashHex] = storedOrEnv.split(':');
    if (!saltHex || !hashHex) return false;
    const derived = crypto.scryptSync(input, Buffer.from(saltHex, 'hex'), 32).toString('hex');
    return timingSafeEquals(derived, hashHex);
  }
  const hashA = crypto.createHash('sha256').update(input, 'utf8').digest('hex');
  const hashB = crypto.createHash('sha256').update(storedOrEnv, 'utf8').digest('hex');
  return timingSafeEquals(hashA, hashB);
}
