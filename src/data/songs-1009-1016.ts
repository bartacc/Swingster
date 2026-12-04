// Swingster catalog, tunes #1009–#1016: swing-dance tunes added from outside JazzStandards.com's top 1000
// (no jazzStandardsUrl).
//
// How this data was put together:
// - Web research only (December 2026). Credits, first recordings and facts come from Wikipedia song/album
//   articles, the gkrp.net Gene Krupa discography, jazzdisco.org, MusicFactsDB, Radio Swiss Jazz, the
//   Elsie Carlisle site, Bandcamp pages and search-result snippets of the UCSB Discography of American
//   Historical Recordings (DAHR; direct fetches answer 405/403).
//   See research/first-recordings-1009-1016.md for every candidate version and its source.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where a date rests on a snippet or one
//   database only, the firstRecording note says so.
// - Spotify matching is still pending: `recordings` is empty for every tune.

import type { Song } from '../catalog.ts';
import { wiki } from './helpers.ts';

export const songs: Song[] = [
  // ───────────────────────────── 1009. Rock-a-Bye Basie ─────────────────────────────
  {
    id: 'rock-a-bye-basie',
    rank: 1009,
    title: 'Rock-a-Bye Basie',
    year: 1939,
    music: ['Count Basie', 'Lester Young', 'Shad Collins'],
    lyrics: [],
    origin: 'Riff instrumental for the Count Basie Orchestra, credited to Basie, Lester Young and trumpeter Shad Collins and recorded in New York in March 1939.',
    firstRecording: {
      performer: 'Count Basie and His Orchestra',
      recorded: '1939-03-19',
      certainty: 'earliest-known',
      note: 'Mosaic’s Lester Young/Basie discography (seen through search results) puts the Vocalion session with "Taxi War Dance" on 1939-03-19 in New York; a Jazz Legends CD listing also says 19 March. MusicFactsDB gives 19 May 1939 for the same personnel, which looks like a month error. The original issue number was not found. No earlier version found.',
    },
    facts: [
      'Wikipedia’s Shad Collins article credits him as the writer of this tune; MusicFactsDB and a New York Public Library record list Basie, Young and Collins.',
      'Jazz Lines describes it as a small riff chart from the earlier days of the Basie band, written by Basie and Lester Young.',
      'The 1939 personnel includes Lester Young and Buddy Tate on tenor, Buck Clayton and Shad Collins on trumpet, and the Green–Page–Jones rhythm section.',
      'Francis Bay’s Bay Big Band played it on the 1958 Omega LP Swingin’ High, recorded at the Brussels World’s Fair.',
    ],
    sources: [
      { label: 'MusicFactsDB: Rock-A-Bye Basie (Count Basie)', url: 'https://musicfactsdb.com/Recording/Index/10595828' },
      wiki('Shad_Collins', 'Wikipedia: Shad Collins'),
      { label: 'Mosaic Records: Classic Columbia, OKeh and Vocalion Lester Young with Count Basie 1936-1940', url: 'https://www.mosaicrecords.com/lester-young-1936-1940-okeh-recordings-mosaic-records/' },
    ],
    recordings: [], // TODO pending Spotify match
  },

  // ───────────────────────────── 1010. Bolero at the Savoy ─────────────────────────────
  {
    id: 'bolero-at-the-savoy',
    rank: 1010,
    title: 'Bolero at the Savoy',
    year: 1938,
    music: ['Remo Biondi', 'Jimmy Mundy', 'Charles Carpenter', 'Gene Krupa'],
    lyrics: [],
    origin: 'Gene Krupa’s 1938 feature for his own band, with a vocal by Irene Daye. It is not a Chick Webb tune: Webb is linked to the Savoy Ballroom, but the writers are Krupa’s guitarist Remo Biondi, arranger Jimmy Mundy, Charles Carpenter and Krupa.',
    firstRecording: {
      performer: 'Gene Krupa and His Orchestra',
      recorded: '1938-12-01',
      certainty: 'earliest-known',
      note: 'Brunswick 8284 (matrix LA-1758-A, backed with "Murdy Purdy"), issued in 1939. The gkrp.net discography gives the session as 12/01/1938 with Irene Daye on the vocal and Jimmy Mundy as arranger; 45worlds dates the issue to January 1939. A Basie version with Helen Humes is listed by MusicFactsDB as "19 May 1939" (first released 1990), a date shared with other titles in that database and not trusted. No earlier version found.',
    },
    facts: [
      'Krupa’s Brunswick 78 paired it with "Murdy Purdy"; gkrp.net credits Biondi, Mundy, Carpenter and Krupa as writers.',
      'Despite the Savoy Ballroom name, it is not a Chick Webb composition; Webb’s own Savoy tune is "Stompin’ at the Savoy" by Edgar Sampson and others.',
      'Columbia reissued the Krupa side in 1944 on a 78 coupled with "Side by Side" (Columbia 36726).',
      'MusicFactsDB lists a Count Basie Orchestra version with Helen Humes first released in 1990.',
    ],
    sources: [
      { label: 'gkrp.net: Brunswick 8284 (Bolero at the Savoy / Murdy Purdy)', url: 'https://www.gkrp.net/?p=10615' },
      { label: '45worlds: Brunswick 8284', url: 'https://mail.45worlds.com/78rpm/record/8284us' },
      { label: 'MusicFactsDB: Bolero at the Savoy (Count Basie)', url: 'https://musicfactsdb.com/Recording/Index/5676415' },
    ],
    recordings: [], // TODO pending Spotify match
  },

  // ───────────────────────────── 1011. Splanky ─────────────────────────────
  {
    id: 'splanky',
    rank: 1011,
    title: 'Splanky',
    year: 1957,
    music: ['Neal Hefti'],
    lyrics: [],
    origin: 'Neal Hefti riff tune written and arranged for Count Basie’s band, the closing track of The Atomic Mr. Basie (Roulette, 1958).',
    firstRecording: {
      performer: 'Count Basie and His Orchestra',
      recorded: '1957-10-21',
      certainty: 'earliest-known',
      note: 'Recorded at Capitol Studios, New York, on 21–22 October 1957 for the album originally titled Basie (E=MC²), issued in January 1958 on Roulette; Wikipedia gives the two-day span, not a per-track date, so 1957-10-21 is the first day. Some web pages say 1954 or November 1957; those conflict with Wikipedia and are not used.',
    },
    facts: [
      'The Atomic Mr. Basie is entirely Hefti compositions and arrangements; "Splanky" is track 9 and runs 3:35.',
      'The album was recorded 21–22 October 1957 at Capitol Studios in New York.',
      'It is a favourite Lindy hop tune: the Frankie Manning Foundation CD "Splanky" and the George Gee Swing Orchestra’s version on Let’s Do the Hop are tied to the dance scene.',
      'Published big-band arrangements include one by Sammy Nestico.',
    ],
    sources: [
      wiki('The_Atomic_Mr._Basie', 'Wikipedia: The Atomic Mr. Basie'),
      { label: 'Shuffle Projects: Splanky (Lindy hop song of the week)', url: 'https://shuffleprojects.com/?p=5000' },
    ],
    recordings: [], // TODO pending Spotify match
  },

  // ───────────────────────────── 1012. Bourbon Street Parade ─────────────────────────────
  {
    id: 'bourbon-street-parade',
    rank: 1012,
    title: 'Bourbon Street Parade',
    year: 1949,
    music: ['Paul Barbarin'],
    lyrics: [],
    origin: 'New Orleans jazz parade tune by drummer Paul Barbarin, which became a trad-jazz signature piece.',
    firstRecording: {
      performer: 'Paul Barbarin and His New Orleans Jazz Band',
      recorded: '1955-01-07',
      certainty: 'earliest-known',
      note: 'Atlantic session in New York on 1955-01-07 (matrix 1407; Atlantic EP 546 and LP 1215), dated by DAHR as seen through search results; personnel there: John Brunious, Bob Thomas, Willie Humphrey, Lester Santiago, Danny Barker, Milt Hinton, Paul Barbarin. Wikipedia says the tune was written in 1949 (64 Parishes says 1954) and lists a Wilbur de Paris recording as "recorded 1952" without label or day; a CD review mentions an unreleased 1953 Barbarin version. None of these could be confirmed, so the earliest documented date is used.',
    },
    facts: [
      'Wikipedia says drummer Paul Barbarin wrote it in 1949 and that his New Orleans Jazz Band first performed it; 64 Parishes dates it to 1954.',
      'Chris Barber’s band used it as the signature piece of every concert from 1954 until the end of Barber’s career.',
      'Wikipedia lists versions by Louis Armstrong, Dukes of Dixieland, Al Hirt, Wilbur de Paris, Wynton Marsalis, Harry Connick Jr., the Preservation Hall Jazz Band and the Hot Sardines.',
      'Pete Fountain cut it for Decca at least twice (DAHR matrices L 12814 and L 14362).',
    ],
    sources: [
      wiki('Bourbon_Street_Parade', 'Wikipedia: Bourbon Street Parade'),
      { label: 'jazzdisco.org: Atlantic Records discography 1955 (seen through search results)', url: 'https://www.jazzdisco.org/atlantic-records/discography-1955/' },
      { label: 'Willie Humphrey blog: Paul Barbarin’s Atlantic album', url: 'https://williehumphrey.blogspot.com/2020/05/paul-barbarins-atlantic-album.html' },
    ],
    recordings: [], // TODO pending Spotify match
  },

  // ───────────────────────────── 1013. Big John's Special ─────────────────────────────
  {
    id: 'big-johns-special',
    rank: 1013,
    title: 'Big John’s Special',
    year: 1934,
    music: ['Horace Henderson'],
    lyrics: [],
    origin: 'Horace Henderson’s riff tune, arranged for brother Fletcher Henderson’s band in 1934 and made famous by Benny Goodman in 1937–38.',
    firstRecording: {
      performer: 'Fletcher Henderson and His Orchestra',
      recorded: '1934-09-11',
      certainty: 'earliest-known',
      note: 'Decca matrix 38600, issued on Decca 214, New York, 11 September 1934 (DAHR as seen through search results; Syncopated Times agrees). One discography credits Fletcher rather than Horace as composer. No earlier version found.',
    },
    facts: [
      'DAHR credits Horace Henderson as composer on the Goodman Victor record, and as arranger on Fletcher’s Decca side.',
      'Benny Goodman played it on the Camel Caravan broadcast of 1937-11-16 and at Carnegie Hall on 1938-01-16 (3:48 on the concert LP).',
      'Goodman’s studio version was cut for Victor on 1938-05-28 and issued on Victor 25871 (backed with "The Flat Foot Floogee").',
      'Erskine Hawkins’ ’Bama State Collegians recorded it for ARC in the 1930s; the date was not found.',
    ],
    sources: [
      { label: 'DAHR via search: Decca matrix 38600, Big John special (Fletcher Henderson)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000286713' },
      { label: 'DAHR via search: Victor matrix BS-023508 (Benny Goodman)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200032471' },
      wiki('Carnegie_Hall_Jazz_Concert', 'Wikipedia: The Famous 1938 Carnegie Hall Jazz Concert'),
    ],
    recordings: [], // TODO pending Spotify match
  },

  // ───────────────────────────── 1014. Who Walks In When I Walk Out ─────────────────────────────
  {
    id: 'who-walks-in-when-i-walk-out',
    rank: 1014,
    title: 'Who Walks In When I Walk Out?',
    year: 1934,
    music: ['Al Goodhart', 'Al Hoffman'],
    lyrics: ['Ralph Freed'],
    origin: 'Pop song of 1933–34 by Al Goodhart and Al Hoffman with lyrics by Ralph Freed; a hit in Britain for Elsie Carlisle and Ray Noble with Al Bowlly, and later a Western-swing and Armstrong–Fitzgerald number.',
    firstRecording: {
      performer: 'Elsie Carlisle',
      recorded: '1934-01-02',
      certainty: 'earliest-known',
      note: 'British Decca F 3838 (matrix GB-6451-2), recorded 2 January 1934 per the Elsie Carlisle website. Ray Noble with Al Bowlly followed on 1934-02-01 (MusicBrainz, crowd-edited). Credits (Freed, Goodhart, Hoffman; 1933) are from the same site. No earlier dated version found.',
    },
    facts: [
      'Ralph Freed wrote the words; Al Goodhart and Al Hoffman wrote the music.',
      'Elsie Carlisle cut it for Decca in January 1934; Ray Noble’s orchestra with Al Bowlly recorded it in February 1934 and Victor issued Noble’s version in the US.',
      'American versions of 1934 include Paul Whiteman with Ramona, and Adrian Rollini with Herb Weil.',
      'Louis Armstrong and Ella Fitzgerald recorded it for Decca on 1951-11-23 with Dave Barbour’s orchestra.',
    ],
    sources: [
      { label: 'Elsie Carlisle: Who Walks In When I Walk Out (Decca F 3838)', url: 'https://www.elsiecarlisle.com/?p=5301' },
      { label: 'DAHR via search: Decca L 6529, Armstrong and Fitzgerald', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000272952' },
      { label: 'MusicBrainz (via search): Ray Noble recording', url: 'https://brainz.musichoarders.xyz/recording/feba7e63-eae2-4c2f-aac3-4350731c2246' },
    ],
    recordings: [], // TODO pending Spotify match
  },

  // ───────────────────────────── 1015. Blues in Hoss' Flat ─────────────────────────────
  {
    id: 'blues-in-hoss-flat',
    rank: 1015,
    title: 'Blues in Hoss’ Flat',
    year: 1958,
    music: ['Frank Foster', 'Count Basie'],
    lyrics: [],
    origin: 'Medium shuffle blues written by tenor saxophonist Frank Foster for Count Basie’s band (Basie often co-credited), first titled "Blues in Frankie’s Flat" and renamed for Nashville DJ Hoss Allen.',
    firstRecording: {
      performer: 'Count Basie and His Orchestra',
      recorded: '1958-03-04',
      certainty: 'earliest-known',
      note: 'Opening track of Chairman of the Board (Roulette R 52032, 1959), recorded at Universal Studios, Chicago, on 1958-03-04 per the per-track session list in Wikipedia. One blog gives 28 March 1958, which conflicts with Wikipedia and is not used. Credit on Wikipedia: Basie and Foster. No earlier version found.',
    },
    facts: [
      'Wikipedia’s track list credits it to Basie and Frank Foster and dates it to a 4 March 1958 Chicago session.',
      'It was first called "Blues in Frankie’s Flat", after Foster, and renamed for the Nashville DJ Hoss Allen (sheet-music seller notes).',
      'Jerry Lewis lip-synced to the Basie recording in his 1961 film The Errand Boy.',
      'Basie and Duke Ellington recorded it on 1961-07-06 for First Time! The Count Meets the Duke; it came out only as a bonus track on the 1999 reissue.',
    ],
    sources: [
      wiki('Chairman_of_the_Board_(album)', 'Wikipedia: Chairman of the Board (album)'),
      wiki('First_Time!_The_Count_Meets_the_Duke', 'Wikipedia: First Time! The Count Meets the Duke'),
      { label: 'Doug Payne blog: Blues in Hoss’ Flat', url: 'https://dougpayne.blogspot.com/2010/07/blues-in-hoss-flat-by-count-basie.html' },
    ],
    recordings: [], // TODO pending Spotify match
  },

  // ───────────────────────────── 1016. A Smooth One ─────────────────────────────
  {
    id: 'a-smooth-one',
    rank: 1016,
    title: 'A Smooth One',
    year: 1941,
    music: ['Benny Goodman'],
    lyrics: [],
    origin: 'Benny Goodman Sextet blues feature, issued as "A Smo-o-o-oth One" and credited to Goodman, though it grew out of the band’s Charlie Christian jam "Waiting for Benny".',
    firstRecording: {
      performer: 'Benny Goodman Sextet',
      recorded: '1941-03-13',
      certainty: 'earliest-known',
      note: 'Columbia matrix CO 29942, Columbia Studios, New York, 13 March 1941 (DAHR and MusicFactsDB as seen through search results), backed with "Good Enough to Keep". Personnel lists disagree (DAHR names Goodman, Charlie Christian and Dave Tough; MusicFactsDB adds Artie Bernstein), so none is claimed. Ethan Hein’s article says the tune was jammed as "Waiting for Benny" at the same time, without a date. Not the Johnny Hodges album A Smooth One.',
    },
    facts: [
      'Goodman holds the composer credit, but Ethan Hein’s article argues Charlie Christian or another sideman likely originated it.',
      'Christian’s cluster chords open "A Smo-o-o-oth One".',
      'Jack McDuff recorded it on 1961-07-14 and Kenny Burrell on 1966-12-15/16 for A Generation Ago Today, his tribute to Christian and Goodman.',
      'Hazy Osterwald’s Swing Makers cut it on 1992-07-04 in Zurich for Tribute to Benny Goodman.',
    ],
    sources: [
      { label: 'DAHR via search: Columbia matrix CO29942', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000598953' },
      { label: 'MusicFactsDB: A Smo-o-o-oth One (Benny Goodman Sextet)', url: 'https://musicfactsdb.com/Recording/Index/1470351' },
      { label: 'Ethan Hein: Waiting for Benny', url: 'https://ethanhein.substack.com/p/waiting-for-benny' },
    ],
    recordings: [], // TODO pending Spotify match
  },
];
