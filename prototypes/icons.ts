// Hand-drawn instrument icons for the band list: bold, rounded line art in the spirit of 1950s record-sleeve
// spot illustrations. 48×48, drawn in currentColor, so the badge decides the colours.

export type IconId =
  | 'mic' | 'sax' | 'clarinet' | 'flute' | 'trumpet' | 'trombone' | 'piano' | 'guitar' | 'banjo'
  | 'bass' | 'violin' | 'drums' | 'vibes' | 'harmonica' | 'baton';

const fill = 'fill="currentColor" stroke="none"';
const bassBody =
  'M24 13 C17 13 14.5 18 17.5 22.5 C13.5 25.5 12.5 32 15 37 C17.5 42.5 30.5 42.5 33 37 C35.5 32 34.5 25.5 30.5 22.5 C33.5 18 31 13 24 13 Z';

const ICONS: Record<IconId, string> = {
  mic: `<rect x="15" y="4" width="18" height="24" rx="9"/>
    <path d="M15.6 12 H32.4 M15 16 H33 M15.6 20 H32.4"/>
    <path d="M10.5 15 C10.5 31 37.5 31 37.5 15"/>
    <path d="M24 30.5 V42 M15 44 H33"/>`,
  sax: `<path d="M27 10 C24 12 22.5 14 22.5 18 V32 C22.5 41 33 43 36.5 35.5"/>
    <path d="M27 10 L34 5.5" stroke-width="3"/><path d="M34 5.5 L37.5 3.5" stroke-width="4"/>
    <path d="M33.5 37.5 L40.5 28.5 Q44 30.5 42.8 34 Z"/>
    <circle cx="25.6" cy="19" r="1.8" ${fill}/><circle cx="25.6" cy="24" r="1.8" ${fill}/><circle cx="25.6" cy="29" r="1.8" ${fill}/>`,
  clarinet: `<path d="M11 7 L33 35" stroke-width="4"/><path d="M11 7 L8 3" stroke-width="2.6"/>
    <path d="M30 34.5 Q34 44 41.5 42.5 Q44 35 34 31 Z"/>
    <circle cx="18" cy="16" r="1.7" ${fill}/><circle cx="22.5" cy="21.7" r="1.7" ${fill}/><circle cx="27" cy="27.4" r="1.7" ${fill}/>`,
  flute: `<path d="M4 19 L44 29" stroke-width="3.6"/>
    <circle cx="12" cy="21" r="1.6" ${fill}/><circle cx="22" cy="23.5" r="1.6" ${fill}/><circle cx="27" cy="24.8" r="1.6" ${fill}/><circle cx="32" cy="26" r="1.6" ${fill}/><circle cx="37" cy="27.3" r="1.6" ${fill}/>
    <path d="M8 14 C9 11 12 10 14 11 M10 10 C12 6 16 6 18 8" stroke-width="1.8"/>`,
  trumpet: `<path d="M4.5 23 H9 M9 20.5 V25.5"/><path d="M9 23 H31"/><path d="M31 23 L43 14.5 V31.5 Z"/>
    <path d="M13 23 C13 32 29 32 29 23"/><path d="M17 23 V15 M21 23 V15 M25 23 V15"/>
    <path d="M15.4 13.4 H18.6 M19.4 13.4 H22.6 M23.4 13.4 H26.6" stroke-width="3"/>`,
  trombone: `<path d="M4 17 H37"/><path d="M36 27 H8 C1 27 1 17 4 17"/><path d="M37 17 L45 9.5 V24.5 Z"/>
    <path d="M13 17 V27 M24 17 V27"/><path d="M30 27 H35 M35 25 V29"/>`,
  piano: `<rect x="5" y="13" width="38" height="24" rx="3"/>
    <path d="M10.4 13 V37 M15.9 13 V37 M21.3 13 V37 M26.7 13 V37 M32.1 13 V37 M37.6 13 V37" stroke-width="1.6"/>
    <rect x="8.7" y="13" width="3.4" height="13" ${fill}/><rect x="14.2" y="13" width="3.4" height="13" ${fill}/>
    <rect x="25" y="13" width="3.4" height="13" ${fill}/><rect x="30.4" y="13" width="3.4" height="13" ${fill}/><rect x="35.9" y="13" width="3.4" height="13" ${fill}/>`,
  guitar: `<path d="M17 21 C10 20 6 27 8 34 C10 41 18 44 24 40 C28 37.5 27.5 33 30 30.5 C33 27.5 32 21.5 27 20.5 C23.5 19.8 21 21.5 17 21 Z"/>
    <path d="M26 22 L40 8" stroke-width="3.6"/><path d="M39 6 L43 4 L44.5 8 L41 10 Z" ${fill}/>
    <path d="M13 28 C14.6 30 14.6 32.5 13 34.5 M20.5 25 C22.1 27 22.1 29.5 20.5 31.5" stroke-width="1.8"/><path d="M15.5 37.5 L21 32" stroke-width="2"/>`,
  banjo: `<circle cx="17" cy="31" r="11"/><circle cx="17" cy="31" r="7" stroke-width="1.6"/>
    <path d="M25 23 L41 7" stroke-width="3.6"/><path d="M40 5 L44 3 L45.5 7 L42 9 Z" ${fill}/>
    <path d="M13 34 L22 27" stroke-width="1.8"/>`,
  bass: `<path d="${bassBody}"/><path d="M24 13 V5" stroke-width="3.2"/><circle cx="24" cy="3.6" r="2" ${fill}/>
    <path d="M19.5 26 C21 28.5 21 31.5 19.5 34 M28.5 26 C27 28.5 27 31.5 28.5 34" stroke-width="1.8"/>
    <path d="M21 33.5 H27"/><path d="M23 13 V33 M25 13 V33" stroke-width="1"/><path d="M24 41.5 V46"/>`,
  violin: `<g transform="rotate(-38 24 24) translate(6 5) scale(0.75)"><path d="${bassBody}"/><path d="M24 13 V2" stroke-width="3.6"/>
    <path d="M19.5 26 C21 28.5 21 31.5 19.5 34 M28.5 26 C27 28.5 27 31.5 28.5 34" stroke-width="2.2"/></g>
    <path d="M7 41 L43 13" stroke-width="1.8"/><path d="M7 41 L9 44" stroke-width="2.6"/>`,
  drums: `<circle cx="20" cy="31" r="12"/><circle cx="20" cy="31" r="4.5" stroke-width="2"/>
    <path d="M32 13 H46 M33.5 16.5 H44.5"/><path d="M39 16.5 V45 M35 45 L39 40 L43 45"/>
    <path d="M4 5 L17 15 M17 5 L4 15" stroke-width="2.4"/><circle cx="4" cy="5" r="1.8" ${fill}/><circle cx="17" cy="5" r="1.8" ${fill}/>`,
  vibes: `<rect x="5" y="20" width="5" height="20" rx="1.5" ${fill}/><rect x="12" y="22" width="5" height="18" rx="1.5" ${fill}/>
    <rect x="19" y="24" width="5" height="16" rx="1.5" ${fill}/><rect x="26" y="26" width="5" height="14" rx="1.5" ${fill}/>
    <path d="M3 43 H35"/><path d="M28 5 L36 21 M38 3 L43 19" stroke-width="2"/><circle cx="27" cy="4" r="3" ${fill}/><circle cx="37.5" cy="2.8" r="3" ${fill}/>`,
  harmonica: `<rect x="5" y="16" width="38" height="16" rx="3"/><path d="M5 24 H43" stroke-width="1.6"/>
    <path d="M10 19 V21.5 M15 19 V21.5 M20 19 V21.5 M25 19 V21.5 M30 19 V21.5 M35 19 V21.5" stroke-width="2.4"/>
    <path d="M14 10 C16 7 19 7 21 9 M27 9 C29 6 33 6 35 9" stroke-width="1.8"/>`,
  baton: `<path d="M8 42 L33 14" stroke-width="2.4"/><path d="M8 42 L12.5 37" stroke-width="5.5"/>
    <path d="M30 6 C38 5.5 42 10 42 18" stroke-width="1.8"/><path d="M35 3 C43 4 46.5 10 45.5 17" stroke-width="1.4" opacity="0.6"/>
    <circle cx="37" cy="36" r="3.6" ${fill}/><path d="M40.4 36 V24 L44.5 27"/>`,
};

export function iconSvg(id: IconId): string {
  return `<svg viewBox="0 0 48 48" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[id]}</svg>`;
}
