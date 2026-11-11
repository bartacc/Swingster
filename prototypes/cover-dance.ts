import { applyColors, esc, loadImage, startPrototype, type Game } from './shared';

// A kaleidoscope drawn from a source tile. Before Reveal the tile is a generated pattern of notes and
// stripes in neutral colours (nothing from the recording). After Reveal it's the album cover itself.

const canvas = document.querySelector<HTMLCanvasElement>('#k')!;
const ctx = canvas.getContext('2d')!;
const hub = document.querySelector<HTMLElement>('#hub')!;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

function mysteryTile(colors: string[]): HTMLCanvasElement {
  const t = document.createElement('canvas');
  t.width = t.height = 300;
  const c = t.getContext('2d')!;
  c.fillStyle = colors[0];
  c.fillRect(0, 0, 300, 300);
  for (let i = 0; i < 14; i++) {
    c.fillStyle = colors[1 + (i % (colors.length - 1))];
    c.globalAlpha = 0.85;
    c.save();
    c.translate(Math.random() * 300, Math.random() * 300);
    c.rotate(Math.random() * Math.PI);
    if (i % 3 === 0) c.fillRect(-150, -8, 300, 16);
    else {
      c.font = `${40 + Math.random() * 80}px serif`;
      c.fillText(['♪', '♫', '♩', '♬', '?'][i % 5], 0, 0);
    }
    c.restore();
  }
  return t;
}

let source: CanvasImageSource = mysteryTile(['#141428', '#7c5cff', '#00e0b0', '#ff4f8b', '#ffd23f']);
let coverImg: HTMLImageElement | null = null;
let lastKey = '';

function resize() {
  const dpr = Math.min(2, devicePixelRatio);
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
}
addEventListener('resize', resize);
resize();

function read(name: string): number {
  return Number(document.documentElement.style.getPropertyValue(name)) || 0;
}

let angle = 0;
let last = performance.now();
function draw(game: Game, now: number) {
  const dt = (now - last) / 1000;
  last = now;
  const energy = read('--energy');
  const pulse = read('--pulse');
  const back = read('--back');
  // Spin one segment per bar, so faster tunes spin faster; the backbeat kicks it forward.
  if (!reduced) angle += dt * energy * (game.clock.bpm / 60 / 4) * ((Math.PI * 2) / 12) * 2 + back * 0.01;
  const w = canvas.width, h = canvas.height;
  const R = Math.hypot(w, h) / 2;
  const segs = 12;
  const wedge = (Math.PI * 2) / segs;
  const zoom = 1 + pulse * 0.08;
  const srcW = (source as HTMLImageElement).width || 300;
  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.rotate(angle);
  for (let i = 0; i < segs; i++) {
    ctx.save();
    ctx.rotate(i * wedge);
    if (i % 2) ctx.scale(1, -1); // mirror every other wedge
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, R, -wedge / 2 - 0.01, wedge / 2 + 0.01);
    ctx.closePath();
    ctx.clip();
    // Slide the source under the wedge, swaying with the music, so the pattern keeps changing.
    const s = (R / srcW) * 1.1 * zoom;
    ctx.scale(s, s);
    ctx.rotate(read('--sway') * 0.15);
    ctx.drawImage(source, -srcW * 0.15 + Math.sin(now / 3000) * srcW * 0.1, -srcW * 0.5);
    ctx.restore();
  }
  ctx.restore();
  requestAnimationFrame((t) => draw(game, t));
}

const game = startPrototype({
  render(g) {
    applyColors(g, { bg: '#0b0b12', ink: '#ffffff', accent: '#7c5cff', accent2: '#00e0b0' });
    document.documentElement.style.setProperty('--spin', g.clock.playing ? 'running' : 'paused');
    const key = g.revealed ? `cover|${g.cover}` : 'mystery';
    if (key !== lastKey) {
      lastKey = key;
      if (g.revealed && g.cover) {
        const url = g.cover;
        (coverImg ? Promise.resolve(coverImg) : loadImage(url)).then((img) => {
          coverImg = img;
          if (g.revealed) source = img;
        });
      } else {
        source = mysteryTile(['#141428', '#7c5cff', '#00e0b0', '#ff4f8b', '#ffd23f']);
      }
    }
    const { song, recording: r, date } = g.track;
    hub.innerHTML = g.revealed
      ? `<div class="disc"><div class="label">${g.cover ? `<img src="${esc(g.cover)}" alt="" />` : '♪'}</div></div>
         <h1 class="title">${esc(song.title)}</h1>
         <p class="who">${esc(r.performer)}</p>
         <p class="when">${esc(date)} · ${esc(r.genre)}</p>`
      : `<div class="disc"><div class="label">?</div></div>
         <h1 class="title">Swingster</h1>
         <p class="who">What are we listening to?</p>`;
  },
});
requestAnimationFrame((t) => draw(game, t));
