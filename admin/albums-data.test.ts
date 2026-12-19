import { describe, expect, it } from 'vitest';
import type { Recording, Song } from '../src/catalog.ts';
import { buildAlbums, parseRelease } from './albums-data.ts';

describe('parseRelease', () => {
  it.each([
    ['Concert by the Sea (Columbia, 1956)', 'Concert by the Sea', 1956],
    ['Columbia (Concert by the Sea, 1956)', 'Concert by the Sea', 1956],
    ['Twelve Nights in Hollywood', 'Twelve Nights in Hollywood', undefined],
    ['Live at the Uptown Swingout, 2019', 'Live at the Uptown Swingout', 2019],
    ['CTI 6039, Skylark (1974)', 'Skylark', 1974],
    ['Verve, Alone (1970)', 'Alone', 1970],
    ['Prestige PRLP 7191 The Tenor Scene / The Midnight Show', 'The Tenor Scene / The Midnight Show', undefined],
    ['United Artists UAL-3232 / UAS-6232, Big Time Guitar With Organ And Rhythm, 1962', 'Big Time Guitar With Organ And Rhythm', 1962],
    ['Verve (LP: Ella Fitzgerald Sings the Rodgers and Hart Song Book)', 'Ella Fitzgerald Sings the Rodgers and Hart Song Book', undefined],
    ['At the Blue Note: The Complete Recordings (disc 4: Saturday, June 4th 1994, 2nd Set) (1994)', 'At the Blue Note: The Complete Recordings', 1994],
    ['Doing the Dixie Twist (Tru-Sound TRU 15009, 1962)', 'Doing the Dixie Twist', 1962],
    ['Jubilee 5074 (Shrimp Boats / Trust in Me), February 1952', 'Shrimp Boats / Trust in Me', 1952],
    ['Kapp single (1964-01); Hello, Dolly! (Kapp, 1964)', 'Hello, Dolly!', 1964],
    ['French Vogue/Decca sessions, issued on Jazz in Paris (Gitanes, 2002)', 'Jazz in Paris', 2002],
    ['Berlin 1980 (1996)', 'Berlin 1980', 1996],
    ['“Lover Come Back”', 'Lover Come Back', undefined],
  ])('%s → %s', (raw, title, year) => {
    expect(parseRelease(raw)).toEqual({ title, year });
  });

  it.each(['Victor 123', 'Victor 26304 (78)', 'Victor 78 rpm, 1939', 'Blue Note BLP 1528', 'Prestige PRLP 7137, 1958', 'Columbia (LP, 1958)', 'Okeh (78, July 1941)', 'Capitol ET B-157 (transcription), 1946', 'Argo (live at the Pershing Lounge)', 'Liberty F-55217 (single), Nov 1959', 'LP, 1955', 'Verve, LP'])(
    '%s names no album',
    (raw) => {
      expect(parseRelease(raw).title).toBeNull();
    },
  );
});

const song = (id: string): Song => ({ id, rank: 1, title: id, year: 1950, music: [], lyrics: [], firstRecording: null, facts: [], sources: [], recordings: [] });
const item = (id: string, performer: string, recorded: string, originalRelease?: string, location?: string) => ({
  song: song(id),
  recording: { id, spotifyId: id, performer, recorded, originalRelease, location, genre: 'Swing', style: '', danceable: true, christmas: false, sources: [] } as Recording,
});

describe('buildAlbums', () => {
  it('groups recordings by album title, keeping same-titled albums by other artists apart', () => {
    const { albums, noTitle, noRelease } = buildAlbums([
      item('a', 'Ella Fitzgerald', '1961-05-11', 'Twelve Nights in Hollywood (2009)', 'The Crescendo'),
      item('b', 'Ella Fitzgerald and Her Quartet', '1961-05-12', 'Twelve Nights in Hollywood', 'The Crescendo'),
      item('c', 'Diana Krall', '2001-11', 'Live in Paris (2002)'),
      item('d', 'The Stan Getz Quartet', '1982', 'Live In Paris (1996)'),
      item('e', 'Count Basie and His Orchestra', '1937', 'Decca 1363 (78)'),
      item('f', 'Count Basie and His Orchestra', '1938'),
      // Same year: one album, though no artist is shared.
      item('g', 'Billie Holiday', '1957-07-06', 'Ella Fitzgerald and Billie Holiday at Newport (Verve, 1958)'),
      item('h', 'Carmen McRae', '1957-07-06', 'Ella Fitzgerald and Billie Holiday at Newport (1958)'),
    ]);
    expect(noTitle).toBe(1);
    expect(noRelease).toBe(1);
    const byTitle = albums.map((a) => [a.title, a.artists, a.items.map((i) => i.recording.id)]);
    expect(byTitle).toEqual([
      ['Twelve Nights in Hollywood', ['Ella Fitzgerald'], ['a', 'b']],
      ['Live in Paris', ['Diana Krall'], ['c']],
      ['Live In Paris', ['Stan Getz'], ['d']],
      ['Ella Fitzgerald and Billie Holiday at Newport', ['Billie Holiday', 'Carmen McRae'], ['g', 'h']],
    ]);
    const twelve = albums[0];
    expect(twelve).toMatchObject({ songs: 2, first: '1961-05-11', last: '1961-05-12', locations: ['The Crescendo'] });
    expect(twelve.releases).toEqual(['Twelve Nights in Hollywood', 'Twelve Nights in Hollywood (2009)']);
    expect(new Set(albums.map((a) => a.key)).size).toBe(albums.length);
  });
});
