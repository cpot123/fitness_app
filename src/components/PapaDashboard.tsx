'use client';
// @ts-nocheck

import React, { useState, useEffect, useRef } from 'react';
import {
  Activity,
  Dumbbell,
  Flame,
  Heart,
  TrendingDown,
  CheckCircle2,
  Circle,
  Calendar,
  Zap,
  Award,
  Plus,
  RotateCcw,
  Footprints,
  Droplets,
  Scale,
  Bike,
  Info,
  ChevronRight,
  Sliders,
  Utensils,
  Sparkles,
  RefreshCw,
  Play,
  Pause,
  Youtube,
  BookOpen,
  Timer,
  AlertTriangle,
  Check,
  X,
  Eye,
  Volume2,
  ArrowUpRight,
  Filter
} from 'lucide-react';

// --- INITIALE DATEN & KONSTANTEN ---

const ATHLETE_PROFILE = {
  age: 48,
  height: 171,
  startWeight: 72.8,
  job: 'Bürotätigkeit (NEAT-Fokus)',
  goal: 'Body Recomposition & Fitnesssteigerung',
  equipment: [
    'Wahoo KICKR CORE + Rennrad',
    'Polar H10 Brustgurt',
    'Rudergerät',
    'Kurzhanteln (1,5–7,5 kg in 1-kg-Schritten)'
  ]
};

const LAB_METRICS = {
  ftp: 179,
  map: 237,
  ac: 328,
  nm: 701,
  wPrime: 9000,
  tau: 300,
  rhr: 52,
  lthr: 172,
  maxHr: 182,
  hrReserve: 130
};

const TRAINING_ZONES = [
  {
    zone: 'Z1',
    name: 'Aktive Regeneration',
    hrRange: '< 120 bpm',
    wattRange: '< 100 W',
    ftpPct: '< 55 % FTP',
    color: 'bg-slate-400',
    badgeColor: 'bg-slate-500/20 text-slate-300 border-slate-500/30',
    desc: 'Lockeres Ausrollen, Durchblutungsförderung, aktive Erholung nach harten Einheiten.'
  },
  {
    zone: 'Z2',
    name: 'Grundlage / Fettstoffwechsel',
    hrRange: '121 – 150 bpm (Ideal: 125–140)',
    wattRange: '100 – 134 W',
    ftpPct: '56 – 75 % FTP',
    color: 'bg-emerald-500',
    badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    desc: 'Aufbau der Mitochondrien, maximale Fettoxidation, kapillare Durchblutung ohne hohe Ermüdung.'
  },
  {
    zone: 'Z3',
    name: 'Tempo / Sweet Spot',
    hrRange: '151 – 163 bpm',
    wattRange: '136 – 161 W',
    ftpPct: '76 – 90 % FTP',
    color: 'bg-amber-500',
    badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    desc: 'Steigerung der aeroben Kraftausdauer und Glykogenspeicher-Kapazität.'
  },
  {
    zone: 'Z4',
    name: 'Anaerobe Schwelle',
    hrRange: '164 – 172 bpm',
    wattRange: '163 – 188 W',
    ftpPct: '91 – 105 % FTP',
    color: 'bg-orange-500',
    badgeColor: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
    desc: 'Steigerung der Laktattoleranz und Schwellenleistung (cTHR 172 bpm).'
  },
  {
    zone: 'Z5',
    name: 'VO2max / Anaerob',
    hrRange: '> 172 bpm',
    wattRange: '> 188 W',
    ftpPct: '> 105 % FTP',
    color: 'bg-rose-500',
    badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
    desc: 'Maximale Sauerstoffaufnahme & schnelle Badminton-Antritte (MAP 237 W / NM 701 W).'
  }
];

const WEEKLY_PLANS = {
  phase1: {
    title: 'Phase 1: Grundlagen & Kraft-Aufbau (Bis Januar)',
    subtitle: '4 strukturierte Einheiten/Woche – Klicke auf eine Übung, um direkt zur Technik-Anleitung zu springen',
    sessions: [
      {
        id: 'p1_mon',
        day: 'Montag',
        title: 'Ganzkörper-Kraft + Haltung',
        duration: '45 Min.',
        equipment: 'Kurzhanteln (max. 7,5 kg)',
        focus: 'Muskelaufbau für höheren Grundumsatz & Ausgleich zum Bürostuhl',
        blocks: [
          {
            modality: '🏋️ Kurzhantel-Kraft (Ganzkörper)',
            badgeStyle: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
            steps: [
              {
                text: '3 × 10–12 pro Bein (3 Sek. tief, 2 Sek. Pause)',
                exerciseId: 'ex_bss',
                exerciseLabel: 'Bulgarian Split Squats'
              },
              {
                text: '3 × 10–12 pro Bein (7,5 kg pro Hand)',
                exerciseId: 'ex_rdl',
                exerciseLabel: 'Einbeiniges Rumänisches Kreuzheben'
              },
              {
                text: '3 × 10–12 Flys + max. Liegestütze ohne Pause',
                exerciseId: 'ex_chest',
                exerciseLabel: 'Supersatz Brust: Flys + Liegestütze'
              },
              {
                text: '3 × 12 Reverse Flys + 12 Rudern (2 Sek. oben halten)',
                exerciseId: 'ex_back',
                exerciseLabel: 'Supersatz Rücken: Reverse Flys + Rudern'
              }
            ]
          },
          {
            modality: '🧘 Core-Stabilität (Matte)',
            badgeStyle: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
            steps: [
              {
                text: '3 × 40 Sek. kontrolliert durchziehen',
                exerciseId: 'ex_plank',
                exerciseLabel: 'Plank mit Hantel-Zug (Pull-Through)'
              }
            ]
          }
        ]
      },
      {
        id: 'p1_wed',
        day: 'Mittwoch',
        title: 'Wahoo Zone 2 + Core',
        duration: '55–65 Min.',
        equipment: 'Wahoo KICKR CORE + Matte',
        focus: 'Fettstoffwechsel & tiefe Rumpfstabilität (Anti-Büro-Sitzen)',
        blocks: [
          {
            modality: '🚴 Radfahren (Wahoo KICKR / GoldenCheetah)',
            badgeStyle: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
            steps: [
              {
                text: '1. Einrollen (10 Min.): Locker bei 95–105 W, Trittfrequenz ~90 rpm'
              },
              {
                text: '2. Zone 2 Basis (40 Min.): Konstant 115–130 W (Zielpuls 121–145 bpm, flüssiges Sprechtempo)'
              },
              {
                text: '3. Ausrollen (5 Min.): Lockeres Ausfahren bei 90–100 W'
              }
            ]
          },
          {
            modality: '🧘 Core-Finisher (Matte – 10 Min.)',
            badgeStyle: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
            steps: [
              {
                text: '3 × 10 Wdh. pro Seite (Lendenwirbelsäule fest am Boden)',
                exerciseId: 'ex_deadbug',
                exerciseLabel: 'Dead Bugs'
              },
              {
                text: '3 × 30–40 Sek. pro Seite (Hüfte stabil halten)',
                exerciseId: 'ex_sideplank',
                exerciseLabel: 'Side Planks (Seitstütz)'
              }
            ]
          }
        ]
      },
      {
        id: 'p1_fri',
        day: 'Freitag',
        title: 'Rudergerät + Unterkörper-Stabilität',
        duration: '45 Min.',
        equipment: 'Rudergerät & Kurzhanteln',
        focus: 'Badminton-Gelenkschutz & Zugkraft für den oberen Rücken',
        blocks: [
          {
            modality: '🚣 Rudergerät (Technik & Intervalle)',
            badgeStyle: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
            steps: [
              {
                text: '1. Aufwärmen (10 Min.): Technik-Rudern bei 20–22 Schlagzahl/Min. (Puls < 125 bpm)'
              },
              {
                text: '2. Intervall-Block: 4 × 3 Min. zügig (Puls 140–155 bpm, 24–26 SPM) / 90 Sek. locker'
              }
            ]
          },
          {
            modality: '🏋️ Kurzhantel-Kraft (Badminton-Fokus)',
            badgeStyle: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
            steps: [
              {
                text: '3 × 8–10 Wdh. pro Bein (Brems- & Abdruckkraft)',
                exerciseId: 'ex_lunges',
                exerciseLabel: 'Reverse Lunges (Ausfallschritte rückwärts)'
              },
              {
                text: '3 × 12–15 Wdh. für hintere Schulter',
                exerciseId: 'ex_back',
                exerciseLabel: 'Supersatz Rücken: Reverse Flys + Rudern'
              },
              {
                text: '3 × 10–12 Wdh. stehend mit 180° Rotation',
                exerciseId: 'ex_shoulder',
                exerciseLabel: 'Schulterdrücken stehend (Arnold Press)'
              }
            ]
          }
        ]
      },
      {
        id: 'p1_sun',
        day: 'Sonntag',
        title: 'Sweet Spot oder Grundlagen-Session',
        duration: '60 Min.',
        equipment: 'Wahoo KICKR CORE (GoldenCheetah)',
        focus: 'Aerobe Kapazität & Ausdauer nach Tagesform',
        blocks: [
          {
            modality: '🚴 Radfahren (Wahoo KICKR / GoldenCheetah)',
            badgeStyle: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
            steps: [
              {
                text: 'Option A (Frisch): 10 Min. Warmup + 2 × 15 Min. Sweet Spot (145–155 W) + 10 Min. Cooldown'
              },
              {
                text: 'Option B (Müde vom Job): 60 Min. lockere Zone 2 bei 110–125 Watt (Puls 121–140 bpm)'
              },
              {
                text: 'Monats-Check: 1× im Monat „Half Monty“-Test zur Überprüfung deiner FTP (aktuell 179 W)'
              }
            ]
          }
        ]
      }
    ]
  },
  phase2: {
    title: 'Phase 2: Integration Badminton & Yoga (Ab Januar)',
    subtitle: '4–5 Einheiten/Woche – Klicke auf eine Übung für die detaillierte Ausführungs-Anleitung',
    sessions: [
      {
        id: 'p2_badminton',
        day: 'Badminton-Tag',
        title: 'Badminton Match / Training',
        duration: '60 Min.',
        equipment: 'Court',
        focus: 'HIIT-Reiz, VO2max, Schnelligkeit & anaerobe Kapazität',
        blocks: [
          {
            modality: '🏸 Badminton (Court-Session)',
            badgeStyle: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
            steps: [
              {
                text: 'Ersetzt eine intensive Rad- oder Bein-Einheit der Woche (HIIT- & VO2max-Reiz)'
              },
              {
                text: 'Vorher 10 Min. dynamisch aufwärmen (Sprunggelenke, Knie & Rotatorenmanschette)'
              },
              {
                text: 'Danach gezielt Kohlenhydrate & Protein zur Glykogen-Wiederauffüllung'
              }
            ]
          }
        ]
      },
      {
        id: 'p2_yoga',
        day: 'Regenerations-Tag',
        title: 'Yoga & Mobility',
        duration: '60 Min.',
        equipment: 'Matte',
        focus: 'Parasympathikus-Aktivierung (Cortisol senken) & Büro-Ausgleich',
        blocks: [
          {
            modality: '🧘 Yoga & Mobility (Regeneration)',
            badgeStyle: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
            steps: [
              {
                text: 'Ideal am Tag nach dem Badminton oder nach einer schweren Krafteinheit'
              },
              {
                text: 'Fokus auf Hüftbeuger-Öffnung, Brustwirbelsäulen-Rotation und Schultermobilität'
              },
              {
                text: 'Fördert tiefen Schlaf und hält den Ruhepuls stabil (aktuell 52 bpm)'
              }
            ]
          }
        ]
      },
      {
        id: 'p2_str1',
        day: 'Kraft-Tag A',
        title: 'Ganzkörper-Kraft (Unterkörper & Core)',
        duration: '40 Min.',
        equipment: 'Kurzhanteln (max. 7,5 kg)',
        focus: 'Gelenkstabilität für Richtungswechsel & Muskelerhalt im Defizit',
        blocks: [
          {
            modality: '🏋️ Kurzhantel-Kraft (Beine & Brust)',
            badgeStyle: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
            steps: [
              {
                text: '3 × 10–12 pro Bein (kontrollierte Exzentrik)',
                exerciseId: 'ex_bss',
                exerciseLabel: 'Bulgarian Split Squats'
              },
              {
                text: '3 × 10–12 pro Bein (7,5 kg pro Hand)',
                exerciseId: 'ex_rdl',
                exerciseLabel: 'Einbeiniges Rumänisches Kreuzheben'
              },
              {
                text: '3 Durchgänge Vorermüdung',
                exerciseId: 'ex_chest',
                exerciseLabel: 'Supersatz Brust: Flys + Liegestütze'
              }
            ]
          },
          {
            modality: '🧘 Core-Stabilität (Matte)',
            badgeStyle: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
            steps: [
              {
                text: '3 × 40 Sek. Anti-Rotation',
                exerciseId: 'ex_plank',
                exerciseLabel: 'Plank mit Hantel-Zug (Pull-Through)'
              },
              {
                text: '3 × 10 Wdh. pro Seite für tiefe Bauchmuskulatur',
                exerciseId: 'ex_deadbug',
                exerciseLabel: 'Dead Bugs'
              }
            ]
          }
        ]
      },
      {
        id: 'p2_str2',
        day: 'Kraft-Tag B',
        title: 'Ganzkörper-Kraft (Rücken & Schulter)',
        duration: '40 Min.',
        equipment: 'Kurzhanteln (max. 7,5 kg)',
        focus: 'Rotatorenmanschette (Überkopfschlag) & Anti-Büro-Haltung',
        blocks: [
          {
            modality: '🏋️ Kurzhantel-Kraft (Oberkörper & Stabilität)',
            badgeStyle: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
            steps: [
              {
                text: '3 × 12 Reverse Flys + 12 Rudern (2 Sek. Pause oben)',
                exerciseId: 'ex_back',
                exerciseLabel: 'Supersatz Rücken: Reverse Flys + Rudern'
              },
              {
                text: '3 × 10–12 Wdh. stehend',
                exerciseId: 'ex_shoulder',
                exerciseLabel: 'Schulterdrücken stehend (Arnold Press)'
              },
              {
                text: '3 × 10 pro Bein',
                exerciseId: 'ex_lunges',
                exerciseLabel: 'Reverse Lunges (Ausfallschritte rückwärts)'
              }
            ]
          },
          {
            modality: '🧘 Core-Stabilität (Matte)',
            badgeStyle: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
            steps: [
              {
                text: '3 × 35 Sek. pro Seite für seitliche Rumpf- & Hüftstabilität',
                exerciseId: 'ex_sideplank',
                exerciseLabel: 'Side Planks (Seitstütz)'
              }
            ]
          }
        ]
      },
      {
        id: 'p2_z2',
        day: 'Ausdauer-Tag(e)',
        title: '1–2× Zone-2-Grundlagenausdauer',
        duration: '45–60 Min.',
        equipment: 'Wahoo KICKR CORE oder Rudergerät',
        focus: 'Fettstoffwechsel & aktive Regeneration ohne ZNS-Ermüdung',
        blocks: [
          {
            modality: '🚴 Radfahren oder 🚣 Rudergerät (Zone 2)',
            badgeStyle: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
            steps: [
              {
                text: 'Rad (Wahoo KICKR): 45–60 Min. konstant bei 110–130 Watt (Puls 125–140 bpm)'
              },
              {
                text: 'Alternativ Rudergerät: 45 Min. gleichmäßig bei 20–23 Schlagzahl/Min. (Puls < 138 bpm)'
              }
            ]
          }
        ]
      }
    ]
  }
};

