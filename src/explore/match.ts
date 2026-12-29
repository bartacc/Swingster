// The explore page's questions, and how answers are matched to albums. src/data/albums.json has the albums.

export type Mood = 'happy' | 'mellow' | 'romantic' | 'blue' | 'adventurous';
export type Occasion = 'listening' | 'background' | 'dancing' | 'late-night';
export type Vocals = 'vocal' | 'instrumental' | 'mixed';
export type Sound = 'swing' | 'classic' | 'groovy' | 'modern';

export interface ExploreAlbum {
  id: string;
  title: string;
  artist: string;
  /** When its recordings in the catalog were made: "1958" or "1961–1962". */
  years: string;
  /** True when `years` is the release date, because no session date is known. */
  released?: true;
  genre: string;
  live?: true;
  /** A later collection of recordings, not an album of its time. */
  compilation?: true;
  /** Up to four of its tunes that are in the game. */
  tunes: string[];
  /** One of its tracks, used to look up the album (scripts/album-links.mjs). */
  spotifyTrackId: string;
  /** Its page on Spotify. The page suggests only albums that have one. */
  spotifyAlbumId?: string;
  /** Set when Spotify only has these recordings on a reissue or compilation: that one's title. */
  spotifyTitle?: string;
  moods: Mood[];
  occasions: Occasion[];
  vocals: Vocals;
  sound: Sound[];
}

export type LinkedAlbum = ExploreAlbum & { spotifyAlbumId: string };

export interface Answers {
  mood: Mood;
  occasion: Occasion;
  vocals: 'vocal' | 'instrumental' | 'either';
  sound: Sound | 'surprise';
}

export interface Question<K extends keyof Answers = keyof Answers> {
  key: K;
  text: string;
  options: { value: Answers[K]; label: string; hint?: string }[];
}

const question = <K extends keyof Answers>(q: Question<K>) => q as unknown as Question;

export const QUESTIONS: Question[] = [
  question({
    key: 'mood',
    text: 'How are you feeling?',
    options: [
      { value: 'happy', label: 'Happy' },
      { value: 'mellow', label: 'Mellow' },
      { value: 'romantic', label: 'Romantic' },
      { value: 'blue', label: 'Blue' },
      { value: 'adventurous', label: 'Adventurous' },
    ],
  }),
  question({
    key: 'occasion',
    text: 'What’s the plan?',
    options: [
      { value: 'listening', label: 'Just listening' },
      { value: 'background', label: 'Background', hint: 'for dinner or work' },
      { value: 'dancing', label: 'Dancing' },
      { value: 'late-night', label: 'Late at night' },
    ],
  }),
  question({
    key: 'vocals',
    text: 'Voice or instruments?',
    options: [
      { value: 'vocal', label: 'A singer' },
      { value: 'instrumental', label: 'Instruments only' },
      { value: 'either', label: 'Either' },
    ],
  }),
  question({
    key: 'sound',
    text: 'What kind of sound?',
    options: [
      { value: 'swing', label: 'Vintage swing' },
      { value: 'classic', label: 'Classic 50s–60s' },
      { value: 'groovy', label: 'Groovy and bluesy' },
      { value: 'modern', label: 'Modern' },
      { value: 'surprise', label: 'Surprise me' },
    ],
  }),
];

/** Mood counts most: it's the question the page is about. */
const POINTS = { mood: 3, occasion: 2, sound: 2 };

export interface Match<A extends ExploreAlbum = ExploreAlbum> {
  album: A;
  /** The answers this album doesn't fit; empty for a perfect match. */
  misses: ('mood' | 'occasion' | 'sound')[];
}

/** How an album fits the answers, or null when it's ruled out: a singer or instruments only is a strict choice. */
export function fit<A extends ExploreAlbum>(album: A, a: Answers): Match<A> | null {
  if (a.vocals === 'instrumental' && album.vocals !== 'instrumental') return null;
  if (a.vocals === 'vocal' && album.vocals === 'instrumental') return null;
  const misses: Match['misses'] = [];
  if (!album.moods.includes(a.mood)) misses.push('mood');
  if (!album.occasions.includes(a.occasion)) misses.push('occasion');
  if (a.sound !== 'surprise' && !album.sound.includes(a.sound)) misses.push('sound');
  return { album, misses };
}

/**
 * A random album among those that fit the answers best and aren't in `shown`. Once the best are used up, the
 * next best follow. null when every album the singer/instruments answer allows has been shown.
 */
export function suggest<A extends ExploreAlbum>(albums: A[], a: Answers, shown: ReadonlySet<string>, random: () => number = Math.random): Match<A> | null {
  let best: Match<A>[] = [];
  let lowest = Infinity;
  for (const album of albums) {
    if (shown.has(album.id)) continue;
    const m = fit(album, a);
    if (!m) continue;
    const cost = m.misses.reduce((sum, k) => sum + POINTS[k], 0);
    if (cost < lowest) {
      lowest = cost;
      best = [];
    }
    if (cost === lowest) best.push(m);
  }
  return best.length ? best[Math.floor(random() * best.length)] : null;
}

export const spotifyUrl = (album: LinkedAlbum) => `https://open.spotify.com/album/${album.spotifyAlbumId}`;
