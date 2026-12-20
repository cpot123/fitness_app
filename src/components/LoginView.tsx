'use client';

import React, { useState } from 'react';
import { Lock, ShieldCheck, User, ArrowRight, AlertCircle, Sparkles } from 'lucide-react';

interface LoginViewProps {
  onSuccess: (user: { userId: 'papa' | 'sohn'; role: 'admin' | 'youth'; displayName: string }) => void;
}

export default function LoginView({ onSuccess }: LoginViewProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || 'Anmeldung fehlgeschlagen.');
        return;
      }
      onSuccess(json.user);
    } catch {
      setError('Verbindung zum Server fehlgeschlagen.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 shadow-lg">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-[11px] font-semibold text-emerald-400 uppercase tracking-wider mb-2">
              <Sparkles className="w-3 h-3" /> Privat & AES-256-GCM verschlüsselt
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Family Fitness Cockpit
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Geschützter Zugang für autorisierte Familienprofile
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-4"
        >
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setUsername('papa')}
              className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold border transition-all ${
                username.toLowerCase() === 'papa'
                  ? 'bg-emerald-600/20 border-emerald-500/50 text-emerald-300'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              Papa-Profil
            </button>
            <button
              type="button"
              onClick={() => setUsername('sohn')}
              className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold border transition-all ${
                username.toLowerCase() === 'sohn'
                  ? 'bg-sky-600/20 border-sky-500/50 text-sky-300'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              Junior-Profil (11 J.)
            </button>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-300 block">Benutzername</label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="z. B. papa oder sohn"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-300 block">Passwort / PIN</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-950/40 border border-rose-500/40 text-rose-300 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-sm font-semibold transition-colors shadow-lg"
          >
            {loading ? 'Wird geprüft…' : 'Sicher anmelden'}
            <ArrowRight className="w-4 h-4" />
          </button>

          <p className="text-[11px] text-slate-500 text-center leading-relaxed pt-1">
            Keine öffentliche Registrierung möglich. Alle Trainings- & Gesundheitsdaten werden
            serverseitig mit <span className="text-slate-300 font-medium">AES-256-GCM</span> verschlüsselt
            gespeichert.
          </p>
        </form>
      </div>
    </div>
  );
}
