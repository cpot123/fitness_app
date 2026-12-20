'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Calendar,
  Dumbbell,
  Star,
  Trophy,
  Droplets,
  Moon,
  Timer,
  Play,
  Pause,
  Check,
  CheckCircle2,
  Circle,
  RotateCcw,
  Plus,
  Minus,
  Zap,
  Shield,
  Heart,
  X,
  Info,
  Bike,
  Award,
  Flame,
  Volume2,
  AlertTriangle,
} from 'lucide-react';

// --- KINDGERECHTE & SICHERE DATEN (11 JAHRE, KEIN KALORIENDEFIZIT, EIGENGEWICHT) ---

const JUNIOR_WEEKLY_PLAN = [
  {
    id: 'jr_mon',
    day: 'Montag',
    title: 'Superhelden-Ganzkörper',
    duration: '25–30 Min.',
    equipment: 'Nur Matte & dein Körpergewicht',
    stars: 3,
    focus: 'Kraft spielerisch aufbauen, stabile Haltung & Spaß!',
    steps: [
      { text: 'Aufwärmen (4 Min.): 1 Min. locker auf der Stelle laufen + Arme & Schultern kreisen' },
      { text: '2–3 × 10 saubere Wiederholungen', exerciseId: 'jr_squat', exerciseLabel: 'Superhelden-Kniebeugen' },
      { text: '2–3 × 6–10 Stück (gerne Hände erhöht am Sofa!)', exerciseId: 'jr_pushup', exerciseLabel: 'Liegestütze (Easy / Normal)' },
      { text: '2–3 × 20–30 Sek. halten', exerciseId: 'jr_superman', exerciseLabel: 'Superman-Flieger' },
      { text: '2 × 25–35 Sek. halten', exerciseId: 'jr_wallsit', exerciseLabel: 'Wandsitzen-Challenge' },
      { text: '2 × 20–30 Sek. stark wie ein Brett', exerciseId: 'jr_plank', exerciseLabel: 'Brett (Plank)' },
    ],
  },
  {
    id: 'jr_wed',
    day: 'Mittwoch',
    title: 'Ninja-Koordination & Balance',
    duration: '20–25 Min.',
    equipment: 'Matte (optional Springseil)',
    stars: 3,
    focus: 'Geschicklichkeit, Gleichgewicht & starker Bauch/Rücken',
    steps: [
      { text: 'Aufwärmen (3 Min.): 30 Sek. Hampelmann + locker ausschütteln', exerciseId: 'jr_jack', exerciseLabel: 'Hampelmänner / Seilspringen' },
      { text: '3 × 20 Sek. vor- & rückwärts krabbeln', exerciseId: 'jr_bear', exerciseLabel: 'Bärengang (Bear Crawl)' },
      { text: '2 × 30 Sek. pro Bein (Challenge: Augen zu!)', exerciseId: 'jr_flamingo', exerciseLabel: 'Flamingo-Balance' },
      { text: '2–3 × 8 pro Seite (Rücken bleibt am Boden!)', exerciseId: 'jr_deadbug', exerciseLabel: 'Käfer-Übung (Dead Bug)' },
      { text: 'Bonus: 2 × 40 Sek. locker Seilspringen oder Hampelmänner', exerciseId: 'jr_jack', exerciseLabel: 'Hampelmänner / Seilspringen' },
    ],
  },
  {
    id: 'jr_fri',
    day: 'Freitag',
    title: 'Power-Sprünge & Dehnen',
    duration: '25 Min.',
    equipment: 'Matte & Turnschuhe / barfuß',
    stars: 3,
    focus: 'Federkraft, weiche Landung & beweglicher Rücken',
    steps: [
      { text: 'Aufwärmen (4 Min.): 1 Min. auf der Stelle hüpfen + Beine locker schwingen' },
      { text: '2–3 × 6–8 weiche Sprünge (leise landen wie eine Katze!)', exerciseId: 'jr_frog', exerciseLabel: 'Froschsprünge (leise landen!)' },
      { text: '2–3 × 8 pro Bein (ohne Gewicht)', exerciseId: 'jr_lunge', exerciseLabel: 'Ritter-Ausfallschritte' },
      { text: '2 × 6 Mal vor & zurück', exerciseId: 'jr_inchworm', exerciseLabel: 'Raupengang (Inchworm)' },
      { text: 'Cool-Down: 8× langsam ein- und ausatmen', exerciseId: 'jr_catcow', exerciseLabel: 'Katzenbuckel & Kuh' },
    ],
  },
  {
    id: 'jr_wknd',
    day: 'Wochenende',
    title: 'Draußen-Abenteuer / Verein',
    duration: '45–60 Min.',
    equipment: 'Rad, Ball, Schläger oder Spielplatz',
    stars: 4,
    focus: 'Die beste Bewegung ist Spielen, Lachen & draußen sein!',
    steps: [
      { text: 'Such dir etwas aus: Fahrrad fahren, Fußball, Badminton mit Papa, Klettern, Schwimmen oder Skaten' },
      { text: 'Danach viel Wasser trinken & gut ausschlafen!' },
    ],
  },
];

interface JuniorExercise {
  id: string;
  category: 'power' | 'ninja' | 'mobility';
  name: string;
  muscleGroup: string;
  setsReps: string;
  targetSets: number;
  difficulty: string;
  funTip: string;
  guide: {
    setup: string[];
    execution: string[];
    breathing: string;
    mistakes: string[];
    superpower: string;
  };
  restSeconds: number;
  completedSets: number;
}

