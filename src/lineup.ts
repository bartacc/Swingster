// Turns a recording's free-text `personnel` ("Teddy Wilson, piano; Gene Krupa, drums") into band members
// with instruments, for the band list.
//
// The catalog's personnel is uneven: often "Name, instrument; Name, instrument", sometimes bare names
// ("Hank Jones, George Mraz, Paul Motian"), sometimes a note ("arranged by Marty Paich", "Gil Evans
// Orchestra"). Bare names come back with no instrument (we don't guess), and notes come back as notes.

import type { IconId } from './icons';

export interface Member {
  name: string;
  /** Instruments as the source words them, e.g. ["tenor saxophone", "flute"]. Empty when not listed. */
  instruments: string[];
  /** Icon for the main (first) instrument; null when no instrument is listed. */
  icon: IconId | null;
}

export interface Lineup {
  members: Member[];
  notes: string[];
}

// Most specific first: "bass clarinet" is a clarinet, "bass saxophone" a sax, plain "bass" the double bass.
// "oboe", "bassoon" and generic "reeds" fall back to the saxophone picture.
const INSTRUMENTS: [RegExp, IconId][] = [
  [/vocal|voice|sing/, 'mic'],
  [/clarinet/, 'clarinet'],
  [/flute|piccolo/, 'flute'],
  [/sax|oboe|bassoon|reeds?\b|woodwind/, 'sax'],
  [/trombone/, 'trombone'],
  [/trumpet|cornet|flugel|tuba|horn|mellophone|euphonium/, 'trumpet'],
  [/piano|organ|harmonium|keyboard|celest|harpsichord|synth|rhodes/, 'piano'],
  [/banjo/, 'banjo'],
  [/guitar/, 'guitar'],
  [/violin|viola|cello|harp\b|strings/, 'violin'],
  [/vibra|vibes|xylophone|marimba|glockenspiel/, 'vibes'],
  [/bass/, 'bass'],
  [/drum|percussion|conga|bongo|cymbal|tabla/, 'drums'],
  [/harmonica/, 'harmonica'],
  [/arrang|conduct|direct|leader|composer/, 'baton'],
];

function classify(instrument: string): IconId | null {
  // "alto sax & flute", "trumpet and vocal": the first instrument named is the main one.
  const main = instrument.toLowerCase().split(/\s+(?:&|and)\s+/)[0];
  for (const [re, icon] of INSTRUMENTS) if (re.test(main)) return icon;
  const s = instrument.toLowerCase();
  for (const [re, icon] of INSTRUMENTS) if (re.test(s)) return icon;
  return null;
}

const looksLikeName = (s: string) => /^[A-Z“"']/.test(s) && !/\b(Orchestra|Band|Ensemble|Strings|Choir|Singers|Quartet|Quintet|Trio)\b/.test(s);

export function parseLineup(personnel: string | undefined): Lineup {
  const lineup: Lineup = { members: [], notes: [] };
  if (!personnel) return lineup;
  for (const raw of personnel.split(';')) {
    const seg = raw.trim();
    if (!seg) continue;
    const parts = seg.split(',').map((p) => p.trim()).filter(Boolean);
    // Trailing parts that name instruments belong to every name before them:
    // "Cootie Williams, Wallace Jones, trumpet", "Django Reinhardt, Roger Chaput and Eugène Vées, guitars".
    let k = parts.length;
    // Instruments are lower case, which keeps names like "Zutty Singleton" or "Claude Thornhill" out.
    while (k > 1 && /^[a-z]/.test(parts[k - 1]) && classify(parts[k - 1])) k--;
    const names = parts.slice(0, k).flatMap((n) => n.split(/\s+and\s+/));
    const instruments = parts.slice(k);
    if (/^with\b/i.test(seg) || !names.every(looksLikeName)) {
      lineup.notes.push(seg);
      continue;
    }
    // The icon is the first (main) instrument's; bare names get no instrument rather than a guess.
    const icon = instruments.length ? classify(instruments[0]) : null;
    for (const name of names) lineup.members.push({ name, instruments, icon });
  }
  return lineup;
}