const INITIAL_EXERCISES = [
  {
    id: 'ex_bss',
    category: 'legs',
    name: 'Bulgarian Split Squats',
    muscleGroup: 'Quadrizeps, Gesäß & Kniestabilität',
    targetWeight: '5,5 – 7,5 kg pro Hand (11–15 kg total)',
    setsReps: '3 × 10–12 pro Bein',
    targetSets: 3,
    isBodyweight: false,
    tempo: '3 Sek. tief, 2 Sek. Pause unten, ohne Schwung hoch',
    tempoConfig: { eccentric: 3, pause: 2, concentric: 1, rest: 60 },
    tip: 'Hinterer Fuß auf Stuhl/Sofa ablegen. Verdoppelt die Last pro Bein – ideal bei 7,5-kg-Limit.',
    youtubeQuery: 'Bulgarian+Split+Squat+Kurzhantel+Ausführung+richtig',
    guide: {
      setup: [
        'Stelle dich etwa einen großen Schritt vor einen stabilen Stuhl oder das Sofa (Rücken zur Sitzfläche).',
        'Lege den Spann des hinteren Fußes locker auf der Sitzfläche ab (nicht auf die Zehenspitzen verkrampfen).',
        'Halte in jeder Hand eine Kurzhantel (5,5–7,5 kg) mit gestreckten Armen seitlich neben dem Körper.'
      ],
      execution: [
        'Beuge das vordere Knie kontrolliert und senke die Hüfte über 3 Sekunden tief ab, bis der vordere Oberschenkel mindestens parallel zum Boden ist.',
        'Halte am tiefsten Punkt 2 Sekunden komplett still (kein Abfedern!).',
        'Drücke dich kraftvoll über die vordere Ferse wieder nach oben, ohne das Knie ganz durchzustrecken.'
      ],
      breathing: 'Beim kontrollierten Absenken tief einatmen, beim Hochdrücken kräftig ausatmen.',
      mistakes: [
        'Vorderes Knie kippt nach innen (Valgus) → Knie bewusst leicht nach außen über den 2./3. Zeh führen.',
        'Zu kurzer Schritt nach vorn → Ferse hebt ab und belastet die Kniescheibe unnötig.'
      ],
      sportBenefit: 'Simuliert den tiefen Ausfallschritt beim Badminton-Netzspiel und schützt das Kniegelenk maximal.'
    },
    currentWeight: 6.5,
    currentReps: 10,
    completedSets: 0
  },
  {
    id: 'ex_rdl',
    category: 'legs',
    name: 'Einbeiniges Rumänisches Kreuzheben',
    muscleGroup: 'Beinrückseite (Hamstrings), Gesäß & Sprunggelenk',
    targetWeight: '7,5 kg pro Hand (15 kg total)',
    setsReps: '3 × 10–12 pro Bein',
    targetSets: 3,
    isBodyweight: false,
    tempo: '3 Sek. kontrolliert vorbeugen, gerader Rücken',
    tempoConfig: { eccentric: 3, pause: 1, concentric: 1, rest: 60 },
    tip: 'Beide Hanteln halten, freies Bein gestreckt nach hinten führen. Gold wert für Badminton-Balance.',
    youtubeQuery: 'Einbeiniges+Rumänisches+Kreuzheben+Kurzhantel+Ausführung',
    guide: {
      setup: [
        'Stehe aufrecht, beide Kurzhanteln (je 7,5 kg) hängen vor den Oberschenkeln, Schulterblätter leicht nach hinten gezogen.',
        'Verlagere das Gewicht auf das Standbein; das Standknie bleibt minimal entriegelt (ca. 10–15° gebeugt).'
      ],
      execution: [
        'Schiebe die Hüfte nach hinten und neige den geraden Oberkörper über 3 Sekunden nach vorn.',
        'Gleichzeitig steigt das gestreckte freie Bein nach hinten oben (Oberkörper und hinteres Bein bilden eine Linie wie eine Waage).',
        'Führe die Hanteln eng am Schienbein entlang nach unten, bis du eine deutliche Dehnung in der Beinrückseite spürst, und richte dich über die Gesäßmuskulatur wieder auf.'
      ],
      breathing: 'Beim Vorbeugen einatmen, beim Aufrichten ausatmen.',
      mistakes: [
        'Rundrücken im unteren Bereich → Brustbein stolz nach vorn schieben, nur so tief gehen, wie der Rücken gerade bleibt.',
        'Hüfte dreht zur Seite auf → Beide Beckenknochen zeigen parallel zum Boden.'
      ],
      sportBenefit: 'Trainiert die tiefe Fußgelenks- und Hüftstabilität für blitzschnelle Richtungswechsel auf dem Court.'
    },
    currentWeight: 7.5,
    currentReps: 10,
    completedSets: 0
  },
  {
    id: 'ex_lunges',
    category: 'legs',
    name: 'Reverse Lunges (Ausfallschritte rückwärts)',
    muscleGroup: 'Quadrizeps, Gesäß & dynamische Beinachse',
    targetWeight: '5,5 – 7,5 kg pro Hand (11–15 kg total)',
    setsReps: '3 × 8–10 pro Bein',
    targetSets: 3,
    isBodyweight: false,
    tempo: '2–3 Sek. kontrolliert zurücksteigen, kraftvoll abdrücken',
    tempoConfig: { eccentric: 3, pause: 1, concentric: 1, rest: 60 },
    tip: 'Deutlich knieschonender als Ausfallschritte nach vorn – trainiert exakt die Abdruckkraft für den Court.',
    youtubeQuery: 'Reverse+Lunges+Kurzhantel+Ausführung+richtig',
    guide: {
      setup: [
        'Stehe hüftbreit und aufrecht, in jeder Hand eine Kurzhantel (5,5–7,5 kg) seitlich am Körper.',
        'Spanne den Rumpf leicht an und richte den Blick geradeaus.'
      ],
      execution: [
        'Mache mit einem Bein einen kontrollierten, weiten Schritt nach hinten und setze den Fußballen auf.',
        'Senke das hintere Knie über 3 Sekunden Richtung Boden ab, bis beide Knie etwa einen 90°-Winkel bilden (vorderes Schienbein bleibt nahezu senkrecht).',
        'Drücke dich über die vordere Ferse kraftvoll wieder in den aufrechten Stand zurück.'
      ],
      breathing: 'Beim Zurücksteigen und Absenken einatmen, beim Hochdrücken ausatmen.',
      mistakes: [
        'Zu schmaler Stand (wie auf einem Seil) → Hüftbreit zurücksteigen für optimale Balance.',
        'Oberkörper kippt stark nach vorn → Brustkorb aufrecht halten.'
      ],
      sportBenefit: 'Schult gezielt das Abbremsen und schnelle Zurückstoßen aus dem Ausfallschritt beim Badminton.'
    },
    currentWeight: 6.5,
    currentReps: 10,
    completedSets: 0
  },
  {
    id: 'ex_chest',
    category: 'upper',
    name: 'Supersatz Brust: Flys + Liegestütze',
    muscleGroup: 'Brustmuskulatur & Trizeps',
    targetWeight: '5,5 – 7,5 kg pro Hand + Körpergewicht',
    setsReps: '3 × 10–12 Flys + max. Liegestütze',
    targetSets: 3,
    isBodyweight: false,
    tempo: 'Flys 3 Sek. öffnen, danach ohne Pause in Liegestütze',
    tempoConfig: { eccentric: 3, pause: 1, concentric: 1, rest: 60 },
    tip: 'Vorermüdung durch langen Hebelarm der Flys macht anschließende Liegestütze extrem intensiv.',
    youtubeQuery: 'Dumbbell+Floor+Fly+Push+Up+Superset+Ausführung',
    guide: {
      setup: [
        'Lege dich flach auf die Trainingsmatte, Beine angestellt, unterer Rücken leicht gegen den Boden gedrückt.',
        'Drücke beide Hanteln (5,5–7,5 kg) über die Brust, Handflächen zeigen zueinander, Ellbogen minimal gebeugt.'
      ],
      execution: [
        'Teil 1 (Flys): Öffne die Arme weit über 3 Sekunden zur Seite, bis die Oberarme sanft den Boden berühren. Führe die Hanteln auf demselben Bogen über der Brust wieder zusammen.',
        'Teil 2 (Ohne Pause!): Lege die Hanteln ab, drehe dich direkt um und absolviere so viele saubere Liegestütze wie möglich (Körper wie ein Brett).'
      ],
      breathing: 'Beim Öffnen der Arme / Absenken einatmen, beim Zusammenführen / Hochdrücken ausatmen.',
      mistakes: [
        'Hohlkreuz bei den Liegestützen → Gesäß und Bauch aktiv anspannen.',
        'Zu stark gebeugte Ellbogen bei den Flys → Winkel im Ellbogen bleibt während der gesamten Bewegung fixiert.'
      ],
      sportBenefit: 'Überwindet das 7,5-kg-Hantellimit durch Vorermüdung und stärkt die vordere Schlagkette für den Badminton-Smash.'
    },
    currentWeight: 6.5,
    currentReps: 11,
    completedSets: 0
  },
  {
    id: 'ex_back',
    category: 'upper',
    name: 'Supersatz Rücken: Reverse Flys + Rudern',
    muscleGroup: 'Hintere Schulter, Trapez & Latissimus',
    targetWeight: '2,5–4,5 kg → 7,5 kg pro Hand',
    setsReps: '3 × 12 Reverse Flys + 12 Rudern',
    targetSets: 3,
    isBodyweight: false,
    tempo: 'Beim Rudern 2 Sek. oben die Schulterblätter halten',
    tempoConfig: { eccentric: 2, pause: 2, concentric: 1, rest: 60 },
    tip: 'Zieht die Schultern aktiv aus der sitzenden Bürotätigkeit zurück.',
    youtubeQuery: 'Bent+Over+Reverse+Fly+Dumbbell+Row+Ausführung',
    guide: {
      setup: [
        'Beuge den Oberkörper mit geradem Rücken aus der Hüfte um ca. 45° nach vorn (Knie leicht gebeugt).',
        'Starte für die Reverse Flys mit leichteren Hanteln (2,5–4,5 kg), lege dir die 7,5-kg-Hanteln griffbereit daneben.'
      ],
      execution: [
        'Teil 1 (12× Reverse Flys): Hebe die fast gestreckten Arme seitlich auf Schulterhöhe und ziehe die Schulterblätter zusammen.',
        'Teil 2 (Direktwechsel auf 7,5 kg – 12× Rudern): Ziehe die Hanteln eng am Körper Richtung Hüfte, halte oben 2 Sekunden fest und senke kontrolliert ab.'
      ],
      breathing: 'Beim Hochziehen ausatmen, beim Ablassen einatmen.',
      mistakes: [
        'Schwungholen aus dem unteren Rücken → Oberkörper bleibt komplett ruhig und stabil.',
        'Schultern zu den Ohren ziehen → Schultern bewusst tief Richtung Gesäß ziehen.'
      ],
      sportBenefit: 'Das wichtigste Gegenmittel gegen den Büro-Rundrücken und schützt die hintere Schulter vor Überlastung.'
    },
    currentWeight: 7.5,
    currentReps: 12,
    completedSets: 0
  },
  {
    id: 'ex_shoulder',
    category: 'upper',
    name: 'Schulterdrücken stehend (Arnold Press)',
    muscleGroup: 'Vordere & seitliche Schulter, Rumpfspannung',
    targetWeight: '5,5 – 7,5 kg pro Hand',
    setsReps: '3 × 10–12 Wiederholungen',
    targetSets: 3,
    isBodyweight: false,
    tempo: 'Kontrollierte Rotation vor dem Gesicht (hohe TUT)',
    tempoConfig: { eccentric: 3, pause: 1, concentric: 1, rest: 60 },
    tip: 'Bauch und Gesäß fest anspannen, um ein Hohlkreuz zu vermeiden.',
    youtubeQuery: 'Arnold+Press+Kurzhantel+stehend+richtig+ausführen',
    guide: {
      setup: [
        'Hüftbreiter, stabiler Stand. Spanne Gesäß und Bauchmuskulatur fest an.',
        'Halte die Hanteln (5,5–7,5 kg) auf Kinnhöhe vor den Schultern, wobei die Handflächen zu deinem Gesicht zeigen.'
      ],
      execution: [
        'Drücke die Hanteln kontrolliert über den Kopf und rotiere dabei die Handgelenke um 180°, sodass die Handflächen am höchsten Punkt nach vorn zeigen.',
        'Senke die Hanteln über 3 Sekunden auf demselben Weg wieder vor das Gesicht ab und drehe die Handflächen zurück.'
      ],
      breathing: 'Beim Hochdrücken ausatmen, beim Absenken vor das Gesicht einatmen.',
      mistakes: [
        'Ausweichen ins Hohlkreuz → Rippenbögen aktiv nach unten ziehen und Gesäß anspannen.',
        'Hanteln oben zusammenschlagen → Parallel über den Schultern stoppen.'
      ],
      sportBenefit: 'Trainiert alle drei Anteile des Deltamuskels und stabilisiert das Schultergelenk für Überkopfschläge.'
    },
    currentWeight: 5.5,
    currentReps: 10,
    completedSets: 0
  },
  {
    id: 'ex_deadbug',
    category: 'core',
    name: 'Dead Bugs',
    muscleGroup: 'Tiefe Bauchmuskulatur (Transversus) & Lendenwirbelsäule',
    targetWeight: 'Körpergewicht (optional 1,5–2,5 kg Hantel)',
    setsReps: '3 × 10 pro Seite',
    targetSets: 3,
    isBodyweight: true,
    tempo: '3 Sek. Strecken – 1 Sek. Halten – 2 Sek. Zurück',
    tempoConfig: { eccentric: 3, pause: 1, concentric: 2, rest: 45 },
    tip: 'Der untere Rücken muss während der gesamten Übung fest auf die Matte gedrückt bleiben – kein Spalt!',
    youtubeQuery: 'Dead+Bug+Übung+Ausführung+richtig+Rücken',
    guide: {
      setup: [
        'Lege dich flach auf den Rücken auf deine Trainingsmatte. Strecke beide Arme senkrecht zur Decke über die Schultern.',
        'Hebe die Beine an, sodass Hüfte und Knie jeweils einen 90°-Winkel bilden (Tabletop-Position).',
        'Kippe das Becken leicht nach hinten, sodass deine Lendenwirbelsäule flach und fest auf den Boden drückt.'
      ],
      execution: [
        'Strecke gleichzeitig den rechten Arm über Kopf nach hinten und das linke Bein flach nach vorn aus (über 3 Sekunden), bis beide knapp über dem Boden schweben.',
        'Halte diese maximale Streckung für 1 Sekunde, ohne dass sich der untere Rücken vom Boden löst.',
        'Führe Arm und Bein kontrolliert in die Ausgangsposition zurück und wechsle die Seite (linker Arm + rechtes Bein).'
      ],
      breathing: 'Während des Streckens tief und vollständig durch den Mund ausatmen (aktiviert die tiefe Rumpfmuskulatur maximal!), beim Zurückführen einatmen.',
      mistakes: [
        'Hohlkreuz entsteht beim Absenken des Beins → Bein nicht ganz so tief absenken, bis die Rumpfkraft ausreicht.',
        'Zu schnelle, hektische Bewegung → Langsam und kontrolliert arbeiten.'
      ],
      sportBenefit: 'Entlastet die Lendenwirbelsäule nach langem Sitzen am Schreibtisch und schützt den unteren Rücken bei Badminton-Überkopfschlägen.'
    },
    currentWeight: 0,
    currentReps: 10,
    completedSets: 0
  },
  {
    id: 'ex_sideplank',
    category: 'core',
    name: 'Side Planks (Seitstütz)',
    muscleGroup: 'Seitliche Bauchmuskeln (Obliques) & Gluteus Medius',
    targetWeight: 'Körpergewicht',
    setsReps: '3 × 30–40 Sek. pro Seite',
    targetSets: 3,
    isBodyweight: true,
    isTimeBased: true,
    tempo: 'Statisch halten – Hüfte aktiv nach oben schieben',
    tempoConfig: { eccentric: 2, pause: 3, concentric: 1, rest: 45 },
    tip: 'Ohr, Schulter, Hüfte und Fußknöchel bilden eine gerade Linie – Hüfte darf nicht nach unten durchhängen.',
    youtubeQuery: 'Side+Plank+Seitstütz+richtig+ausführen',
    guide: {
      setup: [
        'Lege dich auf die Seite und stütze dich auf dem unteren Unterarm ab – der Ellbogen steht exakt senkrecht unter dem Schultergelenk.',
        'Lege die Beine gestreckt übereinander (oder für etwas mehr Stabilität den oberen Fuß leicht vor den unteren setzen).'
      ],
      execution: [
        'Hebe das Becken kraftvoll vom Boden ab, bis dein Körper von Kopf bis Fuß eine völlig gerade Linie bildet.',
        'Schiebe die untere Hüfte aktiv Richtung Decke und spanne Gesäß sowie seitliche Bauchmuskeln fest an.',
        'Halte diese Position ruhig für 30–40 Sekunden und wechsle danach die Seite.'
      ],
      breathing: 'Ruhig und kontrolliert in den Brustkorb ein- und ausatmen – nicht die Luft anhalten.',
      mistakes: [
        'Hüfte sinkt nach unten ab oder kippt nach vorn/hinten → Becken bewusst aufrichten und oben halten.',
        'Ellbogen steht zu weit vom Körper weg → Belastet unnötig das Schultergelenk.'
      ],
      sportBenefit: 'Stärkt den Gluteus Medius und die seitliche Rumpfkette – entscheidend für schnelle Seitwärts-Ausfallschritte und Abstoppbewegungen im Badminton.'
    },
    currentWeight: 0,
    currentReps: 35,
    completedSets: 0
  },
  {
    id: 'ex_plank',
    category: 'core',
    name: 'Plank mit Hantel-Zug (Pull-Through)',
    muscleGroup: 'Tiefe Rumpfmuskulatur & Anti-Rotation',
    targetWeight: '5,5 – 7,5 kg (1 Hantel)',
    setsReps: '3 × 40 Sekunden',
    targetSets: 3,
    isBodyweight: false,
    isTimeBased: true,
    tempo: 'Langsam & kontrolliert unter dem Körper durchziehen',
    tempoConfig: { eccentric: 2, pause: 1, concentric: 2, rest: 45 },
    tip: 'Hüfte bleibt parallel zum Boden – kein Ausweichen zur Seite.',
    youtubeQuery: 'Plank+Dumbbell+Pull+Through+Ausführung+richtig',
    guide: {
      setup: [
        'Gehe in den hohen Stütz (Liegestütz-Position) oder Unterarmstütz; stelle die Füße etwas breiter als hüftbreit für maximale Stabilität.',
        'Lege eine Kurzhantel (5,5–7,5 kg) außen neben deine linke Hand.'
      ],
      execution: [
        'Greife mit der rechten Hand unter dem Körper hindurch zur Hantel und ziehe sie langsam auf die rechte Seite neben deinen Körper.',
        'Setze die rechte Hand wieder ab, stabilisiere den Rumpf und ziehe die Hantel anschließend mit der linken Hand wieder nach links.'
      ],
      breathing: 'Gleichmäßig und ruhig weiteratmen (keine Pressatmung!), Bauchdecke leicht nach innen ziehen.',
      mistakes: [
        'Hüfte wackelt stark von links nach rechts → Stell dir vor, ein volles Glas Wasser steht auf deinem unteren Rücken.',
        'Gesäß hängt durch oder steigt zu hoch → Ohr, Schulter, Hüfte und Ferse bilden eine gerade Linie.'
      ],
      sportBenefit: 'Überträgt die Kraft beim Badminton-Schlag verlustfrei von den Beinen über den Rumpf in den Schlagarm.'
    },
    currentWeight: 6.5,
    currentReps: 40,
    completedSets: 0
  }
];

