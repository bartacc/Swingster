// Swingster catalog, tunes #41–#50 of https://www.jazzstandards.com/compositions/index.htm
//
// How this data was put together:
// - Song background ("facts") is paraphrased from each tune's JazzStandards.com page.
// - First-recording dates are ORIGINAL session dates, never reissue dates. They come mainly from the dated
//   recording lists on ClassicJazzStandards.com (CJS), cross-checked against Wikipedia and the UCSB
//   Discography of American Historical Recordings.
// - Recordings are NOT filled in yet: Spotify search was rate-limited (about 23 hours) while this batch was
//   researched. research/first-recordings-041-050.md lists, per song, the versions waiting for a Spotify
//   match, with their session dates and sources.

import type { Song } from '../catalog.ts';
import { JS, cjs, js, wiki } from './helpers.ts';

export const songs: Song[] = [
  // ───────────────────────────── 41. Indiana (Back Home Again in Indiana) ─────────────────────────────
  {
    id: 'indiana',
    rank: 41,
    title: 'Indiana (Back Home Again in Indiana)',
    year: 1917,
    music: ['James F. Hanley'],
    lyrics: ['Ballard MacDonald'],
    origin: 'Tin Pan Alley song published in New York in 1917.',
    jazzStandardsUrl: JS('indiana'),
    firstRecording: {
      performer: 'Original Dixieland Jass Band',
      recorded: '1917',
      certainty: 'documented',
      note: 'Issued on Columbia A2297 with “Darktown Strutters’ Ball”. JazzStandards.com and Guinness date it to about January 30, 1917, but the UCSB discography dates the issued master to May 31, 1917, and other accounts say nothing from the January audition was issued.',
    },
    facts: [
      'Hanley and MacDonald got permission to borrow a few bars from Paul Dresser’s “On the Banks of the Wabash”, Indiana’s state song, and a Dresser biographer argues they borrowed much more than that.',
      'The Original Dixieland Jass Band’s Columbia record of it, from 1917, was one of the very first jazz records ever issued.',
      'Lester Young’s 1944 recording and Bud Powell’s 1947 trio version showed how well it suited modern jazz; Charlie Parker’s “Donna Lee” is built on its chords.',
      'It has been sung before the Indianapolis 500 since 1946, and Jim Nabors made it his annual feature there starting in 1972.',
    ],
    sources: [
      js('indiana'),
      wiki('Back_Home_Again_in_Indiana'),
      { label: 'UCSB Discography of American Historical Recordings (Columbia matrix 77087)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000024869' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 42. You Go to My Head ─────────────────────────────
  {
    id: 'you-go-to-my-head',
    rank: 42,
    title: 'You Go to My Head',
    year: 1938,
    music: ['J. Fred Coots'],
    lyrics: ['Haven Gillespie'],
    origin: 'Tin Pan Alley song, a hit in 1938.',
    jazzStandardsUrl: JS('yougotomyhead'),
    firstRecording: {
      performer: 'Larry Clinton and His Orchestra (Bea Wain, vocal)',
      recorded: '1938-02-24',
      certainty: 'earliest-known',
      note: 'Glen Gray and the Casa Loma Orchestra (Kenny Sargent, vocal) recorded it the same day, and CJS calls Gray’s band its usual introducer. JazzStandards.com says Teddy Wilson recorded it in 1937, but CJS dates Wilson’s session to April 29, 1938.',
    },
    facts: [
      'Three versions charted in 1938: Larry Clinton’s with Bea Wain went highest, at No. 3.',
      'Coots and Gillespie are better known for “Santa Claus Is Comin’ to Town”, though jazz critics often treat this song as Coots’ one great achievement.',
      'Its harmony is unusually sophisticated for a pop song, even though the melody leans on repeated notes.',
      'Bill Evans’ brisk 1962 version and Lee Morgan’s funky 1965 take showed it needn’t be played as a slow ballad.',
    ],
    sources: [js('yougotomyhead'), cjs('you-go-to-my-head'), wiki('You_Go_to_My_Head')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 43. There Will Never Be Another You ─────────────────────────────
  {
    id: 'there-will-never-be-another-you',
    rank: 43,
    title: 'There Will Never Be Another You',
    year: 1942,
    music: ['Harry Warren'],
    lyrics: ['Mack Gordon'],
    origin: 'Twentieth Century-Fox film Iceland (1942), sung by John Payne to Sonja Henie and by Joan Merrill.',
    jazzStandardsUrl: JS('therewillneverbeanotheryou'),
    firstRecording: {
      performer: 'Sammy Kaye and His Orchestra (Nancy Norman, vocal)',
      recorded: '1942-07-03',
      certainty: 'earliest-known',
      note: 'The earliest dated recording on CJS, which does not call it the first. Woody Herman recorded it three weeks later, on July 24, 1942.',
    },
    facts: [
      'It was written for Iceland, a Sonja Henie skating film that critics disliked; the song was one of its few bright spots.',
      'Woody Herman and Sammy Kaye both had modest chart hits with it in 1942–43, after which it was largely forgotten until about 1950.',
      'Lionel Hampton, Sonny Stitt and Lester Young revived it in the early 1950s, and Chet Baker’s 1954 vocal carried it to listeners beyond jazz.',
      'Art Tatum’s 1953 recording is one of the few to include the song’s rarely heard verse.',
    ],
    sources: [js('therewillneverbeanotheryou'), cjs('there-will-never-be-another-you')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 44. Georgia on My Mind ─────────────────────────────
  {
    id: 'georgia-on-my-mind',
    rank: 44,
    title: 'Georgia on My Mind',
    year: 1930,
    music: ['Hoagy Carmichael'],
    lyrics: ['Stuart Gorrell'],
    origin: 'Tin Pan Alley song, written at the suggestion of saxophonist Frankie Trumbauer.',
    jazzStandardsUrl: JS('georgiaonmymind'),
    firstRecording: {
      performer: 'Hoagy Carmichael and His Orchestra (Hoagy Carmichael, vocal)',
      recorded: '1930-09-15',
      certainty: 'documented',
      note: 'A Victor session with an all-star band including Bix Beiderbecke, Jack Teagarden, Jimmy Dorsey, Bud Freeman, Joe Venuti and Eddie Lang. It was not a hit.',
    },
    facts: [
      'Frankie Trumbauer suggested the subject, pointing out that songs about the South always seemed to sell.',
      'Carmichael wrote it while working at a New York investment firm; his roommate Stuart Gorrell came up with the title and helped with the words.',
      'The first version to chart was Frankie Trumbauer’s in 1931; Ray Charles’s 1960 record went to No. 1 and won two Grammys.',
      'In 1979 Georgia made it the official state song, and Willie Nelson won a Grammy with it the same year.',
    ],
    sources: [js('georgiaonmymind'), cjs('georgia-on-my-mind')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 45. Satin Doll ─────────────────────────────
  {
    id: 'satin-doll',
    rank: 45,
    title: 'Satin Doll',
    year: 1953,
    music: ['Duke Ellington', 'Billy Strayhorn'],
    lyrics: ['Johnny Mercer'],
    origin: 'Instrumental for the Duke Ellington Orchestra; Mercer’s lyrics came about five years later.',
    jazzStandardsUrl: JS('satindoll'),
    firstRecording: {
      performer: 'Duke Ellington and His Orchestra',
      recorded: '1953-04-06',
      certainty: 'earliest-known',
      note: 'Recorded at Ellington’s first session for Capitol Records. No source explicitly calls it the first recording.',
    },
    facts: [
      'Ellington wrote the melody and Strayhorn harmonized it; Strayhorn’s first lyric was judged unsellable, so Johnny Mercer later wrote the words now sung.',
      'Strayhorn reportedly took the title from his pet name for his mother, while Ellington’s companion Evie Ellis believed it was written for her.',
      'It came from Ellington’s first Capitol session in April 1953 and reached No. 27 on the pop charts.',
      'In the 1990s a court sided with Strayhorn’s estate against Ellington’s, ruling that choosing chords for a melody can be creative work.',
    ],
    sources: [js('satindoll'), cjs('satin-doll')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 46. Prelude to a Kiss ─────────────────────────────
  {
    id: 'prelude-to-a-kiss',
    rank: 46,
    title: 'Prelude to a Kiss',
    year: 1938,
    music: ['Duke Ellington'],
    lyrics: ['Irving Gordon', 'Irving Mills'],
    origin: 'Instrumental for the Duke Ellington Orchestra, featuring Johnny Hodges.',
    jazzStandardsUrl: JS('preludetoakiss'),
    firstRecording: {
      performer: 'Duke Ellington and His Famous Orchestra (Johnny Hodges featured)',
      recorded: '1938-08-09',
      certainty: 'documented',
      note: 'Recorded for Brunswick. The first vocal version, by Johnny Hodges’ orchestra with Mary McHugh, followed on August 24, 1938.',
    },
    facts: [
      'Several Ellington scholars believe the melody grew out of a tune by alto saxophonist Otto “Toby” Hardwick.',
      'Mary McHugh’s vocal with Johnny Hodges’ band charted in October 1938, a week ahead of Ellington’s instrumental.',
      'Both versions were overshadowed by Ellington’s own “I Let a Song Go Out of My Heart”, a huge hit that same year.',
      'It became a Johnny Hodges feature, and Ben Webster recorded it with strings in 1954 as a tribute to him.',
    ],
    sources: [js('preludetoakiss'), cjs('prelude-to-a-kiss')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 47. I Should Care ─────────────────────────────
  {
    id: 'i-should-care',
    rank: 47,
    title: 'I Should Care',
    year: 1944,
    music: ['Sammy Cahn', 'Axel Stordahl', 'Paul Weston'],
    lyrics: ['Sammy Cahn', 'Axel Stordahl', 'Paul Weston'],
    origin: 'MGM film Thrill of a Romance (1945), sung by Bob Allen with the Tommy Dorsey Orchestra.',
    jazzStandardsUrl: JS('ishouldcare'),
    firstRecording: {
      performer: 'Tommy Dorsey and His Orchestra',
      recorded: '1944-11-20',
      certainty: 'earliest-known',
      note: 'The earliest dated recording on CJS, which does not call it the first or name the vocalist. CJS also lists a Dorsey vocal by Bonnie Lou Williams and the Sentimentalists dated December 15, 1944.',
    },
    facts: [
      'All three writers share credit for words and music, which is unusual because Cahn was normally the lyricist.',
      'It charted four times in 1945, with versions by Martha Tilton, Jimmy Dorsey, Tommy Dorsey and Frank Sinatra.',
      'Bud Powell’s lush 1947 trio recording was the first important modern-jazz treatment.',
      'Thelonious Monk returned to it several times, and Bill Evans showed in 1962 that it could swing as well as work as a ballad.',
    ],
    sources: [js('ishouldcare'), cjs('i-should-care')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 48. Stompin' at the Savoy ─────────────────────────────
  {
    id: 'stompin-at-the-savoy',
    rank: 48,
    title: 'Stompin’ at the Savoy',
    year: 1934,
    music: ['Edgar Sampson', 'Benny Goodman', 'Chick Webb'],
    lyrics: ['Andy Razaf'],
    origin: 'Instrumental written by Edgar Sampson for Chick Webb and His Orchestra, house band at Harlem’s Savoy Ballroom.',
    jazzStandardsUrl: JS('stompinatthesavoy'),
    firstRecording: {
      performer: 'Chick Webb and His Orchestra',
      recorded: '1934-05-18',
      certainty: 'earliest-known',
      note: 'The earliest dated recording on CJS. Sampson wrote it for Webb’s band, so it is very likely the first, but no source says so explicitly.',
    },
    facts: [
      'The title honours the Savoy Ballroom on Lenox Avenue, where Webb’s band ruled the bandstand and dances like the Lindy Hop took off.',
      'Edgar Sampson, Webb’s alto saxophonist and arranger, had already given the band “Blue Lou”.',
      'Benny Goodman is often credited with popularizing it, but his 1936 band record was actually the third version to chart; his Quartet’s version went to No. 4.',
      'The Savoy Ballroom, opened in 1926, was demolished in 1958.',
    ],
    sources: [js('stompinatthesavoy'), cjs('stompin-at-the-savoy')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 49. How Deep Is the Ocean? ─────────────────────────────
  {
    id: 'how-deep-is-the-ocean',
    rank: 49,
    title: 'How Deep Is the Ocean?',
    year: 1932,
    music: ['Irving Berlin'],
    lyrics: ['Irving Berlin'],
    origin: 'Tin Pan Alley song, 1932.',
    jazzStandardsUrl: JS('howdeepistheocean'),
    firstRecording: {
      performer: 'Paul Whiteman and His Orchestra (Jack Fulton, vocal)',
      recorded: '1932-09-26',
      certainty: 'earliest-known',
      note: 'The earliest dated recording on CJS. JazzStandards.com says Whiteman’s was the first version to chart, not that it was the first recorded.',
    },
    facts: [
      'Berlin wrote it as he came out of a long creative slump that followed the death of his infant son in 1928.',
      'He recycled a few lines from his 1920 song “To My Mammy”, and nearly every line of the lyric is a question.',
      'Four versions charted in 1932, by Paul Whiteman, Guy Lombardo, Rudy Vallee and Ethel Merman.',
      'Coleman Hawkins’ 1943 recording made it a favourite with jazz players, and Charlie Parker’s 1947 ballad version tied it to modern jazz.',
    ],
    sources: [js('howdeepistheocean'), cjs('how-deep-is-the-ocean')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 50. I Cover the Waterfront ─────────────────────────────
  {
    id: 'i-cover-the-waterfront',
    rank: 50,
    title: 'I Cover the Waterfront',
    year: 1933,
    music: ['Johnny Green'],
    lyrics: ['Edward Heyman'],
    origin: 'Inspired by Max Miller’s 1932 best-seller; added to the 1933 United Artists film of the same name after the song became a hit.',
    jazzStandardsUrl: JS('icoverthewaterfront'),
    firstRecording: {
      performer: 'Eddy Duchin and His Orchestra (Lew Sherwood, vocal)',
      recorded: '1933-05-19',
      certainty: 'earliest-known',
      note: 'The earliest dated recording on CJS. Annette Hanshaw, Abe Lyman, Louis Armstrong and Johnny Green also recorded it in 1933, but we found no dates for those sessions.',
    },
    facts: [
      'The title came from Max Miller’s 1932 book about his years as a waterfront reporter for the San Diego Sun.',
      'The song was not written for the film: it became a hit while the movie was in production, and the producers rescored the picture to include it.',
      'Joe Haymes had the first hit with it in 1933, and Eddy Duchin’s version went higher, to No. 3.',
      'Billie Holiday recorded it again and again over her career, and Art Tatum made it a solo-piano showpiece from 1949 on.',
    ],
    sources: [js('icoverthewaterfront'), cjs('i-cover-the-waterfront'), wiki('I_Cover_the_Waterfront_(song)')],
    // TODO pending Spotify match
    recordings: [],
  },
];
