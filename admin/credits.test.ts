// Turning the catalog's free-text performer and personnel fields into per-artist credits.

import { describe, expect, it, vi } from 'vitest';
import type { Recording, Song } from '../src/catalog.ts';
import { buildArtists, matchedCredits, matchesQuery, normalize, tally, type Credit } from './credits.ts';

vi.mock('../src/data/songs.ts', async () => ({ songs: (await import('../src/test/fixtures.ts')).fixtureSongs() }));

let n = 0;
/** A one-song catalog per performer, so each credit is easy to find. */
function catalog(...recs: (string | [string, string])[]): Song[] {
  return recs.map((r) => {
    const [performer, personnel] = Array.isArray(r) ? r : [r, undefined];
    const id = `s${++n}`;
    return {
      id,
      rank: n,
      title: id,
      year: 1940,
      music: [],
      lyrics: [],
      firstRecording: null,
      facts: [],
      sources: [],
      recordings: [{ id: `${id}-r`, spotifyId: 'x', performer, personnel, recorded: '1940', genre: 'Swing', style: 'Swing', danceable: true, christmas: false, sources: [] } as Recording],
    };
  });
}

/** Artist name → kinds of credit, for the given performer strings. */
function credited(...recs: (string | [string, string])[]): Record<string, string[]> {
  return Object.fromEntries(buildArtists(catalog(...recs)).map((a) => [a.name, a.credits.map((c) => c.kind)]));
}

const billed = (performer: string) => Object.keys(credited(performer));

describe('normalize', () => {
  it('drops accents, case, apostrophes and punctuation', () => {
    expect(normalize('  Eugène  Vées ')).toBe('eugene vees');
    expect(normalize('Art Blakey’s Jazz-Messengers!')).toBe('art blakeys jazz messengers');
    expect(normalize('“Fats” Waller & Co.')).toBe('fats waller co');
  });
});

describe('billed artists', () => {
  it('reduces a band to its leader', () => {
    expect(billed('Count Basie and His Orchestra')).toEqual(['Count Basie']);
    expect(billed('Art Blakey & the Jazz Messengers')).toEqual(['Art Blakey']);
    expect(billed('Art Blakey’s Jazz Messengers')).toEqual(['Art Blakey']);
    expect(billed('Benny Goodman Quartet')).toEqual(['Benny Goodman']);
    expect(billed('The Dave Brubeck Quartet')).toEqual(['Dave Brubeck']);
    expect(billed('Count Basie’s Kansas City Seven')).toEqual(['Count Basie']);
    expect(billed('Benny Goodman Trio Orchestra')).toEqual(['Benny Goodman']);
  });

  it('keeps a band named after one word', () => {
    expect(billed('McKinney’s Cotton Pickers')).toEqual(['McKinney’s Cotton Pickers']);
  });

  it('credits everyone billed with "with", "featuring" or a semicolon', () => {
    expect(billed('Ella Fitzgerald with Count Basie and His Orchestra')).toEqual(['Ella Fitzgerald', 'Count Basie']);
    expect(billed('Frank Sinatra featuring Quincy Jones')).toEqual(['Frank Sinatra', 'Quincy Jones']);
    expect(billed('Duke Ellington; Johnny Hodges')).toEqual(['Duke Ellington', 'Johnny Hodges']);
  });

  it('splits joint billings, sharing a surname where only a first name is given', () => {
    expect(billed('Clifford Brown–Max Roach Quintet')).toEqual(['Clifford Brown', 'Max Roach']);
    expect(billed('Ellis and Branford Marsalis')).toEqual(['Ellis Marsalis', 'Branford Marsalis']);
    expect(billed('Stan Getz / João Gilberto')).toEqual(['Stan Getz', 'João Gilberto']);
    expect(billed('Lambert, Hendricks & Ross')).toEqual(['Lambert, Hendricks & Ross']);
    expect(billed('Lambert, Hendricks & Ross with Count Basie')).toEqual(['Lambert, Hendricks & Ross', 'Count Basie']);
    // The two line-ups stay apart.
    expect(Object.keys(credited('Lambert, Hendricks & Ross', 'Lambert, Hendricks & Bavan'))).toEqual(['Lambert, Hendricks & Ross', 'Lambert, Hendricks & Bavan']);
  });

  it('leaves out accompaniment, aliases and parentheses', () => {
    expect(billed('Charlie Parker with Strings')).toEqual(['Charlie Parker']);
    expect(billed('Ben Selvin as the Broadway Nitelites')).toEqual(['Ben Selvin']);
    expect(billed('Artie Shaw and His Orchestra (Billie Holiday, vocal)')).toContain('Artie Shaw');
  });

  it('stops a name at a word that is only punctuation, and drops a trailing particle', () => {
    expect(billed('Benny Goodman “ Orchestra')).toEqual(['Benny Goodman']);
    expect(billed('Jan van')).toEqual(['Jan']);
  });

  it('skips a name with no letters it can match on', () => {
    expect(credited('Ω Ψ', 'Real Name')).toEqual({ 'Real Name': ['billed'] });
  });

  it('keeps particles inside a name but not at its end', () => {
    expect(billed('Agostinho dos Santos')).toEqual(['Agostinho dos Santos']);
    expect(billed('Benny Goodman jam session')).toEqual(['Benny Goodman']);
  });
});

