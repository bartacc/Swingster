import { applyColors, esc, startPrototype } from './shared';

const bill = document.querySelector<HTMLElement>('#bill')!;
const band = document.querySelector<HTMLElement>('#band')!;
const notes = document.querySelector<HTMLElement>('#notes')!;

/** The bass drum head, with the band's name painted around the rim like a 1930s big band's. */
function drum(rimText: string, center: string): string {
  return `
    <div class="drum" id="drum">
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <defs><path id="rim" d="M 100,100 m -74,0 a 74,74 0 1,1 148,0 a 74,74 0 1,1 -148,0" /></defs>
        <circle cx="100" cy="100" r="98" fill="var(--c-accent2)" />
        <circle cx="100" cy="100" r="92" fill="var(--c-ink)" />
        <circle cx="100" cy="100" r="88" fill="none" stroke="var(--c-accent)" stroke-width="3" />
        ${Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return `<circle cx="${100 + Math.cos(a) * 95}" cy="${100 + Math.sin(a) * 95}" r="3" fill="var(--c-accent)" />`;
        }).join('')}
        <text font-family="Oswald, sans-serif" font-weight="700" font-size="${rimText.length > 34 ? 9 : 12}" letter-spacing="2" fill="var(--c-bg)">
          <textPath href="#rim" startOffset="50%" text-anchor="middle">${esc(rimText.toUpperCase())}</textPath>
        </text>
      </svg>
      <div class="cover">${center}</div>
    </div>`;
}

let stands = 'SWING';
function renderBand(rim: string, center: string) {
  const letters = [...stands];
  const half = Math.ceil(letters.length / 2);
  const stand = (l: string) => `<div class="stand"><div class="card">${esc(l)}</div><div class="pole"></div></div>`;
  band.innerHTML = letters.slice(0, half).map(stand).join('') + drum(rim, center) + letters.slice(half).map(stand).join('');
}

const game = startPrototype({
  render(g) {
    applyColors(g, { bg: '#1a0d10', ink: '#fff4e3', accent: '#e2b04a', accent2: '#c8322b' });
    const { song, recording: r, date, era } = g.track;
    if (g.revealed) {
      bill.innerHTML = `<p class="tonight">Now playing · ${esc(era.name)}</p><h1>${esc(song.title)}</h1>
        <p class="when">${esc(date)}${r.location ? ` · ${esc(r.location)}` : ''} · ${esc(r.genre)}</p>`;
      // The stands spell out the year it was cut, one digit per stand.
      stands = String(g.track.year);
      renderBand(r.performer, g.cover ? `<img src="${esc(g.cover)}" alt="" />` : '♪');
    } else {
      bill.innerHTML = `<p class="tonight">Tonight only</p><h1>Mystery Orchestra</h1>
        <p class="when">Who's on the bandstand? What's the tune?</p>`;
      stands = 'SWING';
      renderBand('★ Swingster ★ name that standard ★', '?');
    }
  },
});

// Notes fly out of the drum on every beat and every swung upbeat, coloured from the current palette.
const glyphs = ['♪', '♫', '♩', '♬'];
function spawn(strength: number) {
  if (document.hidden || notes.childElementCount > 40) return;
  const d = document.querySelector<HTMLElement>('#drum');
  if (!d) return;
  const box = d.getBoundingClientRect();
  const n = document.createElement('span');
  n.className = 'note';
  n.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
  const s = document.documentElement.style;
  n.style.color = s.getPropertyValue(Math.random() < 0.5 ? '--c-accent' : '--c-ink');
  n.style.left = `${box.left + box.width * (0.2 + Math.random() * 0.6)}px`;
  n.style.top = `${box.top + box.height * 0.3}px`;
  n.style.fontSize = `${18 + strength * 22}px`;
  n.style.setProperty('--dx', `${(Math.random() - 0.5) * 50}vw`);
  n.style.setProperty('--rot', `${(Math.random() - 0.5) * 120}deg`);
  n.addEventListener('animationend', () => n.remove());
  notes.appendChild(n);
}
game.clock.onBeat((beat) => {
  spawn(beat % 2 === 1 ? 1 : 0.5); // bigger on 2 and 4
  // Swung upbeat: two thirds of the way through the beat.
  setTimeout(() => game.clock.playing && spawn(0.3), (60_000 / game.clock.bpm) * (2 / 3));
});
