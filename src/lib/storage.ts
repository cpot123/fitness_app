import fs from 'fs';
import path from 'path';
import { decryptPayload, encryptPayload } from './crypto';
import type { ProfileId } from './auth';

export type StorageBackend = 'upstash-redis' | 'local-file';

function getRedisConfig(): { url: string; token: string } | null {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (url && token) return { url: url.replace(/\/$/, ''), token };
  return null;
}

export function getStorageBackend(): StorageBackend {
  return getRedisConfig() ? 'upstash-redis' : 'local-file';
}

const LOCAL_STORE_PATH = path.join(process.cwd(), '.data', 'encrypted-store.json');

function readLocalStore(): Record<string, string> {
  try {
    if (!fs.existsSync(LOCAL_STORE_PATH)) return {};
    const raw = fs.readFileSync(LOCAL_STORE_PATH, 'utf8');
    return JSON.parse(raw) as Record<string, string>;
  } catch {
    return {};
  }
}

function writeLocalStore(store: Record<string, string>): void {
  const dir = path.dirname(LOCAL_STORE_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(LOCAL_STORE_PATH, JSON.stringify(store, null, 2), 'utf8');
}

function storageKey(profileId: ProfileId): string {
  return `family_fitness:v1:profile:${profileId}`;
}

export async function readEncryptedProfileData<T>(profileId: ProfileId): Promise<{
  data: T | null;
  backend: StorageBackend;
}> {
  const key = storageKey(profileId);
  const redis = getRedisConfig();

  if (redis) {
    const res = await fetch(`${redis.url}/get/${encodeURIComponent(key)}`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${redis.token}` },
      cache: 'no-store',
    });
    if (!res.ok) {
      throw new Error(`Redis GET fehlgeschlagen (${res.status}).`);
    }
    const json = (await res.json()) as { result: string | null };
    if (!json.result) {
      return { data: null, backend: 'upstash-redis' };
    }
    return { data: decryptPayload<T>(json.result), backend: 'upstash-redis' };
  }

  const store = readLocalStore();
  const envelope = store[key];
  if (!envelope) {
    return { data: null, backend: 'local-file' };
  }
  return { data: decryptPayload<T>(envelope), backend: 'local-file' };
}

export async function writeEncryptedProfileData<T>(
  profileId: ProfileId,
  data: T
): Promise<{ backend: StorageBackend; updatedAt: string }> {
  const key = storageKey(profileId);
  const envelope = encryptPayload(data);
  const redis = getRedisConfig();
  const updatedAt = new Date().toISOString();

  if (redis) {
    const res = await fetch(`${redis.url}/set/${encodeURIComponent(key)}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${redis.token}`,
        'Content-Type': 'text/plain',
      },
      body: envelope,
      cache: 'no-store',
    });
    if (!res.ok) {
      throw new Error(`Redis SET fehlgeschlagen (${res.status}).`);
    }
    return { backend: 'upstash-redis', updatedAt };
  }

  const store = readLocalStore();
  store[key] = envelope;
  writeLocalStore(store);
  return { backend: 'local-file', updatedAt };
}
