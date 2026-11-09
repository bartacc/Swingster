// Swingster catalog, tunes #151–#160 of https://www.jazzstandards.com/compositions/index.htm
//
// How this data was put together:
// - Song background ("facts") is paraphrased from each tune's JazzStandards.com page.
// - Recording dates are ORIGINAL session dates, never reissue dates. They come mainly from the dated
//   recording lists on ClassicJazzStandards.com (CJS), cross-checked against Wikipedia song/album articles
//   and the UCSB Discography of American Historical Recordings (DAHR).
// - Spotify access is unavailable for this account, so no track has been matched and every song's
//   recordings list is still empty. The researched candidate versions, with session dates, sources and
//   likely Spotify albums, are listed under "Pending Spotify match" in research/first-recordings-151-160.md.

import type { Song } from '../catalog.ts';
import { cjs, wiki } from './helpers.ts';

export const songs: Song[] = [
  // ───────────────────────────── 151. Come Sunday ─────────────────────────────
  {
    id: 'come-sunday',
    rank: 151,
    title: 'Come Sunday',
    year: 1943,
    music: ['Duke Ellington'],
    lyrics: ['Duke Ellington'],
    origin: 'Part of the first movement (“Black”) of Ellington’s suite Black, Brown and Beige, premiered at Carnegie Hall on January 23, 1943.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/comesunday.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Orchestra (live at Carnegie Hall, Johnny Hodges featured)',
      recorded: '1943-01-23',
      certainty: 'earliest-known',
      note: 'The premiere concert of Black, Brown and Beige was recorded and first issued on LP in the 1970s (Wikipedia: The Carnegie Hall Concerts: January 1943, 1977). No source calls it the first recording. The first studio recording is Ellington’s Victor session of December 11, 1944 (matrix D4VC-561), which JazzStandards.com calls the first to present the theme on its own; the vocal version with Mahalia Jackson dates from February 1958.',
    },
    facts: [
      'Ellington wrote it as a 32-bar AABA theme for Johnny Hodges’ alto saxophone inside the roughly twelve-minute “Black” section of Black, Brown and Beige, a “tone parallel” to African-American history.',
      'Critics largely panned the suite in 1943: jazz writers felt Ellington was abandoning jazz, classical critics felt it fell short of the concert repertoire, and he began calling his music “beyond category”.',
      'Ellington recorded excerpts, including “Come Sunday”, for Victor in 1944, but did not record a revised version of the suite until 1958 for Columbia.',
      'The 1958 Columbia album, with gospel singer Mahalia Jackson singing “Come Sunday”, is widely seen as the definitive version and made the song far better known.',
      'Its extended harmonies, such as the raised eleventh in the second bar, recall Billy Strayhorn’s writing in pieces like “Chelsea Bridge”.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/comesunday.htm' },
      wiki('Come_Sunday'),
      { label: 'Fitt Collection (MacEwan): Victor matrix D4VC-561, 1944-12-11', url: 'https://fittcollection.macewan.ca/node/86539' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 152. I Let a Song Go Out of My Heart ─────────────────────────────
  {
    id: 'i-let-a-song-go-out-of-my-heart',
    rank: 152,
    title: 'I Let a Song Go Out of My Heart',
    year: 1938,
    music: ['Duke Ellington'],
    lyrics: ['Irving Mills', 'Henry Nemo', 'John Redmond'],
    origin: 'Written for the Cotton Club Parade of 1938 but dropped from the show; introduced on record by Ellington’s orchestra.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/iletasonggooutofmyheart.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Famous Orchestra',
      recorded: '1938-03-03',
      certainty: 'earliest-known',
      note: 'Instrumental, recorded for Brunswick. JazzStandards.com and CJS both give this as Ellington’s first recording and call it the original version, but neither states outright that nobody recorded it earlier. The first vocal recording followed on March 28, 1938, by a Johnny Hodges small group with Mary McHugh.',
    },
    facts: [
      'Ellington told a 1962 interviewer that he wrote the melody in a Memphis hotel while on tour with the band.',
      'It was meant for the Cotton Club Parade of 1938 but was left out; one account says the superstitious Ellington would not use his thirteenth number for the show, another says Irving Mills pulled it.',
      'It became Ellington’s third and last No. 1 record and spent nineteen weeks on the charts, his longest run; Benny Goodman’s version with Martha Tilton also reached No. 1 the same year.',
      'In a 1952 Down Beat article Ellington named it among his eleven favourite recordings of his own music.',
      'In the bridge Ellington jumps abruptly from E-flat towards G-flat major, using a common tone to smooth the shift.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/iletasonggooutofmyheart.htm' },
      cjs('i-let-a-song-go-out-of-my-heart'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 153. Lullaby of Birdland ─────────────────────────────
  {
    id: 'lullaby-of-birdland',
    rank: 153,
    title: 'Lullaby of Birdland',
    year: 1952,
    music: ['George Shearing'],
    lyrics: ['George David Weiss'],
    origin: 'Written by George Shearing as the theme of a radio program broadcast from Birdland, the New York jazz club; lyrics added later by George David Weiss.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/lullabyofbirdland.htm',
    firstRecording: {
      performer: 'George Shearing Quintet',
      recorded: '1952-07-17',
      certainty: 'earliest-known',
      note: 'MGM 11354. Wikipedia and MusicBrainz give the session date. JazzStandards.com calls it the original quintet recording, made for the Birdland radio show, but no source says outright that it was the first. JazzStandards.com dates Erroll Garner’s and Stan Getz’s versions to 1950, before the tune existed; their sessions were in 1953 and 1952.',
    },
    facts: [
      'Birdland’s owner Morris Levy wanted a theme for a disc-jockey show broadcast from the club in 1952. Shearing disliked the tune Levy offered and wrote his own, letting Levy have the publishing while he kept the composer rights.',
      'After weeks without an idea, Shearing says he got up from dinner one night and wrote the whole piece at the piano in about ten minutes.',
      'Weiss’s lyric is often credited to “B. Y. Forster”: at the time an ASCAP writer was not allowed to work with a BMI composer, so Weiss used a pseudonym.',
      'Sarah Vaughan’s 1954 recording with Clifford Brown made it a vocal standard, and the Parisian vocal group the Blue Stars took it into the charts in 1956.',
      'Shearing said Erroll Garner’s slower, laid-back version became his own favourite recording of the tune.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/lullabyofbirdland.htm' },
      wiki('Lullaby_of_Birdland'),
      { label: 'MusicBrainz: Lullaby of Birdland (work)', url: 'https://musicbrainz.org/work/ca516425-b9fc-35cb-b407-31fbc6eb8cd4' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 154. It's Only a Paper Moon ─────────────────────────────
  {
    id: 'its-only-a-paper-moon',
    rank: 154,
    title: 'It’s Only a Paper Moon',
    year: 1933,
    music: ['Harold Arlen'],
    lyrics: ['Yip Harburg', 'Billy Rose'],
    origin: 'Written as “If You Believed in Me” for Ben Hecht and Gene Fowler’s play The Great Magoo (December 1932); retitled for the film Take a Chance (1933).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/itsonlyapapermoon.htm',
    firstRecording: {
      performer: 'Paul Whiteman and His Orchestra (Peggy Healy, vocal)',
      recorded: '1933-09-11',
      certainty: 'earliest-known',
      note: 'Victor 24400, matrix BS-77645 (DAHR; CJS gives the same date). It is the earliest recording we found under either title; no source calls it the first. Cliff Edwards, who sang it in Take a Chance, recorded it on October 24, 1933.',
    },
    facts: [
      'Billy Rose needed one song for The Great Magoo, a drama about a disillusioned Coney Island barker who falls in love; Arlen already had a tune, and Harburg wrote a lyric about a world as fake as a carnival.',
      'The play closed after 11 performances, but the song resurfaced, retitled, in the 1933 film Take a Chance.',
      'It was the first time Arlen and Harburg actually sat down to write together; six years later they wrote “Over the Rainbow”.',
      'Paul Whiteman’s 1933 record was a hit; Nat King Cole’s 1943 trio version led the way for 1945 hits by Ella Fitzgerald and Benny Goodman.',
      'Every phrase of the A section starts on an off-beat, which makes the melody rhythmically trickier than its plain harmony suggests.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/itsonlyapapermoon.htm' },
      cjs('it-s-only-a-paper-moon'),
      { label: 'UCSB DAHR: Victor matrix BS-77645', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800042611' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 155. If I Could Be with You (One Hour Tonight) ─────────────────────────────
  {
    id: 'if-i-could-be-with-you-one-hour-tonight',
    rank: 155,
    title: 'If I Could Be with You (One Hour Tonight)',
    year: 1926,
    music: ['James P. Johnson'],
    lyrics: ['Henry Creamer'],
    origin: 'Popular song by the stride pianist James P. Johnson and Henry Creamer; introduced on record by Eva Taylor with Clarence Williams’ Blue Five.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/ificouldbewithyou.htm',
    firstRecording: {
      performer: 'Eva Taylor with Clarence Williams’ Blue Five',
      recorded: '1927-02-10',
      certainty: 'earliest-known',
      note: 'OKeh 8444, matrix W80413, New York (DAHR; CJS gives the same date). JazzStandards.com says Taylor introduced the song on this record, but no source states it was the first recording. Johnson and Fats Waller also cut a QRS piano roll of it in 1927 (a roll, not a sound recording).',
    },
    facts: [
      'Johnson and Creamer wrote it in 1926, the same year as “Alabama Stomp”; the pair also wrote two musicals that year that were never produced.',
      'After a few early records it went largely unnoticed until 1930, when McKinney’s Cotton Pickers, with vocalist George “Fathead” Thomas, took it to No. 1, their only chart-topper.',
      'Louis Armstrong recorded it in Los Angeles in August 1930 with Les Hite’s band, and it became one of his best-loved records of the period.',
      'The Mound City Blue Blowers’ 1929 record, made as “One Hour” with Coleman Hawkins, Glenn Miller, Pee Wee Russell and Gene Krupa, improvises on the chord changes without stating the melody.',
      'Royalties from this song, “Charleston” and “Old Fashioned Love” helped Johnson through the Depression.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/ificouldbewithyou.htm' },
      cjs('if-i-could-be-with-you-one-hour-tonight'),
      { label: 'UCSB DAHR: OKeh matrix W80413', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000207050' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 156. Time on My Hands ─────────────────────────────
  {
    id: 'time-on-my-hands',
    rank: 156,
    title: 'Time on My Hands',
    year: 1930,
    music: ['Vincent Youmans'],
    lyrics: ['Harold Adamson', 'Mack Gordon'],
    origin: 'Florenz Ziegfeld’s Broadway musical Smiles (opened November 18, 1930); introduced by Paul Gregory and Marilyn Miller.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/timeonmyhands.htm',
    firstRecording: {
      performer: 'Ray Noble and the New Mayfair Dance Orchestra (Al Bowlly, vocal)',
      recorded: '1931-02-19',
      certainty: 'documented',
      note: 'Recorded in London about six weeks after Smiles closed. Both JazzStandards.com and CJS call it the first recording of the song. The first American recording, by Smith Ballew, was not made until September 25, 1931.',
    },
    facts: [
      'Smiles was a Ziegfeld flop that ran only about two months; Youmans and Ziegfeld quarrelled over the score, and some of his songs were replaced during the run.',
      'Harold Adamson was a Harvard senior when Youmans hired him to write the show’s lyrics; Mack Gordon’s share of the lyric is unclear, although his name appears on the sheet music.',
      'The song caught on first in Britain, where Al Bowlly recorded it four times in 1931; it is said to have been a favourite of the Prince of Wales.',
      'American recordings followed only in the autumn of 1931, when Smith Ballew and Leo Reisman’s orchestra with Lee Wiley both reached No. 6.',
      'Its appeal lies in its harmony: inner voices move under the long held notes, which is why the published chords are worth keeping.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/timeonmyhands.htm' },
      cjs('time-on-my-hands'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 157. Between the Devil and the Deep Blue Sea ─────────────────────────────
  {
    id: 'between-the-devil-and-the-deep-blue-sea',
    rank: 157,
    title: 'Between the Devil and the Deep Blue Sea',
    year: 1931,
    music: ['Harold Arlen'],
    lyrics: ['Ted Koehler'],
    origin: 'Cotton Club revue Rhyth-Mania (March 1931), where Aida Ward introduced it with Cab Calloway’s orchestra.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/betweenthedevilandthedeepbluesea.htm',
    firstRecording: {
      performer: 'Jack Payne and His BBC Dance Orchestra (Jack Payne, vocal)',
      recorded: '1931-01-27',
      certainty: 'earliest-known',
      note: 'Recorded in London, before the Cotton Club revue opened. CJS lists it as the earliest of three London recordings it knows (Jack Hylton followed on January 28, 1931), without claiming it is the first. The first American recording we found is Cab Calloway’s, October 21, 1931.',
    },
    facts: [
      'Rhyth-Mania was the first of Arlen and Koehler’s Cotton Club revues; the same show produced “Kickin’ the Gong Around” and “I Love a Parade”.',
      'Cab Calloway, Louis Armstrong and the Boswell Sisters all had chart records of it in 1931–32.',
      'Unlike many standards that faded after their first year, it was performed and recorded steadily from the 1930s on.',
      'The title phrase means being caught between two bad choices, and Koehler’s lyric is built on contradictions such as forgiving someone because one cannot forget them.',
      'The A section is a variant of “rhythm changes”, and the closing notes of the title phrase became a favourite lick for jazz improvisers.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/betweenthedevilandthedeepbluesea.htm' },
      cjs('between-the-devil-and-the-deep-blue-sea'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 158. Nice Work If You Can Get It ─────────────────────────────
  {
    id: 'nice-work-if-you-can-get-it',
    rank: 158,
    title: 'Nice Work If You Can Get It',
    year: 1937,
    music: ['George Gershwin'],
    lyrics: ['Ira Gershwin'],
    origin: 'RKO film A Damsel in Distress (released November 1937), introduced by Fred Astaire.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/niceworkifyoucangetit.htm',
    firstRecording: {
      performer: 'Shep Fields and His Rippling Rhythm Orchestra (Bob Goday, vocal)',
      recorded: '1937-09-15',
      certainty: 'earliest-known',
      note: 'Bluebird B-7195, matrix BS-013807 (DAHR; CJS gives the same date). It is the earliest dated recording we found, about two months before the film opened; no source calls it the first. Fred Astaire’s hit with Ray Noble’s orchestra was recorded on October 17, 1937.',
    },
    facts: [
      'A Damsel in Distress, written by P. G. Wodehouse, was Astaire’s first RKO film without Ginger Rogers; her absence hurt it with critics and at the box office.',
      'In the film Astaire dances the number while playing a drum kit, a routine that drew rave reviews.',
      'The melody was a “trunk” song: its first phrase dates from 1930, under the working title “There’s No Stopping Me Now”.',
      'George Gershwin died of a brain tumour on July 11, 1937, aged 38, and never saw the finished film.',
      'The title was a common English expression of the day, and Ira reused his line about not asking for anything more from “I Got Rhythm”.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/niceworkifyoucangetit.htm' },
      { label: 'ClassicJazzStandards.com (recording dates)', url: 'https://www.classicjazzstandards.com/canciones/nice-work-if-you-can-get-it/' },
      { label: 'UCSB DAHR: recordings of September 15, 1937', url: 'https://adp.library.ucsb.edu/index.php/date/browse/1937-09-15' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 159. The Song Is You ─────────────────────────────
  {
    id: 'the-song-is-you',
    rank: 159,
    title: 'The Song Is You',
    year: 1932,
    music: ['Jerome Kern'],
    lyrics: ['Oscar Hammerstein II'],
    origin: 'Broadway musical Music in the Air (Alvin Theatre, opened November 8, 1932); introduced by Tullio Carminati and Natalie Hall.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/thesongisyou.htm',
    firstRecording: {
      performer: 'Jack Denny and His Waldorf-Astoria Orchestra (Paul Small, vocal)',
      recorded: '1932-11-11',
      certainty: 'earliest-known',
      note: 'Victor 24183, matrix BS-73946, New York, three days after the show opened (DAHR; CJS gives the same date). No source calls it the first recording, but it is the earliest we found; it was a hit, peaking at No. 12.',
    },
    facts: [
      'Music in the Air ran for 342 performances, closing in September 1933.',
      'It was one of Kern’s favourite melodies; he telephoned Hammerstein to play it to him as soon as he had finished it.',
      'In the show it is sung by a composer who finds his inspiration in the woman he loves, a scene noted for mixing romance with comedy.',
      'After a few recordings in 1932–34 the song dropped out of sight until 1945, when big bands such as Glenn Miller’s, Tommy Dorsey’s and Claude Thornhill’s revived it.',
      'The bridge jumps suddenly from C major to E major and then works its way back through a cycle of fifths, a move Alec Wilder singled out for praise.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/thesongisyou.htm' },
      cjs('the-song-is-you'),
      { label: 'UCSB DAHR: Victor matrix BS-73946', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800039582' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 160. I've Got You Under My Skin ─────────────────────────────
  {
    id: 'ive-got-you-under-my-skin',
    rank: 160,
    title: 'I’ve Got You Under My Skin',
    year: 1936,
    music: ['Cole Porter'],
    lyrics: ['Cole Porter'],
    origin: 'MGM film Born to Dance (released November 1936), introduced by Virginia Bruce.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/ivegotyouundermyskin.htm',
    firstRecording: {
      performer: 'Jimmy Dorsey and His Orchestra',
      recorded: '1936-08-05',
      certainty: 'earliest-known',
      note: 'Decca matrix DLA 537 (DAHR, seen through search-result snippets). It is the earliest commercial recording we found; no source calls it the first. CJS’s earliest is Hal Kemp’s of September 2, 1936. A fan site reports an unused MGM soundtrack take by Frances Langford dated August 2, 1936, which we could not verify.',
    },
    facts: [
      'Born to Dance was the first film for which Porter wrote the complete score, at a fee of $3,000 a week from MGM.',
      'Frances Langford was first lined up to sing it, but after Virginia Bruce auditioned the producers gave her the song; Langford still sang it on Decca’s set of songs from the film.',
      'It was nominated for the Academy Award for Best Original Song but lost to “The Way You Look Tonight”.',
      'Unusually for its time the song has no verse, and its form is a long A1–A2–B rather than the usual AABA.',
      'Frank Sinatra’s 1956 recording with Nelson Riddle’s arrangement, including Milt Bernhart’s trombone solo, became his signature version.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/ivegotyouundermyskin.htm' },
      cjs('i-ve-got-you-under-my-skin'),
      wiki('I%27ve_Got_You_Under_My_Skin'),
      { label: 'UCSB DAHR: Decca matrix DLA 537', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000266960' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },
];
