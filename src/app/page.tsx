import React from 'react';
import { getCurrentSession } from '@/lib/auth';
import { getStorageBackend } from '@/lib/storage';
import AppShell from '@/components/AppShell';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const session = await getCurrentSession();
  const storageBackend = getStorageBackend();

  return (
    <AppShell
      initialUser={
        session
          ? {
              userId: session.userId,
              role: session.role,
              displayName: session.displayName,
            }
          : null
      }
      storageBackend={storageBackend}
    />
  );
}
