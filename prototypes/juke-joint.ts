import { applyColors, esc, startPrototype } from './shared';

// Bulbs around the marquee's edge.
const marquee = document.querySelector<HTMLElement>('#marquee')!;
const placeBulbs = () => {
  marquee.querySelectorAll('.bulb').forEach((b) => b.remove());
  const { width: w, height: h } = marquee.getBoundingClientRect();
  const gap = 26;
  const pts: [number, number][] = [];
  const inset = 14;
  for (let x = inset; x <= w - inset; x += gap) pts.push([x, inset]);
  for (let y = inset + gap; y <= h - inset; y += gap) pts.push([w - inset, y]);
  for (let x = w - inset - gap; x >= inset; x -= gap) pts.push([x, h - inset]);
  for (let y = h - inset - gap; y > inset; y -= gap) pts.push([inset, y]);
  const frag = document.createDocumentFragment();
  for (const [x, y] of pts) {
    const b = document.createElement('i');
    b.className = 'bulb';
    b.style.left = `${x}px`;
    b.style.top = `${y}px`;
    frag.appendChild(b);
  }
  marquee.prepend(frag);
};
new ResizeObserver(placeBulbs).observe(marquee);

let wasRevealed: boolean | null = null;
const game = startPrototype({
  render(g) {
    applyColors(g, { bg: '#120d14', ink: '#ffe9f4', accent: '#ff3fa4', accent2: '#33e0ff' });
    document.documentElement.style.setProperty('--spin', g.clock.playing ? 'running' : 'paused');
    const { song, recording: r, date, era } = g.track;
    const bill = document.querySelector<HTMLElement>('#bill')!;
    bill.innerHTML = g.revealed
      ? `<p class="tonight">Tonight · ${esc(era.name)}</p>
         <h2 class="title">${esc(song.title)}</h2>
         <p class="performer">${esc(r.performer)}</p>
         <p class="meta">${esc(date)}${r.location ? ` · ${esc(r.location)}` : ''} · ${esc(r.genre)}</p>
         ${g.palette ? `<div class="tubes">${g.palette.swatches.map((c) => `<i style="background:${c};color:${c}"></i>`).join('')}</div>` : ''}`
      : `<p class="tonight">Tonight · Mystery guest</p>
         <p class="mystery-q">?</p>
         <p class="meta">Who's on the bandstand?</p>`;
    if (wasRevealed !== null && wasRevealed !== g.revealed) {
      bill.classList.remove('reveal-in');
      void bill.offsetWidth;
      bill.classList.add('reveal-in');
    }
    wasRevealed = g.revealed;
    document.querySelector('#label')!.innerHTML = g.revealed && g.cover ? `<img src="${esc(g.cover)}" alt="" />` : '?';
  },
});

game.clock.onBeat((n) => (marquee.dataset.chase = String(n % 3)));
const bar = document.querySelector<HTMLElement>('#bar')!;
setInterval(() => (bar.style.width = `${(game.clock.position / game.clock.duration) * 100}%`), 250);
