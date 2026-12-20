# Family Fitness Cockpit (Papa & Junior)

Private, passwortgeschützte und **AES-256-GCM verschlüsselte** Fitness- & Trainings-App für zwei autorisierte Familienprofile:

1. **Papa-Dashboard (48 J.)** — 1:1 aus dem bestehenden Gemini-Dashboard migriert:
   - Wochenplan (Phase 1 & Phase 2 inkl. Badminton & Yoga)
   - Leistungs- & HF-Zonen (4DP / FTP / LTHR)
   - Kraft- & Core-Übungen mit animierten SVG-Illustrationen, Tempo-/Satzpausen-Timer & YouTube-Suche
   - Ernährung, Makros, NEAT-Schritte, Wasser & Gewichtsverlauf
2. **Junior-Profil (11 J.)** — speziell & altersgerecht gestaltet:
   - **Bewusst ohne Kaloriendefizit, BMI oder Gewichtsabnahme** und **ohne schwere Gewichte**
   - Fokus auf **Eigengewicht, Koordination, Balance, Sprungkraft, Mobilität & Spaß**
   - Eigener Wochenplan, animierte Übungs-Demos, Pausen-Timer
   - Bewegungs-Minuten, Wasser-Gläser, Schlaf-Check sowie **Sterne & Abzeichen**

## Sicherheit & Verschlüsselung

- **Keine öffentliche Registrierung**: Zugriff nur für konfigurierte Konten (`PAPA_*` und `SOHN_*`).
- **Rollen-Trennung**: `papa` (`admin`) kann beide Profile einsehen/unterstützen; `sohn` (`youth`) sieht ausschließlich sein eigenes Profil.
- **Session-Cookies**: `HttpOnly`, `Secure` (in Produktion), `SameSite=Lax`, HMAC-SHA256-signiert (`timingSafeEqual`).
- **Verschlüsselung at rest**: Alle Trainings- und Gesundheitsdaten werden vor dem Speichern serverseitig mit **AES-256-GCM** (zufälliger 12-Byte-IV & Auth-Tag pro Schreibvorgang) verschlüsselt.
- **Cloud-Sync über alle Geräte**: Auf Vercel einfach **Upstash Redis / Vercel KV** über den Marketplace verbinden (`UPSTASH_REDIS_REST_URL` & `UPSTASH_REDIS_REST_TOKEN`). Ohne Redis wird lokal automatisch in `.data/encrypted-store.json` (ebenfalls AES-256-GCM verschlüsselt, gitignored) gespeichert.

## Lokal starten

```bash
npm install
# .env.local anpassen (wird nicht nach GitHub gepusht!)
npm run dev
```

Danach im Browser `http://localhost:3000` öffnen.

## GitHub & Vercel Deployment

1. **Privates GitHub-Repository** erstellen (wichtig: **Private** wählen!).
2. Code pushen (`.env.local` und `.data/` sind über `.gitignore` geschützt).
3. Repository in **Vercel** importieren.
4. In den Vercel **Environment Variables** alle Werte aus `.env.example` eintragen:
   - `SESSION_SECRET` (mind. 32 Zeichen Zufallswert)
   - `DATA_ENCRYPTION_KEY` (64-stelliger Hex-Schlüssel für AES-256-GCM)
   - `PAPA_USERNAME`, `PAPA_DISPLAY_NAME`, `PAPA_PASSWORD`
   - `SOHN_USERNAME`, `SOHN_DISPLAY_NAME`, `SOHN_PASSWORD`
5. Für geräteübergreifende Speicherung auf Vercel im Tab **Storage** eine **Upstash Redis**-Datenbank hinzufügen (setzt automatisch `UPSTASH_REDIS_REST_URL` & `UPSTASH_REDIS_REST_TOKEN`).
6. Redeploy — fertig!
