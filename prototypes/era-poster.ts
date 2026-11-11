import { applyColors, contrast, esc, startPrototype } from './shared';

const sheet = document.querySelector<HTMLElement>('#sheet')!;
const disc = (label: string) => `<div class="disc"><div class="vinyl"><div class="label">${label}</div></div></div>`;
// Words as spans so the swing-era costume can bounce them alternately.
const words = (s: string) => s.split(/\s+/).map((w) => `<span>${esc(w)}</span>`).join(' ');

startPrototype({
  render(g) {
    // The era owns the paper (bg/ink); after Reveal the cover supplies the inks, unless it's black and white.
    const c = applyColors(g, { bg: '#d9c9a8', ink: '#2b2118', accent: '#8a6a3c', accent2: '#5b4a33' });
    if (g.revealed && g.palette && !g.palette.mono) {
      const e = g.track.era.colors;
      const s = document.documentElement.style;
      s.setProperty('--c-bg', e.bg);
      s.setProperty('--c-ink', e.ink);
      // Keep a cover ink only if it still reads on the era's paper.
      s.setProperty('--c-accent', contrast(c.accent, e.bg) >= 2.5 ? c.accent : e.accent);
      s.setProperty('--c-accent2', contrast(c.accent2, e.bg) >= 2.5 ? c.accent2 : e.accent2);
    } else if (g.revealed) applyColors({ ...g, palette: null }, c);
    sheet.classList.toggle('long', (g.revealed ? g.track.song.title : '').length > 16);
    document.documentElement.style.setProperty('--spin', g.clock.playing ? 'running' : 'paused');
    const { song, recording: r, era, date } = g.track;
    if (!g.revealed) {
      sheet.innerHTML = `
        <div class="sleeve-wrap">${disc('?')}<div class="sleeve"></div></div>
        <span class="stamp">Unmarked pressing</span>
        <h1 class="title">Name that standard.</h1>
        <p class="meta">Listen. Guess. Then tear the sleeve.</p>`;
      return;
    }
    const label = g.cover ? `<img src="${esc(g.cover)}" alt="" />` : '♪';
    sheet.innerHTML = `
      ${g.cover ? `<div class="cover"><img src="${esc(g.cover)}" alt="" crossorigin="anonymous" /></div>` : ''}
      <p class="eyebrow">${esc(era.name)} · ${esc(r.genre)}</p>
      <div class="rule"></div>
      <h1 class="title">${words(song.title)}</h1>
      <p class="performer">${esc(r.performer)}</p>
      <p class="meta">Recorded ${esc(date)}${r.location ? `, ${esc(r.location)}` : ''}${r.personnel ? `<br />${esc(r.personnel)}` : ''}</p>
      ${disc(label)}`;
  },
});