const INITIAL_JUNIOR_EXERCISES: JuniorExercise[] = [
  {
    id: 'jr_squat',
    category: 'power',
    name: 'Superhelden-Kniebeugen',
    muscleGroup: 'Beine & Po',
    setsReps: '2–3 × 10 Wiederholungen',
    targetSets: 3,
    difficulty: 'Eigengewicht',
    funTip: 'Stell dir vor, du willst dich auf einen unsichtbaren Stuhl setzen – und bleibst ganz stolz!',
    restSeconds: 45,
    completedSets: 0,
    guide: {
      setup: [
        'Stell dich schulterbreit hin, die Zehenspitzen zeigen ganz leicht nach außen.',
        'Arme nach vorn strecken – das hilft beim Gleichgewicht!',
      ],
      execution: [
        'Schiebe den Po langsam nach hinten unten, als würdest du dich auf einen Stuhl setzen.',
        'Die Fersen bleiben fest am Boden!',
        'Drücke dich kraftvoll wieder nach oben in den Stand.',
      ],
      breathing: 'Beim Runtergehen einatmen, beim Hochkommen ausatmen.',
      mistakes: [
        'Knie fallen nach innen → Knie zeigen immer dorthin, wohin die Zehen zeigen.',
        'Fersen heben ab → Gewicht bleibt auf dem ganzen Fuß.',
      ],
      superpower: 'Macht dich schneller beim Rennen und höher beim Springen!',
    },
  },
  {
    id: 'jr_pushup',
    category: 'power',
    name: 'Liegestütze (Easy / Normal)',
    muscleGroup: 'Brust, Arme & Bauch',
    setsReps: '2–3 × 6–10 Wiederholungen',
    targetSets: 3,
    difficulty: 'Eigengewicht',
    funTip: 'Starte ruhig mit den Händen an der Couch oder einem stabilen Stuhl – Technik geht immer vor!',
    restSeconds: 45,
    completedSets: 0,
    guide: {
      setup: [
        'Hände etwas breiter als die Schultern auf dem Boden (oder erhöht an einer stabilen Kante) abstützen.',
        'Körper bildet eine gerade Linie wie ein Skateboard.',
      ],
      execution: [
        'Beuge die Ellbogen langsam und senke die Brust kontrolliert nach unten.',
        'Drücke dich sauber wieder nach oben – der Bauch bleibt die ganze Zeit fest!',
      ],
      breathing: 'Runter = einatmen, hochdrücken = kräftig ausatmen.',
      mistakes: [
        'Po hängt durch (Hängematte) → Bauch fest anspannen!',
        'Zu schnell fallen lassen → Lieber langsam und sauber.',
      ],
      superpower: 'Stark wie ein Kletterer – super für alle Ballsportarten und Turnen.',
    },
  },
  {
    id: 'jr_superman',
    category: 'power',
    name: 'Superman-Flieger',
    muscleGroup: 'Rücken & Po',
    setsReps: '2–3 × 20–30 Sek. halten',
    targetSets: 3,
    difficulty: 'Eigengewicht',
    funTip: 'Schau nach unten auf die Matte, dann ist dein Nacken schön entspannt!',
    restSeconds: 40,
    completedSets: 0,
    guide: {
      setup: [
        'Leg dich mit dem Bauch auf die Matte.',
        'Strecke die Arme nach vorn und die Beine nach hinten aus.',
      ],
      execution: [
        'Hebe Arme, Brustkorb und Beine ein kleines Stück vom Boden ab.',
        'Halte die Spannung wie beim Fliegen und atme ruhig weiter.',
      ],
      breathing: 'Ruhig weiteratmen – nicht die Luft anhalten!',
      mistakes: [
        'Kopf in den Nacken legen → Blick bleibt Richtung Boden.',
      ],
      superpower: 'Macht deinen Rücken stark und sorgt für eine tolle, aufrechte Haltung in der Schule!',
    },
  },
  {
    id: 'jr_wallsit',
    category: 'power',
    name: 'Wandsitzen-Challenge',
    muscleGroup: 'Oberschenkel & Durchhalten',
    setsReps: '2 × 25–35 Sek. halten',
    targetSets: 2,
    difficulty: 'Challenge',
    funTip: 'Schaffst du jede Woche 5 Sekunden länger? Mach gern ein Wettrennen gegen Papa!',
    restSeconds: 45,
    completedSets: 0,
    guide: {
      setup: [
        'Lehn dich mit dem Rücken flach an eine freie Wand.',
        'Rutsche hinunter, bis deine Knie ungefähr einen rechten Winkel (90°) bilden.',
      ],
      execution: [
        'Hände locker vor der Brust oder an der Wand halten (nicht auf die Knie abstützen!).',
        'Atme ruhig weiter und zähle deine Sekunden.',
      ],
      breathing: 'Gleichmäßig ein- und ausatmen.',
      mistakes: [
        'Auf den Oberschenkeln abstützen → Mogeln gilt nicht 😉',
      ],
      superpower: 'Baut Beinkraft & mentale Stärke auf – perfekt fürs Skifahren, Radfahren und Rennen.',
    },
  },
  {
    id: 'jr_plank',
    category: 'power',
    name: 'Brett (Plank)',
    muscleGroup: 'Ganzkörper & Bauch',
    setsReps: '2 × 20–30 Sek. halten',
    targetSets: 2,
    difficulty: 'Eigengewicht',
    funTip: 'Stell dir vor, auf deinem Rücken steht ein Glas Wasser – nichts darf verschüttet werden!',
    restSeconds: 40,
    completedSets: 0,
    guide: {
      setup: [
        'Stütze dich auf den Unterarmen ab, die Ellbogen stehen genau unter den Schultern.',
        'Stelle die Zehenspitzen auf.',
      ],
      execution: [
        'Hebe den Körper an, bis Kopf, Rücken, Po und Beine eine gerade Linie bilden.',
        'Spanne Bauch und Po fest an und halte die Position.',
      ],
      breathing: 'Ganz entspannt weiteratmen.',
      mistakes: [
        'Po zu hoch (Berg) oder zu tief (Tal) → Gerade wie ein Brett!',
      ],
      superpower: 'Deine unsichtbare Rüstung in der Körpermitte schützt dich bei jedem Sport.',
    },
  },
  {
    id: 'jr_bear',
    category: 'ninja',
    name: 'Bärengang (Bear Crawl)',
    muscleGroup: 'Ganzkörper, Schultern & Koordination',
    setsReps: '3 × 20 Sek. krabbeln',
    targetSets: 3,
    difficulty: 'Ninja-Skill',
    funTip: 'Die Knie schweben nur 2 cm über dem Boden – leise schleichen wie ein Bär!',
    restSeconds: 45,
    completedSets: 0,
    guide: {
      setup: [
        'Geh in den Vierfüßlerstand: Hände unter den Schultern, Knie unter der Hüfte.',
        'Hebe beide Knie ein kleines Stück vom Boden ab.',
      ],
      execution: [
        'Krabbele langsam vorwärts: rechte Hand & linker Fuß gleichzeitig, dann linke Hand & rechter Fuß.',
        'Nach 3–4 Schritten kannst du auch rückwärts zurückkrabbeln!',
      ],
      breathing: 'Locker weiteratmen.',
      mistakes: [
        'Po viel zu hoch → Knie nah am Boden halten!',
      ],
      superpower: 'Trainiert gleichzeitig Arme, Beine, Bauch und die Vernetzung im Gehirn!',
    },
  },
  {
    id: 'jr_flamingo',
    category: 'ninja',
    name: 'Flamingo-Balance',
    muscleGroup: 'Gleichgewicht & Fußgelenke',
    setsReps: '2 × 30 Sek. pro Bein',
    targetSets: 2,
    difficulty: 'Balance',
    funTip: 'Level 1: Augen auf. Level 2: Knie höher. Level 3 (Ninja!): Augen zu!',
    restSeconds: 30,
    completedSets: 0,
    guide: {
      setup: [
        'Stell dich auf ein Bein und hebe das andere Bein leicht angewinkelt an.',
        'Such dir mit den Augen einen festen Punkt an der Wand.',
      ],
      execution: [
        'Halte die Balance 30 Sekunden lang, ohne mit dem anderen Fuß den Boden zu berühren.',
        'Danach wechselst du auf das andere Bein.',
      ],
      breathing: 'Ruhig und konzentriert atmen.',
      mistakes: [
        'Hektisch wackeln → Blick ruhig auf einen Punkt richten!',
      ],
      superpower: 'Starke Fußgelenke und geniales Gleichgewicht fürs Skaten, Radeln und Turnen.',
    },
  },
  {
    id: 'jr_deadbug',
    category: 'ninja',
    name: 'Käfer-Übung (Dead Bug)',
    muscleGroup: 'Bauch & Koordination',
    setsReps: '2–3 × 8 pro Seite',
    targetSets: 3,
    difficulty: 'Ninja-Skill',
    funTip: 'Sieht lustig aus wie ein Käfer auf dem Rücken – trainiert aber den Bauch mega gut!',
    restSeconds: 40,
    completedSets: 0,
    guide: {
      setup: [
        'Leg dich auf den Rücken. Arme zeigen gerade zur Decke, Knie sind angewinkelt in der Luft (90°).',
        'Drücke deinen unteren Rücken fest auf die Matte.',
      ],
      execution: [
        'Strecke gleichzeitig den rechten Arm nach hinten und das linke Bein nach vorn.',
        'Kurz halten, dann wieder zurück und die andere Seite nehmen!',
      ],
      breathing: 'Beim Strecken langsam ausatmen.',
      mistakes: [
        'Hohlkreuz unter dem Rücken → Lieber das Bein nicht ganz so weit absenken.',
      ],
      superpower: 'Perfekte Koordination zwischen Armen, Beinen und Bauch!',
    },
  },
  {
    id: 'jr_jack',
    category: 'ninja',
    name: 'Hampelmänner / Seilspringen',
    muscleGroup: 'Herz-Kreislauf & Ausdauer',
    setsReps: '2 × 30–40 Sekunden',
    targetSets: 2,
    difficulty: 'Kardio',
    funTip: 'Immer locker auf den Fußballen federn – mit cooler Musik macht es doppelt so viel Spaß!',
    restSeconds: 40,
    completedSets: 0,
    guide: {
      setup: [
        'Steh aufrecht, Füße zusammen, Arme locker neben dem Körper.',
      ],
      execution: [
        'Springe in die Grätsche und klatsche die Hände über dem Kopf locker zusammen.',
        'Springe wieder zurück in die Startposition – gleichmäßiger Rhythmus!',
      ],
      breathing: 'Gleichmäßig und locker atmen.',
      mistakes: [
        'Hart auf den Fersen landen → Immer federnd auf den Fußballen landen.',
      ],
      superpower: 'Macht dich wach, fit und gibt dir jede Menge Energie!',
    },
  },
  {
    id: 'jr_frog',
    category: 'mobility',
    name: 'Froschsprünge (leise landen!)',
    muscleGroup: 'Sprungkraft & Beine',
    setsReps: '2–3 × 6–8 Sprünge',
    targetSets: 3,
    difficulty: 'Power',
    funTip: 'Das Wichtigste ist nicht wie hoch – sondern wie LEISE du wie ein Ninja landest!',
    restSeconds: 50,
    completedSets: 0,
    guide: {
      setup: [
        'Stell dich schulterbreit hin und gehe leicht in die Kniebeuge.',
      ],
      execution: [
        'Springe kraftvoll nach vorn oder nach oben ab.',
        'Lande weich und fast lautlos wieder in der Kniebeuge – Knie bleiben stabil.',
      ],
      breathing: 'Beim Abspringen ausatmen.',
      mistakes: [
        'Mit gestreckten Beinen laut aufkommen → Immer federnd abfangen!',
      ],
      superpower: 'Explosive Sprungkraft für Fußball, Basketball, Badminton und Parcours.',
    },
  },
  {
    id: 'jr_lunge',
    category: 'mobility',
    name: 'Ritter-Ausfallschritte',
    muscleGroup: 'Beine & Hüftbeweglichkeit',
    setsReps: '2–3 × 8 pro Bein',
    targetSets: 3,
    difficulty: 'Eigengewicht',
    funTip: 'Immer mit stolzem Oberkörper – genau wie ein Ritter!',
    restSeconds: 45,
    completedSets: 0,
    guide: {
      setup: [
        'Steh aufrecht, Hände in die Hüfte oder locker seitlich.',
      ],
      execution: [
        'Mach einen großen Schritt nach vorn oder hinten und senke das hintere Knie Richtung Boden.',
        'Drück dich kraftvoll zurück in den Stand und wechsle das Bein.',
      ],
      breathing: 'Runter = einatmen, hoch = ausatmen.',
      mistakes: [
        'Oberkörper fällt nach vorn → Brust raus, Blick geradeaus.',
      ],
      superpower: 'Schnelle Richtungswechsel auf jedem Sportplatz!',
    },
  },
  {
    id: 'jr_inchworm',
    category: 'mobility',
    name: 'Raupengang (Inchworm)',
    muscleGroup: 'Beweglichkeit, Arme & Bauch',
    setsReps: '2 × 6 Wiederholungen',
    targetSets: 2,
    difficulty: 'Mobilität',
    funTip: 'Versuch die Knie möglichst gestreckt zu lassen – du spürst eine coole Dehnung hinten im Bein.',
    restSeconds: 40,
    completedSets: 0,
    guide: {
      setup: [
        'Steh aufrecht, Füße hüftbreit.',
      ],
      execution: [
        'Beuge dich nach vorn, setze die Hände auf den Boden und wandere mit den Händen nach vorn bis in die Liegestütz-Position.',
        'Wandere dann mit den Händen (oder kleinen Fußschritten) wieder zurück und steh auf.',
      ],
      breathing: 'Ruhig weiteratmen.',
      mistakes: [
        'Zu hektisch nach vorn stürzen → Schöne, gleichmäßige Schritte mit den Händen.',
      ],
      superpower: 'Dehnt deine Beinrückseite und macht deine Schultern geschmeidig.',
    },
  },
  {
    id: 'jr_catcow',
    category: 'mobility',
    name: 'Katzenbuckel & Kuh',
    muscleGroup: 'Rücken-Entspannung',
    setsReps: '1 × 8 langsame Wechsel',
    targetSets: 1,
    difficulty: 'Relax',
    funTip: 'Super nach langem Sitzen in der Schule oder am Computer!',
    restSeconds: 30,
    completedSets: 0,
    guide: {
      setup: [
        'Komm in den Vierfüßlerstand auf der Matte.',
      ],
      execution: [
        'Ausatmen: Mach den Rücken rund wie eine fauchende Katze, Kinn zur Brust.',
        'Einatmen: Senke den Bauch sanft Richtung Boden ab und schau leicht nach vorn.',
      ],
      breathing: 'Langsam und tief durch die Nase ein- und durch den Mund ausatmen.',
      mistakes: [
        'Zu schnell wippen → Genieß die Bewegung schön langsam.',
      ],
      superpower: 'Entspannt deinen ganzen Rücken und hilft beim Abschalten!',
    },
  },
];

