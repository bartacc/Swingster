import { recordingYear, type Recording, type Song } from '../src/catalog.ts';
import type { Credit } from './credits.ts';
import { esc } from './format.ts';

/** Songs of a set of credits, by catalog rank, with every matching recording under each. */
export function songList(credits: Credit[]): string {
  const bySong = new Map<string, { song: Song; recs: { recording: Recording; kind: Credit['kind'] }[] }>();
  for (const c of credits) {
    const e = bySong.get(c.song.id) ?? { song: c.song, recs: [] };
    if (!e.recs.some((r) => r.recording.id === c.recording.id)) e.recs.push({ recording: c.recording, kind: c.kind });
    bySong.set(c.song.id, e);
  }
  return `<ol class="songs">${[...bySong.values()]
    .sort((a, b) => a.song.rank - b.song.rank)
    .map(
      ({ song, recs }) => `
      <li>
        <div class="song"><span class="rank">#${song.rank}</span> ${song.jazzStandardsUrl ? `<a href="${esc(song.jazzStandardsUrl)}" target="_blank" rel="noreferrer">${esc(song.title)}</a>` : esc(song.title)}</div>
        <ul>${recs
          .sort((a, b) => a.recording.recorded.localeCompare(b.recording.recorded))
          .map(
            ({ recording: r, kind }) => `
          <li>
            <span>${esc(r.performer)}${r.personnel && kind === 'featured' ? ` <span class="muted">(${esc(r.personnel)})</span>` : ''}</span>
            <span class="meta">${recordingYear(r)} · ${esc(r.genre)}${kind === 'featured' ? ' · <em>featured</em>' : ''}
              · <a href="https://open.spotify.com/track/${esc(r.spotifyId)}" target="_blank" rel="noreferrer">Spotify</a></span>
          </li>`,
          )
          .join('')}</ul>
      </li>`,
    )
    .join('')}</ol>`;
}
