// Swingster catalog, tunes #171–#180 of https://www.jazzstandards.com/compositions/index.htm
//
// How this data was put together:
// - Song background ("facts") is paraphrased from each tune's JazzStandards.com page (compositions-1/).
// - Recording dates are ORIGINAL session dates, never reissue dates. ClassicJazzStandards.com (CJS) has pages
//   for only two tunes of this batch (I'm Getting Sentimental Over You, That Old Black Magic); the other dates
//   come from the UCSB Discography of American Historical Recordings (DAHR), jazzdisco.org session listings and
//   Wikipedia song/album articles.
// - Spotify is off limits for now, so every song's recordings list is still empty. The researched candidate
//   versions, with session dates, sources, likely Spotify albums and expected track lengths, are listed under
//   "Pending Spotify match" in research/first-recordings-171-180.md.

import type { Song } from '../catalog.ts';
import { cjs, wiki } from './helpers.ts';

export const songs: Song[] = [
  // ───────────────────────────── 171. Squeeze Me ─────────────────────────────
  {
    id: 'squeeze-me',
    rank: 171,
    title: 'Squeeze Me',
    year: 1925,
    music: ['Fats Waller'],
    lyrics: ['Clarence Williams'],
    origin: 'Fats Waller’s second published piece, adapted from an old bawdy blues called “The Boy in the Boat” and published by Clarence Williams.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/squeezeme.htm',
    firstRecording: {
      performer: 'William “Buster” Bailey (clarinet), with Clarence Todd (piano) and Buddy Christian (banjo)',
      recorded: '1925-05',
      certainty: 'documented',
      note: 'JazzStandards.com calls this obscure Buster Bailey record the song’s debut. jazzdisco.org dates the session to New York, May 20–27, 1925 (Banner 1563, issued as by William Bailey; also Oriole 442 as by Billy Ward). The first well-known versions followed that autumn: the Halfway House Orchestra in New Orleans (Columbia, September 25, 1925) and Clarence Williams’ Blue Five with Eva Taylor and Louis Armstrong (OKeh, October 26, 1925).',
    },
    facts: [
      'It was only the second piece Fats Waller ever published, and his first real success; publisher Clarence Williams had encouraged the young pianist to compose.',
      'The melody grew out of an old risqué blues known as “The Boy in the Boat”.',
      'Williams took the lyric credit, but Andy Razaf told a journalist in 1960 that he had actually written the words; Williams had a reputation for helping himself to other people’s songs.',
      'A Columbia field unit recorded New Orleans’ Halfway House Orchestra playing it in September 1925, and a month later Williams cut a vocal version with Eva Taylor, Louis Armstrong and Coleman Hawkins.',
      'Mildred Bailey made it one of her specialities, recording it in 1935 with Bunny Berigan, Johnny Hodges and Teddy Wilson and bringing the house down with it at a 1944 Esquire concert.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/squeezeme.htm' },
      wiki('Squeeze_Me'),
      { label: 'jazzdisco.org: Buster Bailey discography', url: 'https://www.jazzdisco.org/buster-bailey/discography/' },
      { label: 'UCSB DAHR: Columbia matrix W140997 (Halfway House Orchestra)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000030762' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 172. Somebody Loves Me ─────────────────────────────
  {
    id: 'somebody-loves-me',
    rank: 172,
    title: 'Somebody Loves Me',
    year: 1924,
    music: ['George Gershwin'],
    lyrics: ['B. G. DeSylva', 'Ballard MacDonald'],
    origin: 'Broadway revue George White’s Scandals of 1924 (opened June 30, 1924, at the Apollo Theatre); introduced by Winnie Lightner.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/somebodylovesme.htm',
    firstRecording: {
      performer: 'Paul Whiteman and His Orchestra',
      recorded: '1924-07-11',
      certainty: 'earliest-known',
      note: 'Victor matrix B-30380, New York, issued on Victor 19414 (DAHR). Wikipedia says the first recordings were several 1924–25 pop versions (Whiteman, Ray Miller, Marion Harris, Cliff Edwards) without naming one as first; Whiteman’s, made eleven days after the show opened, is the earliest dated one we found, and it went to No. 1.',
    },
    facts: [
      'It was written for the 1924 Scandals, the fourth and last edition of George White’s revue for which Gershwin composed the score; the show ran 196 performances.',
      'Winnie Lightner, who introduced it, was billed as Broadway’s “Song a Minute Girl” for her speedy delivery.',
      'Paul Whiteman’s record reached No. 1 in late 1924, with Ray Miller, Marion Harris and Cliff Edwards also charting.',
      'Fletcher Henderson’s 1930 record used an early Benny Carter arrangement, and Teddy Wilson cut it as a piano solo at his very first session in 1934.',
      'Players today usually alter Gershwin’s opening rhythm and swap his “blue note” C7 chord for an E-flat 9.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/somebodylovesme.htm' },
      wiki('Somebody_Loves_Me'),
      { label: 'UCSB DAHR: Victor matrix B-30380', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800004530' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 173. Woody'n You ─────────────────────────────
  {
    id: 'woody-n-you',
    rank: 173,
    title: 'Woody’n You',
    year: 1943,
    music: ['Dizzy Gillespie'],
    lyrics: [],
    origin: 'Instrumental Gillespie wrote for Woody Herman’s band (which never recorded it); also known as “Algo Bueno”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/woodynyou.htm',
    firstRecording: {
      performer: 'Coleman Hawkins and His Orchestra (with Dizzy Gillespie, Oscar Pettiford, Max Roach)',
      recorded: '1944-02-16',
      certainty: 'documented',
      note: 'JazzStandards.com says Hawkins is responsible for the first recording; Wikipedia says it was introduced on record by Hawkins in 1944. jazzdisco.org dates the Apollo session (matrix R-1000, Apollo 751) to February 16, 1944, New York. Collected on the CD Rainbow Mist.',
    },
    facts: [
      'Gillespie dedicated it to Woody Herman, who used it behind tap dancers but never recorded it.',
      'Coleman Hawkins’ 1944 session that introduced it, organized by Budd Johnson, has been hailed as the first recorded example of modern jazz; Metronome named the record the best of 1945.',
      'Gillespie’s 1947 big band recorded it as “Algo Bueno”, and with Chano Pozo on congas it became one of the landmarks of Afro-Cuban jazz.',
      'Its A section is a chain of half-diminished ii–V progressions moving around the circle of fifths.',
      'Miles Davis recorded it three times, including the fiery 1956 Prestige version with John Coltrane.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/woodynyou.htm' },
      wiki('Woody_%27n%27_You'),
      { label: 'jazzdisco.org: Dizzy Gillespie discography', url: 'https://www.jazzdisco.org/dizzy-gillespie/discography/' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 174. Limehouse Blues ─────────────────────────────
  {
    id: 'limehouse-blues',
    rank: 174,
    title: 'Limehouse Blues',
    year: 1922,
    music: ['Philip Braham'],
    lyrics: ['Douglas Furber'],
    origin: 'London West End revue A to Z (André Charlot, 1921); brought to Broadway by Gertrude Lawrence in André Charlot’s Revue of 1924.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/limehouseblues.htm',
    firstRecording: {
      performer: 'The Queen’s Dance Orchestra (directed by Jack Hylton)',
      recorded: '1922-08',
      certainty: 'earliest-known',
      note: 'An instrumental for HMV, London. JazzStandards.com dates it to August 1922 (the band recut it a month later as Jack Hylton’s Jazz Band); no exact session date or matrix was found. Wikipedia also mentions a June 1922 Ampico piano roll by Ferde Grofé, which is not a sound recording. No source calls the Hylton record the first.',
    },
    facts: [
      'Limehouse, an old Thames dockland district, was London’s Chinatown in the late 19th and early 20th century; the name comes from the area’s lime kilns, not from “limey” sailors.',
      'Gertrude Lawrence made it a showstopper on Broadway in 1924, and dance bands such as Paul Whiteman’s and Carl Fenton’s then turned it into a hit.',
      'Despite its title it is not a blues: the B section is closer to “Charleston”, and the opening chord moves were meant to sound exotic.',
      'Its dated lyrics are why it lives on mostly as an instrumental, often played at breakneck tempo.',
      'Fred Astaire danced to it in Ziegfeld Follies (1946), and Cannonball Adderley and John Coltrane burned through it in 1959.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/limehouseblues.htm' },
      wiki('Limehouse_Blues_(song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 175. One O'clock Jump ─────────────────────────────
  {
    id: 'one-o-clock-jump',
    rank: 175,
    title: 'One O’clock Jump',
    year: 1938,
    music: ['Count Basie'],
    lyrics: [],
    origin: 'Head arrangement of the Count Basie band at the Reno Club, Kansas City, worked out with Buster Smith and Eddie Durham; Basie’s theme song.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/oneoclockjump.htm',
    firstRecording: {
      performer: 'Count Basie and His Orchestra',
      recorded: '1937-07-07',
      certainty: 'earliest-known',
      note: 'Decca matrix 62332, New York, issued on Decca 1363 (DAHR). JazzStandards.com and Wikipedia call it the original recording, but JazzStandards.com wrongly dates it to Basie’s first Decca session (January 21, 1937) and also says a June 1937 radio broadcast already closes with the tune, so this is the earliest dated studio recording rather than a documented first.',
    },
    facts: [
      'The tune began as a riff number called “Blue Balls”; a radio announcer at the Reno Club refused to say that on air and, as it was nearly 1 a.m., renamed it “One O’clock Jump”.',
      'According to JazzStandards.com, the same announcer was also the first to call Basie “Count”.',
      'Alto saxophonist Buster Smith helped shape the arrangement but stayed in Kansas City and missed out on the credit.',
      'Basie made it his theme song and closed his concerts with it for some fifty years; it entered the Grammy Hall of Fame in 1979.',
      'Benny Goodman played it at his 1938 Carnegie Hall concert, and Lambert, Hendricks & Ross later set words to its solos.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/oneoclockjump.htm' },
      wiki('One_O%27Clock_Jump'),
      { label: 'UCSB DAHR: Decca matrix 62332', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000290445' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 176. I'm Getting Sentimental Over You ─────────────────────────────
  {
    id: 'im-getting-sentimental-over-you',
    rank: 176,
    title: 'I’m Getting Sentimental Over You',
    year: 1933,
    music: ['George Bassman'],
    lyrics: ['Ned Washington'],
    origin: 'Popular song taken up by the Dorsey Brothers as their radio theme; later Tommy Dorsey’s lifelong theme song.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/imgettingsentimentaloveryou.htm',
    firstRecording: {
      performer: 'Dorsey Brothers Orchestra (Jean Bowes, vocal; Bunny Berigan, trumpet)',
      recorded: '1932-09-24',
      certainty: 'documented',
      note: 'Wikipedia: the song was first released in 1932 by the Dorsey Brothers Orchestra with Jean Bowes (Brunswick); JazzStandards.com calls the 1932 Jean Bowes record Dorsey’s premier version. CJS gives the session date, September 24, 1932 (it names Columbia as the label). The copyright is dated 1933, hence the 1933 year on JazzStandards.com.',
    },
    facts: [
      'The Dorsey Brothers were famous for their quarrels; one fight on the bandstand reportedly ended with Tommy stamping on Jimmy’s new saxophone and Jimmy wrecking Tommy’s trombone.',
      'In 1935 Tommy walked out after Jimmy complained about a tempo, taking the band’s theme song with him; it earned him the nickname “The Sentimental Gentleman of Swing”.',
      'Tommy Dorsey’s October 1935 Victor recording became the arrangement he featured from then on.',
      'Alec Wilder thought of it less as a song than as a fine instrumental piece, and its wide range made it a showcase for Dorsey’s trombone.',
      'Composer George Bassman spent most of his career arranging for films; it remains his best-known song.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/imgettingsentimentaloveryou.htm' },
      cjs('i-m-getting-sentimental-over-you'),
      wiki('I%27m_Getting_Sentimental_over_You'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 177. Don't Worry 'Bout Me ─────────────────────────────
  {
    id: 'dont-worry-bout-me',
    rank: 177,
    title: 'Don’t Worry ’Bout Me',
    year: 1939,
    music: ['Rube Bloom'],
    lyrics: ['Ted Koehler'],
    origin: 'Cotton Club Parade of 1939 (the “World’s Fair” edition); introduced by Cab Calloway.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/dontworryboutme.htm',
    firstRecording: {
      performer: 'Les Brown and His Orchestra (Miriam Shaw, vocal)',
      recorded: '1939-02-28',
      certainty: 'earliest-known',
      note: 'Victor matrix BS-033774, New York, issued on Bluebird B-10161 (DAHR). JazzStandards.com says the cover versions began with Les Brown’s band in February; no source calls it the first recording. Hal Kemp’s (Bob Allen, vocal) was the first hit, per Wikipedia.',
    },
    facts: [
      'It was the only song from the 1939 Cotton Club Parade to make a splash, and the last show Koehler and Bloom wrote together.',
      'Rube Bloom started out writing novelty piano solos and wrote fewer than a hundred pieces in all.',
      'Alec Wilder praised Bloom’s melodies for their passion and taste, comparing the line to a brush stroke.',
      'Bands from Glenn Miller to Count Basie recorded it in 1939; Stan Getz cut it at his first session as a leader in 1946.',
      'Billie Holiday recorded it at her final studio sessions in March 1959.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/dontworryboutme.htm' },
      wiki('Don%27t_Worry_%27bout_Me'),
      { label: 'UCSB DAHR: Victor matrix BS-033774', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200036396' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 178. Imagination ─────────────────────────────
  {
    id: 'imagination',
    rank: 178,
    title: 'Imagination',
    year: 1939,
    music: ['Jimmy Van Heusen'],
    lyrics: ['Johnny Burke'],
    origin: 'Popular song (published 1940); introduced by Fred Waring and His Pennsylvanians.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/imagination.htm',
    firstRecording: {
      performer: 'Ella Fitzgerald and Her Famous Orchestra',
      recorded: '1940-02-15',
      certainty: 'earliest-known',
      note: 'Decca matrix 67198, New York, issued on Decca 3078 (DAHR; Wikipedia gives the same date). Glenn Miller recorded it four days later (February 19, 1940, Bluebird B-10622). Fred Waring introduced the song, but no dated Waring recording was found, and no source names a first recording.',
    },
    facts: [
      'Burke and Van Heusen wrote it soon after they met at the Remick publishing office, following “Oh, You Crazy Moon” and “Polka Dots and Moonbeams”.',
      'Producer Mark Sandrich heard it and wanted its composer in Hollywood, which led to the team’s long run of Bing Crosby films.',
      'Four versions charted in 1940, led by Glenn Miller’s; Tommy Dorsey’s featured a young Frank Sinatra.',
      'Van Heusen first wrote the tune as a teenager with different words.',
      'Its fans range from Sun Ra and Lennie Tristano to Jim Henson, who sang it on Sesame Street.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/imagination.htm' },
      wiki('Imagination_(1940_song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 179. If I Should Lose You ─────────────────────────────
  {
    id: 'if-i-should-lose-you',
    rank: 179,
    title: 'If I Should Lose You',
    year: 1935,
    music: ['Ralph Rainger'],
    lyrics: ['Leo Robin'],
    origin: 'Paramount film Rose of the Rancho (JazzStandards.com dates it 1935, Wikipedia 1936), apparently introduced by Gladys Swarthout.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/ifishouldloseyou.htm',
    firstRecording: {
      performer: 'Richard Himber and His Ritz-Carlton Hotel Orchestra (Stuart Allen, vocal)',
      recorded: '1935-10-21',
      certainty: 'earliest-known',
      note: 'Victor matrix BS-95540, New York, issued on Victor 25179 (DAHR). JazzStandards.com says Himber recorded it “in 1936” and reached No. 15; that is the chart year, the session was in October 1935. No source calls it the first recording.',
    },
    facts: [
      'Rose of the Rancho was Metropolitan Opera star Gladys Swarthout’s film debut, an operetta-style comedy about early California in which she also plays a masked bandit.',
      'Neither the film nor its score made much of an impression, and the song did not catch on at first.',
      'Charlie Parker’s 1949 recording with strings, from what JazzStandards.com calls the first album to pair a jazz soloist with strings, is what brought it to jazz players and singers.',
      'Hank Mobley’s 1960 Soul Station version made it a swinging hard-bop vehicle.',
      'Alec Wilder called it a very good song and an example of “safe gloom”.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/ifishouldloseyou.htm' },
      wiki('If_I_Should_Lose_You'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 180. That Old Black Magic ─────────────────────────────
  {
    id: 'that-old-black-magic',
    rank: 180,
    title: 'That Old Black Magic',
    year: 1942,
    music: ['Harold Arlen'],
    lyrics: ['Johnny Mercer'],
    origin: 'Paramount film Star Spangled Rhythm (1942); sung by Johnny Johnston and danced by Vera Zorina in a George Balanchine number.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/thatoldblackmagic.htm',
    firstRecording: {
      performer: 'Gordon Jenkins and His Orchestra',
      recorded: '1942-07-09',
      certainty: 'documented',
      note: 'Wikipedia: “It was first recorded by Gordon Jenkins and his Orchestra on July 9, 1942.” One secondary source adds that Johnny Johnston sang on it; not confirmed. Glenn Miller (July 15), Charlie Barnet (July 17), Judy Garland (July 26) and Freddie Slack with Margaret Whiting (July 31) followed within weeks (CJS; Wikipedia).',
    },
    facts: [
      'Star Spangled Rhythm was a morale-boosting wartime revue packed with nearly every star on Paramount’s lot.',
      'Mercer said the voodoo idea came from Cole Porter’s “You Do Something to Me”, and the biographers of Mercer and Judy Garland agree he wrote it with Garland in mind.',
      'Glenn Miller’s record went to No. 1 in 1943, his last chart-topper.',
      'It was nominated for the Academy Award for Best Original Song, and it survived even a demolition job by Spike Jones and His City Slickers.',
      'Billy Daniels made it his signature song, and Louis Prima and Keely Smith won a Grammy at the first ceremony for their 1958 version.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/thatoldblackmagic.htm' },
      cjs('that-old-black-magic'),
      wiki('That_Old_Black_Magic'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },
];
