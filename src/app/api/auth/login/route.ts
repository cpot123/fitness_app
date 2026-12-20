import { NextRequest, NextResponse } from 'next/server';
import {
  authenticateUser,
  getSessionCookieOptions,
  SESSION_COOKIE_NAME,
  signSessionToken,
} from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { username?: string; password?: string };
    const username = typeof body.username === 'string' ? body.username : '';
    const password = typeof body.password === 'string' ? body.password : '';

    if (!username || !password) {
      return NextResponse.json(
        { error: 'Bitte Benutzername und Passwort eingeben.' },
        { status: 400 }
      );
    }

    const session = authenticateUser(username, password);
    if (!session) {
      return NextResponse.json(
        { error: 'Anmeldung fehlgeschlagen. Zugangsdaten prüfen.' },
        { status: 401 }
      );
    }

    const token = signSessionToken(session);
    const res = NextResponse.json(
      { user: { userId: session.userId, role: session.role, displayName: session.displayName } },
      { headers: { 'Cache-Control': 'no-store' } }
    );
    res.cookies.set(SESSION_COOKIE_NAME, token, getSessionCookieOptions());
    return res;
  } catch (err) {
    console.error('Login error:', err);
    return NextResponse.json(
      { error: 'Serverfehler bei der Anmeldung.' },
      { status: 500 }
    );
  }
}
