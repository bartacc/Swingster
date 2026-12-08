// Swingster catalog, tunes #1153–#1160: swing-dance tunes added from outside JazzStandards.com's top 1000
// (no jazzStandardsUrl). Eight swing numbers of 1925-1946 that dancers use for Lindy hop: three Chick Webb Decca
// sides (Spinnin' the Webb, Harlem Congo, and Clap Hands! Here Comes Charley!, a song of 1925), two Fletcher Henderson
// arrangements of 1934 that Benny Goodman made famous (Wrappin' It Up, Down South Camp Meeting), two Goodman sides
// (Benny Rides Again, Solo Flight with Charlie Christian) and Duke Ellington's Happy-Go-Lucky Local.
//
// How this data was put together:
// - Web research only (December 2026). Credits, first recordings and facts come from DAHR (adp.library.ucsb.edu;
//   its pages refused direct fetching, so every DAHR date is from a search snippet), Wikipedia song, album and artist
//   articles, 45worlds 78 rpm listings, the Dooji Collection page on ellingtonweb.ca, Discogs and SecondHandSongs
//   (Clap Hands only), and MusicBrainz. See research/first-recordings-1153-1160.md for every candidate and its source.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where only a year or a release year is known,
//   the research note says so. MusicBrainz is crowd-edited; dates resting on it alone are flagged in the note.
// - Rank 1153: the Musicraft session of 25 November 1946 is the first retail record; the sources disagree on the day.
//   Rank 1154: the proposed Webb record of 1937 is not the first recording; the song is from 1925 and the earliest
//   dated recording found is the Goofus Five's (OKeh, 28 October 1925). Rank 1155-1156: Webb's Decca sides, dated by
//   DAHR (search snippets). Rank 1157: the Goodman session of 13 November 1940 rests on one discography listing.
//   Rank 1158 and 1159: the first recordings are Henderson's Decca sides of 12 September 1934, not Goodman's;
//   Goodman's Victor records are later. Rank 1160: the session was 4 March 1941; a 3 March 1941 radio broadcast is not a
//   retail record.
// - Spotify matching is pending: every tune still has `recordings: []`.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 1153. Happy-Go-Lucky Local ─────────────────────────────
  {
    id: 'happy-go-lucky-local',
    rank: 1153,
    title: 'Happy-Go-Lucky Local',
    year: 1946,
    music: ['Duke Ellington'],
    lyrics: [],
    origin: 'Duke Ellington\'s train piece of 1946, the fourth and final movement of his Deep South Suite (premiered at Carnegie Hall in November 1946). The band first made it a retail record for Musicraft in New York on 25 November 1946, issued as a two-sided 78 (Parts 1 and 2). It is built on a riff that Johnny Hodges had recorded in 1940 as "That\'s the Blues, Old Man", and Jimmy Forrest\'s "Night Train" (1951) grew out of it. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Duke Ellington and His Famous Orchestra',
      recorded: '1946-11-25',
      certainty: 'earliest-known',
      note: 'Most sources date the Musicraft session to 25 November 1946: a 45worlds listing (matrix 5816, Part 1; search snippet), the Dooji Collection page on ellingtonweb.ca (Part 1, matrix 5816-2, Musicraft 461, WOR Longacre Theater) and a Frémeaux booklet (matrices 5814 for Part 2 and 5816 for Part 1). One 78 listing gives 23 November and a Musicraft session log 23 October, so the day is not certain. The 1946 live performances (Chicago Civic Opera House, 10 November, and Carnegie Hall, 23 November) were not retail records at the time. No earlier recording of this melody under another title was found: the Hodges 1940 side shares the riff but is a different piece (see the research note). DAHR was not found for this side.',
    },
    facts: [
      'The piece comes from the Deep South Suite; Wikipedia and AllMusic place the suite\'s Carnegie Hall premiere in 1946, and the Musicraft record issued the fourth part as two sides, Part 1 and Part 2.',
      'The opening riff goes back to Johnny Hodges\' "That\'s the Blues, Old Man" (Chicago, 2 November 1940, per a Lord discography snippet); Ellington reused it, and Jimmy Forrest\'s "Night Train" (recorded 1951, issued 1952) used it again.',
      'The credit varies: Duke Ellington in most listings, Ellington and Billy Strayhorn in some (MusicBrainz).',
      'The Oscar Peterson Trio\'s Night Train (recorded 15-16 December 1962) lists an alternate take under the title "Happy Go Lucky Local" on its 1997 CD; it is the Night Train arrangement, not Ellington\'s piece.',
    ],
    sources: [
      { label: '45worlds: Musicraft 461 (search snippet)', url: 'https://www.45worlds.com/78rpm/record/461' },
      { label: 'Dooji Collection: Ellington 78 rpm labels 1946-47', url: 'http://ellingtonweb.ca/Hostedpages/DoojiCollection/nextDoojiCollection-1946-47.html' },
      { label: 'Wikipedia: Ellington \'55', url: 'https://en.wikipedia.org/wiki/Ellington_%2755' },
      { label: 'Wikipedia: Piano in the Background', url: 'https://en.wikipedia.org/wiki/Piano_in_the_Background' },
      { label: 'Wikipedia: Night Train (Oscar Peterson album)', url: 'https://en.wikipedia.org/wiki/Night_Train_(Oscar_Peterson_album)' },
      { label: 'Wikipedia: Night Train (Jimmy Forrest composition)', url: 'https://en.wikipedia.org/wiki/Night_Train_(Jimmy_Forrest_composition)' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1154. Clap Hands! Here Comes Charley! ─────────────────────────────
  {
    id: 'clap-hands-here-comes-charley',
    rank: 1154,
    title: 'Clap Hands! Here Comes Charley!',
    year: 1925,
    music: ['Joseph Meyer'],
    lyrics: ['Billy Rose', 'Ballard MacDonald'],
    origin: 'Tin Pan Alley song of 1925 by Joseph Meyer (music) with Billy Rose and Ballard MacDonald (words). Chick Webb\'s band recorded a swing version for Decca in New York on 24 March 1937, which is the one Lindy hoppers know; the song itself is twelve years older and was recorded by many dance bands within weeks of publication.',
    firstRecording: {
      performer: 'The Goofus Five',
      recorded: '1925-10-28',
      certainty: 'earliest-known',
      note: 'The Goofus Five\'s OKeh matrix 73742 (take B, OKeh 40500) is the earliest dated recording found. DAHR (search snippets) dates it only to October 1925; Discogs and SecondHandSongs give 28 October 1925 (both crowd-edited). Other 1925 recordings are later: George Price (Victor BVE-33828, 30 October), Eddie Peabody (Plaza 6295, 12 November), the Georgians (Columbia W141282, 18 November), Jack Shilkret\'s orchestra (Victor BVE-33885, 19 November) and the Dixie Stompers, a Fletcher Henderson band under a pseudonym (Columbia 141302, 23 November). A California Ramblers Edison disc (51661) is listed as recorded 1925 with no date found, so it could not be ruled out. Chick Webb\'s 1937 record is not the first recording.',
    },
    facts: [
      'The Dixie Stompers side of 23 November 1925 was made by a Fletcher Henderson band under a pseudonym (DAHR and Wikipedia via search snippets).',
      'Wikipedia names Johnny Marvin\'s recording as the most popular version at the time; DAHR dates his OKeh side (40558) only to about 1926.',
      'Chick Webb\'s Decca record (3/24/1937, matrix 62068) has a vocal trio per DAHR; a 45worlds listing dates the original single to April 1937.',
      'The same 1925 song is the title of Ella Fitzgerald\'s 1961 Verve album Clap Hands, Here Comes Charlie! and was a Count Basie feature with Lester Young (1939).',
    ],
    sources: [
      { label: 'DAHR: Decca matrix 62068, Chick Webb Orchestra (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000290181' },
      { label: 'DAHR: OKeh matrix 73742, The Goofus Five (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000205906' },
      { label: 'DAHR: Columbia matrix 141302, Dixie Stompers (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/detail/2000031066' },
      { label: 'DAHR: Victor matrix BVE-33885, Jack Shilkret Orchestra (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800008159' },
      { label: 'DAHR: Victor matrix BVE-33828, George Price (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800008102' },
      { label: 'SecondHandSongs: The Goofus Five performance', url: 'https://secondhandsongs.com/performance/1268364' },
      { label: 'Wikipedia: Clap Hands! Here Comes Charley!', url: 'https://en.wikipedia.org/wiki/Clap_Hands!_Here_Comes_Charley!' },
      { label: 'DAHR: Victor matrix BS-043994, Charlie Barnet (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200040991' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1155. Spinnin' the Webb ─────────────────────────────
  {
    id: 'spinnin-the-webb',
    rank: 1155,
    title: 'Spinnin\' the Webb',
    year: 1938,
    music: ['J. C. Johnson'],
    lyrics: [],
    origin: 'Up-tempo showcase for Chick Webb\'s drumming, recorded for Decca in New York on 3 May 1938 and issued on Decca 2021 (flip side Wacky Dust). Wikipedia\'s J. C. Johnson article lists it among his compositions; DAHR gives no composer and streaming credits name Webb and Ella Fitzgerald. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Chick Webb and His Orchestra',
      recorded: '1938-05-03',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists Decca matrix 63707, "Spinnin\' the Webb", first recorded 5/3/1938 in New York and issued on Decca 2021 as the flip side of Wacky Dust. No earlier recording of the melody under this or another title was found.',
    },
    facts: [
      'The composer credit is unsettled: DAHR\'s Decca 2021 record says "composer not identified", Wikipedia\'s J. C. Johnson article names him, and streaming and library records credit Chick Webb and Ella Fitzgerald.',
      'Chet Falzerano\'s Chick Webb biography is titled Spinnin\' the Webb: Chick Webb, the Little Giant (Centerstream, 2014).',
      'No later version with a date turned up; every other listing found is a reissue of the Decca side.',
    ],
    sources: [
      { label: 'DAHR: Decca matrix 63707, Spinnin\' the Webb (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000291820' },
      { label: 'DAHR: Decca 2021 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/310971' },
      { label: 'Wikipedia: J. C. Johnson', url: 'https://en.wikipedia.org/wiki/J._C._Johnson' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1156. Harlem Congo ─────────────────────────────
  {
    id: 'harlem-congo',
    rank: 1156,
    title: 'Harlem Congo',
    year: 1937,
    music: ['Harry White'],
    lyrics: [],
    origin: 'Harry White\'s up-tempo number, arranged for Chick Webb by Charlie Dixon, recorded for Decca in New York on 1 November 1937 (DAHR lists the title as "Harlem conga") and issued on Decca 1681 with I Got a Guy. The Smithsonian\'s Jazz anthology includes it. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Chick Webb and His Orchestra',
      recorded: '1937-11-01',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists Decca matrix 62740, "Harlem conga", Chick Webb Orchestra, 11/1/1937 in New York, issued on Decca 1681. MusicBrainz and MusicFactsDB (crowd-edited) also list a 10 November 1937 session, which DAHR does not show; it may be a second take or an error. No earlier recording of the melody was found.',
    },
    facts: [
      'Charlie Dixon\'s Wikipedia article says he arranged and composed for Webb, including his arrangement of Harlem Congo; Harry White is named as composer in MusicFactsDB.',
      'MusicFactsDB gives 1938 as the first release year.',
      'No later version with a dated session was found; published big-band charts exist (Jazz at Lincoln Center, Alfred).',
    ],
    sources: [
      { label: 'DAHR: Decca matrix 62740, Harlem conga (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000290853' },
      { label: 'MusicFactsDB: Harlem Congo', url: 'https://musicfactsdb.com/Recording/Index/7416308' },
      { label: 'Wikipedia: Charlie Dixon (musician)', url: 'https://en.wikipedia.org/wiki/Charlie_Dixon_(musician)' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1157. Benny Rides Again ─────────────────────────────
  {
    id: 'benny-rides-again',
    rank: 1157,
    title: 'Benny Rides Again',
    year: 1940,
    music: ['Eddie Sauter'],
    lyrics: [],
    origin: 'Eddie Sauter\'s drums-and-brass showpiece for Benny Goodman\'s band, recorded for Columbia in New York on 13 November 1940 and issued as a 12-inch 78, Columbia 55001, in 1941 (flip side The Man I Love). Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Benny Goodman and His Orchestra',
      recorded: '1940-11-13',
      certainty: 'earliest-known',
      note: 'The only dated source read is a session listing on the Ellington Live blog (a transcription of a Mosaic discography; search snippet): New York, 13 November 1940, matrix XCO 29065 (take 2 issued), Columbia 55001. A 45worlds listing gives Columbia 55001 as a 1941 12-inch 78 (The Man I Love / Benny Rides Again) and a UK Parlophone issue of May 1941. DAHR returned no matrix page for the title. No earlier recording was found.',
    },
    facts: [
      'Sauter is credited as both composer and arranger.',
      'Goodman recorded the title again in 1958 for the Chess LP Benny Rides Again!, whose sessions run from July to November 1958 (sources disagree on the dates).',
    ],
    sources: [
      { label: 'Ellington Live blog: session listing (Mosaic transcription, search snippet)', url: 'https://ellingtonlive.blogspot.com/2014/11' },
      { label: '45worlds: Columbia 55001 (search snippet)', url: 'https://www.45worlds.com/78rpm/record/nc575961us' },
      { label: 'AllMusic: Benny Rides Again (1958)', url: 'https://www.allmusic.com/album/benny-rides-again-mw0000194934' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1158. Wrappin' It Up ─────────────────────────────
  {
    id: 'wrappin-it-up',
    rank: 1158,
    title: 'Wrappin\' It Up',
    year: 1934,
    music: ['Fletcher Henderson'],
    lyrics: [],
    origin: 'Fletcher Henderson\'s swing number, recorded by his band for Decca in New York in September 1934 and made a hit by Benny Goodman, whose band recorded Henderson\'s arrangement for Victor on 28 May 1938. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Fletcher Henderson and His Orchestra',
      recorded: '1934-09-12',
      certainty: 'earliest-known',
      note: 'DAHR (search snippets) lists Decca matrix 38604, "Wrappin\' it up" (takes 2 and 3), Fletcher Henderson\'s Orchestra, 9/12/1934 in New York, issued on Decca 157. All About Jazz gives 14 May 1934, which contradicts DAHR and looks wrong. MusicBrainz lists a 1934 recording titled Wrappin\' It Up (The Lindy Glide), which may be the same side under a subtitle. No earlier recording of the melody was found; Goodman\'s 1938 Victor record is not the first.',
    },
    facts: [
      'Goodman\'s band also played it for a Thesaurus radio transcription, dated by DAHR (snippet) to about late April 1935; transcriptions were not retail records.',
      'Goodman\'s Victor record (BS-023510) was made 28 May 1938 and released 29 June 1938 on Victor 25880 (DAHR snippets).',
      'Jazz at Lincoln Center publishes a transcription of the Henderson chart for big bands.',
    ],
    sources: [
      { label: 'DAHR: Decca matrix 38604, Wrappin\' it up (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000286717' },
      { label: 'DAHR: Decca 157 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/309107' },
      { label: 'DAHR: Victor matrix BS-023510, Benny Goodman Orchestra (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200032473' },
      { label: 'DAHR: Victor 25880 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/285692' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1159. Down South Camp Meeting ─────────────────────────────
  {
    id: 'down-south-camp-meeting',
    rank: 1159,
    title: 'Down South Camp Meeting',
    year: 1934,
    music: ['Fletcher Henderson', 'Irving Mills'],
    lyrics: [],
    origin: 'Fletcher Henderson\'s spiritual-flavored swing number, recorded for Decca in New York on 12 September 1934 and made famous by Benny Goodman\'s Victor record of 13 August 1936 (Henderson\'s arrangement). Goodman\'s later title spelling is Down South Camp Meetin\'. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Fletcher Henderson and His Orchestra',
      recorded: '1934-09-12',
      certainty: 'earliest-known',
      note: 'DAHR (search snippets) lists Decca matrix 38603, "Down South camp meeting" (takes 1 and 2), Fletcher Henderson\'s Orchestra, 9/12/1934 in New York, issued on Decca 213 (paired with Tidal Wave). No earlier recording of the melody was found; Goodman\'s Victor record of 13 August 1936 is later.',
    },
    facts: [
      'Goodman\'s Victor matrix PBS-97713 was taken in Hollywood on 13 August 1936 and issued on Victor 25387 with a release date of 19 August 1936 (DAHR snippets); the composer credit there is Henderson and Mills.',
      'Goodman\'s band recorded it again for Decca in August 1955 (DAHR snippet, matrix 89017); a link to the Benny Goodman Story soundtrack was not confirmed.',
      'A transcription of Goodman\'s version for an eight-brass band is sold by eJazzLines at about 185 beats per minute.',
    ],
    sources: [
      { label: 'DAHR: Decca matrix 38603, Down South camp meeting (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000286716' },
      { label: 'DAHR: Decca 213 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/309163' },
      { label: 'DAHR: Victor matrix PBS-97713, Benny Goodman Orchestra (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200022429' },
      { label: 'DAHR: Victor 25387 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/23638' },
      { label: 'DAHR: Decca matrix 89017, Benny Goodman (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000317234' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1160. Solo Flight ─────────────────────────────
  {
    id: 'solo-flight',
    rank: 1160,
    title: 'Solo Flight',
    year: 1941,
    music: ['Charlie Christian', 'Benny Goodman', 'Jimmy Mundy'],
    lyrics: [],
    origin: 'Guitar feature for Charlie Christian with Benny Goodman\'s orchestra, arranged by Jimmy Mundy and recorded for Columbia in New York on 4 March 1941. The record, Columbia 36684, was not released until December 1943 or early 1944, when it reached number 16 on the pop chart and number one on the Harlem Hit Parade. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Benny Goodman and His Orchestra',
      recorded: '1941-03-04',
      certainty: 'earliest-known',
      note: 'DAHR (search snippets) lists Columbia matrix CO29865, "Solo flight", Benny Goodman Orchestra with Charlie Christian, 3/4/1941; the Columbia test pressing is dated the same day. A radio broadcast of the piece under the title "Chonk, Charlie, Chonk" (NBC, 3 March 1941; first issued on CD in 2002) is a day earlier but was not a retail record, so it does not count. No earlier retail recording of the melody was found.',
    },
    facts: [
      'Wikipedia\'s infobox gives the Columbia single\'s release as 10 December 1943 and its text says early 1944; the B-side was The World Is Waiting for the Sunrise.',
      'The writer credit is Charlie Christian, Benny Goodman and Jimmy Mundy.',
    ],
    sources: [
      { label: 'DAHR: Columbia CO29865 test pressing (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/669814' },
      { label: 'DAHR: Columbia 36684 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/497872' },
      { label: 'Wikipedia: Solo Flight (composition)', url: 'https://en.wikipedia.org/wiki/Solo_Flight_(composition)' },
      { label: 'Wikipedia: Solo Flight: The Genius of Charlie Christian', url: 'https://en.wikipedia.org/wiki/Solo_Flight:_The_Genius_of_Charlie_Christian' },
    ],
    recordings: [], // TODO pending Spotify match
  },
];