describe('featured artists', () => {
  it('credits singers and players named in parentheses with a role', () => {
    expect(credited('Artie Shaw and His Orchestra (Billie Holiday, vocal)')).toEqual({ 'Artie Shaw': ['billed'], 'Billie Holiday': ['featured'] });
    expect(credited('Glenn Miller Orchestra (Toots Camarata conducting)')).toEqual({ 'Glenn Miller': ['billed'], 'Toots Camarata': ['featured'] });
  });

  it('credits the personnel list', () => {
    expect(credited(['Benny Goodman Trio', 'Teddy Wilson, piano; Gene Krupa, drums'])).toEqual({
      'Benny Goodman': ['billed'],
      'Teddy Wilson': ['featured'],
      'Gene Krupa': ['featured'],
    });
  });

  it('drops label notes and one-word names unless they are billed elsewhere', () => {
    expect(credited('Coleman Hawkins (Commodore)')).toEqual({ 'Coleman Hawkins': ['billed'] });
    expect(credited(['Someone Else', 'Prez, tenor'])).toEqual({ 'Someone Else': ['billed'] });
    // "Bird" is billed on another recording, so the personnel credit counts.
    expect(credited('Bird', ['Someone Else', 'Bird'])).toEqual({ Bird: ['billed', 'featured'], 'Someone Else': ['billed'] });
  });

  it('counts a billed artist once even when also listed in the personnel', () => {
    expect(credited(['Teddy Wilson', 'Teddy Wilson, piano'])).toEqual({ 'Teddy Wilson': ['billed'] });
  });
});

describe('buildArtists', () => {
  it('groups spellings under the most common one, and skips unplayable recordings', () => {
    const songs = catalog('Art Blakey’s Jazz Messengers', 'Art Blakey Quintet', 'ART BLAKEY', 'Nobody Here');
    songs[3].recordings[0].spotifyId = '';
    const artists = buildArtists(songs);
    expect(artists.map((a) => [a.key, a.credits.length])).toEqual([['art blakey', 3]]);
    expect(artists[0].name).toBe('Art Blakey');
  });

  it('breaks a tie between spellings alphabetically', () => {
    const artists = buildArtists(catalog('Dizzy Gillespie', 'DIZZY GILLESPIE'));
    expect(artists).toHaveLength(1);
    expect(artists[0].name).toBe('Dizzy Gillespie');
  });

  it('defaults to the whole catalog', () => {
    expect(buildArtists().map((a) => a.name)).toContain('Count Basie');
  });
});

describe('tally and search', () => {
  it('counts distinct songs and recordings', () => {
    const [a, b] = catalog('A One', 'B Two');
    const credits: Credit[] = [
      { song: a, recording: a.recordings[0], kind: 'billed' },
      { song: a, recording: a.recordings[0], kind: 'featured' },
      { song: b, recording: b.recordings[0], kind: 'billed' },
    ];
    expect(tally(credits)).toEqual({ songs: 2, recordings: 2 });
  });

  it('matches every query word as a word prefix', () => {
    expect(matchesQuery('Count Basie', '')).toBe(true);
    expect(matchesQuery('Count Basie', 'bas')).toBe(true);
    expect(matchesQuery('Count Basie', 'count bas')).toBe(true);
    expect(matchesQuery('Count Basie', 'asie')).toBe(false);
    expect(matchesQuery('Eugène Vées', 'vees')).toBe(true);
  });

  it('adds recordings whose credit text mentions the query, counting each recording once', () => {
    const artists = buildArtists();
    const basie = artists.find((a) => a.name === 'Count Basie')!;
    // Count Basie is billed on two recordings in the fixture.
    const ids = (cs: Credit[]) => cs.map((c) => c.recording.id).sort();
    expect(ids(matchedCredits('count basie', basie.credits, 'billed'))).toEqual(['alpha-basie', 'beta-ella']);
    // A name not recognised as an artist is still found in the text: "Joe Williams, vocal" in parentheses.
    expect(ids(matchedCredits('joe williams', [], 'billed'))).toEqual([]);
    expect(ids(matchedCredits('joe williams', [], 'all'))).toEqual(['beta-ella']);
    // Personnel is searched only with featured credits.
    expect(ids(matchedCredits('lester', [], 'billed'))).toEqual([]);
    expect(ids(matchedCredits('lester', [], 'all'))).toEqual(['alpha-basie']);
  });

  it('prefers the billed credit when a recording has both kinds', () => {
    const [s] = catalog('X Y');
    const r = s.recordings[0];
    const out = matchedCredits('zzz', [
      { song: s, recording: r, kind: 'featured' },
      { song: s, recording: r, kind: 'billed' },
    ], 'all');
    expect(out).toEqual([{ song: s, recording: r, kind: 'billed' }]);
    // In either order.
    expect(matchedCredits('zzz', [
      { song: s, recording: r, kind: 'billed' },
      { song: s, recording: r, kind: 'featured' },
    ], 'all')).toEqual([{ song: s, recording: r, kind: 'billed' }]);
  });
});
