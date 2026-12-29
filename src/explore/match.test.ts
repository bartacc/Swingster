import { describe, expect, it } from 'vitest';
import albumsJson from '../data/albums.json';
import tagsText from '../data/album-tags.txt?raw';
import pendingText from '../data/album-pending.txt?raw';
import linksJson from '../data/album-links.json';
import { isPlayable, songs } from '../catalog';
import { buildAlbums } from '../../admin/albums-data';
import { parseTags, toExploreAlbums, type Links } from '../../scripts/album-tags';
import { QUESTIONS, fit, spotifyUrl, suggest, type Answers, type ExploreAlbum } from './match';

const albums = albumsJson as unknown as ExploreAlbum[];
const album = (id: string, o: Partial<ExploreAlbum> = {}): ExploreAlbum => ({
  id, title: id, artist: 'A', years: '1958', genre: 'Swing', tunes: ['T'], spotifyTrackId: `t-${id}`,
  moods: ['happy'], occasions: ['listening'], vocals: 'instrumental', sound: ['swing'], ...o,
});
const want: Answers = { mood: 'happy', occasion: 'listening', vocals: 'either', sound: 'swing' };

describe('fit', () => {
  it('names the answers an album misses', () => {
    expect(fit(album('a'), want)!.misses).toEqual([]);
    expect(fit(album('a'), { ...want, mood: 'blue', sound: 'modern' })!.misses).toEqual(['mood', 'sound']);
    expect(fit(album('a', { sound: ['modern'] }), { ...want, sound: 'surprise' })!.misses).toEqual([]);
  });

  it('treats a singer or instruments only as strict, and lets mixed albums count as sung', () => {
    expect(fit(album('a', { vocals: 'vocal' }), { ...want, vocals: 'instrumental' })).toBeNull();
    expect(fit(album('a', { vocals: 'mixed' }), { ...want, vocals: 'instrumental' })).toBeNull();
    expect(fit(album('a'), { ...want, vocals: 'vocal' })).toBeNull();
    expect(fit(album('a', { vocals: 'mixed' }), { ...want, vocals: 'vocal' })).not.toBeNull();
  });
});

describe('suggest', () => {
  it('goes through the best matches, then the next best, never repeating one', () => {
    const list = [album('blue', { moods: ['blue'] }), album('modern', { sound: ['modern'] }), album('perfect')];
    const shown = new Set<string>();
    const order: (string | undefined)[] = [];
    for (let i = 0; i < 4; i++) {
      const m = suggest(list, want, shown);
      order.push(m?.album.id);
      if (m) shown.add(m.album.id);
    }
    expect(order).toEqual(['perfect', 'modern', 'blue', undefined]);
  });

  it('picks at random among equals', () => {
    const list = [album('a'), album('b')];
    expect(suggest(list, want, new Set(), () => 0)!.album.id).toBe('a');
    expect(suggest(list, want, new Set(), () => 0.99)!.album.id).toBe('b');
  });
});

it('links to the album', () => {
  expect(spotifyUrl({ ...album('a'), spotifyAlbumId: 'x' })).toBe('https://open.spotify.com/album/x');
});

describe('albums.json', () => {
  const tags = parseTags(tagsText);
  const built = toExploreAlbums(
    buildAlbums(
      songs.flatMap((song) => song.recordings.filter(isPlayable).map((recording) => ({ song, recording }))),
      new Map([...tags].map(([id, t]) => [id, t.title])),
    ).albums,
    tags,
    linksJson as Links,
  );

  it('has an albumId on every recording, or lists it as waiting for one (npm run albums:assign updates the list)', () => {
    const without = songs.flatMap((s) => s.recordings).filter((r) => isPlayable(r) && !r.albumId);
    expect(without.map((r) => r.id)).toEqual(pendingText.split('\n').filter(Boolean));
  });

  it('has an album for every albumId, and a recording for every album', () => {
    expect(built.problems).toEqual([]);
  });

  it('is up to date with the catalog, tags and links (run npm run albums:build)', () => {
    expect(albums).toEqual(built.albums);
    expect(new Set(albums.map((a) => a.id)).size).toBe(albums.length);
  });

  it('has enough albums for every combination of answers', () => {
    const values = <K extends keyof Answers>(key: K) => QUESTIONS.find((q) => q.key === key)!.options.map((o) => o.value) as Answers[K][];
    let combinations = 0;
    const fewPerfect: string[] = [];
    const fewClose: string[] = [];
    for (const mood of values('mood'))
      for (const occasion of values('occasion'))
        for (const vocals of values('vocals'))
          for (const sound of values('sound')) {
            combinations++;
            const misses = albums.flatMap((a) => fit(a, { mood, occasion, vocals, sound }) ?? []).map((m) => m.misses);
            const name = `${mood}/${occasion}/${vocals}/${sound}`;
            if (misses.filter((m) => m.length === 0).length < 3) fewPerfect.push(name);
            // In the right mood, and missing one other answer at most.
            if (misses.filter((m) => m.length <= 1 && !m.includes('mood')).length < 10) fewClose.push(name);
          }
    expect(fewClose).toEqual([]);
    // A few combinations are just rare (adventurous late-night swing singers); the page then says it's the closest match.
    expect(fewPerfect.length).toBeLessThan(combinations * 0.05);
  });
});
