// Full-colour instrument pictures for the band list in "More about the tune & band".
//
// Every picture is public domain or CC0, so no attribution is required; sources are listed anyway in
// src/assets/instruments/SOURCES.md. They were trimmed and resized to 144×144 WebP (a few KB each).

import banjo from './assets/instruments/banjo.webp';
import bass from './assets/instruments/bass.webp';
import baton from './assets/instruments/baton.webp';
import clarinet from './assets/instruments/clarinet.webp';
import drums from './assets/instruments/drums.webp';
import flute from './assets/instruments/flute.webp';
import guitar from './assets/instruments/guitar.webp';
import harmonica from './assets/instruments/harmonica.webp';
import mic from './assets/instruments/mic.webp';
import piano from './assets/instruments/piano.webp';
import sax from './assets/instruments/sax.webp';
import trombone from './assets/instruments/trombone.webp';
import trumpet from './assets/instruments/trumpet.webp';
import vibes from './assets/instruments/vibes.webp';
import violin from './assets/instruments/violin.webp';

const PICTURES = { mic, sax, clarinet, flute, trumpet, trombone, piano, guitar, banjo, bass, violin, drums, vibes, harmonica, baton };

export type IconId = keyof typeof PICTURES;

export function iconImg(id: IconId): string {
  return `<img src="${PICTURES[id]}" alt="" width="144" height="144" loading="lazy" decoding="async" />`;
}
