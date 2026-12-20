import crypto from 'crypto';
import { cookies } from 'next/headers';
import { timingSafeEquals, verifySecret } from './crypto';

export type ProfileId = 'papa' | 'sohn';
export type UserRole = 'admin' | 'youth';

export interface SessionUser {
  userId: ProfileId;
  role: UserRole;
  displayName: string;
  exp: number;
}

export const SESSION_COOKIE_NAME = 'fit_family_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 14; // 14 Tage

function getSessionSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 16) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('SESSION_SECRET fehlt oder ist zu kurz (mind. 16 Zeichen).');
    }
    return 'dev-only-session-secret-change-before-deploy';
  }
  return secret;
}

function pickSecret(hashEnv?: string, plainEnv?: string): string {
  const cleanHash = (hashEnv || '').trim();
  if (cleanHash.startsWith('scrypt:') && cleanHash.split(':').length === 3) {
    return cleanHash;
  }
  return (plainEnv || '').trim();
}

export function getAuthorizedAccounts(): Array<{
  userId: ProfileId;
  username: string;
  displayName: string;
  role: UserRole;
  secret: string;
}> {
  const papaName = (process.env.PAPA_DISPLAY_NAME || 'Papa').trim();
  const sohnName = (process.env.SOHN_DISPLAY_NAME || 'Sohn (11 J.)').trim();
  const papaUsername = (process.env.PAPA_USERNAME || 'papa').trim().toLowerCase();
  const sohnUsername = (process.env.SOHN_USERNAME || 'sohn').trim().toLowerCase();

  const papaSecret = pickSecret(process.env.PAPA_PASSWORD_HASH, process.env.PAPA_PASSWORD);
  const sohnSecret = pickSecret(process.env.SOHN_PASSWORD_HASH, process.env.SOHN_PASSWORD);

  return [
    {
      userId: 'papa',
      username: papaUsername,
      displayName: papaName,
      role: 'admin',
      secret: papaSecret,
    },
    {
      userId: 'sohn',
      username: sohnUsername,
      displayName: sohnName,
      role: 'youth',
      secret: sohnSecret,
    },
  ];
}

export type AuthFailureReason =
  | 'missing_session_secret'
  | 'missing_account_password'
  | 'invalid_credentials';

export function authenticateUserDetailed(
  username: string,
  password: string
): { session: SessionUser; error?: undefined } | { session: null; error: AuthFailureReason } {
  if (process.env.NODE_ENV === 'production') {
    const s = process.env.SESSION_SECRET || '';
    if (s.length < 16) {
      return { session: null, error: 'missing_session_secret' };
    }
  }

  const normalized = username.trim().toLowerCase();
  const accounts = getAuthorizedAccounts();
  const account = accounts.find((a) => a.username === normalized);
  if (!account) return { session: null, error: 'invalid_credentials' };
  if (!account.secret) return { session: null, error: 'missing_account_password' };

  if (!verifySecret(password.trim(), account.secret)) {
    return { session: null, error: 'invalid_credentials' };
  }

  return {
    session: {
      userId: account.userId,
      role: account.role,
      displayName: account.displayName,
      exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
    },
  };
}

export function signSessionToken(session: SessionUser): string {
  const payload = Buffer.from(JSON.stringify(session), 'utf8').toString('base64url');
  const signature = crypto
    .createHmac('sha256', getSessionSecret())
    .update(payload)
    .digest('base64url');
  return `${payload}.${signature}`;
}

export function verifySessionToken(token: string | undefined): SessionUser | null {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payload, signature] = parts;
  if (!payload || !signature) return null;

  try {
    const expected = crypto
      .createHmac('sha256', getSessionSecret())
      .update(payload)
      .digest('base64url');

    if (!timingSafeEquals(signature, expected)) return null;

    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as SessionUser;
    if (!decoded.exp || decoded.exp < Math.floor(Date.now() / 1000)) return null;
    if (decoded.userId !== 'papa' && decoded.userId !== 'sohn') return null;

    return decoded;
  } catch {
    return null;
  }
}

export async function getCurrentSession(): Promise<SessionUser | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function canAccessProfile(session: SessionUser, targetProfileId: ProfileId): boolean {
  if (session.role === 'admin') return true; // Papa darf beide Profile sehen/unterstützen
  return session.userId === targetProfileId; // Sohn nur sein eigenes Profil
}

export function getSessionCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
    maxAge: SESSION_TTL_SECONDS,
  };
}
