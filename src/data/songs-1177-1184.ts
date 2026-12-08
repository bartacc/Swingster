// Swingster catalog, tunes #1177–#1184: swing-dance tunes added from outside JazzStandards.com's top 1000
// (no jazzStandardsUrl). Eight numbers that dancers use for Lindy hop: Tommy Dorsey's Well, Git It!, four Cab Calloway
// numbers (The Jumpin' Jive, Are You Hep to the Jive?, Pickin' the Cabbage, Reefer Man) and three Andrews Sisters hits
// (Hold Tight, Joseph! Joseph!, Boogie Woogie Bugle Boy).
//
// How this data was put together:
// - Web research only (December 2026). Credits, first recordings and facts come from DAHR (adp.library.ucsb.edu;
//   its pages refused direct fetching, so every DAHR date is from a search snippet), Wikipedia song and artist
//   articles, the Cab Calloway discography at Jazzdisco, SecondHandSongs, Penn's Freedman Jewish Sound Archive,
//   45worlds 78 rpm listings (search snippets only; the host did not resolve), and MusicBrainz. See
//   research/first-recordings-1177-1184.md for every candidate and its source.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where only a year or a release year is known,
//   the research note says so. MusicBrainz is crowd-edited; dates resting on it alone are flagged in the note.
// - Rank 1177: the Victor session was 9 March 1942 in Hollywood (DAHR snippet). Rank 1178: the first recording is NOT
//   Calloway's: Lionel Hampton's Victor session of 13 June 1939 (DAHR snippet) came a month before Calloway's Vocalion
//   session of 17 July 1939; Butch Stone with Van Alexander (21 June) and Jimmy Dorsey (14 July) also came first.
//   Rank 1179: the OKeh session was 28 August 1940 in New York; composers Cab Calloway and Buck Ram (SecondHandSongs,
//   MusicBrainz). Rank 1180: the Vocalion session was 8 March 1940 in Chicago; Gillespie is the composer and plays trumpet.
//   Rank 1181: Calloway's session was 9 June 1932 (DAHR snippet), eight days before Harlan Lattimore's Columbia side of
//   17 June 1932; no Don Redman record of "Reefer Man" was found (his reefer title is "Chant of the Weed", a different
//   tune). Rank 1182: Sidney Bechet's session of 16 November 1938 came five days before the Andrews Sisters' Decca
//   session of 21 November 1938; his label is Vocalion per Wikipedia (a catalog number was not confirmed).
//   Rank 1183: the Andrews Sisters' Decca session was 21 February 1938; the melody is the Yiddish "Yosl, Yosl" and
//   Nellie Casman's Columbia record of October 1923 is the earlier recording found (the identification of that side with
//   the melody rests on titles and credits, not on listening). Rank 1184: the Decca session was 2 January 1941 in
//   Hollywood; Mitchell Ayres (20 January) and Woody Herman (22 January) followed.
// - Spotify matching is pending: every tune still has `recordings: []`.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 1177. Well, Git It! ─────────────────────────────
  {
    id: 'well-git-it',
    rank: 1177,
    title: 'Well, Git It!',
    year: 1942,
    music: ['Sy Oliver'],
    lyrics: [],
    origin: 'A 1942 Sy Oliver instrumental written and arranged for Tommy Dorsey\'s orchestra, built around trumpet, trombone and clarinet solos. The band recorded it for Victor in Hollywood on 9 March 1942 (DAHR search snippet, matrix PBS-072172), issued as Victor 27887. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Tommy Dorsey and His Orchestra',
      recorded: '1942-03-09',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet; its pages refused direct fetching) lists Victor matrix PBS-072172, "Well, git it!", made 9 March 1942 in Hollywood, credited to Sy Oliver and issued on Victor 27887 (coupled with "Somewhere a Voice Is Calling"). No earlier recording was found; the V-Disc 86 and Victor 20-2508 issues are later pressings of the same side.',
    },
    facts: [
      'DAHR\'s label listing names Ziggy Elman and Chuck Peterson (trumpets), Tommy Dorsey (trombone), Don Lodice (tenor saxophone), Milt Raskin (piano) and Heinie Beau (clarinet); a sheet-music listing names Jimmy Dorsey instead of Beau, which DAHR does not support.',
      'Victor reissued the side as 20-2508 in 1947 and the Army issued it as V-Disc 86; neither is the first recording.',
      'A discussion thread cites Bruyninckx for a Hollywood version of about April 1944 and "14 known Dorsey versions from the 40s"; none of those was dated from a primary source, so they are not used.',
    ],
    sources: [
      { label: 'DAHR: Victor matrix PBS-072172 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200054357' },
      { label: 'DAHR: Victor 27887 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/25923' },
      { label: 'DAHR: Victor 20-2508 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/16588' },
      { label: 'Discogs: Tommy Dorsey, Well Git It (Victor 27887)', url: 'https://www.discogs.com/release/12828906-Tommy-Dorsey-And-His-Orchestra-Somewhere-A-Voice-Is-Calling-Well-Git-It' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1178. The Jumpin' Jive (Jim Jam Jump) ─────────────────────────────
  {
    id: 'the-jumpin-jive',
    rank: 1178,
    title: 'The Jumpin\' Jive (Jim Jam Jump)',
    year: 1939,
    music: ['Cab Calloway', 'Frank Froeba', 'Jack Palmer'],
    lyrics: [],
    origin: 'A 1939 jive number credited to Cab Calloway, Frank Froeba and Jack Palmer (Wikipedia), a million-seller for Calloway (Vocalion, 17 July 1939, number 2 on the pop chart). It was not Calloway who recorded it first: Lionel Hampton\'s orchestra made it for Victor on 13 June 1939 (DAHR search snippet), a month earlier. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Lionel Hampton and His Orchestra',
      recorded: '1939-06-13',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists Victor matrix BS-037631, "The jumpin\' jive (Jim, jam, jump)", Hampton as vocalist, recorded 13 June 1939 at Studio 2, New York, and issued on Victor 26304 (coupled with "Memories of You"); a 45worlds snippet gives the same date and a release of 10 July 1939. Butch Stone with Van Alexander followed on 21 June 1939 (Bluebird B-10330), Jimmy Dorsey on 14 July 1939, and Calloway on 17 July 1939 (Vocalion 5005). The Hampton date rests on DAHR and 45worlds snippets and one BnF record; the premise that Calloway was first is not supported.',
    },
    facts: [
      'Wikipedia states the song was "originally recorded" by Calloway on 17 July 1939; DAHR\'s Hampton and Van Alexander entries and the Dorsey entry are all earlier or within days.',
      'Calloway\'s side is Vocalion 5005, matrix WM1057 (Jazzdisco, DAHR snippet), session New York, 17 July 1939.',
      'Joe Jackson\'s Jumpin\' Jive (A&M, single June 1981) made the title a revival-era hit; it is the same song.',
    ],
    sources: [
      { label: 'DAHR: Victor matrix BS-037631, Lionel Hampton (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200037840' },
      { label: 'DAHR: Victor matrix BS-037738, Butch Stone and Van Alexander (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200037917' },
      { label: 'DAHR: Bluebird B-10330 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/58972' },
      { label: 'DAHR: Master matrix WM1057, Cab Calloway (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000668560' },
      { label: 'Jazzdisco: Cab Calloway discography', url: 'https://www.jazzdisco.org/cab-calloway/discography/' },
      { label: 'Wikipedia: Jumpin\' Jive', url: 'https://en.wikipedia.org/wiki/Jumpin%27_Jive' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1179. Are You Hep to the Jive? ─────────────────────────────
  {
    id: 'are-you-hep-to-the-jive',
    rank: 1179,
    title: 'Are You Hep to the Jive?',
    year: 1940,
    music: ['Cab Calloway', 'Buck Ram'],
    lyrics: [],
    origin: 'A 1940 Cab Calloway jive number, also listed as "(Yas, Yas)". The orchestra recorded it for OKeh in New York on 28 August 1940, issued as OKeh 5804 (coupled with "Sunset"). Composers per SecondHandSongs and MusicBrainz: Calloway and Buck Ram. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Cab Calloway and His Orchestra',
      recorded: '1940-08-28',
      certainty: 'earliest-known',
      note: 'Jazzdisco lists the session as New York, 28 August 1940, matrix 28515-1, OKeh 5804; MusicBrainz gives the same date and SecondHandSongs an October 1940 release. A DAHR page for the matrix was not found. No earlier recording was found.',
    },
    facts: [
      'The OKeh label spelling in SecondHandSongs is "Are You Hep To The Jive! (Yas, Yas)".',
      'Columbia/Legacy named a 1994 compilation Are You Hep to the Jive? (CK 57645), a reissue and not a recording of 1994.',
      'One database entry says an audio fingerprint of a streaming track labelled with this title matches "Are You All Reet?"; the date and issue above come from the Jazzdisco listing.',
    ],
    sources: [
      { label: 'Jazzdisco: Cab Calloway discography', url: 'https://www.jazzdisco.org/cab-calloway/discography/' },
      { label: 'SecondHandSongs: Are You Hep To The Jive! (Yas, Yas)', url: 'https://secondhandsongs.com/submission/101740' },
      { label: 'MusicBrainz: Cab Calloway', url: 'https://musicbrainz.org/artist/315bd083-892b-4e76-a9f0-91a7408168fc' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1180. Pickin' the Cabbage ─────────────────────────────
  {
    id: 'pickin-the-cabbage',
    rank: 1180,
    title: 'Pickin\' the Cabbage',
    year: 1940,
    music: ['Dizzy Gillespie'],
    lyrics: [],
    origin: 'A 1940 instrumental composed by Dizzy Gillespie while he was in Cab Calloway\'s trumpet section and recorded by the orchestra in Chicago on 8 March 1940, issued as Vocalion 5467 (coupled with "Paradiddle"). Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Cab Calloway and His Orchestra',
      recorded: '1940-03-08',
      certainty: 'earliest-known',
      note: 'Jazzdisco lists the session as Chicago, 8 March 1940, matrix WM-2983-A, Vocalion 5467; MusicFactsDB and Discogs agree on the date (Discogs also shows the Conqueror twin, 9467). Gillespie plays trumpet on it. No earlier recording was found; the label\'s composer credit was not checked (Presto and Discogs credit Gillespie).',
    },
    facts: [
      'No later studio remake under Gillespie\'s own name was found, and later cover versions (AllMusic lists Dave Douglas) could not be dated.',
      'The side appears on many compilations (for example The Dizzy Gillespie Story 1939-1950); these are reissues.',
    ],
    sources: [
      { label: 'Jazzdisco: Cab Calloway discography', url: 'https://www.jazzdisco.org/cab-calloway/discography/' },
      { label: 'MusicFactsDB: Pickin\' the Cabbage', url: 'https://musicfactsdb.com/Recording/Index/5601583' },
      { label: 'Discogs: Calloway, Pickin\' the Cabbage / Paradiddle', url: 'https://www.discogs.com/release/26653946-Cab-Calloway-And-His-Orchestra-Paradiddle-Pickin-The-Cabbage' },
      { label: 'Presto: Gillespie, Pickin\' the Cabbage', url: 'https://www.prestoclassical.co.uk/jazz/works/315486--gillespie-d-pickin-the-cabbage/browse' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1181. Reefer Man ─────────────────────────────
  {
    id: 'reefer-man',
    rank: 1181,
    title: 'Reefer Man',
    year: 1932,
    music: ['J. Russel Robinson'],
    lyrics: ['Andy Razaf'],
    origin: 'A 1932 song about a marijuana smoker, music by J. Russel Robinson and words by Andy Razaf. Cab Calloway\'s orchestra recorded it in New York on 9 June 1932 (DAHR search snippet, ARC matrix 11923; issued on UK Brunswick 1387 and US Brunswick 6340 per Discogs listings), eight days before Harlan Lattimore and his Connie\'s Inn Orchestra made it for Columbia. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Cab Calloway and His Orchestra',
      recorded: '1932-06-09',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists ARC matrix 11923, "Reefer man", Cab Calloway Orchestra, 9 June 1932; MusicBrainz and a UK Brunswick 1387 upload give the same date. The Lattimore side (Columbia matrix W152220, Columbia 2678-D, Claude Jones vocal) is 17 June 1932 (DAHR snippet), so Calloway is earliest by eight days. No Don Redman record of "Reefer Man" was found.',
    },
    facts: [
      'Wikipedia says Calloway first recorded it; DAHR\'s dates support this over Lattimore by eight days.',
      'Don Redman\'s related reefer record is "Chant of the Weed" (Brunswick 6211, 24 September 1931, DAHR snippet), a different tune; the premise of a 1932 Redman "Reefer Man" found no support.',
      'One source says Stuff Smith and the Onyx Club Boys first recorded it in 1936; that is later than 1932 and no DAHR entry for it was found.',
    ],
    sources: [
      { label: 'DAHR: Cab Calloway Orchestra, ARC matrix 11923 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/mastertalent/detail/112476/Cab_Calloway_Orchestra?Matrix_page=100000' },
      { label: 'DAHR: Columbia matrix W152220, Harlan Lattimore (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000041716' },
      { label: 'DAHR: Columbia 2678-D (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/198446' },
      { label: 'Wikipedia: Have You Ever Met That Funny Reefer Man', url: 'https://en.wikipedia.org/wiki/Have_You_Ever_Met_That_Funny_Reefer_Man' },
      { label: 'Discogs: Calloway, Angeline / Reefer Man (UK Brunswick 1387)', url: 'https://www.discogs.com/release/17407252-Cab-Calloway-And-His-Orchestra-Angeline-Reefer-Man' },
      { label: 'MusicBrainz: Chronological Classics, Cab Calloway 1932', url: 'https://musicbrainz.org/release/0f0affd0-c188-4ab2-bd65-6faedd76ff8d' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1182. Hold Tight (Want Some Sea Food Mama) ─────────────────────────────
  {
    id: 'hold-tight',
    rank: 1182,
    title: 'Hold Tight (Want Some Sea Food Mama)',
    year: 1938,
    music: ['Leonard Ware', 'Jerry Brandow', 'Willie Spottswood', 'Leonard Kent', 'Edward Robinson'],
    lyrics: [],
    origin: 'A 1938 novelty about wanting sea food that became a hit for the Andrews Sisters and Fats Waller. Sidney Bechet\'s orchestra recorded it first, on 16 November 1938; the Andrews Sisters followed for Decca on 21 November 1938 (matrix 64757, DAHR snippet) in a cleaner-lyric version. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Sidney Bechet and His Orchestra',
      recorded: '1938-11-16',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists master matrix M925, "Hold tight (Want some sea food, mama)", Sidney Bechet Orchestra, 16 November 1938, with the Two Fishmongers vocal; Wikipedia gives Vocalion as the label (a catalog number was not confirmed, and one DAHR search result points to OKeh 4537). MusicBrainz also dates it 16 November 1938. The Andrews Sisters (Decca matrix 64757) are 21 November 1938 and Fats Waller (Bluebird B-10116) 19 January 1939.',
    },
    facts: [
      'Credits are unsettled: SecondHandSongs lists Leonard Kent, Edward Robinson, Jerry Brandow, Willie Spottswood and Leonard Ware; Wikipedia credits Ware and Bechet and mentions later royalty lawsuits.',
      'Wikipedia says the Andrews Sisters recorded it with Jimmy Dorsey\'s band; the DAHR snippet lists only the matrix and date.',
      'A Tommy Dorsey "Hold tight, hold tight" (Skeets Herfurt, 9 February 1939) was not issued and is a different title.',
    ],
    sources: [
      { label: 'Wikipedia: Hold Tight (Sidney Bechet song)', url: 'https://en.wikipedia.org/wiki/Hold_Tight_(Sidney_Bechet_song)' },
      { label: 'DAHR: Master matrix M925, Sidney Bechet (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000668437' },
      { label: 'DAHR: Decca matrix 64757, Andrews Sisters (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000292870' },
      { label: 'DAHR: Victor matrix BS-031534, Fats Waller (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200035476' },
      { label: 'MusicBrainz: Hold Tight', url: 'https://musicbrainz.org/work/14ba9a44-c02d-4e21-b12e-a1fa2c2a4569' },
      { label: 'SecondHandSongs: Hold Tight', url: 'https://secondhandsongs.com/work/55465/versions' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1183. Joseph! Joseph! ─────────────────────────────
  {
    id: 'joseph-joseph',
    rank: 1183,
    title: 'Joseph! Joseph!',
    year: 1938,
    music: ['Samuel Steinberg', 'Nellie Casman'],
    lyrics: ['Sammy Cahn', 'Saul Chaplin'],
    origin: 'The English version (words by Sammy Cahn and Saul Chaplin) of the Yiddish song "Yosl, Yosl" by Samuel Steinberg and Nellie Casman, written in 1923. The Andrews Sisters recorded it for Decca in New York on 21 February 1938 (matrix 63300, Decca 1691). Casman recorded a "Yosef" for Columbia in October 1923, which is the earliest record of the melody found. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Nellie Casman',
      recorded: '1923-10',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists Columbia matrix 89459, "Yosef", Nellie Casman, October 1923, New York, issued on Columbia 8003-F (coupled with "Yoineh"), composer S. Steinberg marked unverified; Penn\'s Freedman archive lists the same record as "Yosl". That this side is the melody of "Joseph! Joseph!" follows from the titles and credits and was not checked by listening. The English version\'s first recording is the Andrews Sisters, 21 February 1938 (DAHR matrix 63300, Decca 1691).',
    },
    facts: [
      'Jimmy Dorsey and his orchestra recorded it for Decca on 16 March 1938 (matrix 63431, DAHR snippet), weeks after the Andrews Sisters.',
      'Later versions found include Alexander Tsfasman\'s Russian-language one of 30 May 1939 (MusicBrainz only) and a 1977 version by Nino Ferrer.',
      'The Andrews Sisters\' side was later coupled with "Bei Mir Bist Du Schoen" on Decca 23605, a reissue.',
    ],
    sources: [
      { label: 'DAHR: Decca matrix 63300, Andrews Sisters (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000291413' },
      { label: 'DAHR: Decca 1691 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/310641' },
      { label: 'DAHR: Columbia matrix 89459, Nellie Casman (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000114974' },
      { label: 'DAHR: Columbia 8003-F (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/223434' },
      { label: 'Penn Freedman Jewish Sound Archive: Casman, Yoyne / Yosl', url: 'https://digital.library.upenn.edu/webbin/freedman/lookupalbum?catlg=013e' },
      { label: 'French Wikipedia: Joseph Joseph', url: 'https://fr.wikipedia.org/wiki/Joseph_Joseph' },
      { label: 'MusicBrainz: Joseph Joseph', url: 'https://musicbrainz.org/work/500c6dc7-7481-4127-9dde-ef0448901f94' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1184. Boogie Woogie Bugle Boy ─────────────────────────────
  {
    id: 'boogie-woogie-bugle-boy',
    rank: 1184,
    title: 'Boogie Woogie Bugle Boy',
    year: 1940,
    music: ['Hughie Prince'],
    lyrics: ['Don Raye'],
    origin: 'A 1940 boogie-woogie song by Don Raye and Hughie Prince, written for the film Buck Privates (1941). The Andrews Sisters recorded it for Decca in Hollywood on 2 January 1941 (matrix DLA 2326, Decca 3598), and it reached number 6 on the pop chart. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'The Andrews Sisters',
      recorded: '1941-01-02',
      certainty: 'documented',
      note: 'DAHR (search snippet) lists Decca matrix DLA 2326, take B, 2 January 1941, Los Angeles, with the Vic Schoen orchestra, issued as Decca 3598 (coupled with "Bounce Me Brother, with a Solid Four"); Wikipedia and other sources give the same date. Mitchell Ayres (Victor, 20 January 1941) and Woody Herman (Decca, 22 January 1941) followed. DAHR leaves the composer blank for this matrix; Wikipedia credits Raye and Prince.',
    },
    facts: [
      'Wikipedia: the melody follows the template of Raye and Prince\'s "Beat Me Daddy, Eight to the Bar", and it began as "Boogie Woogie Bugler" for Lou Costello.',
      'Bette Midler\'s remake on The Divine Miss M (Atlantic, 7 November 1972) was a single in May 1973 and reached number 8.',
      'The Andrews Sisters recorded it again (a V-Disc of 1944 and later remakes); only the Decca record is the first.',
    ],
    sources: [
      { label: 'DAHR: Decca matrix DLA 2326 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000268749' },
      { label: 'DAHR: Decca 3598 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/312548' },
      { label: 'DAHR: Decca matrix 68610, Woody Herman (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000296723' },
      { label: 'DAHR: Victor matrix BS-058892, Mitchell Ayres (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200048092' },
      { label: 'Wikipedia: Boogie Woogie Bugle Boy', url: 'https://en.wikipedia.org/wiki/Boogie_Woogie_Bugle_Boy' },
      { label: 'Wikipedia: The Divine Miss M', url: 'https://en.wikipedia.org/wiki/The_Divine_Miss_M' },
    ],
    recordings: [], // TODO pending Spotify match
  },
];
