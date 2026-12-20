import { NextResponse } from 'next/server';
import { getCurrentSession } from '@/lib/auth';
import { getStorageBackend } from '@/lib/storage';

export const dynamic = 'force-dynamic';

export async function GET() {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json(
      { user: null },
      { status: 401, headers: { 'Cache-Control': 'no-store' } }
    );
  }
  return NextResponse.json(
    {
      user: {
        userId: session.userId,
        role: session.role,
        displayName: session.displayName,
      },
      storageBackend: getStorageBackend(),
      encrypted: true,
    },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
