// Swingster catalog, tunes #1001–#1008: swing-dance tunes added from outside JazzStandards.com's top 1000
// (no jazzStandardsUrl).
//
// How this data was put together:
// - Web research only (November 2026). Credits, first recordings and facts come from Wikipedia song/album
//   articles, the Internet Archive 78rpm record page for #1005, Bandcamp pages, musicfactsdb and search-result
//   snippets of the UCSB Discography of American Historical Recordings (DAHR; direct fetches answer 403).
//   See research/first-recordings-1001-1008.md for every candidate version and its source.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where a date rests on a snippet or one
//   database only, the firstRecording note says so.
// - `recordings` stays empty until the candidates are matched to Spotify.

import type { Song } from '../catalog.ts';
import { wiki } from './helpers.ts';

export const songs: Song[] = [
  // ───────────────────────────── 1001. Benny's Bugle ─────────────────────────────
  {
    id: 'bennys-bugle',
    rank: 1001,
    title: 'Benny’s Bugle',
    year: 1940,
    music: ['Benny Goodman'],
    lyrics: [],
    origin: 'Instrumental riff tune for the Benny Goodman Sextet, recorded for Columbia in 1940 with Count Basie and Charlie Christian in the rhythm section.',
    firstRecording: {
      performer: 'Benny Goodman Sextet',
      recorded: '1940-11-07',
      certainty: 'earliest-known',
      note: 'Columbia matrix CO 29030, issued on Columbia 35901 (backed with "As Long As I Live"). The session date comes from discography listings seen through search results (a Columbia listing and a 45worlds page); DAHR itself, Discogs and the Smithsonian record answered 403. No earlier version found.',
    },
    facts: [
      'Goodman’s Sextet cut it for Columbia in November 1940 with Cootie Williams, Georgie Auld, Count Basie on piano and Charlie Christian on electric guitar.',
      'The Columbia 78 paired it with "As Long As I Live"; the matrix number is CO 29030.',
      'Basie’s rhythm-section feel on Goodman’s small-group sides from 1939–40 is a favourite of Lindy hop dancers.',
      'Broadcast versions by the Sextet from November 1940 and May 1941 survive on later releases.',
    ],
    sources: [
      { label: '45worlds (Goodman Sextet session listing, seen through search results)', url: 'https://mail.45worlds.com/vinyl/album/va7997' },
      { label: 'Smithsonian: As Long As I Live; Benny’s Bugle (Columbia 35901)', url: 'https://americanhistory.si.edu/collections/object/nmah_1058333' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 1002. Dickie's Dream ─────────────────────────────
  {
    id: 'dickies-dream',
    rank: 1002,
    title: 'Dickie’s Dream',
    year: 1939,
    music: ['Count Basie', 'Lester Young'],
    lyrics: [],
    origin: 'Small-group riff blues from Count Basie’s band, named after trombonist Dicky Wells.',
    firstRecording: {
      performer: 'Count Basie’s Kansas City Seven',
      recorded: '1939-09-05',
      certainty: 'earliest-known',
      note: 'Recorded in New York with Buck Clayton, Dicky Wells, Lester Young, Basie, Freddie Green, Walter Page and Jo Jones. The date appears in the Jazzomat entry, MusicBrainz and a NYPL catalogue (via search results); no earlier recording found and no Basie-era source reads it as anything but the first.',
    },
    facts: [
      'Basie and Lester Young share the writing credit.',
      'It was cut by a seven-piece group drawn from Basie’s band, billed as Count Basie’s Kansas City Seven, on 1939-09-05.',
      'The tune is named after trombonist Dicky Wells, who solos on the record.',
      'A Benny Goodman septet with Basie, Young, Buck Clayton and Charlie Christian ran through it on 1940-10-28 as "Lester’s Dream"; that rehearsal was first released in 1978.',
      'Basie’s big band recorded it again for The Count Basie Story (Roulette, 1960).',
    ],
    sources: [
      { label: 'Jazzomat: Buck Clayton "Dickie’s Dream"', url: 'https://jazzomat.hfm-weimar.de/dbformat/synopsis/solo46.html' },
      { label: 'MusicFactsDB: Dickie’s Dream (Lester’s Dream), Goodman Septet', url: 'https://musicfactsdb.com/Recording/Index/26504517' },
      wiki('The_Count_Basie_Story', 'Wikipedia: The Count Basie Story'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 1003. Big Shoe ─────────────────────────────
  {
    id: 'big-shoe',
    rank: 1003,
    title: 'Big Shoe',
    year: 1958,
    music: ['Jimmy Hamilton'],
    lyrics: [],
    origin: 'Blues-based swing jam written by Ellington clarinettist Jimmy Hamilton for the Johnny Hodges all-star session that became part of "Side by Side".',
    firstRecording: {
      performer: 'Johnny Hodges (with Roy Eldridge, Lawrence Brown, Ben Webster, Billy Strayhorn)',
      recorded: '1958-08-14',
      certainty: 'earliest-known',
      note: 'Verve session at Nola Studios, New York, issued on Side by Side (Verve, 1959). Wikipedia and Radio Swiss Jazz agree on the date; no other version found, and the tune was not traced to any earlier title.',
    },
    facts: [
      'Wikipedia credits the tune to Ellington clarinettist Jimmy Hamilton.',
      'It was cut on 1958-08-14 at Nola Studios by a Hodges-led group: Roy Eldridge, Lawrence Brown, Ben Webster, Billy Strayhorn on piano, Wendell Marshall and Jo Jones.',
      'It opens the second half of Side by Side, released by Verve in 1959 under Duke Ellington and Johnny Hodges; Ellington himself plays only on the February 1959 tracks.',
      'The track runs 5:37 on the album.',
    ],
    sources: [
      wiki('Side_by_Side_(Duke_Ellington_and_Johnny_Hodges_album)', 'Wikipedia: Side by Side (Duke Ellington and Johnny Hodges album)'),
      { label: 'Radio Swiss Jazz: Big Shoe', url: 'https://www.radioswissjazz.ch/en/music-database/title/8643862dae1811021af833d3e8002d2b779f' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 1004. Jammin' the Blues ─────────────────────────────
  {
    id: 'jammin-the-blues',
    rank: 1004,
    title: 'Jammin’ the Blues',
    year: 1944,
    music: ['Lester Young'],
    lyrics: [],
    origin: 'Closing blues jam of the 1944 Warner Bros. short film Jammin’ the Blues, shot by Gjon Mili with Norman Granz as technical director.',
    firstRecording: {
      performer: 'Lester Young, Harry Edison, Illinois Jacquet and others (film soundtrack)',
      recorded: '1944-08',
      certainty: 'earliest-known',
      note: 'The soundtrack was recorded for the film in Los Angeles in summer 1944 (August per Wikipedia’s Lester Young article, Discogs and a Lester Young blog; Wikipedia’s "Midnight Symphony" stub says May 1944, a photo of the shoot is dated 1944-10-10). The short was released 1944-11-09. Composer credit is not settled: Wikipedia’s Lester Young pages treat the film music as Young’s, one LP lists it as traditional.',
    },
    facts: [
      'Gjon Mili’s 10-minute film was released by Warner Bros. on 1944-11-09 and nominated for an Oscar (Best Short Subject, One-reel).',
      'Lester Young and Illinois Jacquet share the tenor spotlight; Harry Edison plays trumpet, Barney Kessel guitar, Marlowe Morris piano.',
      'Sid Catlett drums on the first numbers and Jo Jones on the closing "Jammin’ the Blues"; Red Callender and John Simmons play bass.',
      'Barney Kessel was the only white musician in the film, and was shot in shadow with his hands stained to hide it.',
      'The Library of Congress added the film to the National Film Registry in 1995.',
    ],
    sources: [
      wiki('Jammin%27_the_Blues', 'Wikipedia: Jammin’ the Blues'),
      wiki('Midnight_Symphony', 'Wikipedia: Midnight Symphony'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 1005. El Salon de Gutbucket ─────────────────────────────
  {
    id: 'el-salon-de-gutbucket',
    rank: 1005,
    title: 'El Salon de Gutbucket',
    year: 1944,
    music: ['Charlie Shavers'],
    lyrics: [],
    origin: 'Trumpeter Charlie Shavers’ riff blues for his Keynote small group, recorded with Coleman Hawkins and Teddy Wilson.',
    firstRecording: {
      performer: 'Charlie Shavers and his All American Five',
      recorded: '1944-10-18',
      certainty: 'earliest-known',
      note: 'Keynote K-619 (matrix HL-69, B-side of "My Man"); Internet Archive 78rpm record page. Personnel there: Shavers, Coleman Hawkins, Teddy Wilson, Billy Taylor, Denzil Best. No earlier recording found.',
    },
    facts: [
      'Shavers wrote it for the Keynote label’s All American Five, with Coleman Hawkins on tenor and Teddy Wilson on piano.',
      'Keynote issued it on K-619 as the flip of "My Man"; the 78 runs about 3:09.',
      'Reissues often credit the track to Coleman Hawkins or to the "Trumpet Kings" (a 1965 Mercury LP), but it is the same 1944 session.',
      'Swing-dance bands such as Glenn Crytzer’s Syncopators (2012) and Carolina Reapers Swing (2018) have recorded it.',
    ],
    sources: [
      { label: 'Internet Archive: Keynote K-619 B, El Salon de Gutbucket', url: 'https://archive.org/details/78_el-salon-de-gutbucket_charlie-shavers-and-his-all-american-five-teddy-wilson-charle_gbia0063375b' },
      { label: 'Carolina Reapers Swing, Bandcamp (composer credit)', url: 'https://carolinareapersswing.bandcamp.com/track/el-salon-de-gutbucket' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 1006. Diga Diga Doo ─────────────────────────────
  {
    id: 'diga-diga-doo',
    rank: 1006,
    title: 'Diga Diga Doo',
    year: 1928,
    music: ['Jimmy McHugh'],
    lyrics: ['Dorothy Fields'],
    origin: 'Jungle-flavoured number from Lew Leslie’s Broadway revue Blackbirds of 1928, sung there by Adelaide Hall.',
    firstRecording: {
      performer: 'Duke Ellington and His Orchestra (vocal Irving Mills)',
      recorded: '1928-07-10',
      certainty: 'earliest-known',
      note: 'OKeh matrix W400859 (DAHR via search; Fitt Collection and MusicBrainz also give 1928-07-10). The show opened 1928-05-09 and Adelaide Hall is not known to have recorded the number; no earlier disc found.',
    },
    facts: [
      'Jimmy McHugh and Dorothy Fields wrote it for Blackbirds of 1928, which opened at the Liberty Theatre on 1928-05-09 and ran 518 performances.',
      'Adelaide Hall sang it in the show.',
      'Ellington recorded it for OKeh in July 1928 with Irving Mills on the vocal refrain, and again for Victor on 1928-11-15.',
      'In December 1932 the Mills Brothers recorded it with Ellington’s orchestra for Brunswick (issued 1933).',
      'Bob Crosby’s band cut a two-sided arrangement for Decca in October 1938.',
    ],
    sources: [
      wiki('Blackbirds_of_1928', 'Wikipedia: Blackbirds of 1928'),
      { label: 'MusicFactsDB: Diga Diga Doo, Duke Ellington (1928-07-10)', url: 'https://musicfactsdb.com/Recording/Index/1574043' },
      { label: 'DAHR: OKeh W400859 Diga diga doo / Duke Ellington Orchestra', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000209645' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 1007. Minnie the Moocher ─────────────────────────────
  {
    id: 'minnie-the-moocher',
    rank: 1007,
    title: 'Minnie the Moocher',
    year: 1931,
    music: ['Cab Calloway', 'Irving Mills', 'Clarence Gaskill'],
    lyrics: ['Cab Calloway', 'Irving Mills', 'Clarence Gaskill'],
    origin: 'Cotton Club hit for Cab Calloway, built on the earlier vaudeville blues "Willie the Weeper".',
    firstRecording: {
      performer: 'Cab Calloway and His Orchestra',
      recorded: '1931-03-03',
      certainty: 'documented',
      note: 'Brunswick matrix E36212, issued as Brunswick 6074 (DAHR via search; Wikipedia agrees). Wikipedia calls it the first recording and marks Gaskill’s co-credit "citation needed".',
    },
    facts: [
      'Calloway recorded it for Brunswick on 1931-03-03 in New York; it was the first jazz record to sell over a million copies.',
      'The "Hi-de-ho" refrain grew out of a 1931 Cotton Club radio broadcast when Calloway forgot the lyrics.',
      'Lyrically it borrows from Frankie "Half-Pint" Jaxon’s 1927 recording of "Willie the Weeper".',
      'Calloway re-recorded it for Victor on 1933-12-18 and again in the late 1970s; a 1980 version with The Blues Brothers revived it.',
      'The Library of Congress added the 1931 recording to the National Recording Registry in 2019.',
    ],
    sources: [
      wiki('Minnie_the_Moocher', 'Wikipedia: Minnie the Moocher'),
      { label: 'DAHR: Brunswick E36212 Minnie the moocher / Cab Calloway Orchestra', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000358948' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 1008. Limbo Jazz ─────────────────────────────
  {
    id: 'limbo-jazz',
    rank: 1008,
    title: 'Limbo Jazz',
    year: 1962,
    music: ['Duke Ellington'],
    lyrics: [],
    origin: 'Calypso-flavoured Ellington original that opens the 1962 Impulse! album with Coleman Hawkins.',
    firstRecording: {
      performer: 'Duke Ellington and Coleman Hawkins',
      recorded: '1962-08-18',
      certainty: 'earliest-known',
      note: 'Recorded at Van Gelder Studio, Englewood Cliffs, for Impulse! (Duke Ellington Meets Coleman Hawkins, released early 1963). Wikipedia and MusicBrainz agree on the date; no earlier version found. A 1962 two-part single edit exists but is the same session.',
    },
    facts: [
      'Opening track (5:14) of Duke Ellington Meets Coleman Hawkins, produced by Bob Thiele.',
      'Ray Nance (cornet) and Coleman Hawkins (tenor) are the soloists; the band includes Johnny Hodges, Harry Carney, Lawrence Brown, Aaron Bell and Sam Woodyard.',
      'The album was recorded 1962-08-18 and released by Impulse! in early 1963.',
      'A 7-inch single split the tune into Part I and Part II.',
    ],
    sources: [
      wiki('Duke_Ellington_Meets_Coleman_Hawkins', 'Wikipedia: Duke Ellington Meets Coleman Hawkins'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },
];
