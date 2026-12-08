// Swingster catalog, tunes #1193–#1200: swing-dance tunes added from outside JazzStandards.com's top 1000
// (no jazzStandardsUrl). Eight numbers that dancers use for Lindy hop: Nellie Lutcher's Hurry On Down and seven Louis
// Jordan numbers (Caldonia, Choo Choo Ch'Boogie, Saturday Night Fish Fry, Five Guys Named Moe, Ain't Nobody Here but Us
// Chickens, Beans and Cornbread, Jack, You're Dead).
//
// How this data was put together:
// - Web research only (December 2026). Credits, first recordings and facts come from DAHR (adp.library.ucsb.edu;
//   its pages refused direct fetching, so every DAHR date is from a search snippet), Wikipedia song, album and artist
//   articles, SecondHandSongs (search snippets only; its pages return 403), Discogs, 45worlds listings (search
//   snippets only), NYPL and Muziekweb catalogue snippets. See research/first-recordings-1193-1200.md for every
//   candidate and its source.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where only a year or a release year is known,
//   the research note says so. MusicBrainz and SecondHandSongs are crowd-edited; dates resting on either alone are
//   flagged in the note.
// - Rank 1193: Lutcher's Capitol session was 10 April 1947; SecondHandSongs says the song was adapted from Blind
//   Sammie's 1929 "Come On Around to My House Mama", not confirmed as the same melody. Rank 1194: Jordan's session was
//   19 January 1945, ahead of Herman (26 February) and Hawkins (28 March). Rank 1195: Jordan's session was 23 January
//   1946. Rank 1196: Jordan's 9 August 1949 record is the first issued one; Eddie Williams and His Brown Buddies cut
//   it earlier as an acetate, with no date or issue found. Rank 1197: the first recording is NOT Jordan's: the Irv
//   Carroll Orchestra recorded it for Victor on 21 October 1941 (Bluebird B-11390, December 1941), and Jordan's
//   session was 21 July 1942, not 1943 (the release year). Rank 1198: Jordan's session was 26 June 1946. Rank 1199: the
//   issued record is of 12 April 1949; an earlier matrix of 4 June 1947 is on the Bear Family box only. Rank 1200:
//   Jordan's session was 10 October 1946.
// - Spotify matching is pending: every tune still has `recordings: []`.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 1193. Hurry On Down ─────────────────────────────
  {
    id: 'hurry-on-down',
    rank: 1193,
    title: 'Hurry On Down',
    year: 1947,
    music: ['Nellie Lutcher'],
    lyrics: [],
    origin: 'A 1947 rhythm and blues number written and sung by Nellie Lutcher, who also plays piano with her Rhythm. She recorded it for Capitol on 10 April 1947 (Wikipedia), issued on Capitol Americana 40002; it reached number 2 on Billboard\'s race records chart and became her first hit. SecondHandSongs (crowd-edited, search snippet) says it was adapted from "Come On Around to My House Mama", which Blind Willie McTell recorded as Blind Sammie for Columbia on 30 October 1929; the two melodies were not compared, so Lutcher\'s record stays the first. Dancers use it for Lindy hop and blues dancing.',
    firstRecording: {
      performer: 'Nellie Lutcher and Her Rhythm',
      recorded: '1947-04-10',
      certainty: 'earliest-known',
      note: 'Wikipedia\'s song article gives the session as 10 April 1947 and the record as Capitol Americana 40002, 2:24. No earlier record of this title was found. SecondHandSongs (crowd-edited; search snippet) says the song was adapted from "Come On Around to My House Mama" (Blind Sammie, that is Blind Willie McTell, Columbia 14484-D, recorded 30 October 1929 per a DAHR search snippet); whether it is the same melody was not checked, so it is not treated as the first recording.',
    },
    facts: [
      'Lutcher\'s Hurry On Down reached number 2 on Billboard\'s race records chart in August 1947 and stayed 18 weeks (a Wikipedia-derived search snippet).',
      'Wikipedia\'s Nellie Lutcher article calls it her first hit single, and says it sold a million copies worldwide.',
    ],
    sources: [
      { label: 'Wikipedia: Hurry On Down (song)', url: 'https://en.wikipedia.org/wiki/Hurry_On_Down_(song)' },
      { label: 'Wikipedia: Nellie Lutcher', url: 'https://en.wikipedia.org/wiki/Nellie_Lutcher' },
      { label: 'DAHR: Columbia matrix W149302, Come on around to my house mama, Blind Sammie (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000038860' },
      { label: 'SecondHandSongs: Hurry on Down (search snippet; pages return 403)', url: 'https://secondhandsongs.com/work/5358/all' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1194. Caldonia (Caldonia Boogie) ─────────────────────────────
  {
    id: 'caldonia',
    rank: 1194,
    title: 'Caldonia (Caldonia Boogie)',
    year: 1945,
    music: ['Fleecie Moore'],
    lyrics: [],
    origin: 'A 1945 jump blues credited to Fleecie Moore, Louis Jordan\'s wife at the time; Wikipedia says Jordan was the real author. Louis Jordan and His Tympany Five recorded it for Decca in New York on 19 January 1945 (DAHR search snippet, matrix 72711, Decca 8670), and it was Jordan\'s fifth number one on the race records chart. Woody Herman\'s Columbia cover (26 February 1945) and Erskine Hawkins\'s Victor cover (28 March 1945) followed within weeks. No earlier record of the melody under another title was found. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Louis Jordan and His Tympany Five',
      recorded: '1945-01-19',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet; its pages refused direct fetching) lists Decca matrix 72711, "Caldonia", Louis Jordan and his Tympany Five, take A, recorded 19 January 1945 in New York, issued on Decca 8670 (coupled with "Somebody done changed the lock on the door"); Wikipedia agrees on the date. No earlier recording, and no earlier record of the melody under another title, was found. The credit is to Fleecie Moore.',
    },
    facts: [
      'Woody Herman\'s Columbia 36789 was recorded in New York on 26 February 1945, with a Neal Hefti arrangement (discography search snippet); it reached number 2 on the pop chart.',
      'Erskine Hawkins recorded it for Victor on 28 March 1945 with Ace Harris on piano and vocal (DAHR search snippet, Victor 20-1659, released 9 April 1945); it reached number 2 on the R&B chart.',
      'Wikipedia also lists Sugar Chile Robinson (1949), James Brown (1964, Smash), Van Morrison (1974, single) and Muddy Waters with the Band at The Last Waltz (1976); only the first three are used here.',
    ],
    sources: [
      { label: 'DAHR: Decca matrix 72711, Louis Jordan (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000300928' },
      { label: 'DAHR: Decca 8670 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/315606' },
      { label: 'DAHR: Victor 20-1659, Erskine Hawkins (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/16089' },
      { label: 'Wikipedia: Caldonia', url: 'https://en.wikipedia.org/wiki/Caldonia' },
      { label: 'Wikipedia: B.B. King in London', url: 'https://en.wikipedia.org/wiki/B.B._King_in_London' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1195. Choo Choo Ch'Boogie ─────────────────────────────
  {
    id: 'choo-choo-chboogie',
    rank: 1195,
    title: 'Choo Choo Ch\'Boogie',
    year: 1946,
    music: ['Vaughn Horton', 'Denver Darling', 'Milt Gabler'],
    lyrics: [],
    origin: 'A 1946 jump blues by Vaughn Horton, Denver Darling and Milt Gabler. Louis Jordan and His Tympany Five recorded it for Decca in New York on 23 January 1946 (DAHR search snippet, matrix 73305, take A); Wikipedia gives only January 1946. No earlier recording was found. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Louis Jordan and His Tympany Five',
      recorded: '1946-01-23',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists Decca matrix 73305, "Choo choo ch\' boogie", Louis Jordan and his Tympany Five, take A, dated 23 January 1946 (the same session produced "Beware!" and "Ain\'t that just like a woman"); Wikipedia gives January 1946. The Decca issue number was not confirmed. No earlier recording was found; the Darling and Horton song Wikipedia mentions, "Don\'t Hang Around Me Anymore", is a different tune.',
    },
    facts: [
      'Bill Haley and His Comets recorded it in New York in March 1956 for Rock \'n\' Roll Stage Show (Decca, released 13 August 1956, Milt Gabler producing).',
      'Asleep at the Wheel recorded it in July 1974 for their second album, Asleep at the Wheel (Epic, September 1974, 3:17); it was their first country chart entry.',
    ],
    sources: [
      { label: 'DAHR: Decca matrix 73305, Louis Jordan (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000301522' },
      { label: 'Wikipedia: Choo Choo Ch%27Boogie', url: 'https://en.wikipedia.org/wiki/Choo_Choo_Ch%27Boogie' },
      { label: 'Wikipedia: Rock %27n%27 Roll Stage Show', url: 'https://en.wikipedia.org/wiki/Rock_%27n%27_Roll_Stage_Show' },
      { label: 'Wikipedia: Asleep at the Wheel (album)', url: 'https://en.wikipedia.org/wiki/Asleep_at_the_Wheel_(album)' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1196. Saturday Night Fish Fry ─────────────────────────────
  {
    id: 'saturday-night-fish-fry',
    rank: 1196,
    title: 'Saturday Night Fish Fry',
    year: 1949,
    music: ['Louis Jordan', 'Ellis Walsh'],
    lyrics: [],
    origin: 'A 1949 jump blues credited to Louis Jordan and Ellis Walsh. Louis Jordan and His Tympany Five recorded it for Decca in New York on 9 August 1949 (DAHR search snippet, matrices 75123 and 75124, in two parts because it ran past one side), and it reached number 1 on the R&B chart in October 1949. Walsh\'s own group, Eddie Williams and His Brown Buddies, is said to have recorded it first as an acetate, but no date or label was found and Jordan\'s record came out first, so Jordan\'s is the first issued recording. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Louis Jordan and His Tympany Five',
      recorded: '1949-08-09',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists Decca matrices 75123 and 75124 (Parts 1 and 2), Louis Jordan and his Tympany Five, 9 August 1949; Wikipedia gives 9 August 1949, release 8 October 1949, lengths 3:12 and 2:48. Wikipedia and songswithearlierhistories.com say Eddie Williams and His Brown Buddies (Ellis Walsh, talk-singing) recorded it earlier in 1949 as an acetate and did not release it until after Jordan\'s hit (a discography search snippet gives November 1949); no date, label or issue was found for it, so it is not used as the first recording.',
    },
    facts: [
      'Gay Crosse and His Good Humor Six recorded it for Victor on 16 August 1949 (DAHR search snippet, matrix D9VB-1181), a week after Jordan; the issue number was not confirmed.',
      'Jordan recorded it again in 1973 for I Believe in Music (Wikipedia).',
    ],
    sources: [
      { label: 'DAHR: Decca matrix 75124, Saturday night fish fry part 2 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/detail/2000303341/75124-_Saturday_night_fish_fry_part_2' },
      { label: 'DAHR: Gay Crosse (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/mastertalent/detail/355537/Crosse_Gay' },
      { label: 'Wikipedia: Saturday Night Fish Fry', url: 'https://en.wikipedia.org/wiki/Saturday_Night_Fish_Fry' },
      { label: 'Songs with earlier histories: Saturday Night Fish Fry', url: 'https://www.songswithearlierhistories.com/saturday-night-fish-fry/' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1197. Five Guys Named Moe ─────────────────────────────
  {
    id: 'five-guys-named-moe',
    rank: 1197,
    title: 'Five Guys Named Moe',
    year: 1941,
    music: ['Larry Wynn', 'Jerome Bresler'],
    lyrics: [],
    origin: 'A 1941 novelty by Larry Wynn and Jerry Bresler. It is NOT first a Louis Jordan song: the Irv Carroll Orchestra with vocalist Al Jennings recorded it for Victor in New York on 21 October 1941 (DAHR search snippet, matrix BS-071197), issued on Bluebird B-11390 with a release date of 12 December 1941. Jordan\'s Decca record (matrix 71132, 21 July 1942, Decca 8653) followed; Wikipedia\'s January 1942 is contradicted by DAHR, and 1943 is the year of Jordan\'s hit release. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Irv Carroll Orchestra',
      recorded: '1941-10-21',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists Victor matrix BS-071197, "Five guys named Moe", Irv Carroll Orchestra with Al Jennings (male vocal), recorded 21 October 1941 in New York, issued on Bluebird B-11390 with a release date of 12 December 1941; the song is credited to Jerome Bresler and Larry Wynn. DAHR notes the trombonist "Al Jennings" may be Al Jenkins in the ledgers. Jordan\'s version followed on 21 July 1942 (Decca matrix 71132, per a DAHR search snippet). No earlier recording was found.',
    },
    facts: [
      'Louis Jordan\'s Decca 8653 was recorded on 21 July 1942 (DAHR search snippet, matrix 71132, with Dallas Bartley and Walter Martin); Wikipedia says January 1942, and Decca 8653 was released in 1943.',
      'The musical Five Guys Named Moe opened at the Theatre Royal Stratford East on 12 October 1990 (a search snippet); the London cast album was recorded in February and March 1991 (NYPL).',
      'Joe Jackson recorded it in May 1981 for Jumpin\' Jive (A&M, released 19 June 1981, 2:30).',
    ],
    sources: [
      { label: 'DAHR: Victor matrix BS-071197, Irv Carroll Orchestra (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200053574' },
      { label: 'DAHR: Bluebird B-11390 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/59995' },
      { label: 'DAHR: Jerome Bresler (search snippet)', url: 'https://adp.library.ucsb.edu/names/305520' },
      { label: 'Wikipedia: Five Guys Named Moe (song)', url: 'https://en.wikipedia.org/wiki/Five_Guys_Named_Moe_(song)' },
      { label: 'Wikipedia: Joe Jackson%27s Jumpin%27 Jive', url: 'https://en.wikipedia.org/wiki/Joe_Jackson%27s_Jumpin%27_Jive' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1198. Ain't Nobody Here but Us Chickens ─────────────────────────────
  {
    id: 'aint-nobody-here-but-us-chickens',
    rank: 1198,
    title: 'Ain\'t Nobody Here but Us Chickens',
    year: 1946,
    music: ['Alex Kramer', 'Joan Whitney'],
    lyrics: [],
    origin: 'A 1946 jump blues by Alex Kramer and Joan Whitney. Louis Jordan and His Tympany Five recorded it for Decca in New York on 26 June 1946 (DAHR search snippet, matrix 73644, take 1A, 3:02 per Wikipedia). The phrase is older (Everybody\'s Magazine, 1908) but no earlier record was found. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Louis Jordan and His Tympany Five',
      recorded: '1946-06-26',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists Decca matrix 73644, "Ain\'t nobody here but us chickens", Louis Jordan and his Tympany Five, 26 June 1946 (the same session produced "Let the good times roll", matrix 73645); Wikipedia agrees on the date and calls the 78 a 1946 release. The Decca issue number was not confirmed. No earlier recording was found; the phrase appeared in Everybody\'s Magazine in 1908 as a joke punch line, which is not a record.',
    },
    facts: [
      'A Phil Harris and His Orchestra Victor side (matrix D7VB-0473) is listed by DAHR, but its date was not read; it is left out.',
      'Wikipedia\'s mirrors say covers followed from Pat Boone, James Brown, B.B. King, Lisa Stansfield, Wee Willie Harris and others, and that Asleep at the Wheel made it a western swing hit in 1978; none of these has a verified date.',
    ],
    sources: [
      { label: 'DAHR: Decca matrix 73644, Louis Jordan (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000301861' },
      { label: 'Wikipedia: Ain%27t Nobody Here but Us Chickens', url: 'https://en.wikipedia.org/wiki/Ain%27t_Nobody_Here_but_Us_Chickens' },
      { label: 'DAHR: Victor matrix D7VB-0473, Phil Harris (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/300008651' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1199. Beans and Cornbread ─────────────────────────────
  {
    id: 'beans-and-cornbread',
    rank: 1199,
    title: 'Beans and Cornbread',
    year: 1949,
    music: ['Fleecie Moore', 'Fred B. Clark'],
    lyrics: [],
    origin: 'A 1949 jump blues credited to Fleecie Moore (Louis Jordan\'s wife; Jordan wrote it) and Fred B. Clark. Louis Jordan and His Tympany Five recorded the issued version for Decca in New York on 12 April 1949 (DAHR search snippet, matrix 74835, "Beans and corn bread"), issued on Decca 24673 in July 1949 (Rate Your Music) with "Chicky-Mo Craney Crow". DAHR also lists an earlier matrix 73937, "Beans and cornbread", dated 4 June 1947, that appears only on the Bear Family box and was apparently not issued at the time. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Louis Jordan and His Tympany Five',
      recorded: '1949-04-12',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists Decca matrix 74835, "Beans and corn bread", recorded 12 April 1949 in New York; Discogs gives Decca 24673 (coupled with "Chicky-Mo Craney Crow") and 2:44, and Rate Your Music dates the issue July 1949. DAHR also lists matrix 73937, "Beans and cornbread", Louis Jordan and his Tympany Five, 4 June 1947 (Bear Family BCD 15557/5); it was not found on any original retail issue and whether it is the same song was not checked, so the first issued recording is 1949.',
    },
    facts: [
      'The June 1947 matrix 73937 sits beside matrix 73936, "Look out!", on the Bear Family box Let the Good Times Roll; no original issue was found for either (DAHR search snippets).',
      'No cover version with a verified date was found.',
    ],
    sources: [
      { label: 'DAHR: Decca matrix 74835, Louis Jordan (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000303052' },
      { label: 'DAHR: Decca matrix 73937, Louis Jordan (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000302154' },
      { label: 'Discogs: Decca 24673 (search snippet)', url: 'https://www.discogs.com/release/10069702-Louis-Jordan-And-His-Tympany-Five-Beans-And-Corn-Bread-Chicky-Mo-Craney-Crow' },
      { label: 'Wikipedia: Beans and Corn Bread', url: 'https://en.wikipedia.org/wiki/Beans_and_Corn_Bread' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1200. Jack, You're Dead ─────────────────────────────
  {
    id: 'jack-youre-dead',
    rank: 1200,
    title: 'Jack, You\'re Dead',
    year: 1946,
    music: ['Walter Bishop', 'Dick Miles'],
    lyrics: [],
    origin: 'A 1946 jump blues by Walter Bishop and Dick Miles. Louis Jordan and His Tympany Five recorded it for Decca in New York on 10 October 1946 (DAHR search snippet, matrix 73718), issued on Decca 23901 (as the B side to "I Know What You\'re Puttin\' Down") in 1947 per Wikipedia. No earlier recording was found. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Louis Jordan and His Tympany Five',
      recorded: '1946-10-10',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists Decca matrix 73718, "Jack you\'re dead", Louis Jordan and his Tympany Five, 10 October 1946 (Carl Hogan guitar, Jesse Simpkins bass, Chris Columbus drums); Wikipedia gives 10 October 1946, Decca 23901-B, 2:43, released 1947. No earlier recording was found; the Aristokats\' Victor side is of 17 February 1948.',
    },
    facts: [
      'The Aristokats recorded it for Victor on 17 February 1948 (DAHR search snippet, matrix D7VB-0467, a male vocal duet with instrumental quartet; whether it was issued was not checked).',
      'The song is in the 1947 film Look-Out Sister (Wikipedia).',
    ],
    sources: [
      { label: 'DAHR: Decca matrix 73718, Louis Jordan (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/mastertalent/detail/109210/Jordan_Louis?Matrix_page=100000' },
      { label: 'DAHR: Aristokats (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/mastertalent/detail/359035/Aristokats' },
      { label: 'Wikipedia: Jack, You%27re Dead', url: 'https://en.wikipedia.org/wiki/Jack,_You%27re_Dead' },
      { label: 'Wikipedia: Joe Jackson%27s Jumpin%27 Jive', url: 'https://en.wikipedia.org/wiki/Joe_Jackson%27s_Jumpin%27_Jive' },
    ],
    recordings: [], // TODO pending Spotify match
  },
];
