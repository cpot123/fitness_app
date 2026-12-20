'use client';

import React, { useState } from 'react';
import { ShieldCheck, LogOut, User, Sparkles, Lock } from 'lucide-react';
import LoginView from './LoginView';
import PapaDashboard from './PapaDashboard';
import JuniorDashboard from './JuniorDashboard';

export interface ClientUser {
  userId: 'papa' | 'sohn';
  role: 'admin' | 'youth';
  displayName: string;
}

interface AppShellProps {
  initialUser: ClientUser | null;
  storageBackend: 'upstash-redis' | 'local-file';
}

export default function AppShell({ initialUser, storageBackend }: AppShellProps) {
  const [user, setUser] = useState<ClientUser | null>(initialUser);
  const [activeProfile, setActiveProfile] = useState<'papa' | 'sohn'>(
    initialUser?.userId || 'papa'
  );

  const handleLoginSuccess = (loggedInUser: ClientUser) => {
    setUser(loggedInUser);
    setActiveProfile(loggedInUser.userId);
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
  };

  if (!user) {
    return <LoginView onSuccess={handleLoginSuccess} />;
  }

  const effectiveProfile: 'papa' | 'sohn' =
    user.role === 'admin' ? activeProfile : user.userId;

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Kompakte Sicherheits- & Profil-Leiste */}
      <div className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Family Fitness Cockpit</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-[10px] text-slate-400">
              <Lock className="w-2.5 h-2.5 text-emerald-400" />
              AES-256 • {storageBackend === 'upstash-redis' ? 'Cloud-Sync' : 'Lokal'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {user.role === 'admin' && (
              <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-0.5">
                <button
                  type="button"
                  onClick={() => setActiveProfile('papa')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                    effectiveProfile === 'papa'
                      ? 'bg-emerald-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Papa
                </button>
                <button
                  type="button"
                  onClick={() => setActiveProfile('sohn')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all inline-flex items-center gap-1 ${
                    effectiveProfile === 'sohn'
                      ? 'bg-sky-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Sparkles className="w-3 h-3" /> Junior (11 J.)
                </button>
              </div>
            )}

            <span className="hidden md:inline-flex items-center gap-1 text-xs text-slate-400">
              <User className="w-3.5 h-3.5" /> {user.displayName}
            </span>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-300 hover:text-white transition-colors"
              title="Abmelden"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Abmelden</span>
            </button>
          </div>
        </div>
      </div>

      {effectiveProfile === 'papa' ? (
        <PapaDashboard />
      ) : (
        <JuniorDashboard displayName={user.role === 'youth' ? user.displayName : 'Junior'} />
      )}
    </div>
  );
}