function JuniorExerciseSVG({ exerciseId, isPlaying }: { exerciseId: string; isPlaying: boolean }) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => setTick((p) => (p + 1) % 100), 50);
    return () => clearInterval(id);
  }, [isPlaying]);

  const t = tick < 50 ? tick / 50 : (100 - tick) / 50;
  const p = t * t * (3 - 2 * t); // smooth 0..1..0

  return (
    <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 flex flex-col items-center">
      <div className="w-full h-36 flex items-center justify-center">
        <svg viewBox="0 0 240 130" className="w-full h-full max-w-[240px]">
          <line x1="15" y1="115" x2="225" y2="115" stroke="#334155" strokeWidth="2" />

          {exerciseId === 'jr_squat' && (
            <g>
              <line x1="108" y1="113" x2="108" y2={82 + p * 12} stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" />
              <line x1="132" y1="113" x2="132" y2={82 + p * 12} stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" />
              <line x1="108" y1={82 + p * 12} x2="120" y2={58 + p * 22} stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" />
              <line x1="132" y1={82 + p * 12} x2="120" y2={58 + p * 22} stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" />
              <line x1="120" y1={58 + p * 22} x2="120" y2={28 + p * 22} stroke="#e2e8f0" strokeWidth="7" strokeLinecap="round" />
              <circle cx="120" cy={18 + p * 22} r="8" fill="#fbbf24" />
              <line x1="120" y1={34 + p * 22} x2={150 + p * 10} y2={38 + p * 22} stroke="#34d399" strokeWidth="4.5" strokeLinecap="round" />
            </g>
          )}

          {(exerciseId === 'jr_pushup' || exerciseId === 'jr_plank') && (
            <g>
              <line
                x1="45"
                y1="110"
                x2="178"
                y2={exerciseId === 'jr_pushup' ? 76 + p * 16 : 82}
                stroke="#e2e8f0"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <circle
                cx="192"
                cy={exerciseId === 'jr_pushup' ? 70 + p * 16 : 76}
                r="8"
                fill="#fbbf24"
              />
              <line
                x1="175"
                y1={exerciseId === 'jr_pushup' ? 78 + p * 16 : 84}
                x2="175"
                y2="112"
                stroke="#38bdf8"
                strokeWidth="5"
                strokeLinecap="round"
              />
              {exerciseId === 'jr_plank' && (
                <text x="115" y="45" fill="#34d399" fontSize="9" textAnchor="middle" fontWeight="bold">
                  Gerade wie ein Brett!
                </text>
              )}
            </g>
          )}

          {exerciseId === 'jr_superman' && (
            <g>
              <line x1={65} y1={108 - p * 18} x2="120" y2="106" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" />
              <line x1="120" y1="106" x2={175} y2={106 - p * 18} stroke="#34d399" strokeWidth="6" strokeLinecap="round" />
              <circle cx={186} cy={100 - p * 20} r="8" fill="#fbbf24" />
              <text x="120" y="40" fill="#fbbf24" fontSize="10" textAnchor="middle" fontWeight="bold">
                Fliegen & halten!
              </text>
            </g>
          )}

          {exerciseId === 'jr_wallsit' && (
            <g>
              <rect x="42" y="18" width="10" height="97" rx="2" fill="#475569" />
              <line x1="60" y1="45" x2="60" y2="82" stroke="#e2e8f0" strokeWidth="7" strokeLinecap="round" />
              <circle cx="62" cy="34" r="8" fill="#fbbf24" />
              <line x1="60" y1="82" x2="102" y2="82" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" />
              <line x1="102" y1="82" x2="102" y2="113" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" />
              <text x="165" y="65" fill="#34d399" fontSize="10" textAnchor="middle" fontWeight="bold">
                90° Winkel!
              </text>
            </g>
          )}

          {exerciseId === 'jr_flamingo' && (
            <g>
              <line x1="120" y1="113" x2="120" y2="62" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" />
              <line x1="120" y1="62" x2="145" y2={78 + p * 6} stroke="#34d399" strokeWidth="5.5" strokeLinecap="round" />
              <line x1="145" y1={78 + p * 6} x2="132" y2={98 + p * 4} stroke="#34d399" strokeWidth="5" strokeLinecap="round" />
              <line x1="120" y1="62" x2="120" y2="30" stroke="#e2e8f0" strokeWidth="7" strokeLinecap="round" />
              <circle cx="120" cy="19" r="8" fill="#fbbf24" />
              <line x1={90} y1={42 - p * 8} x2={150} y2={42 + p * 8} stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
            </g>
          )}

          {exerciseId === 'jr_jack' && (
            <g>
              <line x1="120" y1="64" x2={112 - p * 22} y2="112" stroke="#38bdf8" strokeWidth="5.5" strokeLinecap="round" />
              <line x1="120" y1="64" x2={128 + p * 22} y2="112" stroke="#38bdf8" strokeWidth="5.5" strokeLinecap="round" />
              <line x1="120" y1={64 - p * 8} x2="120" y2={30 - p * 8} stroke="#e2e8f0" strokeWidth="7" strokeLinecap="round" />
              <circle cx="120" cy={20 - p * 8} r="8" fill="#fbbf24" />
              <line x1="120" y1={34 - p * 8} x2={92} y2={58 - p * 42} stroke="#34d399" strokeWidth="4.5" strokeLinecap="round" />
              <line x1="120" y1={34 - p * 8} x2={148} y2={58 - p * 42} stroke="#34d399" strokeWidth="4.5" strokeLinecap="round" />
            </g>
          )}

          {!['jr_squat', 'jr_pushup', 'jr_plank', 'jr_superman', 'jr_wallsit', 'jr_flamingo', 'jr_jack'].includes(
            exerciseId
          ) && (
            <g>
              <circle cx="120" cy={56 - p * 18} r="10" fill="#fbbf24" />
              <line x1="120" y1={66 - p * 18} x2="120" y2={92 - p * 18} stroke="#e2e8f0" strokeWidth="7" strokeLinecap="round" />
              <line x1="120" y1={92 - p * 18} x2={102 - p * 8} y2={112 - p * 8} stroke="#38bdf8" strokeWidth="5.5" strokeLinecap="round" />
              <line x1="120" y1={92 - p * 18} x2={138 + p * 8} y2={112 - p * 8} stroke="#38bdf8" strokeWidth="5.5" strokeLinecap="round" />
              <line x1="120" y1={72 - p * 18} x2={95} y2={62 - p * 22} stroke="#34d399" strokeWidth="4.5" strokeLinecap="round" />
              <line x1="120" y1={72 - p * 18} x2={145} y2={62 - p * 22} stroke="#34d399" strokeWidth="4.5" strokeLinecap="round" />
              <text x="120" y="24" fill="#38bdf8" fontSize="9" textAnchor="middle" fontWeight="bold">
                Locker & sauber bewegen!
              </text>
            </g>
          )}
        </svg>
      </div>
    </div>
  );
}

