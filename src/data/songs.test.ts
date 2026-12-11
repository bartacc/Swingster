// Checks on the real catalog: every research batch must keep the shape the game relies on (unique ids,
// known genres, dates it can read, at most one first recording per tune), so a bad merge fails here instead
// of on the player's screen.

import { describe, expect, it } from 'vitest';
import { GENRES, isPlayable, recordingYear, songs } from '../catalog';

const DATE = /^\d{4}(?:-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12]\d|3[01]))?)?$/;
const recordings = songs.flatMap((song) => song.recordings.map((recording) => ({ song, recording })));

const duplicates = (values: (string | number)[]) => values.filter((v, i) => values.indexOf(v) !== i);

describe('catalog data', () => {
  it('has songs, sorted by rank', () => {
    expect(songs.length).toBeGreaterThan(0);
    const ranks = songs.map((s) => s.rank);
    expect(ranks).toEqual([...ranks].sort((a, b) => a - b));
  });

  it('has unique song ids and ranks', () => {
    expect(duplicates(songs.map((s) => s.id))).toEqual([]);
    expect(duplicates(songs.map((s) => s.rank))).toEqual([]);
  });

  it('has unique recording ids across the whole catalog', () => {
    expect(duplicates(recordings.map(({ recording }) => recording.id))).toEqual([]);
  });

  it('gives every song a title, a whole-number year (or none) and https links', () => {
    const bad = songs.filter(
      (s) =>
        !s.title.trim() ||
        (s.year !== null && !Number.isInteger(s.year)) ||
        (s.jazzStandardsUrl !== undefined && !/^https:\/\//.test(s.jazzStandardsUrl)) ||
        s.sources.some((src) => !/^https?:\/\//.test(src.url)),
    );
    expect(bad.map((s) => s.id)).toEqual([]);
  });

  it('dates every first recording in a format the game can read', () => {
    const bad = songs.filter((s) => s.firstRecording && (!DATE.test(s.firstRecording.recorded) || !s.firstRecording.performer.trim()));
    expect(bad.map((s) => s.id)).toEqual([]);
  });

  it('uses only known genres', () => {
    const bad = recordings.filter(({ recording }) => !(GENRES as readonly string[]).includes(recording.genre));
    expect(bad.map(({ recording }) => `${recording.id}: ${recording.genre}`)).toEqual([]);
  });

  it('dates every recording as YYYY, YYYY-MM or YYYY-MM-DD, in a plausible year', () => {
    const bad = recordings.filter(({ recording: r }) => !DATE.test(r.recorded) || recordingYear(r) < 1890 || recordingYear(r) > 2030);
    expect(bad.map(({ recording }) => `${recording.id}: ${recording.recorded}`)).toEqual([]);
  });

  it('gives every recording a performer and web links as sources', () => {
    const bad = recordings.filter(({ recording: r }) => !r.performer.trim() || r.sources.some((u) => !/^https?:\/\//.test(u)));
    expect(bad.map(({ recording }) => recording.id)).toEqual([]);
  });

  it('uses well-formed Spotify track ids', () => {
    const bad = recordings.filter(({ recording: r }) => isPlayable(r) && !/^[0-9A-Za-z]{22}$/.test(r.spotifyId));
    expect(bad.map(({ recording }) => `${recording.id}: ${recording.spotifyId}`)).toEqual([]);
  });

  it('marks at most one first recording per tune, and only when the tune has a dated first recording', () => {
    const bad = songs.filter((s) => {
      const firsts = s.recordings.filter((r) => r.isFirstRecording);
      return firsts.length > 1 || (firsts.length === 1 && !s.firstRecording);
    });
    expect(bad.map((s) => s.id)).toEqual([]);
  });
});
