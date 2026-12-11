// Turning a recording's free-text personnel into band members with instruments.

import { describe, expect, it } from 'vitest';
import { parseLineup } from './lineup';

describe('parseLineup', () => {
  it('returns nothing for missing or empty personnel', () => {
    expect(parseLineup(undefined)).toEqual({ members: [], notes: [] });
    expect(parseLineup('')).toEqual({ members: [], notes: [] });
    expect(parseLineup(' ; ;')).toEqual({ members: [], notes: [] });
  });

  it('reads "Name, instrument" segments', () => {
    expect(parseLineup('Teddy Wilson, piano; Gene Krupa, drums').members).toEqual([
      { name: 'Teddy Wilson', instruments: ['piano'], icon: 'piano' },
      { name: 'Gene Krupa', instruments: ['drums'], icon: 'drums' },
    ]);
  });

  it('gives a shared instrument to every name before it', () => {
    expect(parseLineup('Cootie Williams, Wallace Jones, trumpet').members).toEqual([
      { name: 'Cootie Williams', instruments: ['trumpet'], icon: 'trumpet' },
      { name: 'Wallace Jones', instruments: ['trumpet'], icon: 'trumpet' },
    ]);
    expect(parseLineup('Django Reinhardt, Roger Chaput and Eugène Vées, guitars').members.map((m) => [m.name, m.icon])).toEqual([
      ['Django Reinhardt', 'guitar'],
      ['Roger Chaput', 'guitar'],
      ['Eugène Vées', 'guitar'],
    ]);
  });

  it('keeps several instruments, with the icon of the first', () => {
    expect(parseLineup('Eric Dolphy, bass clarinet, flute').members).toEqual([
      { name: 'Eric Dolphy', instruments: ['bass clarinet', 'flute'], icon: 'clarinet' },
    ]);
    expect(parseLineup('Henry Allen, trumpet and vocal').members[0].icon).toBe('trumpet');
    expect(parseLineup('Bud Freeman, alto sax & flute').members[0].icon).toBe('sax');
  });

  it('classifies the most specific instrument first', () => {
    const icon = (inst: string) => parseLineup(`Some One, ${inst}`).members[0].icon;
    expect(icon('bass saxophone')).toBe('sax');
    expect(icon('bass')).toBe('bass');
    expect(icon('double bass')).toBe('bass');
    expect(icon('vocal')).toBe('mic');
    expect(icon('piccolo')).toBe('flute');
    expect(icon('oboe')).toBe('sax');
    expect(icon('reeds')).toBe('sax');
    expect(icon('trombone')).toBe('trombone');
    expect(icon('cornet')).toBe('trumpet');
    expect(icon('flugelhorn')).toBe('trumpet');
    expect(icon('organ')).toBe('piano');
    expect(icon('celeste')).toBe('piano');
    expect(icon('banjo')).toBe('banjo');
    expect(icon('cello')).toBe('violin');
    expect(icon('vibraphone')).toBe('vibes');
    expect(icon('congas')).toBe('drums');
    expect(icon('harmonica')).toBe('harmonica');
    expect(icon('arranger')).toBe('baton');
  });

  it('falls back to any instrument named later in the text', () => {
    // "lead" isn't an instrument, but the rest of the text names one.
    expect(parseLineup('Some One, lead and tenor sax').members[0].icon).toBe('sax');
  });

  it('lists bare names with no instrument rather than guessing', () => {
    expect(parseLineup('Hank Jones, George Mraz, Paul Motian').members).toEqual([
      { name: 'Hank Jones', instruments: [], icon: null },
      { name: 'George Mraz', instruments: [], icon: null },
      { name: 'Paul Motian', instruments: [], icon: null },
    ]);
  });

  it('does not take a capitalised name for an instrument', () => {
    // "Zutty Singleton" contains "sing", "Claude Thornhill" contains "horn".
    expect(parseLineup('Louis Armstrong, Zutty Singleton').members.map((m) => m.name)).toEqual(['Louis Armstrong', 'Zutty Singleton']);
    expect(parseLineup('Claude Thornhill, piano').members).toEqual([{ name: 'Claude Thornhill', instruments: ['piano'], icon: 'piano' }]);
  });

  it('keeps notes and ensembles as notes', () => {
    expect(parseLineup('arranged by Marty Paich; Gil Evans Orchestra; with strings; Art Pepper, alto sax')).toEqual({
      members: [{ name: 'Art Pepper', instruments: ['alto sax'], icon: 'sax' }],
      notes: ['arranged by Marty Paich', 'Gil Evans Orchestra', 'with strings'],
    });
  });

  it('treats a segment with an unknown lowercase word as a note', () => {
    expect(parseLineup('Some One, theremin')).toEqual({ members: [], notes: ['Some One, theremin'] });
  });
});
