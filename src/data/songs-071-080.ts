// Swingster catalog, tunes #71–#80 of https://www.jazzstandards.com/compositions/index.htm
//
// STATUS: song-level data and first recordings are researched; the `recordings` arrays are still EMPTY
// because the Spotify Web API rate-limited this app for ~23 hours (Retry-After: 82029 s) before any
// track could be searched. research/first-recordings-071-080.md lists the dated candidate sessions
// to match on Spotify once the limit clears.
//
// How this data was put together:
// - Song background ("facts") is paraphrased from each tune's JazzStandards.com page.
// - First-recording dates are ORIGINAL session dates, from ClassicJazzStandards.com (CJS), Wikipedia and
//   the UCSB Discography of American Historical Recordings (DAHR). See the research notes for conflicts.

import type { Song } from '../catalog.ts';
import { JS, cjs, js, wiki } from './helpers.ts';

export const songs: Song[] = [
  // ───────────────────────────── 71. All of Me ─────────────────────────────
  {
    id: 'all-of-me',
    rank: 71,
    title: 'All of Me',
    year: 1931,
    music: ['Gerald Marks'],
    lyrics: ['Seymour Simons'],
    origin: 'Popular song by two Detroit songwriters; introduced by vaudeville star Belle Baker on radio and at Detroit’s Fisher Theatre in 1931.',
    jazzStandardsUrl: JS('allofme'),
    firstRecording: {
      performer: 'Paul Whiteman and His Orchestra (Mildred Bailey, vocal)',
      recorded: '1931-12-01',
      certainty: 'documented',
      note: 'ClassicJazzStandards.com says Whiteman’s orchestra, with Mildred Bailey singing, were the first to record it; the record went to No. 1 early in 1932.',
    },
    facts: [
      'Belle Baker, who introduced it, was said to have broken down in tears while singing it soon after her husband died, a story the national press picked up.',
      'Both Paul Whiteman’s and Louis Armstrong’s recordings reached No. 1 in early 1932.',
      'After fading from view it came back through Frank Sinatra, who had a modest hit with it in 1948 and sang it in the film Meet Danny Wilson (1952).',
      'The Songwriters Hall of Fame gave it a Towering Song Award in 2000.',
      'Its chord changes are a favourite vehicle for improvisers and for new tunes written over them.',
    ],
    sources: [js('allofme'), cjs('all-of-me')],
    // TODO pending Spotify match (see research/first-recordings-071-080.md)
    recordings: [],
  },

  // ───────────────────────────── 72. More Than You Know ─────────────────────────────
  {
    id: 'more-than-you-know',
    rank: 72,
    title: 'More Than You Know',
    year: 1929,
    music: ['Vincent Youmans'],
    lyrics: ['Edward Eliscu', 'Billy Rose'],
    origin: 'Broadway musical Great Day (opened October 17, 1929), where Mayo Methot introduced it.',
    jazzStandardsUrl: JS('morethanyouknow'),
    firstRecording: {
      performer: 'Helen Morgan',
      recorded: '1929-10-08',
      certainty: 'earliest-known',
      note: 'Earliest dated recording found (Victor, made nine days before the show opened); no source calls it the first. Libby Holman (November 1929) and Ruth Etting (November 12, 1929) followed.',
    },
    facts: [
      'Great Day flopped after 36 performances, yet three of its songs, this one, “Great Day” and “Without a Song”, became hits soon after it closed.',
      'Working on the show helped launch Harold Arlen, who wrote “Get Happy” with Ted Koehler around the same time.',
      'MGM planned a 1930 film of Great Day with Joan Crawford but abandoned it during pre-production.',
      'Alec Wilder thought the verse was almost a song in its own right.',
      'Billie Holiday’s 1939 record with Teddy Wilson and Benny Carter’s 1939 versions brought the song into the jazz repertoire.',
    ],
    sources: [js('morethanyouknow'), cjs('more-than-you-know'), wiki('More_Than_You_Know_(1929_song)')],
    // TODO pending Spotify match (see research/first-recordings-071-080.md)
    recordings: [],
  },

  // ───────────────────────────── 73. I Got Rhythm ─────────────────────────────
  {
    id: 'i-got-rhythm',
    rank: 73,
    title: 'I Got Rhythm',
    year: 1930,
    music: ['George Gershwin'],
    lyrics: ['Ira Gershwin'],
    origin: 'Broadway musical Girl Crazy (opened October 14, 1930), where Ethel Merman introduced it.',
    jazzStandardsUrl: JS('igotrhythm'),
    firstRecording: {
      performer: 'Fred Rich and His Orchestra (Paul Small, vocal)',
      recorded: '1930-10-20',
      certainty: 'earliest-known',
      note: 'Earliest dated recording found (Columbia, per DAHR), six days after the opening. Red Nichols’ hit version followed on October 23, 1930; no source names either as the first.',
    },
    facts: [
      'The Girl Crazy pit band was Red Nichols’ group, with Benny Goodman, Glenn Miller, Jack Teagarden, Jimmy Dorsey and Gene Krupa in it.',
      'Ira Gershwin spent weeks and many discarded drafts before he was happy with the lyric.',
      'George counted it among his favourite Broadway songs and dedicated his “I Got Rhythm” Variations to Ira.',
      'Its chord progression became “rhythm changes”, the basis of countless jazz tunes, many of them by Charlie Parker and other boppers.',
      'In 1967 the pop group The Happenings turned it into a million-selling rock hit.',
    ],
    sources: [js('igotrhythm'), cjs('i-got-rhythm'), wiki('I_Got_Rhythm')],
    // TODO pending Spotify match (see research/first-recordings-071-080.md)
    recordings: [],
  },

  // ───────────────────────────── 74. Just One of Those Things ─────────────────────────────
  {
    id: 'just-one-of-those-things',
    rank: 74,
    title: 'Just One of Those Things',
    year: 1935,
    music: ['Cole Porter'],
    lyrics: ['Cole Porter'],
    origin: 'Broadway musical Jubilee (opened October 12, 1935), introduced by June Knight and Charles Walters.',
    jazzStandardsUrl: JS('justoneofthosethings'),
    firstRecording: {
      performer: 'Richard Himber and His Orchestra (Stuart Allen, vocal)',
      recorded: '1935-10-21',
      certainty: 'earliest-known',
      note: 'Earliest dated recording on ClassicJazzStandards.com, nine days after the opening; it charted at No. 10. No source calls it the first.',
    },
    facts: [
      'Jubilee, a satire about a royal family on the run, lost money, like every one of the ten musicals that opened on Broadway in 1935.',
      'Moss Hart’s book and Porter’s lyrics were packed with in-jokes about their famous friends, which split critics and audiences.',
      'Pianist Garland Wilson recorded a Harlem stride version in London in 1936.',
      'Its false key changes made it a favourite of bebop players looking for a challenge.',
      'It turns up in films including Panama Hattie (1942), Lullaby of Broadway (1951) and De-Lovely (2004).',
    ],
    sources: [js('justoneofthosethings'), cjs('just-one-of-those-things')],
    // TODO pending Spotify match (see research/first-recordings-071-080.md)
    recordings: [],
  },

  // ───────────────────────────── 75. Mean to Me ─────────────────────────────
  {
    id: 'mean-to-me',
    rank: 75,
    title: 'Mean to Me',
    year: 1929,
    music: ['Fred E. Ahlert'],
    lyrics: ['Roy Turk'],
    origin: 'Popular song introduced by Ruth Etting in 1929.',
    jazzStandardsUrl: JS('meantome'),
    firstRecording: {
      performer: 'Annette Hanshaw (with the New England Yankee Orchestra)',
      recorded: '1929-02-20',
      certainty: 'earliest-known',
      note: 'Earliest dated recording on ClassicJazzStandards.com, ahead of Helen Morgan (March 6) and Ruth Etting (March 11, 1929); no source calls it the first.',
    },
    facts: [
      'Ruth Etting’s 1929 record reportedly sold over a million copies; its flip side, “Button Up Your Overcoat”, charted too.',
      'Billie Holiday’s 1937 version with Teddy Wilson, featuring Lester Young, reached No. 7, and Diana Ross sang the song in the Holiday biopic Lady Sings the Blues (1972).',
      'Lester Young’s 1946 trio record with Nat Cole and Buddy Rich revived interest in the tune.',
      'Alec Wilder singled out its bass line as unusually inventive for 1929.',
    ],
    sources: [js('meantome'), cjs('mean-to-me')],
    // TODO pending Spotify match (see research/first-recordings-071-080.md)
    recordings: [],
  },

  // ───────────────────────────── 76. September Song ─────────────────────────────
  {
    id: 'september-song',
    rank: 76,
    title: 'September Song',
    year: 1938,
    music: ['Kurt Weill'],
    lyrics: ['Maxwell Anderson'],
    origin: 'Broadway musical Knickerbocker Holiday (opened October 19, 1938), introduced by Walter Huston.',
    jazzStandardsUrl: JS('septembersong'),
    firstRecording: {
      performer: 'Walter Huston (Maurice Abravanel, conductor)',
      recorded: '1938-11-14',
      certainty: 'earliest-known',
      note: 'Recorded for Brunswick a month after the opening; it is the earliest dated recording on ClassicJazzStandards.com and Wikipedia, though neither calls it the first.',
    },
    facts: [
      'Walter Huston agreed to star only if he got a romantic song; Anderson wrote the lyric in about an hour and Weill set it that night.',
      'Huston struggled to learn the tune, but he refused to let the orchestra play it instead, and it stopped the show on opening night.',
      'The show’s title comes from Washington Irving’s pen name, Diedrich Knickerbocker, used for his satire of Dutch New York.',
      'Artie Shaw’s 1945 big-band version helped bring the song into jazz, and Django Reinhardt recorded it four times.',
    ],
    sources: [js('septembersong'), cjs('september-song'), wiki('September_Song')],
    // TODO pending Spotify match (see research/first-recordings-071-080.md)
    recordings: [],
  },

  // ───────────────────────────── 77. Someone to Watch Over Me ─────────────────────────────
  {
    id: 'someone-to-watch-over-me',
    rank: 77,
    title: 'Someone to Watch Over Me',
    year: 1926,
    music: ['George Gershwin'],
    lyrics: ['Ira Gershwin'],
    origin: 'Broadway musical Oh, Kay! (opened November 8, 1926), introduced by Gertrude Lawrence.',
    jazzStandardsUrl: JS('someonetowatchoverme'),
    firstRecording: {
      performer: 'Gertrude Lawrence (with piano)',
      recorded: '1926-10-29',
      certainty: 'earliest-known',
      note: 'Victor 20331, recorded in Camden, New Jersey, ten days before the show opened (Wikipedia and DAHR). Gershwin’s own piano solo (November 8) and George Olsen’s band (November 12) followed; no source calls Lawrence’s the first.',
    },
    facts: [
      'It began life as a fast rhythm number; when George played it slowly the brothers heard a ballad.',
      'On stage Gertrude Lawrence sang it alone, dressed as a maid, to a rag doll.',
      'Howard Dietz claimed he helped with the title and lyric without credit.',
      'It was a hit three times over in 1927, for Lawrence, George Olsen and Gershwin himself.',
      'Its A section has a nine-bar phrase, an extra bar that catches out players expecting eight.',
    ],
    sources: [js('someonetowatchoverme'), cjs('someone-to-watch-over-me'), wiki('Someone_to_Watch_Over_Me_(song)')],
    // TODO pending Spotify match (see research/first-recordings-071-080.md)
    recordings: [],
  },

  // ───────────────────────────── 78. I've Found a New Baby ─────────────────────────────
  {
    id: 'ive-found-a-new-baby',
    rank: 78,
    title: 'I’ve Found a New Baby',
    year: 1926,
    music: ['Jack Palmer', 'Spencer Williams'],
    lyrics: ['Jack Palmer', 'Spencer Williams'],
    origin: 'Popular song, also known as “I Found a New Baby”; introduced on record by Clarence Williams’ Blue Five.',
    jazzStandardsUrl: JS('ivefoundanewbaby'),
    firstRecording: {
      performer: 'Clarence Williams’ Blue Five',
      recorded: '1926-01-22',
      certainty: 'earliest-known',
      note: 'JazzStandards.com says the Blue Five introduced it on January 22, 1926 (OKeh 8286; DAHR gives only January 1926). Ted Lewis’s band followed on February 11, 1926.',
    },
    facts: [
      'Spencer Williams and Clarence Williams, who were not related, also wrote “Royal Garden Blues” together.',
      'It is in the repertoire of almost every traditional jazz band, because it gives each soloist plenty of room.',
      'Charlie Christian’s solo on Benny Goodman’s 1941 sextet record, with Cootie Williams and Count Basie, is one of the most studied guitar solos in jazz.',
      'Lester Young’s 1946 trio version with Nat Cole and Buddy Rich already points towards bebop.',
      'Woody Allen used it in New York Stories (1989) and Mighty Aphrodite (1995).',
    ],
    sources: [js('ivefoundanewbaby'), wiki('I%27ve_Found_a_New_Baby')],
    // TODO pending Spotify match (see research/first-recordings-071-080.md)
    recordings: [],
  },

  // ───────────────────────────── 79. Polka Dots and Moonbeams ─────────────────────────────
  {
    id: 'polka-dots-and-moonbeams',
    rank: 79,
    title: 'Polka Dots and Moonbeams',
    year: 1940,
    music: ['Jimmy Van Heusen'],
    lyrics: ['Johnny Burke'],
    origin: 'Popular song written for Tommy Dorsey’s band and its new singer, Frank Sinatra.',
    jazzStandardsUrl: JS('polkadotsandmoonbeams'),
    firstRecording: {
      performer: 'Tommy Dorsey and His Orchestra (Frank Sinatra, vocal)',
      recorded: '1940-03-04',
      certainty: 'earliest-known',
      note: 'Earliest dated recording on ClassicJazzStandards.com; the song was written for Dorsey’s band, but no source explicitly calls this the first recording.',
    },
    facts: [
      'It was Frank Sinatra’s first hit with Tommy Dorsey, though it only spent one week on the charts, at No. 18.',
      'Gil Evans’ 1947 arrangement for Claude Thornhill shows the sound that later drew Miles Davis to him.',
      'On one day in May 1956 it was recorded at two separate Prestige sessions, one led by Donald Byrd and one by Elmo Hope with John Coltrane.',
      'Lester Young’s recording was dropped from the documentary A Great Day in Harlem because the publisher asked $100,000 for it.',
    ],
    sources: [js('polkadotsandmoonbeams'), cjs('polka-dots-and-moonbeams')],
    // TODO pending Spotify match (see research/first-recordings-071-080.md)
    recordings: [],
  },

  // ───────────────────────────── 80. Easy Living ─────────────────────────────
  {
    id: 'easy-living',
    rank: 80,
    title: 'Easy Living',
    year: 1937,
    music: ['Ralph Rainger'],
    lyrics: ['Leo Robin'],
    origin: 'Title song of the Paramount screwball comedy Easy Living (1937), where it was heard only as an instrumental.',
    jazzStandardsUrl: JS('easyliving'),
    firstRecording: {
      performer: 'Teddy Wilson and His Orchestra (Billie Holiday, vocal)',
      recorded: '1937-06-01',
      certainty: 'earliest-known',
      note: 'Earliest dated recording on ClassicJazzStandards.com and DAHR (Brunswick); no source calls it the first. Frankie Newton recorded it on July 13, 1937.',
    },
    facts: [
      'It was the only song in the film, and since it was played but not sung there, it went largely unnoticed at first.',
      'The film was directed by Mitchell Leisen from a Preston Sturges screenplay.',
      'Billie Holiday’s record with Teddy Wilson made it a hit, and Paramount reused the song in Remember the Night (1939).',
      'Wardell Gray recorded it as a ballad in 1949 with Charlie Parker’s rhythm section.',
    ],
    sources: [js('easyliving'), cjs('easy-living'), wiki('Easy_Living_(song)')],
    // TODO pending Spotify match (see research/first-recordings-071-080.md)
    recordings: [],
  },
];
