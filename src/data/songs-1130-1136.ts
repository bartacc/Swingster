// Swingster catalog, tunes #1130–#1136: swing-dance tunes added from outside JazzStandards.com's top 1000
// (no jazzStandardsUrl). A soul-jazz organ instrumental and an R&B hit of 1961-62 (Booker T. and the M.G.'s, Ray
// Charles), a 1940s blues-novelty hit (Julia Lee) and four hot-jazz and swing tunes of the 1910s-1940s (Sister Kate,
// Madame Dynamite, Jump Through the Window, Blues My Naughty Sweetie Gives to Me) that dancers use for Lindy hop,
// blues and Charleston dancing.
//
// How this data was put together:
// - Web research only (December 2026). Credits, first recordings and facts come from Wikipedia song, album and artist
//   articles, jazzdisco.org, Internet Archive 78 rpm pages and search-result snippets of DAHR (adp.library.ucsb.edu;
//   its pages refused direct fetching), 45worlds and MusicBrainz. See research/first-recordings-1130-1136.md for every
//   candidate and its source.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where only a year or a release year is known,
//   the research note says so. MusicBrainz is crowd-edited; dates resting on it alone are flagged in the note.
// - Rank 1132: Wikipedia's Julia Lee page puts the song in a November 1947 Capitol session, but the single was issued
//   in 1949, so the date is only the earliest known. Rank 1133: the Muggsy Spanier record (10 November 1939) is not
//   the first; the tune was recorded in several versions in 1922. Rank 1134: the first and only dated record is
//   Eddie Condon's of 21 October 1933 (also attributed to the Chicago Rhythm Kings). Rank 1136: Ted Lewis's September
//   1919 record is the earliest issued version found; a Marion Harris Victor side may be earlier but is unverified.
// - Spotify matching is pending: every tune still has `recordings: []`.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 1130. Green Onions ─────────────────────────────
  {
    id: 'green-onions',
    rank: 1130,
    title: 'Green Onions',
    year: 1962,
    music: ['Booker T. Jones', 'Steve Cropper', 'Lewie Steinberg', 'Al Jackson Jr.'],
    lyrics: [],
    origin: 'Instrumental blues riff for Hammond organ, made up by Booker T. and the M.G.\'s in Memphis in June 1962 while waiting for another artist at the Stax studio. It was issued on Volt as the B-side of Behave Yourself, flipped to the A side on Stax, and became a worldwide hit; its slow, steady groove is a staple for blues and slow Lindy hop dancing.',
    firstRecording: {
      performer: 'Booker T. and the M.G.\'s',
      recorded: '1962-06',
      certainty: 'documented',
      note: 'Wikipedia gives June 1962, Memphis (Booker T. Jones Hammond M3 organ, Steve Cropper guitar, Lewie Steinberg bass, Al Jackson Jr. drums), issued on Volt and then on Stax 127 (2:52). The exact day was not found; the album sessions ran from June to August 1962 (Wikipedia, AllMusic). No earlier version is known.',
    },
    facts: [
      'Wikipedia: the single was first issued on Volt (May-July 1962, as the B-side of Behave Yourself), then on Stax 127 in September 1962; length 2:52. The album Green Onions followed in October 1962 and was the first LP on the Stax label.',
      'Steve Cropper recalled the session as an accident: it was meant to back another artist, and the band filled the time (Uncut and American Songwriter, snippets).',
      'Cover versions found: Henry Mancini (Uniquely Mancini, 1963), Harry James (Harry James Plays Green Onions and Other Great Hits, Dot, 1965), Count Basie (Basie\'s in the Bag, 1967) and Dick Hyman (The Age of Electronicus, 1969, Wikipedia).',
      'Sonny Boy Williamson II\'s Help Me (1963) is based on Green Onions but is a different song.',
    ],
    sources: [
      { label: 'Wikipedia: Green Onions', url: 'https://en.wikipedia.org/wiki/Green_Onions' },
      { label: 'Wikipedia: Green Onions (album)', url: 'https://en.wikipedia.org/wiki/Green_Onions_(album)' },
      { label: 'Cover Me: Five Good Covers of Green Onions', url: 'https://www.covermesongs.com/2021/11/five-good-covers-green-onions-booker-t-the-mgs.html' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1131. Hit the Road Jack ─────────────────────────────
  {
    id: 'hit-the-road-jack',
    rank: 1131,
    title: 'Hit the Road Jack',
    year: 1961,
    music: ['Percy Mayfield'],
    lyrics: [],
    origin: 'R&B song by Percy Mayfield, recorded by Ray Charles and the Raelettes for ABC-Paramount in June 1961 and issued in August 1961. It was a number one pop hit for two weeks from 9 October 1961 and won the Grammy for Best Rhythm and Blues Recording; its stop-start groove is popular for Lindy hop and blues dancing.',
    firstRecording: {
      performer: 'Ray Charles',
      recorded: '1961-06',
      certainty: 'documented',
      note: 'Wikipedia gives June 1961, ABC-Paramount (2:00), issued August 1961; no session day was found. Percy Mayfield recorded an a cappella demo of the song in 1960 and sent it to Art Rupe of Specialty; the demo was not issued as a record, so it is not counted as the first recording.',
    },
    facts: [
      'Wikipedia: Ray Charles\'s single (B-side The Danger Zone) was number one on the Hot 100 for two weeks from 9 October 1961 and number one on the R&B chart for five weeks.',
      'The 1961 recording entered the Grammy Hall of Fame in 2013.',
      'It is not on the original LP The Genius Hits the Road (September 1960, recorded March 1960); it appears there only as a bonus track on the 1997 and 2009 CD reissues.',
      'Wikipedia dates the Stampeders\' version (Steamin\', featuring Wolfman Jack) to 1975; another source says 1976.',
      'The Chantels\' Well, I Told You (1961) is an answer song, not a cover.',
    ],
    sources: [
      { label: 'Wikipedia: Hit the Road Jack', url: 'https://en.wikipedia.org/wiki/Hit_the_Road_Jack' },
      { label: 'Wikipedia: The Genius Hits the Road', url: 'https://en.wikipedia.org/wiki/The_Genius_Hits_the_Road' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1132. I Didn't Like It the First Time ─────────────────────────────
  {
    id: 'i-didnt-like-it-the-first-time',
    rank: 1132,
    title: 'I Didn\'t Like It the First Time (The Spinach Song)',
    year: 1947,
    music: ['Bill Gordon', 'Johnny Gomez'],
    lyrics: [],
    origin: 'Double-entendre blues novelty by the Kansas City singer and pianist Julia Lee, recorded for Capitol with her Boy Friends and issued as a 78 in 1949. Its title refers to spinach, a slang word of the time for marijuana, though some hear a sexual meaning; its shuffle at about 159 beats per minute is a favourite for Lindy hop. Writer credits differ between sources (Gordon and Gomez, sometimes Jimmy Gomez).',
    firstRecording: {
      performer: 'Julia Lee and Her Boy Friends',
      recorded: '1947-11',
      certainty: 'earliest-known',
      note: 'Wikipedia\'s list of Julia Lee\'s Capitol recordings places the song in the November 1947 session (with King Size Papa), but the single was issued only in 1949 (Capitol 15367, listed by 45worlds as February 1949; another listing gives Capitol 57-70031, September 1949), and one DJ blog gives 1949 as the recording year. A 78 listing shows a Capitol session on 20 April 1949 (matrix 4139-2) without naming the song. No Capitol matrix entry was read, so the session date is unconfirmed. No earlier version is known.',
    },
    facts: [
      'The song is listed on 45worlds as Capitol 15367 (1949, flip side Sit Down and Drink It Over); another listing has it on Capitol 228.',
      'A biography page says it reached number 4 on the R&B chart in 1949, after Snatch and Grab It (1947) and King Size Papa (1948).',
      'It was reissued on the 1950 Capitol album Party Time (45worlds album listing; the credit there reads Jimmy Gomez).',
      'Not the same as the 1930s songs Hooray for Spinach or What! No Spinach?',
    ],
    sources: [
      { label: 'Wikipedia: Julia Lee (musician)', url: 'https://en.wikipedia.org/wiki/Julia_Lee_(musician)' },
      { label: '45worlds: Capitol 15367', url: 'https://mail.45worlds.com/78rpm/record/15367' },
      { label: 'Vox Populi: The Spinach Song', url: 'https://voxpopulisphere.com/2015/02/14/video-the-spinach-song-i-didnt-like-it-the-first-time-by-julia-lee' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1133. Sister Kate ─────────────────────────────
  {
    id: 'sister-kate',
    rank: 1133,
    title: 'Sister Kate (I Wish I Could Shimmy Like My Sister Kate)',
    year: 1922,
    music: ['Armand J. Piron'],
    lyrics: [],
    origin: 'Up-tempo New Orleans jazz dance song by the bandleader Armand J. Piron, published in 1922 by Clarence Williams, with a shimmy-dance lyric. Louis Armstrong later claimed he wrote it and sold it for $50. Muggsy Spanier\'s Ragtime Band recorded the best-known jazz version on 10 November 1939 (George Brunis vocal, Bluebird B-10506), and it stayed in the repertoire of revival and trad bands.',
    firstRecording: {
      performer: 'Leona Williams and Her Dixie Band',
      recorded: '1922-09-18',
      certainty: 'earliest-known',
      note: 'DAHR (snippet) lists Columbia matrix 80556, New York, 18 September 1922, issued on Columbia A3713. Mary Straine with Joseph Smith\'s Jazz Band (Black Swan) was issued in September 1922 and may have been recorded earlier, but the one source for its session (c. June 1922, Julian Baugh listing at harlem-fuss.com) calls Black Swan dates highly doubtful. No source names a first recording.',
    },
    facts: [
      'DAHR: Muggsy Spanier\'s Ragtime Band (George Brunis vocal), Victor matrix BS-043376, New York, 10 November 1939, issued on Bluebird B-10506 coupled with Dipper Mouth Blues.',
      'DAHR: Ross Gorman and the Virginians, Victor B-26917, 2 October 1922 (Victor 18965); the Southland Five, Columbia 80621, 23 October 1922; Eva Taylor with Clarence Williams, OKeh S-71056, 25 November 1922 (OKeh 4740); the Georgians, Columbia 80695, 29 November 1922.',
      'DAHR lists Earl Hines\'s Orchestra (Victor BVE-48888, issued as Victor 22683) on 15 February 1929; the Mosaic Hines discography gives 12 December 1928.',
      'Kid Ory\'s Keep Off Katie\'s Head (Verve MGV-1018, 19 July 1959) is a different tune and is not counted.',
    ],
    sources: [
      { label: 'Wikipedia: I Wish I Could Shimmy Like My Sister Kate', url: 'https://en.wikipedia.org/wiki/I_Wish_I_Could_Shimmy_Like_My_Sister_Kate' },
      { label: 'DAHR: Columbia matrix 80556, Leona Williams', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000028323' },
      { label: 'DAHR: Victor matrix BS-043376, Muggsy Spanier\'s Ragtime Band', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200040650' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1134. Madame Dynamite ─────────────────────────────
  {
    id: 'madame-dynamite',
    rank: 1134,
    title: 'Madame Dynamite',
    year: 1933,
    music: ['Alex Hill'],
    lyrics: [],
    origin: 'Hot-jazz instrumental by the Chicago pianist and arranger Alex Hill, recorded in New York on 21 October 1933 by Eddie Condon and his Orchestra (also credited to the Chicago Rhythm Kings) with Tennessee Twilight as the flip side. Only part of the session was issued at the time, first in England.',
    firstRecording: {
      performer: 'Eddie Condon and His Orchestra',
      recorded: '1933-10-21',
      certainty: 'earliest-known',
      note: 'An Internet Archive page for the Alex Hill collection and MusicBrainz give 21 October 1933, New York (matrix B14195-A; 2:57 per MusicBrainz). It was issued in England on Parlophone R 2938 (listed as 1944 by Internet Archive; a CODA article says it was issued in England at the time). No earlier version is known.',
    },
    facts: [
      'An Internet Archive 78 transfer credits the same record to the Chicago Rhythm Kings with Max Kaminsky, Floyd O\'Brien, Bud Freeman, Eddie Condon, Pee Wee Russell, Alex Hill, Artie Bernstein and Sidney Catlett (catalog number 63, matrix B14195A); the label was not identified and the personnel is unverified.',
      'The record is coupled with Tennessee Twilight on both the Parlophone and the other issue.',
    ],
    sources: [
      { label: 'Internet Archive: The Recordings of Alex Hill Vol. 1 (1928-1934)', url: 'https://archive.org/details/03ShesFunnyThatWay' },
      { label: 'Internet Archive: Madame Dynamite, Eddie Condon and His Orch. (Parlophone R 2938)', url: 'https://archive.org/details/78_madame-dynamite_eddie-condon-and-his-orch-alex-hill_gbia0387530b' },
      { label: 'Internet Archive: Madame Dynamite, Chicago Rhythm Kings', url: 'https://archive.org/details/78_madame-dynamite_chicago-rhythm-kings-max-kaminsky-floyd-obrien-bud-freeman-eddie-c_gbia0253301a' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1135. Jump Through the Window ─────────────────────────────
  {
    id: 'jump-through-the-window',
    rank: 1135,
    title: 'Jump Through the Window',
    year: 1943,
    music: [],
    lyrics: [],
    origin: 'Up-tempo small-band swing number recorded in Chicago on 16 November 1943 by the trumpeter Roy Eldridge\'s Orchestra for Decca (matrix C 15096) and issued on a 10-inch 78 coupled with The Gasser. No composer credit was found.',
    firstRecording: {
      performer: 'Roy Eldridge and His Orchestra',
      recorded: '1943-11-16',
      certainty: 'earliest-known',
      note: 'DAHR (snippet) lists Decca matrix C 15096 (later renumbered 84414) as Roy Eldridge Orchestra, 16 November 1943; jazzdisco.org gives Chicago and the personnel (Roy and Joe Eldridge, Andrew Gardner, Tom Archia, Ike Quebec, Rozelle Gayle, Ted Sturgis, Harold West) and issue on Brunswick 80117 (with The Gasser). No earlier version is known.',
    },
    facts: [
      'jazzdisco.org also lists a Coral (Germany) 94 124 EPC issue under the credit Roy "Little Jazz" Eldridge.',
      'It has been reissued on compilations including the MCA set GRP 1605-2 and a Classics volume covering 1943-1944.',
      'No composer credit and no other recording of the title was found.',
    ],
    sources: [
      { label: 'DAHR: Decca matrix C 15096, Jump through the window', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000359260' },
      { label: 'jazzdisco.org: Roy Eldridge discography', url: 'https://www.jazzdisco.org/roy-eldridge/discography/' },
      { label: 'DAHR: Brunswick 80117', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/324681' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1136. Blues My Naughty Sweetie Gives to Me ─────────────────────────────
  {
    id: 'blues-my-naughty-sweetie-gives-to-me',
    rank: 1136,
    title: 'Blues My Naughty Sweetie Gives to Me',
    year: 1919,
    music: ['Charles R. McCarron', 'Carey Morgan', 'Arthur Swanstrom'],
    lyrics: [],
    origin: 'Tin Pan Alley blues song of 1919 by Charles R. McCarron, Carey Morgan and Arthur Swanstrom, recorded the same year by dance bands and singers and taken up by the hot-jazz players of the 1920s. Jimmie Noone\'s Apex Club Orchestra recorded a classic version in 1928, and Dixieland and trad bands kept it in the repertoire.',
    firstRecording: {
      performer: 'Ted Lewis Jazz Band',
      recorded: '1919-09-05',
      certainty: 'earliest-known',
      note: 'DAHR (snippet) lists Columbia matrix 78624, New York, 5 September 1919, issued on Columbia A2798 (listed as Blues (My naughty sweetie gave me)). A DAHR Victor matrix B-23000 for Marion Harris exists; one search summary dated it 11 June 1919 with destroyed takes, another could not confirm that, so it is not counted. Esther Walker (Victor B-23173) followed on 26 September 1919. A blog says Irving Kaufman recorded it first in 1919; nothing corroborates that.',
    },
    facts: [
      'DAHR: Esther Walker, Victor matrix B-23173, Camden, 26 September 1919, issued on Victor 18619 (December 1919).',
      'DAHR: Harry Raderman\'s Jazz Orchestra recorded it for Edison on 9 January 1920 (matrix 7108) and for OKeh in February 1920 (S-7234, OKeh 4078); dates from a search summary.',
      'DAHR: Jimmie Noone\'s Apex Club Orchestra, Brunswick matrix C2260, Chicago, 23 August 1928, issued on Vocalion 1215 (also Brunswick 80026 per Syncopated Times); an earlier take C2113 exists.',
      'MusicBrainz (crowd-edited, sole source): Gene Krupa\'s Chicago Jazz Band 11 September 1950 (SecondHandSongs says 1951), Sidney Bechet and His Hot Six 5 November 1951, Eddie Condon 28 January 1952.',
    ],
    sources: [
      { label: 'DAHR: Columbia matrix 78624, Ted Lewis Jazz Band', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000026401' },
      { label: 'DAHR: Victor matrix B-23173, Esther Walker', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/700008342' },
      { label: 'DAHR: Brunswick matrix C2260, Jimmie Noone', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000236812' },
      { label: 'MusicBrainz: Blues My Naughty Sweetie Gives to Me', url: 'https://musicbrainz.org/work/3f9edf58-cc31-41ea-b421-f161bbac5635' },
    ],
    recordings: [], // TODO pending Spotify match
  },
];
