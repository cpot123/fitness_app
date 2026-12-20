import { NextRequest, NextResponse } from 'next/server';
import { canAccessProfile, getCurrentSession, type ProfileId } from '@/lib/auth';
import { readEncryptedProfileData, writeEncryptedProfileData } from '@/lib/storage';

export const dynamic = 'force-dynamic';

function isValidProfileId(id: string): id is ProfileId {
  return id === 'papa' || id === 'sohn';
}

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ profileId: string }> }
) {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: 'Nicht autorisiert.' }, { status: 401 });
  }

  const { profileId } = await context.params;
  if (!isValidProfileId(profileId)) {
    return NextResponse.json({ error: 'Unbekanntes Profil.' }, { status: 400 });
  }

  if (!canAccessProfile(session, profileId)) {
    return NextResponse.json({ error: 'Kein Zugriff auf dieses Profil.' }, { status: 403 });
  }

  try {
    const result = await readEncryptedProfileData(profileId);
    return NextResponse.json(result, { headers: { 'Cache-Control': 'no-store' } });
  } catch (err) {
    console.error('Encrypted read error:', err);
    return NextResponse.json(
      { error: 'Daten konnten nicht entschlüsselt/geladen werden.' },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ profileId: string }> }
) {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: 'Nicht autorisiert.' }, { status: 401 });
  }

  const { profileId } = await context.params;
  if (!isValidProfileId(profileId)) {
    return NextResponse.json({ error: 'Unbekanntes Profil.' }, { status: 400 });
  }

  if (!canAccessProfile(session, profileId)) {
    return NextResponse.json({ error: 'Kein Schreibzugriff auf dieses Profil.' }, { status: 403 });
  }

  try {
    const payload = await req.json();
    const raw = JSON.stringify(payload);
    if (raw.length > 200_000) {
      return NextResponse.json({ error: 'Datenpaket zu groß.' }, { status: 413 });
    }

    const saved = await writeEncryptedProfileData(profileId, {
      ...payload,
      _meta: {
        updatedAt: new Date().toISOString(),
        updatedBy: session.userId,
      },
    });

    return NextResponse.json(
      { ok: true, backend: saved.backend, updatedAt: saved.updatedAt },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (err) {
    console.error('Encrypted write error:', err);
    return NextResponse.json(
      { error: 'Daten konnten nicht verschlüsselt/gespeichert werden.' },
      { status: 500 }
    );
  }
}
