// Swingster catalog, tunes #1145–#1152: swing-dance tunes added from outside JazzStandards.com's top 1000
// (no jazzStandardsUrl). Eight big-band swing numbers of 1940-1958 that dancers use for Lindy hop: five Count Basie
// sides (Feather Merchant, Cute, Whirly-Bird, Avenue C, Red Bank Boogie; the two Neal Hefti tunes come from the 1957-58
// Roulette albums) and three Duke Ellington sides from the Blanton-Webster band (Jumpin' Punkins, Harlem Air Shaft,
// Jack the Bear).
//
// How this data was put together:
// - Web research only (December 2026). Credits, first recordings and facts come from DAHR (adp.library.ucsb.edu;
//   its pages refused direct fetching, so every DAHR date is from a search snippet), Wikipedia song, album and artist
//   articles, Michael Pettersen's Count Basie discography by date on freddiegreen.org, the 45worlds 78 rpm listings,
//   the MacEwan FITT collection and MusicBrainz. See research/first-recordings-1145-1152.md for every candidate and
//   its source.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where only a year or a release year is known,
//   the research note says so. MusicBrainz is crowd-edited; dates resting on it alone are flagged in the note.
// - Rank 1145: DAHR dates the Basie session 17 November 1941 (Columbia matrix CO31765); the record came out later.
//   Rank 1146 and 1147: the Hefti sessions are dated to a day only by Pettersen's discography (single source); the
//   albums' own session ranges are in the notes. Rank 1148: the proposed date of 1944 is wrong for the first issued
//   recording (Columbia, 26 February 1945); an unissued broadcast of 12 April 1944 exists. Rank 1149: the first
//   recording is a Lang-Worth radio transcription (10 January 1944), the first retail record is the Columbia session of
//   6 December 1944. Rank 1150-1152: Ellington's Victor sides, dated by DAHR (search snippets).
// - Spotify matching is pending: every tune still has `recordings: []`.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 1145. Feather Merchant ─────────────────────────────
  {
    id: 'feather-merchant',
    rank: 1145,
    title: 'Feather Merchant',
    year: 1941,
    music: ['Count Basie', 'Jimmy Mundy'],
    lyrics: [],
    origin: 'Up-tempo Count Basie band number of 1941, credited to Basie and the arranger Jimmy Mundy. The band recorded it for Columbia (Okeh label family) in New York on 17 November 1941; the record was not issued until 1945, after the wartime recording ban. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Count Basie and His Orchestra',
      recorded: '1941-11-17',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists Columbia matrix CO31765, "Feather merchant", first recorded 17 November 1941; Pettersen\'s Basie discography gives the same date. A 45worlds listing pairs it with Ain\'t It the Truth on Columbia 36845 (USA); the release date was not read (a snippet suggests 1945). No earlier recording of the melody, under this or another title, was found.',
    },
    facts: [
      'The composer credit varies: Basie and Jimmy Mundy in most listings, Basie and Moody in a 45worlds listing of Columbia 36845.',
      'Stan Getz recorded it as a studio track at the end of Stan Getz at The Shrine (9 November 1954), and Buddy Rich\'s band played it at the Hollywood Palladium in March 1946.',
      'No later Count Basie version with a sourced date was found.',
    ],
    sources: [
      { label: 'DAHR: Count Basie, listing with Columbia matrix CO31765 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/mastertalent/detail/103042/Basie_Count?Matrix_page=100000' },
      { label: 'Pettersen Basie discography by date (freddiegreen.org)', url: 'https://m.freddiegreen.org/discog_cbo_date.html' },
      { label: '45worlds: Columbia 36845', url: 'https://www.45worlds.com/78rpm/record/36845' },
      { label: 'Wikipedia: Stan Getz at The Shrine', url: 'https://en.wikipedia.org/wiki/Stan_Getz_at_The_Shrine' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1146. Cute ─────────────────────────────
  {
    id: 'cute',
    rank: 1146,
    title: 'Cute',
    year: 1958,
    music: ['Neal Hefti'],
    lyrics: [],
    origin: 'Neal Hefti\'s medium-tempo swinger for the Count Basie band, first recorded on the album Basie Plays Hefti (Roulette, April 1958). Hefti\'s drum-led arrangement became a Basie staple and a favorite of dancers.',
    firstRecording: {
      performer: 'Count Basie and His Orchestra',
      recorded: '1958-04-14',
      certainty: 'earliest-known',
      note: 'Wikipedia dates the Basie Plays Hefti sessions to 3, 4 and 14 April 1958 at Capitol Studios, New York; Pettersen\'s discography (single source) puts Cute on 14 April. AllMusic calls the album track the tune\'s "initial recording". No earlier version, by Hefti or anyone else, was found; a 1958 sheet-music edition credits Hefti and Stanley Styne.',
    },
    facts: [
      'Wikipedia\'s Neal Hefti article lists a Hefti-band version on his 1962 album Jazz Pops (Reprise).',
      'Basie\'s 31 May 1959 live set at the Americana Hotel, Miami, includes Cute, but only as a bonus track on the CD reissue of Breakfast Dance and Barbecue.',
      'The Frank Capp Juggernaut recorded it on In a Hefti Bag (Concord, March 1995; track presence from MusicBrainz).',
    ],
    sources: [
      { label: 'Wikipedia: Basie Plays Hefti', url: 'https://en.wikipedia.org/wiki/Basie_Plays_Hefti' },
      { label: 'Pettersen Basie discography by date (freddiegreen.org)', url: 'https://m.freddiegreen.org/discog_cbo_date.html' },
      { label: 'Wikipedia: Neal Hefti', url: 'https://en.wikipedia.org/wiki/Neal_Hefti' },
      { label: 'Wikipedia: Breakfast Dance and Barbecue', url: 'https://en.wikipedia.org/wiki/Breakfast_Dance_and_Barbecue' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1147. Whirly-Bird ─────────────────────────────
  {
    id: 'whirly-bird',
    rank: 1147,
    title: 'Whirly-Bird',
    year: 1957,
    music: ['Neal Hefti'],
    lyrics: [],
    origin: 'Neal Hefti\'s up-tempo showcase for the Count Basie band, recorded for the album The Atomic Mr. Basie (Roulette) on 21-22 October 1957 with Eddie "Lockjaw" Davis among the tenor soloists. It stayed in Basie\'s live book for decades and is used by dancers for Lindy hop.',
    firstRecording: {
      performer: 'Count Basie and His Orchestra',
      recorded: '1957-10-21',
      certainty: 'earliest-known',
      note: 'Wikipedia dates The Atomic Mr. Basie to 21-22 October 1957 at Capitol Studios, New York, without per-track dates; Pettersen\'s discography (single source) gives 21 October for Whirly-Bird, and MusicBrainz relationships (crowd-edited) agree. Wikipedia spells the album track Whirlybird (3:46). No earlier recording was found.',
    },
    facts: [
      'Pettersen lists later Basie live versions of 1959-04-24, 1962-08-11, 1966-01-26 (Live at the Sands) and 1975-07-19 (Montreux).',
      'The Wess-Edison Orchestra (live in Japan, 1989) and the Frank Capp Juggernaut (1995) recorded it on Basie tribute albums.',
    ],
    sources: [
      { label: 'Wikipedia: The Atomic Mr. Basie', url: 'https://en.wikipedia.org/wiki/The_Atomic_Mr._Basie' },
      { label: 'Pettersen Basie discography by date (freddiegreen.org)', url: 'https://m.freddiegreen.org/discog_cbo_date.html' },
      { label: 'Wikipedia: Live at the Sands (Before Frank)', url: 'https://en.wikipedia.org/wiki/Live_at_the_Sands_(Before_Frank)' },
      { label: 'Wikipedia: Fun Time (Count Basie album)', url: 'https://en.wikipedia.org/wiki/Fun_Time_(Count_Basie_album)' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1148. Avenue C ─────────────────────────────
  {
    id: 'avenue-c',
    rank: 1148,
    title: 'Avenue C',
    year: 1944,
    music: ['Buck Clayton'],
    lyrics: [],
    origin: 'Up-tempo blues by the trumpeter Buck Clayton, played by the Count Basie band from 1944 (Clayton was drafted that year). Basie\'s first issued recording was made for Columbia in New York on 26 February 1945, listed as "Avenue C (Strings out)"; Lambert, Hendricks and Ross later added words.',
    firstRecording: {
      performer: 'Count Basie and His Orchestra',
      recorded: '1945-02-26',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists Columbia matrix CO34352, "Avenue C (Strings out)", 26 February 1945; Pettersen\'s discography and MusicFactsDB agree. The proposed date of 1944 does not hold for an issued record: the only 1944 version found is a broadcast transcription of 12 April 1944 (Pettersen; first issued on the 1995 CD Old Manuscripts), not issued at the time. The original 1945 issue number was not found, and no Columbia 78 of this side turned up.',
    },
    facts: [
      'A V-Disc titled "Basie Strides Again (Along Avenue C)" exists on the Golden Years V-Disc set (1944-45); whether it is this tune and its date were not established.',
      'Lambert, Hendricks and Ross recorded a vocal version for Sing a Song of Basie (sessions 26 August to 26 November 1957).',
      'Basie remade it for The Count Basie Story (Roulette, June-July 1960).',
    ],
    sources: [
      { label: 'DAHR: Count Basie, listing with Columbia matrix CO34352 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/mastertalent/detail/103042/Basie_Count?Matrix_page=100000' },
      { label: 'Pettersen Basie discography by date (freddiegreen.org)', url: 'https://m.freddiegreen.org/discog_cbo_date.html' },
      { label: 'MusicFactsDB: Avenue C', url: 'https://musicfactsdb.com/Recording/Index/2479973' },
      { label: 'Wikipedia: Sing a Song of Basie', url: 'https://en.wikipedia.org/wiki/Sing_a_Song_of_Basie' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1149. Red Bank Boogie ─────────────────────────────
  {
    id: 'red-bank-boogie',
    rank: 1149,
    title: 'Red Bank Boogie',
    year: 1944,
    music: ['Count Basie', 'Buck Clayton'],
    lyrics: [],
    origin: 'Boogie-woogie number for the Count Basie band, named for Basie\'s home town in New Jersey (also known as G.I. Stomp). Basie first recorded it for a Lang-Worth radio transcription in January 1944; the retail record came from a Columbia session of 6 December 1944 and was issued as Columbia 36766 in January 1945.',
    firstRecording: {
      performer: 'Count Basie and His Orchestra',
      recorded: '1944-12-06',
      certainty: 'earliest-known',
      note: 'First retail record: Columbia matrix CO33956, 6 December 1944 (DAHR snippet), issued on Columbia 36766 in January 1945. An earlier Lang-Worth radio transcription of 10 January 1944 (Pettersen, single source) went to radio stations only, so it does not count as issued at the time. Pettersen\'s discography (single source) dates the Lang-Worth transcription version to 10 January 1944 (issued on the CD The Lang-Worth Transcriptions). Lang-Worth discs went to radio stations only, so this is a transcription-only issue. The first retail version is Columbia matrix CO33956 of 6 December 1944 (DAHR snippet), issued on Columbia 36766 (45worlds), backed with I Didn\'t Know About You.',
    },
    facts: [
      'Composer credit is Basie and Buck Clayton in a 45worlds listing and MusicBrainz.',
      'The UK Parlophone R 2992 (February 1946, per 45worlds) pairs it with Jimmy\'s Blues.',
      'Basie recorded it again for The Count Basie Story (Roulette, June 1960).',
      'A Teddy Wilson Sextet Red Bank Boogie from 1944 appears on a Classics reissue; its session date and whether it is the same tune were not established.',
    ],
    sources: [
      { label: 'DAHR: Count Basie, listing with Columbia matrix CO33956 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/mastertalent/detail/103042/Basie_Count?Matrix_page=100000' },
      { label: 'Pettersen Basie discography by date (freddiegreen.org)', url: 'https://m.freddiegreen.org/discog_cbo_date.html' },
      { label: '45worlds: Columbia 36766', url: 'https://mail.45worlds.com/78rpm/record/36766' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1150. Jumpin' Punkins ─────────────────────────────
  {
    id: 'jumpin-punkins',
    rank: 1150,
    title: 'Jumpin\' Punkins',
    year: 1941,
    music: ['Mercer Ellington'],
    lyrics: [],
    origin: 'Mercer Ellington\'s riff number for the Duke Ellington orchestra, recorded for Victor in Hollywood on 15 February 1941 with Jimmy Blanton on bass. It was issued on Victor 27356 that March, and it is a Lindy hop favorite.',
    firstRecording: {
      performer: 'Duke Ellington and His Famous Orchestra',
      recorded: '1941-02-15',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists Victor matrix PBS-055284, take 2, Hollywood, 15 February 1941, issued on Victor 27356 (released 14 March 1941, coupled with Blue Serge). A MacEwan FITT entry gives a different matrix number for the same date. No earlier recording of the melody, under this or another title, was found.',
    },
    facts: [
      'DAHR credits Mercer Ellington as composer.',
      'Cecil Taylor and Buell Neidlinger recorded it in January 1961 for Candid; the album was first issued in 1977 in Japan.',
      'Jimmy Rowles (1981) and the Jukka Eskola Soul Trio (2016) recorded it; those dates rest on MusicBrainz and a search snippet.',
    ],
    sources: [
      { label: 'DAHR: Victor matrix PBS-055284, Jumpin\' punkins', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200046307' },
      { label: 'DAHR: Victor 27356', url: 'https://adp.library.ucsb.edu/index.php/objects/detail/25353/Victor_27356' },
      { label: 'Wikipedia: Jumpin\' Punkins (Cecil Taylor album)', url: 'https://en.wikipedia.org/wiki/Jumpin%27_Punkins' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1151. Harlem Air Shaft ─────────────────────────────
  {
    id: 'harlem-air-shaft',
    rank: 1151,
    title: 'Harlem Air Shaft',
    year: 1940,
    music: ['Duke Ellington'],
    lyrics: [],
    origin: 'Duke Ellington\'s portrait of the noises that come up an apartment-house air shaft in Harlem, recorded by his orchestra for Victor in New York on 22 July 1940 (Cootie Williams on trumpet) and issued that August on Victor 26731. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Duke Ellington and His Famous Orchestra',
      recorded: '1940-07-22',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists Victor matrix BS-054606, Harlem air-shaft, New York (Victor Studio 2), 22 July 1940, issued on Victor 26731 (coupled with Sepia Panorama per a catalogue record; Wikipedia gives August 1940 as the release). A MacEwan FITT entry dates the side 24 July 1940 with matrix 054625; DAHR\'s 22 July is used. No earlier version was found.',
    },
    facts: [
      'Wikipedia credits Duke Ellington as composer and Cootie Williams as the trumpet soloist on the original record.',
      'Ellington played it live at the Crystal Ballroom, Fargo, on 7 November 1940 (first issued in 1978).',
      'The Jazz at Lincoln Center Orchestra recorded it live in 1998 (Live in Swing City, 1999).',
    ],
    sources: [
      { label: 'DAHR: Victor matrix BS-054606, Harlem air-shaft', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200045903' },
      { label: 'Wikipedia: Harlem Air Shaft', url: 'https://en.wikipedia.org/wiki/Harlem_Air_Shaft' },
      { label: 'Wikipedia: Duke Ellington at Fargo, 1940 Live', url: 'https://en.wikipedia.org/wiki/Duke_Ellington_at_Fargo,_1940_Live' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1152. Jack the Bear ─────────────────────────────
  {
    id: 'jack-the-bear',
    rank: 1152,
    title: 'Jack the Bear',
    year: 1940,
    music: ['Duke Ellington'],
    lyrics: [],
    origin: 'Duke Ellington feature for the bassist Jimmy Blanton, recorded for Victor in Chicago on 6 March 1940 and issued on Victor 26536 later that month. It is one of the first records to put the string bass up front as a solo voice, and dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Duke Ellington and His Famous Orchestra',
      recorded: '1940-03-06',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists Victor matrix BS-044888, take 1A, Chicago, 6 March 1940, issued on Victor 26536 (released 22 March 1940, coupled with Morning Glory), with a Blanton solo noted from the Victor ledgers. A MacEwan FITT entry gives a conflicting matrix assignment; DAHR is used. No earlier recording was found.',
    },
    facts: [
      'Oscar Pettiford recorded it on his 10-inch LP Basically Duke (Bethlehem, 17 December 1954).',
      'The Modern Jazz Quartet recorded it on For Ellington (1-3 February 1988).',
    ],
    sources: [
      { label: 'DAHR: Victor matrix BS-044888, Jack the Bear', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200041185' },
      { label: 'DAHR: Victor 26536', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/24795' },
      { label: 'Wikipedia: Basically Duke', url: 'https://en.wikipedia.org/wiki/Basically_Duke' },
      { label: 'Wikipedia: For Ellington', url: 'https://en.wikipedia.org/wiki/For_Ellington' },
    ],
    recordings: [], // TODO pending Spotify match
  },
];
