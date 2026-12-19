// A small catalog for tests, so they don't depend on the real one (which grows with every research batch).
// Tests swap it in with:
//   vi.mock('<path to>/src/data/songs.ts', async () => ({ songs: (await import('<path to>/src/test/fixtures.ts')).fixtureSongs() }));

import type { Recording, Song } from '../catalog.ts';

const rec = (r: Partial<Recording> & Pick<Recording, 'id' | 'performer' | 'recorded' | 'genre'>): Recording => ({
  spotifyId: `sp-${r.id}`,
  style: r.genre,
  danceable: true,
  christmas: false,
  sources: ['https://www.jazzstandards.com/x.htm'],
  ...r,
});

/** A fresh copy each call, so a test that changes a song can't leak into another. */
export function fixtureSongs(): Song[] {
  return [
    {
      id: 'alpha',
      rank: 1,
      title: 'Alpha Stomp',
      year: 1930,
      music: ['Ann Writer', 'Bob Writer'],
      lyrics: ['Lyn Lyricist'],
      origin: 'Written for a revue.',
      jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-0/alphastomp.htm',
      firstRecording: { performer: 'Count Basie and His Orchestra', recorded: '1930-05-01', certainty: 'documented', note: 'Victor session.' },
      facts: ['It was a hit.'],
      sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-0/alphastomp.htm' }],
      recordings: [
        rec({
          id: 'alpha-basie',
          performer: 'Count Basie and His Orchestra',
          personnel: 'Lester Young, tenor saxophone; Jo Jones, drums',
          recorded: '1930-05-01',
          location: 'New York',
          originalRelease: 'Victor 123',
          genre: 'Swing',
          isFirstRecording: true,
          note: 'The original.',
          sources: ['https://en.wikipedia.org/wiki/Alpha', 'https://adp.library.ucsb.edu/x', 'https://www.classicjazzstandards.com/y', 'https://example.org/z'],
        }),
        rec({ id: 'alpha-blakey', performer: 'Art Blakey’s Jazz Messengers', recorded: '1958-10-30', genre: 'Hard bop', style: 'Hard bop (live)', live: true }),
        rec({ id: 'alpha-unmatched', performer: 'Nobody Found', recorded: '1962', genre: 'Cool jazz', spotifyId: '' }),
      ],
    },
    {
      id: 'beta',
      rank: 2,
      title: 'Beta Blues With A Rather Long Title',
      year: null,
      music: ['Trad.'],
      lyrics: [],
      firstRecording: null,
      facts: [],
      sources: [{ label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Beta' }],
      recordings: [
        rec({
          id: 'beta-ella',
          performer: 'Ella Fitzgerald with Count Basie and His Orchestra (Joe Williams, vocal)',
          personnel: 'Hank Jones, George Mraz',
          recorded: '1945-07',
          genre: 'Bebop',
          danceable: false,
          dateIsRelease: true,
        }),
        rec({ id: 'beta-goodman', performer: 'Benny Goodman Trio', personnel: 'Teddy Wilson, piano; Gene Krupa, drums', recorded: '1936', genre: 'Swing', christmas: true }),
      ],
    },
    {
      id: 'gamma',
      rank: 1001,
      title: 'Gamma Shuffle',
      year: 1925,
      music: ['Cee Composer'],
      lyrics: [],
      firstRecording: { performer: 'Papa Charlie Jackson', recorded: '1925-05', certainty: 'earliest-known' },
      facts: [],
      sources: [],
      recordings: [rec({ id: 'gamma-oliver', performer: 'King Oliver', recorded: '1926-01-02', genre: 'Early jazz' })],
    },
    {
      id: 'delta',
      rank: 3,
      title: 'Delta Waltz',
      year: 1940,
      music: ['Dee Composer'],
      lyrics: [],
      firstRecording: { performer: 'Someone', recorded: '1940', certainty: 'documented' },
      facts: [],
      sources: [],
      recordings: [rec({ id: 'delta-unmatched', performer: 'Someone', recorded: '1940', genre: 'Swing', spotifyId: '' })],
    },
  ];
}
