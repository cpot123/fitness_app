import { NextRequest, NextResponse } from 'next/server';
import {
  authenticateUserDetailed,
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

    const result = authenticateUserDetailed(username, password);
    if (!result.session) {
      if (result.error === 'missing_session_secret') {
        return NextResponse.json(
          {
            error:
              'Vercel-Konfiguration fehlt: SESSION_SECRET ist nicht gesetzt (oder kürzer als 16 Zeichen). Bitte in Vercel eintragen und Redeploy ausführen.',
          },
          { status: 500 }
        );
      }
      if (result.error === 'missing_account_password') {
        return NextResponse.json(
          {
            error:
              'Für diesen Benutzer ist in Vercel noch kein Passwort gesetzt (PAPA_PASSWORD bzw. SOHN_PASSWORD). Bitte speichern und Redeploy ausführen.',
          },
          { status: 500 }
        );
      }
      return NextResponse.json(
        { error: 'Anmeldung fehlgeschlagen. Benutzername oder Passwort stimmt nicht.' },
        { status: 401 }
      );
    }

    const session = result.session;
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