const INITIAL_WEIGHT_HISTORY = [
  { date: 'Start', weight: 72.8 }
];

const INITIAL_DAILY_LOG = {
  calories: 0,
  protein: 0,
  carbs: 0,
  fats: 0,
  steps: 0,
  water: 0
};

const NUTRITION_TARGETS = {
  calories: { min: 1900, max: 2000, target: 1950, unit: 'kcal' },
  protein: { min: 130, max: 145, target: 138, unit: 'g' },
  carbs: { min: 180, max: 210, target: 195, unit: 'g' },
  fats: { min: 60, max: 70, target: 65, unit: 'g' },
  steps: { min: 8000, max: 10000, target: 8000, unit: 'Schritte' },
  water: { min: 2.5, max: 3.0, target: 2.5, unit: 'L' }
};

// --- ANIMIERTE SVG-ÜBUNGSILLUSTRATIONEN ---

function ExerciseAnimationSVG({ exerciseId, isPlaying }) {
  const [phaseTick, setPhaseTick] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setPhaseTick((prev) => (prev + 1) % 100);
    }, 50); // 5 Sekunden Gesamtzyklus (100 * 50ms)
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Zyklus-Phasen: 0-45 Exzentrisch (Runter/Öffnen/Strecken), 45-70 Isometrische Pause, 70-100 Konzentrisch (Hoch/Schließen)
  let progress = 0; // 0 = Ausgangsposition, 1 = maximale Dehnung/Tiefe/Streckung
  let phaseLabel = 'Exzentrisch (3s kontrolliert)';
  let phaseColor = 'text-sky-400 bg-sky-500/15 border-sky-500/30';

  if (phaseTick < 45) {
    const t = phaseTick / 45;
    progress = t * t * (3 - 2 * t);
    phaseLabel = exerciseId === 'ex_sideplank' ? 'Spannung aufbauen & halten' : 'Exzentrisch (3s kontrolliert)';
    phaseColor = 'text-sky-400 bg-sky-500/15 border-sky-500/30';
  } else if (phaseTick < 70) {
    progress = 1;
    phaseLabel = exerciseId === 'ex_sideplank' ? 'Hüfte maximal stabilisieren' : 'Isometrische Pause (1–2s halten)';
    phaseColor = 'text-amber-400 bg-amber-500/15 border-amber-500/30';
  } else {
    const t = (phaseTick - 70) / 30;
    progress = 1 - t * t * (3 - 2 * t);
    phaseLabel = exerciseId === 'ex_sideplank' ? 'Ruhige Brustkorb-Atmung' : 'Konzentrisch (kraftvoll zurück)';
    phaseColor = 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30';
  }

  return (
    <div className="relative bg-slate-950 border border-slate-800 rounded-xl p-3 flex flex-col items-center justify-between overflow-hidden">
      {/* Phasen-Indikator Badge */}
      <div className="w-full flex items-center justify-between gap-2 mb-2 z-10">
        <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${phaseColor}`}>
          {phaseLabel}
        </span>
        <span className="text-[10px] text-slate-500 font-mono">
          TUT-Zyklus {Math.round(progress * 100)}%
        </span>
      </div>

      {/* SVG Bühne */}
      <div className="w-full h-44 flex items-center justify-center">
        {exerciseId === 'ex_bss' && (
          <svg viewBox="0 0 260 160" className="w-full h-full max-w-[260px]">
            <line x1="15" y1="145" x2="245" y2="145" stroke="#334155" strokeWidth="2" />
            <rect x="25" y="102" width="42" height="43" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
            <text x="46" y="128" fill="#64748b" fontSize="8" textAnchor="middle">Stuhl</text>

            {(() => {
              const dropY = progress * 28;
              const hipX = 128 + progress * 6;
              const hipY = 76 + dropY;
              const shoulderX = hipX + 4;
              const shoulderY = hipY - 38;
              const frontKneeX = 166 + progress * 10;
              const frontKneeY = 108 + dropY * 0.45;
              const backKneeX = 95 + progress * 4;
              const backKneeY = 108 + dropY * 0.85;

              return (
                <g>
                  <line x1={hipX} y1={hipY} x2={backKneeX} y2={backKneeY} stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
                  <line x1={backKneeX} y1={backKneeY} x2="58" y2="100" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
                  <line x1={hipX} y1={hipY} x2={frontKneeX} y2={frontKneeY} stroke="#10b981" strokeWidth="7" strokeLinecap="round" />
                  <line x1={frontKneeX} y1={frontKneeY} x2="172" y2="143" stroke="#10b981" strokeWidth="6" strokeLinecap="round" />
                  <ellipse cx="177" cy="143" rx="9" ry="3.5" fill="#10b981" />
                  <line x1={hipX} y1={hipY} x2={shoulderX} y2={shoulderY} stroke="#e2e8f0" strokeWidth="7" strokeLinecap="round" />
                  <circle cx={shoulderX + 2} cy={shoulderY - 12} r="8" fill="#e2e8f0" />
                  <line x1={shoulderX} y1={shoulderY + 3} x2={shoulderX + 2} y2={shoulderY + 36} stroke="#94a3b8" strokeWidth="4.5" strokeLinecap="round" />
                  <rect x={shoulderX - 8} y={shoulderY + 33} width="20" height="8" rx="2" fill="#f59e0b" />
                  <text x={shoulderX + 2} y={shoulderY + 50} fill="#fbbf24" fontSize="8" textAnchor="middle" fontWeight="bold">2× 7,5 kg</text>
                </g>
              );
            })()}
          </svg>
        )}

        {exerciseId === 'ex_rdl' && (
          <svg viewBox="0 0 260 160" className="w-full h-full max-w-[260px]">
            <line x1="15" y1="145" x2="245" y2="145" stroke="#334155" strokeWidth="2" />
            {(() => {
              const angle = progress * 1.32;
              const hipX = 135;
              const hipY = 82;
              const torsoLen = 42;
              const legLen = 54;

              const shoulderX = hipX + Math.sin(angle) * torsoLen;
              const shoulderY = hipY - Math.cos(angle) * torsoLen;
              const backFootX = hipX - Math.sin(angle) * legLen;
              const backFootY = hipY + Math.cos(angle) * legLen;
              const handY = shoulderY + 36;

              return (
                <g>
                  <line x1={hipX} y1={hipY} x2={backFootX} y2={backFootY} stroke="#10b981" strokeWidth="6" strokeLinecap="round" />
                  <line x1={hipX} y1={hipY} x2={hipX + 3} y2="112" stroke="#10b981" strokeWidth="7" strokeLinecap="round" />
                  <line x1={hipX + 3} y1="112" x2={hipX} y2="143" stroke="#10b981" strokeWidth="6" strokeLinecap="round" />
                  <ellipse cx={hipX + 5} cy="143" rx="9" ry="3.5" fill="#10b981" />
                  <line x1={hipX} y1={hipY} x2={shoulderX} y2={shoulderY} stroke="#e2e8f0" strokeWidth="7" strokeLinecap="round" />
                  <circle cx={shoulderX + Math.sin(angle) * 12} cy={shoulderY - Math.cos(angle) * 12} r="8" fill="#e2e8f0" />
                  <line x1={shoulderX} y1={shoulderY} x2={shoulderX} y2={handY} stroke="#94a3b8" strokeWidth="4.5" strokeLinecap="round" />
                  <rect x={shoulderX - 10} y={handY - 3} width="20" height="8" rx="2" fill="#f59e0b" />
                  <text x={shoulderX} y={handY + 15} fill="#fbbf24" fontSize="8" textAnchor="middle" fontWeight="bold">15 kg Total</text>
                </g>
              );
            })()}
          </svg>
        )}

        {exerciseId === 'ex_lunges' && (
          <svg viewBox="0 0 260 160" className="w-full h-full max-w-[260px]">
            <line x1="15" y1="145" x2="245" y2="145" stroke="#334155" strokeWidth="2" />
            {(() => {
              // Rückwärts-Ausfallschritt: Hinteres Bein geht zurück und Knie senkt sich
              const stepBack = progress * 38;
              const dropY = progress * 24;
              const hipX = 140 - progress * 12;
              const hipY = 78 + dropY;
              const shoulderX = hipX;
              const shoulderY = hipY - 38;
              const frontKneeX = 152 + progress * 4;
              const frontKneeY = 110 + dropY * 0.35;
              const backKneeX = 136 - stepBack * 0.75;
              const backKneeY = 110 + dropY * 1.1;
              const backFootX = 138 - stepBack;

              return (
                <g>
                  {/* Hinteres Bein schreitet zurück */}
                  <line x1={hipX} y1={hipY} x2={backKneeX} y2={backKneeY} stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
                  <line x1={backKneeX} y1={backKneeY} x2={backFootX} y2="143" stroke="#64748b" strokeWidth="5.5" strokeLinecap="round" />
                  {/* Vorderes Standbein */}
                  <line x1={hipX} y1={hipY} x2={frontKneeX} y2={frontKneeY} stroke="#10b981" strokeWidth="7" strokeLinecap="round" />
                  <line x1={frontKneeX} y1={frontKneeY} x2="154" y2="143" stroke="#10b981" strokeWidth="6" strokeLinecap="round" />
                  <ellipse cx="159" cy="143" rx="9" ry="3.5" fill="#10b981" />
                  {/* Aufrechter Oberkörper */}
                  <line x1={hipX} y1={hipY} x2={shoulderX} y2={shoulderY} stroke="#e2e8f0" strokeWidth="7" strokeLinecap="round" />
                  <circle cx={shoulderX} cy={shoulderY - 12} r="8" fill="#e2e8f0" />
                  {/* Hanteln */}
                  <line x1={shoulderX} y1={shoulderY + 3} x2={shoulderX} y2={shoulderY + 34} stroke="#94a3b8" strokeWidth="4.5" strokeLinecap="round" />
                  <rect x={shoulderX - 10} y={shoulderY + 31} width="20" height="8" rx="2" fill="#f59e0b" />
                  <text x="208" y="65" fill="#10b981" fontSize="8" textAnchor="middle" fontWeight="bold">Schritt zurück</text>
                  <text x="208" y="77" fill="#94a3b8" fontSize="8" textAnchor="middle">Knie 90°</text>
                </g>
              );
            })()}
          </svg>
        )}

        {exerciseId === 'ex_chest' && (
          <svg viewBox="0 0 260 160" className="w-full h-full max-w-[260px]">
            <rect x="20" y="138" width="220" height="6" rx="3" fill="#1e293b" />
            {(() => {
              const armSpread = progress * 24;
              const pushupDrop = progress * 16;

              return (
                <g>
                  <text x="65" y="22" fill="#94a3b8" fontSize="9" textAnchor="middle" fontWeight="bold">1. Floor Flys</text>
                  <circle cx="65" cy="126" r="11" fill="#334155" stroke="#e2e8f0" strokeWidth="2" />
                  <path
                    d={`M 56 125 Q ${45 - armSpread * 0.6} ${98 + armSpread * 0.9} ${53 - armSpread} ${86 + armSpread * 1.4}`}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                  <path
                    d={`M 74 125 Q ${85 + armSpread * 0.6} ${98 + armSpread * 0.9} ${77 + armSpread} ${86 + armSpread * 1.4}`}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                  <rect x={46 - armSpread} y={81 + armSpread * 1.4} width="13" height="6" rx="2" fill="#f59e0b" />
                  <rect x={71 + armSpread} y={81 + armSpread * 1.4} width="13" height="6" rx="2" fill="#f59e0b" />

                  <line x1="125" y1="20" x2="125" y2="132" stroke="#1e293b" strokeDasharray="3 3" />

                  <text x="190" y="22" fill="#94a3b8" fontSize="9" textAnchor="middle" fontWeight="bold">2. Liegestütze</text>
                  <line x1="142" y1="135" x2="215" y2={102 + pushupDrop} stroke="#e2e8f0" strokeWidth="6" strokeLinecap="round" />
                  <circle cx="226" cy={97 + pushupDrop} r="7" fill="#e2e8f0" />
                  <line x1="212" y1={104 + pushupDrop} x2={212 - progress * 6} y2={120 + pushupDrop * 0.5} stroke="#10b981" strokeWidth="4.5" strokeLinecap="round" />
                  <line x1={212 - progress * 6} y1={120 + pushupDrop * 0.5} x2="214" y2="136" stroke="#10b981" strokeWidth="4.5" strokeLinecap="round" />
                </g>
              );
            })()}
          </svg>
        )}

        {exerciseId === 'ex_back' && (
          <svg viewBox="0 0 260 160" className="w-full h-full max-w-[260px]">
            <line x1="15" y1="145" x2="245" y2="145" stroke="#334155" strokeWidth="2" />
            {(() => {
              const pull = progress * 22;
              return (
                <g>
                  <line x1="100" y1="143" x2="106" y2="112" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
                  <line x1="106" y1="112" x2="96" y2="82" stroke="#64748b" strokeWidth="7" strokeLinecap="round" />
                  <line x1="96" y1="82" x2="144" y2="56" stroke="#e2e8f0" strokeWidth="7" strokeLinecap="round" />
                  <circle cx="155" cy="50" r="8" fill="#e2e8f0" />
                  <line x1="140" y1="60" x2={132 - pull * 0.4} y2={82 - pull * 0.7} stroke="#10b981" strokeWidth="5" strokeLinecap="round" />
                  <line x1={132 - pull * 0.4} y1={82 - pull * 0.7} x2={138 - pull * 0.3} y2={106 - pull} stroke="#10b981" strokeWidth="4.5" strokeLinecap="round" />
                  <rect x={128 - pull * 0.3} y={103 - pull} width="20" height="8" rx="2" fill="#f59e0b" />
                  <text x="195" y="75" fill="#10b981" fontSize="9" fontWeight="bold">Rücken gerade</text>
                  <text x="195" y="88" fill="#fbbf24" fontSize="8">Oben 2s halten</text>
                </g>
              );
            })()}
          </svg>
        )}

        {exerciseId === 'ex_shoulder' && (
          <svg viewBox="0 0 260 160" className="w-full h-full max-w-[260px]">
            <line x1="15" y1="145" x2="245" y2="145" stroke="#334155" strokeWidth="2" />
            {(() => {
              const lift = (1 - progress) * 32;
              return (
                <g>
                  <line x1="122" y1="143" x2="124" y2="92" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
                  <line x1="138" y1="143" x2="136" y2="92" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
                  <rect x="116" y="52" width="28" height="42" rx="8" fill="#334155" stroke="#e2e8f0" strokeWidth="1.5" />
                  <circle cx="130" cy="39" r="8" fill="#e2e8f0" />
                  <polyline
                    points={`115,56 ${98 - lift * 0.15},${64 - lift * 0.6} ${106 - lift * 0.1},${54 - lift}`}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <polyline
                    points={`145,56 ${162 + lift * 0.15},${64 - lift * 0.6} ${154 + lift * 0.1},${54 - lift}`}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <rect x={96 - lift * 0.1} y={49 - lift} width="18" height="7" rx="2" fill="#f59e0b" />
                  <rect x={146 + lift * 0.1} y={49 - lift} width="18" height="7" rx="2" fill="#f59e0b" />
                  <text x="210" y="65" fill="#38bdf8" fontSize="8" textAnchor="middle">180° Rotation</text>
                  <text x="210" y="77" fill="#94a3b8" fontSize="8" textAnchor="middle">Bauch fest!</text>
                </g>
              );
            })()}
          </svg>
        )}

        {exerciseId === 'ex_deadbug' && (
          <svg viewBox="0 0 260 160" className="w-full h-full max-w-[260px]">
            {/* Trainingsmatte */}
            <rect x="20" y="136" width="220" height="6" rx="3" fill="#1e293b" />
            {(() => {
              // Rückenlage: Kopf rechts (x=192), Becken links (x=115)
              // Aktiver Arm geht über Kopf nach rechts; aktives Bein streckt nach links
              const armEndX = 180 + progress * 44;
              const armEndY = 82 + progress * 42;
              const kneeX = 115 - progress * 24;
              const kneeY = 92 + progress * 26;
              const footX = 80 - progress * 44;
              const footY = 92 + progress * 34;

              return (
                <g>
                  {/* Liegender Rücken & Kopf */}
                  <line x1="115" y1="128" x2="184" y2="128" stroke="#e2e8f0" strokeWidth="8" strokeLinecap="round" />
                  <circle cx="198" cy="124" r="8" fill="#e2e8f0" />

                  {/* Fixiertes Bein (90° Tabletop) */}
                  <polyline points="115,128 115,94 82,94" fill="none" stroke="#475569" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
                  {/* Fixierter Arm (senkrecht nach oben) */}
                  <line x1="178" y1="126" x2="178" y2="82" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" />

                  {/* Aktives Bein (streckt sich diagonal) */}
                  <polyline
                    points={`115,128 ${kneeX},${kneeY} ${footX},${footY}`}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="6.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Aktiver Gegenarm (streckt über Kopf) */}
                  <line x1="180" y1="126" x2={armEndX} y2={armEndY} stroke="#38bdf8" strokeWidth="5" strokeLinecap="round" />

                  <text x="130" y="42" fill="#10b981" fontSize="9" textAnchor="middle" fontWeight="bold">
                    Diagonal strecken (3s)
                  </text>
                  <text x="130" y="54" fill="#fbbf24" fontSize="8" textAnchor="middle">
                    Lendenwirbelsäule fest am Boden!
                  </text>
                </g>
              );
            })()}
          </svg>
        )}

        {exerciseId === 'ex_sideplank' && (
          <svg viewBox="0 0 260 160" className="w-full h-full max-w-[260px]">
            {/* Trainingsmatte */}
            <rect x="20" y="138" width="220" height="6" rx="3" fill="#1e293b" />
            {(() => {
              // Leichte isometrische Spannungs-Anhebung (2px) für lebendiges Feedback
              const lift = progress * 3;
              return (
                <g>
                  {/* Gerade Körperlinie von Füßen (x=52, y=135) bis Schulter (x=185, y=82-lift) */}
                  <line
                    x1="52"
                    y1="135"
                    x2="185"
                    y2={82 - lift}
                    stroke="#10b981"
                    strokeWidth="7.5"
                    strokeLinecap="round"
                  />
                  {/* Kopf in Verlängerung der Wirbelsäule */}
                  <circle cx="199" cy={76 - lift} r="8" fill="#e2e8f0" />

                  {/* Stützender Unterarm (Ellbogen senkrecht unter Schulter) */}
                  <line x1="185" y1={82 - lift} x2="185" y2="135" stroke="#e2e8f0" strokeWidth="5.5" strokeLinecap="round" />
                  <line x1="185" y1="135" x2="210" y2="135" stroke="#e2e8f0" strokeWidth="5.5" strokeLinecap="round" />

                  {/* Oberer Arm in die Hüfte oder nach oben gestreckt */}
                  <line x1="182" y1={82 - lift} x2="182" y2={48 - lift} stroke="#38bdf8" strokeWidth="4.5" strokeLinecap="round" />

                  {/* Ausrichtungs-Pfeil unter der Hüfte */}
                  <text x="118" y="68" fill="#10b981" fontSize="9" textAnchor="middle" fontWeight="bold">
                    Hüfte hoch & gerade Linie
                  </text>
                  <text x="118" y="80" fill="#94a3b8" fontSize="8" textAnchor="middle">
                    30–40 Sek. pro Seite halten
                  </text>
                </g>
              );
            })()}
          </svg>
        )}

        {exerciseId === 'ex_plank' && (
          <svg viewBox="0 0 260 160" className="w-full h-full max-w-[260px]">
            <rect x="20" y="138" width="220" height="6" rx="3" fill="#1e293b" />
            {(() => {
              const slideX = 148 + progress * 46;
              return (
                <g>
                  <line x1="42" y1="135" x2="188" y2="92" stroke="#e2e8f0" strokeWidth="6.5" strokeLinecap="round" />
                  <circle cx="201" cy="88" r="8" fill="#e2e8f0" />
                  <line x1="184" y1="94" x2="184" y2="136" stroke="#10b981" strokeWidth="5" strokeLinecap="round" />
                  <line x1="176" y1="96" x2={slideX} y2="132" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
                  <rect x={slideX - 10} y="129" width="20" height="8" rx="2" fill="#f59e0b" />
                  <text x="115" y="72" fill="#10b981" fontSize="9" fontWeight="bold">Hüfte stabil (kein Wackeln!)</text>
                </g>
              );
            })()}
          </svg>
        )}
      </div>
    </div>
  );
}

// --- INTERAKTIVER TEMPO- & SATZPAUSEN-TIMER ---

function TempoSetTimer({ exercise, onCompleteSet }) {
  const { eccentric, pause, concentric, rest } = exercise.tempoConfig;
  const totalRepSeconds = eccentric + pause + concentric;

  const [mode, setMode] = useState('idle'); // 'idle' | 'rep' | 'rest'
  const [elapsed, setElapsed] = useState(0);
  const [repCounter, setRepCounter] = useState(1);

  useEffect(() => {
    if (mode === 'idle') return;
    const timer = setInterval(() => {
      setElapsed((prev) => {
        if (mode === 'rep') {
          if (prev + 1 >= totalRepSeconds) {
            setRepCounter((r) => r + 1);
            return 0;
          }
          return prev + 1;
        }
        if (mode === 'rest') {
          if (prev + 1 >= rest) {
            setMode('idle');
            return 0;
          }
          return prev + 1;
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [mode, totalRepSeconds, rest]);

  let currentPhaseText = 'Bereit zum Start';
  let currentPhaseAccent = 'text-slate-300';
  if (mode === 'rep') {
    if (elapsed < eccentric) {
      currentPhaseText = `RUNTER / STRECKEN (${eccentric - elapsed}s)`;
      currentPhaseAccent = 'text-sky-400';
    } else if (elapsed < eccentric + pause) {
      currentPhaseText = `HALTEN (${eccentric + pause - elapsed}s)`;
      currentPhaseAccent = 'text-amber-400';
    } else {
      currentPhaseText = `ZURÜCK / HOCH (${totalRepSeconds - elapsed}s)`;
      currentPhaseAccent = 'text-emerald-400';
    }
  } else if (mode === 'rest') {
    currentPhaseText = `SATZPAUSE (${rest - elapsed}s)`;
    currentPhaseAccent = 'text-purple-400';
  }

  const finishCurrentSetAndRest = () => {
    onCompleteSet(exercise.id);
    setRepCounter(1);
    setElapsed(0);
    setMode('rest');
  };

  return (
    <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-3.5 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Timer className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-bold text-white uppercase tracking-wider">
            Tempo- & Satz-Coach
          </span>
        </div>
        <span className="text-[11px] text-slate-400">
          Rhythmus: {eccentric}s – {pause}s – {concentric}s | Pause: {rest}s
        </span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900 border border-slate-800 rounded-xl p-3">
        <div>
          <div className={`text-sm font-extrabold tracking-wide ${currentPhaseAccent}`}>
            {currentPhaseText}
          </div>
          <div className="text-xs text-slate-400 mt-0.5">
            {mode === 'rep'
              ? `Wiederholung Nr. ${repCounter} läuft`
              : mode === 'rest'
              ? 'Lockere Durchblutung – gleich folgt der nächste Satz'
              : `Sätze heute: ${exercise.completedSets || 0} / ${exercise.targetSets}`}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {mode !== 'rep' ? (
            <button
              type="button"
              onClick={() => {
                setElapsed(0);
                setMode('rep');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors"
            >
              <Play className="w-3.5 h-3.5" /> Tempo starten
            </button>
          ) : (
            <button
              type="button"
              onClick={finishCurrentSetAndRest}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold transition-colors"
            >
              <Check className="w-3.5 h-3.5" /> Satz fertig ({rest}s Pause)
            </button>
          )}

          {mode !== 'idle' && (
            <button
              type="button"
              onClick={() => {
                setMode('idle');
                setElapsed(0);
                setRepCounter(1);
              }}
              className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium"
            >
              Stopp
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// --- HAUPTKOMPONENTE ---

export default function PapaDashboard() {
  // Navigation & Filter States
  const [activeTab, setActiveTab] = useState('plan');
  const [selectedPhase, setSelectedPhase] = useState('phase1');
  const [exerciseCategoryFilter, setExerciseCategoryFilter] = useState('all');
  const [highlightedExerciseId, setHighlightedExerciseId] = useState(null);

  // Refs für sanftes Scrollen zur angeklickten Übung
  const exerciseRefs = useRef({});

  // Persistente States (AES-256-GCM verschlüsselt via /api/data/papa)
  const [dataLoaded, setDataLoaded] = useState(false);
  const [syncStatus, setSyncStatus] = useState('saved');
  const saveTimerRef = useRef(null);

  const [completedSessions, setCompletedSessions] = useState({});
  const [exercises, setExercises] = useState(INITIAL_EXERCISES);
  const [weightHistory, setWeightHistory] = useState(INITIAL_WEIGHT_HISTORY);
  const [dailyLog, setDailyLog] = useState(INITIAL_DAILY_LOG);

  // Lokale UI-Input States
  const [newWeightInput, setNewWeightInput] = useState('');
  const [customKcal, setCustomKcal] = useState('');
  const [customProtein, setCustomProtein] = useState('');
  const [customCarbs, setCustomCarbs] = useState('');
  const [customFats, setCustomFats] = useState('');
  const [customSteps, setCustomSteps] = useState('');
  const [toastMessage, setToastMessage] = useState(null);

  // States für Übungs-Anleitungen & Animationen
  const [expandedExerciseId, setExpandedExerciseId] = useState('ex_bss');
  const [playingAnimations, setPlayingAnimations] = useState(() => {
    const initialMap = {};
    INITIAL_EXERCISES.forEach((ex) => {
      initialMap[ex.id] = true;
    });
    return initialMap;
  });
  const [modalExercise, setModalExercise] = useState(null);

  // Verschlüsselten Stand vom Server laden
  useEffect(() => {
    let active = true;
    fetch('/api/data/papa', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!active || !json || !json.data) return;
        const saved = json.data;
        if (saved.completedSessions) setCompletedSessions(saved.completedSessions);
        if (Array.isArray(saved.exercises) && saved.exercises.length > 0) {
          const existingIds = new Set(saved.exercises.map((item) => item.id));
          const missing = INITIAL_EXERCISES.filter((item) => !existingIds.has(item.id));
          setExercises([...saved.exercises, ...missing]);
        }
        if (Array.isArray(saved.weightHistory) && saved.weightHistory.length > 0) {
          setWeightHistory(saved.weightHistory);
        }
        if (saved.dailyLog) setDailyLog(saved.dailyLog);
      })
      .catch((err) => console.error('Ladefehler:', err))
      .finally(() => {
        if (active) setDataLoaded(true);
      });
    return () => { active = false; };
  }, []);

  // Änderungen automatisch verschlüsselt speichern (debounced)
  useEffect(() => {
    if (!dataLoaded) return;
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    setSyncStatus('saving');
    saveTimerRef.current = setTimeout(() => {
      fetch('/api/data/papa', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          completedSessions,
          exercises,
          weightHistory,
          dailyLog,
        }),
      })
        .then((res) => setSyncStatus(res.ok ? 'saved' : 'error'))
        .catch(() => setSyncStatus('error'));
    }, 600);
  }, [completedSessions, exercises, weightHistory, dailyLog, dataLoaded]);

  // Helper für kurze Bestätigungen (statt alert)
  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // --- DIREKT-SPRUNG VOM WOCHENPLAN ZUR ÜBUNGSANLEITUNG ---
  const handleJumpToExercise = (e, exerciseId) => {
    e.stopPropagation(); // Verhindert, dass die Wochenplan-Karte gleichzeitig abgehakt wird
    setExerciseCategoryFilter('all');
    setActiveTab('strength');
    setExpandedExerciseId(exerciseId);
    setPlayingAnimations((prev) => ({ ...prev, [exerciseId]: true }));
    setHighlightedExerciseId(exerciseId);

    setTimeout(() => {
      const targetEl = exerciseRefs.current[exerciseId];
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 120);

    setTimeout(() => {
      setHighlightedExerciseId(null);
    }, 2400);
  };

  // --- HANDLER ---

  const toggleSession = (id) => {
    setCompletedSessions((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const resetWeekSessions = () => {
    const currentIds = WEEKLY_PLANS[selectedPhase].sessions.map((s) => s.id);
    setCompletedSessions((prev) => {
      const updated = { ...prev };
      currentIds.forEach((id) => {
        updated[id] = false;
      });
      return updated;
    });
    triggerToast('Wochen-Checkliste zurückgesetzt');
  };

  const handleAddWeight = (e) => {
    e.preventDefault();
    const parsed = parseFloat(newWeightInput.replace(',', '.'));
    if (isNaN(parsed) || parsed < 40 || parsed > 180) {
      triggerToast('Bitte gültiges Gewicht (z. B. 72,4) eingeben');
      return;
    }
    const today = new Date().toLocaleDateString('de-DE', {
      day: '2-digit',
      month: '2-digit'
    });
    setWeightHistory((prev) => [...prev.slice(-13), { date: today, weight: parsed }]);
    setNewWeightInput('');
    triggerToast(`Gewicht (${parsed.toFixed(1)} kg) gespeichert`);
  };

  const updateExerciseProgress = (id, field, delta) => {
    setExercises((prev) =>
      prev.map((ex) => {
        if (ex.id !== id) return ex;
        if (field === 'weight') {
          const nextW = Math.min(7.5, Math.max(0, Number((ex.currentWeight + delta).toFixed(1))));
          return { ...ex, currentWeight: nextW };
        }
        if (field === 'reps') {
          const nextR = Math.max(1, ex.currentReps + delta);
          return { ...ex, currentReps: nextR };
        }
        if (field === 'sets') {
          const nextS = Math.min(ex.targetSets, Math.max(0, (ex.completedSets || 0) + delta));
          return { ...ex, completedSets: nextS };
        }
        return ex;
      })
    );
  };

  const toggleExerciseAnimation = (id) => {
    setPlayingAnimations((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const resetAllExerciseSets = () => {
    setExercises((prev) => prev.map((ex) => ({ ...ex, completedSets: 0 })));
    triggerToast('Satz-Zähler für alle Übungen zurückgesetzt');
  };

  const updateMacro = (key, amount) => {
    setDailyLog((prev) => ({
      ...prev,
      [key]: Math.max(0, Number((prev[key] + amount).toFixed(1)))
    }));
  };

  const handleCustomMacroSubmit = (e) => {
    e.preventDefault();
    const kcal = parseFloat(customKcal) || 0;
    const prot = parseFloat(customProtein) || 0;
    const carb = parseFloat(customCarbs) || 0;
    const fat = parseFloat(customFats) || 0;
    const stp = parseInt(customSteps, 10) || 0;

    if (kcal === 0 && prot === 0 && carb === 0 && fat === 0 && stp === 0) return;

    setDailyLog((prev) => ({
      calories: Math.max(0, prev.calories + kcal),
      protein: Math.max(0, prev.protein + prot),
      carbs: Math.max(0, prev.carbs + carb),
      fats: Math.max(0, prev.fats + fat),
      steps: Math.max(0, prev.steps + stp),
      water: prev.water
    }));

    setCustomKcal('');
    setCustomProtein('');
    setCustomCarbs('');
    setCustomFats('');
    setCustomSteps('');
    triggerToast('Mahlzeit / Aktivität hinzugefügt');
  };

  const resetDailyLog = () => {
    setDailyLog(INITIAL_DAILY_LOG);
    triggerToast('Tageswerte für neuen Tag zurückgesetzt');
  };

  // --- BERECHNUNGEN FÜR UI ---

  const currentWeight = weightHistory[weightHistory.length - 1]?.weight || ATHLETE_PROFILE.startWeight;
  const weightDiff = Number((currentWeight - ATHLETE_PROFILE.startWeight).toFixed(1));
  const last7Weights = weightHistory.slice(-7);
  const avg7DayWeight = (
    last7Weights.reduce((acc, item) => acc + item.weight, 0) / last7Weights.length
  ).toFixed(1);
  const currentBmi = (currentWeight / Math.pow(ATHLETE_PROFILE.height / 100, 2)).toFixed(1);

  const activeSessions = WEEKLY_PLANS[selectedPhase].sessions;
  const completedCount = activeSessions.filter((s) => completedSessions[s.id]).length;
  const weekProgressPct = Math.round((completedCount / activeSessions.length) * 100);

  const filteredExercises =
    exerciseCategoryFilter === 'all'
      ? exercises
      : exercises.filter((ex) => ex.category === exerciseCategoryFilter);

  // --- RENDER-HILFSKOMPONENTEN ---

  const renderProgressBar = (current, target, colorClass) => {
    const pct = Math.min(100, Math.round((current / target) * 100));
    return (
      <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden border border-slate-700/60">
        <div
          className={`h-full transition-all duration-500 ease-out rounded-full ${colorClass}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500/30 pb-16">
      {/* Toast Benachrichtigung */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 bg-emerald-600 text-white px-4 py-3 rounded-xl shadow-2xl border border-emerald-400/30 animate-bounce">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* DETAIL-MODAL FÜR ÜBUNGSANLEITUNG & ANIMATION */}
      {modalExercise && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setModalExercise(null)}
        >
          <div
            className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full p-5 sm:p-6 shadow-2xl space-y-5 my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  {modalExercise.muscleGroup}
                </span>
                <h3 className="text-xl font-bold text-white mt-0.5">{modalExercise.name}</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Ziel: {modalExercise.setsReps} • {modalExercise.targetWeight}
                </p>
              </div>
              <button
                onClick={() => setModalExercise(null)}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
                aria-label="Schließen"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Live Animation + Play/Pause */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Visuelle Bewegungs-Demo (Biomechanik)
                </span>
                <button
                  onClick={() => toggleExerciseAnimation(modalExercise.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-emerald-400"
                >
                  {playingAnimations[modalExercise.id] ? (
                    <>
                      <Pause className="w-3.5 h-3.5" /> Animation pausieren
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" /> Animation starten
                    </>
                  )}
                </button>
              </div>
              <ExerciseAnimationSVG
                exerciseId={modalExercise.id}
                isPlaying={!!playingAnimations[modalExercise.id]}
              />
            </div>

            {/* Schritt-für-Schritt-Anleitung */}
            {modalExercise.guide && (
              <div className="space-y-4 text-xs">
                <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                  <h4 className="font-bold text-emerald-400 uppercase tracking-wider">
                    1. Ausgangsposition
                  </h4>
                  <ul className="space-y-1.5 text-slate-300">
                    {modalExercise.guide.setup.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-emerald-500 font-bold">{idx + 1}.</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                  <h4 className="font-bold text-sky-400 uppercase tracking-wider">
                    2. Bewegungsausführung & Tempo
                  </h4>
                  <ul className="space-y-1.5 text-slate-300">
                    {modalExercise.guide.execution.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-sky-500 font-bold">{idx + 1}.</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2 border-t border-slate-800/80 text-slate-300 flex items-center gap-2">
                    <Volume2 className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>
                      <strong className="text-amber-400">Atmung:</strong> {modalExercise.guide.breathing}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-rose-950/20 border border-rose-500/30 rounded-xl p-3.5 space-y-1.5">
                    <h4 className="font-bold text-rose-400 flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4" /> Häufige Fehler vermeiden
                    </h4>
                    <ul className="space-y-1 text-slate-300">
                      {modalExercise.guide.mistakes.map((err, idx) => (
                        <li key={idx}>• {err}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-emerald-950/20 border border-emerald-500/30 rounded-xl p-3.5 space-y-1.5">
                    <h4 className="font-bold text-emerald-400 flex items-center gap-1.5">
                      <Award className="w-4 h-4" /> Badminton- & Büro-Fokus
                    </h4>
                    <p className="text-slate-300 leading-relaxed">{modalExercise.guide.sportBenefit}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Video-Tutorial & Schließen */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
              <a
                href={`https://www.youtube.com/results?search_query=${modalExercise.youtubeQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold transition-colors shadow-lg"
              >
                <Youtube className="w-4 h-4" />
                YouTube Video-Anleitung ansehen
              </a>
              <button
                onClick={() => setModalExercise(null)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold"
              >
                Schließen
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOP HEADER & ATHLETEN-PROFIL */}
      <header className="bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-800/80 pt-6 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                Personal Performance & Recomposition Cockpit • {syncStatus === 'saving' ? 'Speichert…' : syncStatus === 'error' ? 'Sync-Fehler' : 'Verschlüsselt ✓'}
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Athleten-Dashboard <span className="text-slate-400 font-normal">| 48 J. • 171 cm</span>
              </h1>
              <p className="text-slate-400 text-sm mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span>Ziel: <strong className="text-slate-200">{ATHLETE_PROFILE.goal}</strong></span>
                <span className="text-slate-600">•</span>
                <span>Setup: Wahoo KICKR CORE, Polar H10, Rudergerät & Kurzhanteln (1,5–7,5 kg)</span>
              </p>
            </div>

            {/* Schnelle Equipment-Badges */}
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300">
                <Bike className="w-3.5 h-3.5 text-sky-400" /> FTP 179 W (2,46 W/kg)
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300">
                <Heart className="w-3.5 h-3.5 text-rose-400" /> Ruhepuls 52 | LTHR 172 bpm
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300">
                <Dumbbell className="w-3.5 h-3.5 text-amber-400" /> Kurzhanteln 1,5–7,5 kg
              </span>
            </div>
          </div>

          {/* KPI KARTEN (4er Grid) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-7">
            {/* Karte 1: Gewicht & Trend */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-lg">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Aktuelles Gewicht</span>
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                  <Scale className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-2 flex items-baseline gap-2.5">
                <span className="text-2xl font-bold text-white">{currentWeight.toFixed(1)} kg</span>
                <span
                  className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                    weightDiff <= 0
                      ? 'bg-emerald-500/15 text-emerald-400'
                      : 'bg-amber-500/15 text-amber-400'
                  }`}
                >
                  {weightDiff > 0 ? `+${weightDiff}` : weightDiff} kg vs. Start
                </span>
              </div>
              <div className="mt-1 text-xs text-slate-400 flex items-center justify-between">
                <span>Ø-Trend: <strong className="text-slate-200">{avg7DayWeight} kg</strong></span>
                <span>BMI: {currentBmi}</span>
              </div>
              <form onSubmit={handleAddWeight} className="mt-3 flex gap-1.5">
                <input
                  type="text"
                  inputMode="decimal"
                  placeholder="Neues Gew. (kg)"
                  value={newWeightInput}
                  onChange={(e) => setNewWeightInput(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium rounded-lg transition-colors shrink-0"
                >
                  Log
                </button>
              </form>
            </div>

            {/* Karte 2: Kalorien & Makros */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-lg">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Tagesziel Ernährung</span>
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
                  <Flame className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-white">{dailyLog.calories}</span>
                <span className="text-xs text-slate-400">/ 1.900–2.000 kcal</span>
              </div>
              <div className="mt-2">
                {renderProgressBar(dailyLog.calories, NUTRITION_TARGETS.calories.target, 'bg-amber-500')}
              </div>
              <div className="mt-2.5 flex items-center justify-between text-xs text-slate-400">
                <span>Protein: <strong className="text-sky-400">{dailyLog.protein}g</strong> / 138g</span>
                <span>Defizit: ~400 kcal</span>
              </div>
            </div>

            {/* Karte 3: NEAT Schritte */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-lg">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Alltagsbewegung (NEAT)</span>
                <div className="p-2 rounded-lg bg-sky-500/10 text-sky-400">
                  <Footprints className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-white">{dailyLog.steps.toLocaleString('de-DE')}</span>
                <span className="text-xs text-slate-400">/ 8.000 Schritte</span>
              </div>
              <div className="mt-2">
                {renderProgressBar(dailyLog.steps, NUTRITION_TARGETS.steps.target, 'bg-sky-500')}
              </div>
              <div className="mt-2.5 flex items-center justify-between">
                <span className="text-xs text-slate-400">Büro-Ausgleich</span>
                <button
                  onClick={() => updateMacro('steps', 1000)}
                  className="text-xs font-medium text-sky-400 hover:text-sky-300 bg-sky-500/10 px-2 py-0.5 rounded transition-colors"
                >
                  +1.000 Schritte
                </button>
              </div>
            </div>

            {/* Karte 4: Wochen-Fortschritt */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-lg">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Wochen-Compliance</span>
                <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
                  <Award className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-white">
                  {completedCount} / {activeSessions.length}
                </span>
                <span className="text-xs text-slate-400">Einheiten ({weekProgressPct}%)</span>
              </div>
              <div className="mt-2">
                {renderProgressBar(completedCount, activeSessions.length, 'bg-purple-500')}
              </div>
              <div className="mt-2.5 flex items-center justify-between text-xs text-slate-400">
                <span>{selectedPhase === 'phase1' ? 'Phase 1 (Bis Jan.)' : 'Phase 2 (Ab Jan.)'}</span>
                <button
                  onClick={() => setActiveTab('plan')}
                  className="text-purple-400 hover:text-purple-300 font-medium"
                >
                  Zum Plan →
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* HAUPT-NAVIGATION (TABS) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <nav className="flex overflow-x-auto gap-2 p-1.5 bg-slate-900/90 border border-slate-800 rounded-2xl no-scrollbar">
          <button
            onClick={() => setActiveTab('plan')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
              activeTab === 'plan'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Calendar className="w-4 h-4" />
            Wochenplan & Checkliste
          </button>

          <button
            onClick={() => setActiveTab('zones')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
              activeTab === 'zones'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Activity className="w-4 h-4" />
            Leistungs- & HF-Zonen (4DP)
          </button>

          <button
            onClick={() => setActiveTab('strength')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
              activeTab === 'strength'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Dumbbell className="w-4 h-4" />
            Kraft- & Core-Übungen ({exercises.length})
          </button>

          <button
            onClick={() => setActiveTab('nutrition')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
              activeTab === 'nutrition'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Utensils className="w-4 h-4" />
            Ernährungs- & Tages-Tracker
          </button>
        </nav>

        {/* --- TAB INHALTE --- */}
        <main className="mt-6">
          {/* ========================================================= */}
          {/* TAB 1: WOCHENPLAN & CHECKLISTE                            */}
          {/* ========================================================= */}
          {activeTab === 'plan' && (
            <div className="space-y-6">
              {/* Phasen-Umschalter & Aktionen */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-2xl p-5">
                <div>
                  <h2 className="text-lg font-bold text-white">
                    {WEEKLY_PLANS[selectedPhase].title}
                  </h2>
                  <p className="text-sm text-slate-400 mt-0.5">
                    {WEEKLY_PLANS[selectedPhase].subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="inline-flex rounded-xl bg-slate-950 p-1 border border-slate-800">
                    <button
                      onClick={() => setSelectedPhase('phase1')}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                        selectedPhase === 'phase1'
                          ? 'bg-emerald-600 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Phase 1 (Bis Jan.)
                    </button>
                    <button
                      onClick={() => setSelectedPhase('phase2')}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                        selectedPhase === 'phase2'
                          ? 'bg-emerald-600 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Phase 2 (Ab Jan. + Badminton/Yoga)
                    </button>
                  </div>

                  <button
                    onClick={resetWeekSessions}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors"
                    title="Neue Trainingswoche starten"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Woche zurücksetzen
                  </button>
                </div>
              </div>

              {/* Trainings-Einheiten Grid mit sauber beschrifteten Modalitäts-Blöcken */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {activeSessions.map((session) => {
                  const isDone = !!completedSessions[session.id];
                  return (
                    <div
                      key={session.id}
                      onClick={() => toggleSession(session.id)}
                      className={`cursor-pointer rounded-2xl border p-5 transition-all duration-200 flex flex-col justify-between ${
                        isDone
                          ? 'bg-emerald-950/20 border-emerald-500/40 shadow-md'
                          : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div>
                        {/* Karten-Kopf */}
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-3">
                            <button
                              type="button"
                              className="mt-0.5 text-emerald-400 focus:outline-none"
                              aria-label="Einheit abhaken"
                            >
                              {isDone ? (
                                <CheckCircle2 className="w-6 h-6 text-emerald-400 fill-emerald-500/20" />
                              ) : (
                                <Circle className="w-6 h-6 text-slate-600 hover:text-slate-400" />
                              )}
                            </button>
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                                  {session.day}
                                </span>
                                <span className="text-slate-600">•</span>
                                <span className="text-xs font-medium text-slate-400">
                                  {session.duration}
                                </span>
                              </div>
                              <h3
                                className={`text-base font-bold mt-1 ${
                                  isDone ? 'line-through text-slate-400' : 'text-white'
                                }`}
                              >
                                {session.title}
                              </h3>
                            </div>
                          </div>

                          <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-[11px] font-medium text-slate-300 shrink-0">
                            {session.equipment}
                          </span>
                        </div>

                        {/* Fokus & Sub-Blöcke nach Sportart */}
                        <div className="mt-3 pl-9 space-y-3">
                          <p className="text-xs font-medium text-amber-400/90">
                            Fokus: {session.focus}
                          </p>

                          <div className="space-y-3">
                            {session.blocks.map((block, bIdx) => (
                              <div
                                key={bIdx}
                                className="bg-slate-950/75 border border-slate-800/90 rounded-xl p-3 space-y-2"
                              >
                                {/* Klarer Bereichs-Header (z.B. Radfahren vs. Core-Finisher) */}
                                <div className="flex items-center justify-between">
                                  <span
                                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-bold border ${block.badgeStyle}`}
                                  >
                                    {block.modality}
                                  </span>
                                </div>

                                <ul className="space-y-2 pt-0.5">
                                  {block.steps.map((step, sIdx) => (
                                    <li
                                      key={sIdx}
                                      className="text-xs text-slate-300 flex items-start gap-2 leading-relaxed"
                                    >
                                      <ChevronRight className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-1" />
                                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                                        {step.exerciseId && (
                                          <button
                                            type="button"
                                            onClick={(e) => handleJumpToExercise(e, step.exerciseId)}
                                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/15 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/35 font-semibold transition-all group"
                                            title="Klicken für Anleitung, Animation & Video"
                                          >
                                            <BookOpen className="w-3 h-3 text-emerald-400" />
                                            <span>{step.exerciseLabel}</span>
                                            <ArrowUpRight className="w-3 h-3 opacity-75 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                          </button>
                                        )}
                                        <span>{step.text}</span>
                                      </div>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* GoldenCheetah / Wahoo Hinweisbox */}
              <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4 flex items-start gap-3">
                <Info className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                <div className="text-xs text-slate-300 leading-relaxed">
                  <strong className="text-white">Tipp zur Bedienung:</strong>{' '}
                  Klicke auf eine beliebige grüne Übungs-Schaltfläche (z. B. <em>Dead Bugs</em>, <em>Side Planks</em> oder <em>Bulgarian Split Squats</em>), um direkt zur bewegten Ausführungs-Grafik und Schritt-für-Schritt-Anleitung zu springen. Ein Klick auf den Rest der Karte hakt die gesamte Trainingseinheit ab.
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 2: LEISTUNGS- & HERZFREQUENZZONEN (HALF MONTY)        */}
          {/* ========================================================= */}
          {activeTab === 'zones' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-amber-400" />
                  Dein 4DP-Leistungsprofil (Half-Monty-Testergebnisse)
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                    <div className="text-xs text-slate-400 font-medium">FTP / Critical Power (CP)</div>
                    <div className="text-2xl font-bold text-emerald-400 mt-1">{LAB_METRICS.ftp} W</div>
                    <div className="text-xs text-slate-300 mt-1">
                      <strong>2,46 W/kg</strong> • Schwellenleistung (20–60 Min.)
                    </div>
                  </div>

                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                    <div className="text-xs text-slate-400 font-medium">MAP (5 Min. / VO2max)</div>
                    <div className="text-2xl font-bold text-sky-400 mt-1">{LAB_METRICS.map} W</div>
                    <div className="text-xs text-slate-300 mt-1">
                      <strong>3,25 W/kg</strong> • Maximale aerobe Leistung
                    </div>
                  </div>

                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                    <div className="text-xs text-slate-400 font-medium">AC (Anaerobe Kapazität, 1 Min.)</div>
                    <div className="text-2xl font-bold text-amber-400 mt-1">{LAB_METRICS.ac} W</div>
                    <div className="text-xs text-slate-300 mt-1">
                      <strong>4,50 W/kg</strong> • Stark durch Badminton-Basis
                    </div>
                  </div>

                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                    <div className="text-xs text-slate-400 font-medium">NM (Neuromuscular, 5 Sek.)</div>
                    <div className="text-2xl font-bold text-rose-400 mt-1">{LAB_METRICS.nm} W</div>
                    <div className="text-xs text-slate-300 mt-1">
                      <strong>9,63 W/kg</strong> • Explosive Sprintspitze
                    </div>
                  </div>
                </div>
              </div>

              {/* GoldenCheetah Athleten-Parameter */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-emerald-400" />
                  Hinterlegte GoldenCheetah- & Herzfrequenz-Parameter
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-3">
                    <div className="text-[11px] text-slate-400">Ruhepuls</div>
                    <div className="text-base font-bold text-white mt-0.5">{LAB_METRICS.rhr} bpm</div>
                  </div>
                  <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-3">
                    <div className="text-[11px] text-slate-400">Schwelle (cTHR)</div>
                    <div className="text-base font-bold text-orange-400 mt-0.5">{LAB_METRICS.lthr} bpm</div>
                  </div>
                  <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-3">
                    <div className="text-[11px] text-slate-400">Max. Herzfrequenz</div>
                    <div className="text-base font-bold text-rose-400 mt-0.5">{LAB_METRICS.maxHr} bpm</div>
                  </div>
                  <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-3">
                    <div className="text-[11px] text-slate-400">HF-Reserve</div>
                    <div className="text-base font-bold text-emerald-400 mt-0.5">{LAB_METRICS.hrReserve} bpm</div>
                  </div>
                  <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-3">
                    <div className="text-[11px] text-slate-400">Anaerobe Kap. (W&apos;)</div>
                    <div className="text-base font-bold text-amber-400 mt-0.5">9.000 J</div>
                  </div>
                  <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-3">
                    <div className="text-[11px] text-slate-400">W&apos;-Bilanz tau</div>
                    <div className="text-base font-bold text-slate-200 mt-0.5">{LAB_METRICS.tau} s</div>
                  </div>
                </div>
              </div>

              {/* Visuelle Zonen-Tabelle Z1-Z5 */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                <div className="p-5 border-b border-slate-800">
                  <h3 className="text-base font-bold text-white">
                    Deine individuellen Trainingszonen (Herzfrequenz & Rad-Leistung)
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Physiologischer Befund: Deine cTHR liegt mit 172 bpm bei ~94 % deiner Max-HF. Halte dich bei Zone-2-Einheiten bewusst an <strong>125–140 bpm (115–130 W)</strong>, um den Fettstoffwechsel optimal anzusteuern.
                  </p>
                </div>

                <div className="divide-y divide-slate-800/80">
                  {TRAINING_ZONES.map((z) => (
                    <div
                      key={z.zone}
                      className="p-4 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-slate-800/30 transition-colors"
                    >
                      <div className="flex items-start sm:items-center gap-3.5 lg:w-1/3">
                        <span
                          className={`px-3 py-1 rounded-lg text-xs font-bold border shrink-0 ${z.badgeColor}`}
                        >
                          {z.zone}
                        </span>
                        <div>
                          <div className="text-sm font-bold text-white">{z.name}</div>
                          <div className="text-xs text-slate-400">{z.ftpPct}</div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 lg:w-1/3">
                        <div className="bg-slate-950/80 border border-slate-800 rounded-xl px-3 py-2">
                          <div className="text-[10px] uppercase tracking-wider text-slate-500">Pulsbereich</div>
                          <div className="text-xs sm:text-sm font-semibold text-rose-300 mt-0.5">
                            {z.hrRange}
                          </div>
                        </div>
                        <div className="bg-slate-950/80 border border-slate-800 rounded-xl px-3 py-2">
                          <div className="text-[10px] uppercase tracking-wider text-slate-500">Leistung (Watt)</div>
                          <div className="text-xs sm:text-sm font-semibold text-sky-300 mt-0.5">
                            {z.wattRange}
                          </div>
                        </div>
                      </div>

                      <div className="lg:w-1/3 text-xs text-slate-300 leading-relaxed">
                        {z.desc}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 3: KRAFT- & CORE-ÜBUNGEN (ALLE 9 ÜBUNGEN + FILTER)    */}
          {/* ========================================================= */}
          {activeTab === 'strength' && (
            <div className="space-y-6">
              {/* Info-Banner & Kategorie-Filter */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-white flex items-center gap-2">
                      <Dumbbell className="w-5 h-5 text-amber-400" />
                      Kraft- & Core-Bibliothek (Kurzhanteln 1,5–7,5 kg & Matte)
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1">
                      <strong>Doppelte Progression:</strong> Steigere erst die Wiederholungen auf das obere Ziel (z. B. 12 Wdh.). Wenn alle 3 Sätze voll sind, erhöhe das Gewicht um <strong>+1 kg</strong>.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      onClick={resetAllExerciseSets}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Sätze zurücksetzen
                    </button>
                  </div>
                </div>

                {/* Kategorie-Filter Leiste */}
                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-800/80">
                  <span className="text-xs text-slate-400 flex items-center gap-1.5 mr-1">
                    <Filter className="w-3.5 h-3.5 text-emerald-400" /> Filter:
                  </span>
                  {[
                    { id: 'all', label: `Alle (${exercises.length})` },
                    { id: 'legs', label: 'Beine & Gesäß (3)' },
                    { id: 'upper', label: 'Oberkörper (3)' },
                    { id: 'core', label: 'Core & Rumpf (3)' }
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setExerciseCategoryFilter(cat.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                        exerciseCategoryFilter === cat.id
                          ? 'bg-emerald-600 text-white shadow'
                          : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Übungskarten Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredExercises.map((ex) => {
                  const isExpanded = expandedExerciseId === ex.id;
                  const isAnimPlaying = !!playingAnimations[ex.id];
                  const isHighlighted = highlightedExerciseId === ex.id;
                  const setsDone = ex.completedSets || 0;

                  return (
                    <div
                      key={ex.id}
                      ref={(el) => {
                        exerciseRefs.current[ex.id] = el;
                      }}
                      className={`bg-slate-900 rounded-2xl p-5 flex flex-col justify-between space-y-4 shadow-lg transition-all duration-500 border ${
                        isHighlighted
                          ? 'border-emerald-400 ring-2 ring-emerald-400/50 bg-emerald-950/10'
                          : 'border-slate-800'
                      }`}
                    >
                      {/* Karten-Header */}
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                              {ex.muscleGroup}
                            </span>
                            <h3 className="text-base sm:text-lg font-bold text-white mt-0.5">
                              {ex.name}
                            </h3>
                          </div>
                          <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs font-semibold text-amber-400 shrink-0">
                            {ex.setsReps}
                          </span>
                        </div>

                        {/* Direkt-Leiste: Animation Toggle, Großansicht & YouTube Video */}
                        <div className="flex flex-wrap items-center gap-2 mt-3">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedExerciseId(isExpanded ? null : ex.id)
                            }
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                              isExpanded
                                ? 'bg-emerald-600/20 text-emerald-300 border-emerald-500/40'
                                : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                            }`}
                          >
                            <BookOpen className="w-3.5 h-3.5" />
                            {isExpanded ? 'Anleitung & Demo einklappen' : 'Anleitung & Animation zeigen'}
                          </button>

                          <button
                            type="button"
                            onClick={() => setModalExercise(ex)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-sky-400 border border-slate-800 text-xs font-medium transition-colors"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            Vollbild-Guide
                          </button>

                          <a
                            href={`https://www.youtube.com/results?search_query=${ex.youtubeQuery}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 text-xs font-semibold transition-colors"
                          >
                            <Youtube className="w-3.5 h-3.5" />
                            YouTube Video
                          </a>
                        </div>

                        {/* Aufklappbarer Bereich: SVG-Bewegungs-Demo, Schritt-für-Schritt & Tempo-Timer */}
                        {isExpanded && (
                          <div className="mt-4 space-y-3 pt-3 border-t border-slate-800/80">
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                Animierte Bewegungs-Vorschau
                              </span>
                              <button
                                type="button"
                                onClick={() => toggleExerciseAnimation(ex.id)}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-medium text-emerald-400"
                              >
                                {isAnimPlaying ? (
                                  <>
                                    <Pause className="w-3 h-3" /> Pause
                                  </>
                                ) : (
                                  <>
                                    <Play className="w-3 h-3" /> Start
                                  </>
                                )}
                              </button>
                            </div>

                            <ExerciseAnimationSVG
                              exerciseId={ex.id}
                              isPlaying={isAnimPlaying}
                            />

                            {ex.guide && (
                              <div className="bg-slate-950/70 border border-slate-800/90 rounded-xl p-3.5 space-y-2.5 text-xs">
                                <div>
                                  <span className="font-bold text-emerald-400 block mb-1">
                                    Ausgangsposition & Ausführung:
                                  </span>
                                  <ol className="list-decimal list-inside space-y-1 text-slate-300 leading-relaxed">
                                    {ex.guide.setup.slice(0, 1).map((s, i) => (
                                      <li key={`s-${i}`}>{s}</li>
                                    ))}
                                    {ex.guide.execution.map((eStep, i) => (
                                      <li key={`e-${i}`}>{eStep}</li>
                                    ))}
                                  </ol>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-slate-800/80">
                                  <div className="text-slate-300">
                                    <strong className="text-amber-400">Atmung:</strong>{' '}
                                    {ex.guide.breathing}
                                  </div>
                                  <div className="text-slate-300">
                                    <strong className="text-rose-400">Fehler vermeiden:</strong>{' '}
                                    {ex.guide.mistakes[0]}
                                  </div>
                                </div>
                              </div>
                            )}

                            <TempoSetTimer
                              exercise={ex}
                              onCompleteSet={(id) => updateExerciseProgress(id, 'sets', 1)}
                            />
                          </div>
                        )}

                        {/* Kompakte Infos wenn eingeklappt */}
                        {!isExpanded && (
                          <div className="mt-3 space-y-1.5 text-xs">
                            <div className="text-slate-300">
                              <span className="text-slate-500">Widerstand / Ziel:</span>{' '}
                              <strong className="text-slate-200">{ex.targetWeight}</strong>
                            </div>
                            <div className="text-slate-300">
                              <span className="text-slate-500">Tempo:</span> {ex.tempo}
                            </div>
                            <p className="text-slate-400 bg-slate-950/70 border border-slate-800/80 rounded-xl p-2.5 mt-2 leading-relaxed">
                              💡 {ex.tip}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Interaktiver Tracker für Gewicht, Wiederholungen & Sätze */}
                      <div className="pt-3 border-t border-slate-800/80 grid grid-cols-3 gap-2.5">
                        {/* Gewicht pro Hand (bzw. Körpergewicht bei Dead Bugs / Side Planks) */}
                        <div className="bg-slate-950 border border-slate-800 rounded-xl p-2">
                          <div className="text-[10px] uppercase tracking-wider text-slate-500 text-center">
                            {ex.isBodyweight ? 'Widerstand' : 'Gewicht / Hand'}
                          </div>
                          {ex.isBodyweight && ex.currentWeight === 0 ? (
                            <div className="flex items-center justify-center mt-1.5 h-6 sm:h-7">
                              <span className="text-xs font-bold text-slate-300">Körpergew.</span>
                            </div>
                          ) : (
                            <div className="flex items-center justify-between mt-1.5">
                              <button
                                type="button"
                                onClick={() => updateExerciseProgress(ex.id, 'weight', -1)}
                                className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold flex items-center justify-center transition-colors"
                                aria-label="Gewicht reduzieren"
                              >
                                -
                              </button>
                              <span className="text-xs sm:text-sm font-bold text-amber-400">
                                {ex.currentWeight.toFixed(1)} kg
                              </span>
                              <button
                                type="button"
                                onClick={() => updateExerciseProgress(ex.id, 'weight', 1)}
                                className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold flex items-center justify-center transition-colors"
                                aria-label="Gewicht erhöhen"
                              >
                                +
                              </button>
                            </div>
                          )}
                        </div>

                        {/* Geschaffte Wiederholungen / Sek. */}
                        <div className="bg-slate-950 border border-slate-800 rounded-xl p-2">
                          <div className="text-[10px] uppercase tracking-wider text-slate-500 text-center">
                            {ex.isTimeBased ? 'Zeit (Sek.)' : 'Wdh. / Satz'}
                          </div>
                          <div className="flex items-center justify-between mt-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                updateExerciseProgress(ex.id, 'reps', ex.isTimeBased ? -5 : -1)
                              }
                              className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold flex items-center justify-center transition-colors"
                              aria-label="Wiederholungen reduzieren"
                            >
                              -
                            </button>
                            <span className="text-xs sm:text-sm font-bold text-emerald-400">
                              {ex.currentReps} {ex.isTimeBased ? 's' : 'Wdh'}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateExerciseProgress(ex.id, 'reps', ex.isTimeBased ? 5 : 1)
                              }
                              className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold flex items-center justify-center transition-colors"
                              aria-label="Wiederholungen erhöhen"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        {/* Abgeschlossene Sätze */}
                        <div className="bg-slate-950 border border-slate-800 rounded-xl p-2">
                          <div className="text-[10px] uppercase tracking-wider text-slate-500 text-center">
                            Sätze erledigt
                          </div>
                          <div className="flex items-center justify-between mt-1.5">
                            <button
                              type="button"
                              onClick={() => updateExerciseProgress(ex.id, 'sets', -1)}
                              className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold flex items-center justify-center transition-colors"
                              aria-label="Satz abziehen"
                            >
                              -
                            </button>
                            <span
                              className={`text-xs sm:text-sm font-bold ${
                                setsDone >= ex.targetSets ? 'text-emerald-400' : 'text-sky-400'
                              }`}
                            >
                              {setsDone} / {ex.targetSets}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateExerciseProgress(ex.id, 'sets', 1)}
                              className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold flex items-center justify-center transition-colors"
                              aria-label="Satz abhaken"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 4: ERNÄHRUNGS- & TAGES-TRACKER                        */}
          {/* ========================================================= */}
          {activeTab === 'nutrition' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
                    <div>
                      <h2 className="text-lg font-bold text-white">
                        Tagesbilanz & Recomposition-Makros
                      </h2>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Moderates Defizit (~350–450 kcal) bei hoher Proteinzufuhr (1,8–2,0 g/kg) zum Muskelschutz
                      </p>
                    </div>
                    <button
                      onClick={resetDailyLog}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-rose-950/60 hover:text-rose-300 text-slate-300 text-xs font-medium border border-slate-700 transition-colors"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Neuer Tag (Reset)
                    </button>
                  </div>

                  {/* Makro-Balken */}
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center text-xs mb-1.5">
                        <span className="font-semibold text-white">
                          Kalorien (Ziel: 1.900 – 2.000 kcal)
                        </span>
                        <span className="text-amber-400 font-bold">
                          {dailyLog.calories} / {NUTRITION_TARGETS.calories.target} kcal
                        </span>
                      </div>
                      {renderProgressBar(
                        dailyLog.calories,
                        NUTRITION_TARGETS.calories.target,
                        'bg-amber-500'
                      )}
                      <div className="flex flex-wrap gap-2 mt-2">
                        <button
                          onClick={() => updateMacro('calories', 100)}
                          className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200"
                        >
                          +100 kcal
                        </button>
                        <button
                          onClick={() => updateMacro('calories', 250)}
                          className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200"
                        >
                          +250 kcal
                        </button>
                        <button
                          onClick={() => updateMacro('calories', 500)}
                          className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200"
                        >
                          +500 kcal (Mahlzeit)
                        </button>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center text-xs mb-1.5">
                        <span className="font-semibold text-white">
                          Protein (Ziel: 130 – 145 g | Leucin-Schwelle)
                        </span>
                        <span className="text-sky-400 font-bold">
                          {dailyLog.protein} / {NUTRITION_TARGETS.protein.target} g
                        </span>
                      </div>
                      {renderProgressBar(
                        dailyLog.protein,
                        NUTRITION_TARGETS.protein.target,
                        'bg-sky-500'
                      )}
                      <div className="flex flex-wrap gap-2 mt-2">
                        <button
                          onClick={() => {
                            updateMacro('protein', 20);
                            updateMacro('calories', 120);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/20 text-xs text-sky-300"
                        >
                          +20 g Protein (Skyr/Quark)
                        </button>
                        <button
                          onClick={() => {
                            updateMacro('protein', 35);
                            updateMacro('calories', 220);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/20 text-xs text-sky-300"
                        >
                          +35 g Protein (Fisch/Fleisch/Eier)
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                      <div>
                        <div className="flex justify-between items-center text-xs mb-1.5">
                          <span className="font-semibold text-white">Kohlenhydrate (180–210 g)</span>
                          <span className="text-emerald-400 font-bold">
                            {dailyLog.carbs} / {NUTRITION_TARGETS.carbs.target} g
                          </span>
                        </div>
                        {renderProgressBar(
                          dailyLog.carbs,
                          NUTRITION_TARGETS.carbs.target,
                          'bg-emerald-500'
                        )}
                        <div className="flex gap-2 mt-2">
                          <button
                            onClick={() => {
                              updateMacro('carbs', 30);
                              updateMacro('calories', 125);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200"
                          >
                            +30 g Carbs
                          </button>
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between items-center text-xs mb-1.5">
                          <span className="font-semibold text-white">Fette (60–70 g | Omega-3)</span>
                          <span className="text-purple-400 font-bold">
                            {dailyLog.fats} / {NUTRITION_TARGETS.fats.target} g
                          </span>
                        </div>
                        {renderProgressBar(
                          dailyLog.fats,
                          NUTRITION_TARGETS.fats.target,
                          'bg-purple-500'
                        )}
                        <div className="flex gap-2 mt-2">
                          <button
                            onClick={() => {
                              updateMacro('fats', 10);
                              updateMacro('calories', 90);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200"
                          >
                            +10 g Fett (Öl/Nüsse)
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-800/80">
                      <div>
                        <div className="flex justify-between items-center text-xs mb-1.5">
                          <span className="font-semibold text-white flex items-center gap-1.5">
                            <Footprints className="w-3.5 h-3.5 text-sky-400" /> Schritte (NEAT)
                          </span>
                          <span className="text-sky-400 font-bold">
                            {dailyLog.steps.toLocaleString('de-DE')} / 8.000
                          </span>
                        </div>
                        {renderProgressBar(
                          dailyLog.steps,
                          NUTRITION_TARGETS.steps.target,
                          'bg-sky-400'
                        )}
                        <div className="flex gap-2 mt-2">
                          <button
                            onClick={() => updateMacro('steps', 1000)}
                            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200"
                          >
                            +1.000
                          </button>
                          <button
                            onClick={() => updateMacro('steps', 2500)}
                            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200"
                          >
                            +2.500 (Spaziergang)
                          </button>
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between items-center text-xs mb-1.5">
                          <span className="font-semibold text-white flex items-center gap-1.5">
                            <Droplets className="w-3.5 h-3.5 text-cyan-400" /> Flüssigkeit
                          </span>
                          <span className="text-cyan-400 font-bold">
                            {dailyLog.water.toFixed(1)} / 2,5 L
                          </span>
                        </div>
                        {renderProgressBar(
                          dailyLog.water,
                          NUTRITION_TARGETS.water.target,
                          'bg-cyan-400'
                        )}
                        <div className="flex gap-2 mt-2">
                          <button
                            onClick={() => updateMacro('water', 0.3)}
                            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200"
                          >
                            +0,3 L Glas
                          </button>
                          <button
                            onClick={() => updateMacro('water', 0.5)}
                            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200"
                          >
                            +0,5 L Flasche
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Rechte Spalte: Eigene Mahlzeit eintragen + Praxis-Regeln */}
                <div className="space-y-5">
                  <form
                    onSubmit={handleCustomMacroSubmit}
                    className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3"
                  >
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <Plus className="w-4 h-4 text-emerald-400" />
                      Eigene Mahlzeit / Werte buchen
                    </h3>
                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="text-[11px] text-slate-400 block mb-1">Kalorien (kcal)</label>
                        <input
                          type="number"
                          placeholder="z. B. 650"
                          value={customKcal}
                          onChange={(e) => setCustomKcal(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] text-slate-400 block mb-1">Protein (g)</label>
                        <input
                          type="number"
                          placeholder="z. B. 45"
                          value={customProtein}
                          onChange={(e) => setCustomProtein(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] text-slate-400 block mb-1">Kohlenhydrate (g)</label>
                        <input
                          type="number"
                          placeholder="z. B. 60"
                          value={customCarbs}
                          onChange={(e) => setCustomCarbs(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] text-slate-400 block mb-1">Fette (g)</label>
                        <input
                          type="number"
                          placeholder="z. B. 18"
                          value={customFats}
                          onChange={(e) => setCustomFats(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] text-slate-400 block mb-1">Zusätzliche Schritte</label>
                      <input
                        type="number"
                        placeholder="z. B. 3500"
                        value={customSteps}
                        onChange={(e) => setCustomSteps(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors"
                    >
                      Zum Tageslog hinzufügen
                    </button>
                  </form>

                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <TrendingDown className="w-4 h-4 text-emerald-400" />
                      Ernährungs-Hebel (48 J. / Büro)
                    </h3>
                    <ul className="space-y-2.5 text-xs text-slate-300 leading-relaxed">
                      <li className="bg-slate-950/70 p-2.5 rounded-xl border border-slate-800/80">
                        <strong className="text-sky-400 block">1. Protein-Anker morgens (35–40 g)</strong>
                        Skyr, Magerquark, Kefir oder Eier verhindern Nachmittags-Heißhunger und überwinden die altersbedingte anabole Resistenz.
                      </li>
                      <li className="bg-slate-950/70 p-2.5 rounded-xl border border-slate-800/80">
                        <strong className="text-amber-400 block">2. Carbs gezielt ums Training</strong>
                        60–90 Min. vor Wahoo/Kraft oder direkt danach (z. B. Kartoffeln, Haferflocken, Vollkorn) für maximale Trainingsleistung.
                      </li>
                      <li className="bg-slate-950/70 p-2.5 rounded-xl border border-slate-800/80">
                        <strong className="text-purple-400 block">3. Casein-Snack vor dem Schlafen</strong>
                        200–250 g Naturjoghurt, Hüttenkäse oder Skyr versorgen die Muskulatur über Nacht langsam mit Aminosäuren.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Gewichtsverlauf-Historie */}
              {weightHistory.length > 0 && (
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                  <h3 className="text-sm font-bold text-white mb-3">
                    Protokollierter Gewichtsverlauf (inkl. 7-Tage-Trend: {avg7DayWeight} kg)
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {weightHistory.map((entry, index) => (
                      <div
                        key={index}
                        className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs flex items-center gap-2"
                      >
                        <span className="text-slate-400">{entry.date}:</span>
                        <span className="font-bold text-emerald-400">{entry.weight.toFixed(1)} kg</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}