interface JuniorPersistedState {
  completedSessions: Record<string, boolean>;
  exercises: JuniorExercise[];
  activityMinutes: number;
  waterGlasses: number;
  sleepHours: number;
  totalStars: number;
}

const DEFAULT_JUNIOR_STATE: JuniorPersistedState = {
  completedSessions: {},
  exercises: INITIAL_JUNIOR_EXERCISES,
  activityMinutes: 0,
  waterGlasses: 0,
  sleepHours: 9,
  totalStars: 0,
};

export default function JuniorDashboard({ displayName }: { displayName: string }) {
  const [activeTab, setActiveTab] = useState<'plan' | 'exercises' | 'badges'>('plan');
  const [state, setState] = useState<JuniorPersistedState>(DEFAULT_JUNIOR_STATE);
  const [loaded, setLoaded] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'error'>('saved');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'power' | 'ninja' | 'mobility'>('all');
  const [modalExercise, setModalExercise] = useState<JuniorExercise | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [restTimer, setRestTimer] = useState<number | null>(null);
  const saveTimeout = useRef<NodeJS.Timeout | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  // Load encrypted state from API
  useEffect(() => {
    let active = true;
    fetch('/api/data/sohn', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (!active) return;
        if (json?.data) {
          const saved = json.data as Partial<JuniorPersistedState>;
          const mergedExercises = INITIAL_JUNIOR_EXERCISES.map((initEx) => {
            const match = saved.exercises?.find((e) => e.id === initEx.id);
            return match ? { ...initEx, completedSets: match.completedSets || 0 } : initEx;
          });
          setState({
            completedSessions: saved.completedSessions || {},
            exercises: mergedExercises,
            activityMinutes: saved.activityMinutes ?? 0,
            waterGlasses: saved.waterGlasses ?? 0,
            sleepHours: saved.sleepHours ?? 9,
            totalStars: saved.totalStars ?? 0,
          });
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  // Save encrypted state debounced
  useEffect(() => {
    if (!loaded) return;
    if (saveTimeout.current) clearTimeout(saveTimeout.current);
    setSaveStatus('saving');
    saveTimeout.current = setTimeout(() => {
      fetch('/api/data/sohn', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(state),
      })
        .then((r) => setSaveStatus(r.ok ? 'saved' : 'error'))
        .catch(() => setSaveStatus('error'));
    }, 600);
  }, [state, loaded]);

  // Countdown rest timer
  useEffect(() => {
    if (restTimer === null || restTimer <= 0) return;
    const id = setTimeout(() => {
      setRestTimer((prev) => (prev !== null && prev > 1 ? prev - 1 : null));
    }, 1000);
    return () => clearTimeout(id);
  }, [restTimer]);

  const toggleSession = (sessionId: string, stars: number) => {
    setState((prev) => {
      const done = !prev.completedSessions[sessionId];
      if (done) showToast(`Super gemacht! +${stars} Sterne verdient!`);
      return {
        ...prev,
        completedSessions: { ...prev.completedSessions, [sessionId]: done },
        totalStars: Math.max(0, prev.totalStars + (done ? stars : -stars)),
      };
    });
  };

  const completeSet = (ex: JuniorExercise) => {
    setState((prev) => ({
      ...prev,
      exercises: prev.exercises.map((item) =>
        item.id === ex.id
          ? { ...item, completedSets: Math.min(item.targetSets, item.completedSets + 1) }
          : item
      ),
      totalStars: prev.totalStars + 1,
    }));
    setRestTimer(ex.restSeconds);
    showToast(`Satz geschafft! +1 Stern • ${ex.restSeconds}s Pause`);
  };

  const completedCount = JUNIOR_WEEKLY_PLAN.filter((s) => state.completedSessions[s.id]).length;
  const filteredExercises =
    categoryFilter === 'all'
      ? state.exercises
      : state.exercises.filter((e) => e.category === categoryFilter);

  const badges = [
    { id: 'b1', title: 'Erster Start', desc: 'Erste Einheit geschafft', unlocked: state.totalStars >= 1, icon: Star },
    { id: 'b2', title: 'Ninja-Schüler', desc: '10 Sterne gesammelt', unlocked: state.totalStars >= 10, icon: Zap },
    { id: 'b3', title: 'Wasser-Profi', desc: '6 Gläser Wasser heute', unlocked: state.waterGlasses >= 6, icon: Droplets },
    { id: 'b4', title: 'Bewegungs-Champ', desc: '60+ Min. aktiv heute', unlocked: state.activityMinutes >= 60, icon: Flame },
    { id: 'b5', title: 'Wochen-Held', desc: 'Alle 4 Einheiten erledigt', unlocked: completedCount === 4, icon: Trophy },
    { id: 'b6', title: 'Schlaf-Meister', desc: '9+ Stunden Schlaf', unlocked: state.sleepHours >= 9, icon: Moon },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-sky-600 text-white px-4 py-3 rounded-xl shadow-2xl border border-sky-400/40">
          <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
          <span className="text-sm font-semibold">{toast}</span>
        </div>
      )}

      {restTimer !== null && (
        <div className="fixed bottom-5 left-5 z-50 flex items-center gap-3 bg-purple-700 text-white px-4 py-3 rounded-xl shadow-2xl border border-purple-400/40">
          <Timer className="w-5 h-5 animate-pulse" />
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-purple-200">Kurz Pause!</div>
            <div className="text-lg font-extrabold">{restTimer} Sek.</div>
          </div>
          <button
            onClick={() => setRestTimer(null)}
            className="p-1 rounded-lg bg-purple-800 hover:bg-purple-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Übungs-Modal */}
      {modalExercise && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setModalExercise(null)}
        >
          <div
            className="bg-slate-900 border border-sky-500/40 rounded-2xl max-w-xl w-full p-5 sm:p-6 shadow-2xl space-y-4 my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                  {modalExercise.muscleGroup} • {modalExercise.difficulty}
                </span>
                <h3 className="text-xl font-bold text-white mt-0.5">{modalExercise.name}</h3>
                <p className="text-xs text-slate-400 mt-1">Ziel: {modalExercise.setsReps}</p>
              </div>
              <button
                onClick={() => setModalExercise(null)}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <JuniorExerciseSVG exerciseId={modalExercise.id} isPlaying={true} />

            <div className="space-y-3 text-xs">
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-1.5">
                <h4 className="font-bold text-sky-400">1. Startposition</h4>
                {modalExercise.guide.setup.map((s, i) => (
                  <p key={i} className="text-slate-300">
                    {i + 1}. {s}
                  </p>
                ))}
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-1.5">
                <h4 className="font-bold text-emerald-400">2. So geht&apos;s</h4>
                {modalExercise.guide.execution.map((s, i) => (
                  <p key={i} className="text-slate-300">
                    {i + 1}. {s}
                  </p>
                ))}
                <p className="pt-1.5 text-amber-300 flex items-center gap-1.5">
                  <Volume2 className="w-3.5 h-3.5" />
                  <strong>Atmung:</strong> {modalExercise.guide.breathing}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="bg-rose-950/20 border border-rose-500/30 rounded-xl p-3 space-y-1">
                  <h4 className="font-bold text-rose-400 flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" /> Aufpassen
                  </h4>
                  {modalExercise.guide.mistakes.map((m, i) => (
                    <p key={i} className="text-slate-300">• {m}</p>
                  ))}
                </div>
                <div className="bg-sky-950/20 border border-sky-500/30 rounded-xl p-3 space-y-1">
                  <h4 className="font-bold text-sky-400 flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5" /> Deine Superkraft
                  </h4>
                  <p className="text-slate-300">{modalExercise.guide.superpower}</p>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => completeSet(modalExercise)}
                className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold"
              >
                +1 Satz geschafft ({modalExercise.restSeconds}s Pause)
              </button>
              <button
                onClick={() => setModalExercise(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold"
              >
                Schließen
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-gradient-to-b from-sky-950/60 to-slate-950 border-b border-slate-800 pt-6 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-500/30 text-sky-300 text-xs font-semibold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                Junior Training-Zone • 11 Jahre
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                Hallo {displayName}! 🚀
              </h1>
              <p className="text-sm text-slate-400 mt-1">
                Eigengewicht, Koordination, Balance & Spaß — ganz ohne schwere Gewichte oder Diät.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-300 text-sm font-bold">
                <Star className="w-4 h-4 fill-amber-300" /> {state.totalStars} Sterne
              </span>
              <span className="text-[11px] px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400">
                {saveStatus === 'saving' ? 'Speichert…' : saveStatus === 'error' ? 'Offline' : 'Verschlüsselt ✓'}
              </span>
            </div>
          </div>

          {/* 4 Kindgerechte KPI-Karten (kein Gewicht/Kalorien!) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4">
              <div className="flex items-center justify-between text-xs text-slate-400 uppercase font-medium">
                <span>Bewegung heute</span>
                <Flame className="w-4 h-4 text-amber-400" />
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-white">{state.activityMinutes}</span>
                <span className="text-xs text-slate-400">/ 60 Min. Ziel</span>
              </div>
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => setState((p) => ({ ...p, activityMinutes: p.activityMinutes + 15 }))}
                  className="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-xs font-semibold"
                >
                  +15 Min.
                </button>
                <button
                  onClick={() => setState((p) => ({ ...p, activityMinutes: p.activityMinutes + 30 }))}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold"
                >
                  +30 Min.
                </button>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4">
              <div className="flex items-center justify-between text-xs text-slate-400 uppercase font-medium">
                <span>Wasser getrunken</span>
                <Droplets className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-white">{state.waterGlasses}</span>
                <span className="text-xs text-slate-400">/ 6–7 Gläser</span>
              </div>
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => setState((p) => ({ ...p, waterGlasses: p.waterGlasses + 1 }))}
                  className="px-2.5 py-1 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 text-xs font-semibold"
                >
                  +1 Glas
                </button>
                <button
                  onClick={() => setState((p) => ({ ...p, waterGlasses: Math.max(0, p.waterGlasses - 1) }))}
                  className="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4">
              <div className="flex items-center justify-between text-xs text-slate-400 uppercase font-medium">
                <span>Schlaf letzte Nacht</span>
                <Moon className="w-4 h-4 text-purple-400" />
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-white">{state.sleepHours} Std.</span>
                <span className="text-xs text-slate-400">Ziel: 9–11 Std.</span>
              </div>
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => setState((p) => ({ ...p, sleepHours: Math.max(5, p.sleepHours - 0.5) }))}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs"
                >
                  -0,5 h
                </button>
                <button
                  onClick={() => setState((p) => ({ ...p, sleepHours: Math.min(13, p.sleepHours + 0.5) }))}
                  className="px-2.5 py-1 rounded-lg bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 text-xs font-semibold"
                >
                  +0,5 h
                </button>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4">
              <div className="flex items-center justify-between text-xs text-slate-400 uppercase font-medium">
                <span>Wochen-Check</span>
                <Trophy className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-white">
                  {completedCount} / {JUNIOR_WEEKLY_PLAN.length}
                </span>
                <span className="text-xs text-slate-400">Einheiten</span>
              </div>
              <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden mt-3">
                <div
                  className="h-full bg-sky-500 rounded-full transition-all duration-500"
                  style={{ width: `${Math.round((completedCount / JUNIOR_WEEKLY_PLAN.length) * 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <nav className="flex overflow-x-auto gap-2 p-1.5 bg-slate-900/90 border border-slate-800 rounded-2xl no-scrollbar">
          <button
            onClick={() => setActiveTab('plan')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap ${
              activeTab === 'plan' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Calendar className="w-4 h-4" /> Mein Wochenplan
          </button>
          <button
            onClick={() => setActiveTab('exercises')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap ${
              activeTab === 'exercises' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Dumbbell className="w-4 h-4" /> Übungen & Anleitungen ({state.exercises.length})
          </button>
          <button
            onClick={() => setActiveTab('badges')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap ${
              activeTab === 'badges' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Award className="w-4 h-4" /> Sterne & Abzeichen
          </button>
        </nav>

        <main className="mt-6 space-y-6">
          {/* Sicherheits-Hinweis */}
          <div className="bg-sky-950/30 border border-sky-500/30 rounded-2xl p-4 flex items-start gap-3 text-xs text-slate-300">
            <Shield className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-sky-300">Junior-Trainingsregel:</strong> Technik & Spaß stehen
              immer an erster Stelle! Trainiert wird nur mit dem eigenen Körpergewicht (keine
              schweren Hanteln). Wenn etwas weh tut, sofort Pause machen. Vor jedem Training 3–4 Min.
              locker aufwärmen!
            </p>
          </div>

          {activeTab === 'plan' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-bold text-white">Dein wöchentlicher Trainingsplan</h2>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setState((p) => ({ ...p, activityMinutes: 0, waterGlasses: 0 }));
                      showToast('Tageswerte zurückgesetzt');
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300 hover:text-white"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Neuer Tag
                  </button>
                  <button
                    onClick={() => {
                      setState((p) => ({ ...p, completedSessions: {} }));
                      showToast('Woche neu gestartet!');
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300 hover:text-white"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Woche zurücksetzen
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {JUNIOR_WEEKLY_PLAN.map((session) => {
                  const done = !!state.completedSessions[session.id];
                  return (
                    <div
                      key={session.id}
                      onClick={() => toggleSession(session.id, session.stars)}
                      className={`cursor-pointer rounded-2xl p-5 border transition-all ${
                        done
                          ? 'bg-emerald-950/30 border-emerald-500/40'
                          : 'bg-slate-900 border-slate-800 hover:border-sky-500/40'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 text-xs">
                            <span className="font-bold text-sky-400 uppercase">{session.day}</span>
                            <span className="text-slate-500">• {session.duration}</span>
                            <span className="inline-flex items-center gap-0.5 text-amber-300 font-semibold">
                              <Star className="w-3 h-3 fill-amber-300" /> +{session.stars}
                            </span>
                          </div>
                          <h3 className="text-base font-bold text-white mt-1">{session.title}</h3>
                          <p className="text-xs text-slate-400 mt-0.5">{session.focus}</p>
                        </div>
                        {done ? (
                          <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
                        ) : (
                          <Circle className="w-6 h-6 text-slate-600 shrink-0" />
                        )}
                      </div>

                      <div className="mt-4 space-y-2 border-t border-slate-800/80 pt-3">
                        {session.steps.map((st, idx) => (
                          <div key={idx} className="text-xs text-slate-300 flex items-start gap-2">
                            <span className="text-sky-500 font-bold">•</span>
                            <div className="flex-1">
                              {st.exerciseId && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    const found = state.exercises.find((x) => x.id === st.exerciseId);
                                    if (found) setModalExercise(found);
                                  }}
                                  className="text-sky-300 hover:text-sky-200 underline font-semibold mr-1"
                                >
                                  {st.exerciseLabel}:
                                </button>
                              )}
                              <span>{st.text}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'exercises' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'all', label: 'Alle Übungen' },
                    { id: 'power', label: '💪 Superhelden-Kraft' },
                    { id: 'ninja', label: '🥷 Ninja & Balance' },
                    { id: 'mobility', label: '🐸 Sprünge & Dehnen' },
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setCategoryFilter(cat.id as 'all' | 'power' | 'ninja' | 'mobility')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                        categoryFilter === cat.id
                          ? 'bg-sky-600 border-sky-500 text-white'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => {
                    setState((p) => ({
                      ...p,
                      exercises: p.exercises.map((e) => ({ ...e, completedSets: 0 })),
                    }));
                    showToast('Satz-Zähler zurückgesetzt');
                  }}
                  className="text-xs px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
                >
                  Sätze zurücksetzen
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredExercises.map((ex) => (
                  <div
                    key={ex.id}
                    className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[11px] font-bold uppercase text-sky-400">
                            {ex.muscleGroup}
                          </span>
                          <h3 className="text-sm font-bold text-white">{ex.name}</h3>
                        </div>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                          {ex.difficulty}
                        </span>
                      </div>
                      <JuniorExerciseSVG exerciseId={ex.id} isPlaying={true} />
                      <p className="text-xs text-slate-400">{ex.funTip}</p>
                      <div className="text-xs font-semibold text-emerald-400">{ex.setsReps}</div>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-slate-800">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-400">
                          Sätze heute: <strong className="text-white">{ex.completedSets} / {ex.targetSets}</strong>
                        </span>
                        <div className="flex gap-1.5">
                          <button
                            onClick={() => completeSet(ex)}
                            className="px-2.5 py-1 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-semibold"
                          >
                            +1 Satz
                          </button>
                          <button
                            onClick={() => setModalExercise(ex)}
                            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200"
                          >
                            Anleitung
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'badges' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {badges.map((b) => {
                const Icon = b.icon;
                return (
                  <div
                    key={b.id}
                    className={`rounded-2xl p-5 border flex items-center gap-4 ${
                      b.unlocked
                        ? 'bg-amber-950/20 border-amber-500/40'
                        : 'bg-slate-900/60 border-slate-800 opacity-60'
                    }`}
                  >
                    <div
                      className={`p-3 rounded-2xl ${
                        b.unlocked ? 'bg-amber-500/20 text-amber-300' : 'bg-slate-800 text-slate-500'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">{b.title}</h3>
                      <p className="text-xs text-slate-400">{b.desc}</p>
                      <span
                        className={`inline-block mt-1 text-[10px] font-bold uppercase ${
                          b.unlocked ? 'text-amber-300' : 'text-slate-500'
                        }`}
                      >
                        {b.unlocked ? 'Freigeschaltet! ★' : 'Noch offen'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
