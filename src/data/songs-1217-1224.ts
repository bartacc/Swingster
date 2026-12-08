// Swingster catalog, tunes #1217–#1224: swing-dance tunes added from outside JazzStandards.com's top 1000
// (no jazzStandardsUrl). Eight jump blues, early R&B and swing numbers that dancers use for Lindy hop and blues:
// Roy Milton's R.M. Blues, Lionel Hampton's Hey! Ba-Ba-Re-Bop, two Tiny Bradshaw numbers (The Train Kept A-Rollin';
// Well Oh Well), Big Jay McNeely's Deacon's Hop, the Count Basie band's Shout and Feel It and two Ruth Brown numbers
// ((Mama) He Treats Your Daughter Mean; Teardrops from My Eyes).
//
// How this data was put together:
// - Web research only (December 2026). Credits, first recordings and facts come from DAHR (adp.library.ucsb.edu;
//   its pages refused direct fetching, so every DAHR date is from a search snippet), jazzdisco.org's Atlantic and
//   Savoy discography pages, Wikipedia song, album and artist articles, SecondHandSongs (search snippets only; its
//   pages return 403), Tim's Blackcat, Spontaneous Lunacy, Honking Duck, the Freddie Green Basie discography and
//   MusicBrainz (crowd-edited). See research/first-recordings-1217-1224.md for every candidate and its source.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where only a year or a release year is known,
//   the research note says so. MusicBrainz and SecondHandSongs are crowd-edited; dates resting on either alone are
//   flagged in the note.
// - Rank 1217: Milton's session date (22 December 1945) rests on the Honking Duck discography alone; Wikipedia dates the
//   song 1946 (the release). Rank 1218: Wikipedia calls it a partial rewriting of Helen Humes's "Be-Baba-Leba"
//   (August 1945), but one blog says the two are musically different songs; Hampton's DAHR date is 1 December 1945
//   (search snippet) and Hampton is kept as the first. Rank 1219: Bradshaw's session is 6 October 1951 per Wikipedia and
//   July 1951 per Tim's Blackcat, so only the year is used. Rank 1220: Wikipedia says it was based on Bing Crosby's
//   "San Fernando Valley" (recorded 29 December 1943); Bradshaw's session was 8 February 1950 (Tim's Blackcat).
//   Rank 1221: the proposed 1949 is the release year; jazzdisco.org dates the session 13 December 1948, and lists an
//   earlier 29 November 1948 session title "Sunday Dinner (Deacon's Hop)" (Savoy 698, 1949) that could not be
//   identified. Rank 1222: no record of "Shout and Feel It" was issued by Basie at the time (the 1937 version is a
//   broadcast first issued decades later), so there is no first recording. Ranks 1223 and 1224: Brown's sessions were
//   19 December 1952 and September 1950 (jazzdisco.org).
// - Spotify matching is pending: every tune still has `recordings: []`.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 1217. R.M. Blues ─────────────────────────────
  {
    id: 'rm-blues',
    rank: 1217,
    title: 'R.M. Blues',
    year: 1945,
    music: ['Roy Milton'],
    lyrics: [],
    origin: 'A jump blues written and sung by the drummer Roy Milton, who recorded it with his Solid Senders in Los Angeles on 22 December 1945 (Honking Duck) for the small Juke Box label; it was reissued on Specialty 504, backed with "Rhythm Cocktail". It reached number 2 on the Billboard race record chart and its success is credited with making Specialty Records a going concern. Dancers use it for Lindy hop and blues dancing.',
    firstRecording: {
      performer: 'Roy Milton and His Solid Senders',
      recorded: '1945-12-22',
      certainty: 'earliest-known',
      note: 'Honking Duck gives the session as 22 December 1945 (Specialty 504A; it is the only source read that gives a day). Wikipedia dates the song 1946, which is the chart year; the artist article says the hit came in 1945. No earlier record of the melody under another title was found.',
    },
    facts: [
      'Wikipedia says it ranked number 5 on Billboard\'s 1946 year-end list of most-played race records, and that Lionel Hampton\'s "Hey! Ba-Ba-Re-Bop" kept it from number 1.',
      'Roy Milton also recorded "New R.M. Blues" and an "Answer to R.M. Blues" (with Effie Smith) for his own Miltone label; MusicBrainz lists both, undated, and they are different recordings.',
    ],
    sources: [
      { label: 'Wikipedia: R. M. Blues', url: 'https://en.wikipedia.org/wiki/R._M._Blues' },
      { label: 'Honking Duck: Roy Milton and the Solid Senders discography', url: 'https://honkingduck.com/discography/artist/roy_milton_solid_senders' },
      { label: 'DAHR: Specialty 504 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/608888' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1218. Hey! Ba-Ba-Re-Bop ─────────────────────────────
  {
    id: 'hey-ba-ba-re-bop',
    rank: 1218,
    title: 'Hey! Ba-Ba-Re-Bop',
    year: 1945,
    music: ['Lionel Hampton', 'Curley Hamner'],
    lyrics: [],
    origin: 'A jump blues with a nonsense-syllable chorus written by Lionel Hampton and the drummer Curley Hamner. Hampton recorded it with his orchestra, with himself on vocals and Herbie Fields on alto saxophone, in Los Angeles on 1 December 1945 (DAHR, search snippet) and Decca issued it in January 1946 as Decca 18754, backed with "Slide, Hamp, Slide". It was number 1 on the R&B jukebox chart for 16 non-consecutive weeks and reached number 9 on the pop chart. Dancers use it for Lindy hop and blues dancing.',
    firstRecording: {
      performer: 'Lionel Hampton and His Orchestra',
      recorded: '1945-12-01',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) dates Decca matrix L 4009 to 1 December 1945 in Los Angeles; Wikipedia says "late 1945" and a January 1946 release. Wikipedia calls the song a partial rewriting of Helen Humes\'s "Be-Baba-Leba" (recorded August 1945, Philo 106) and mentions Jim Wynn\'s "Ee-Bobaliba" (4 Star 1026, 1945); a blog on the Baba Leba records says those are two different songs from "Hey! Ba-Ba-Re-Bop" musically and lyrically. Hampton\'s record is kept as the first, but if the melody is the same, Humes\'s is earlier.',
    },
    facts: [
      'Wikipedia: Tex Beneke with the Glenn Miller Orchestra covered it in 1946 and reached number 4 on the pop chart.',
      'Wikipedia: Wynonie Harris recorded "Hey-Ba-Ra-Re-Bop" for Hampton\'s Hamp-Tone label (Hampton arranged it but did not play); no date was found.',
    ],
    sources: [
      { label: 'Wikipedia: Hey! Ba-Ba-Re-Bop', url: 'https://en.wikipedia.org/wiki/Hey!_Ba-Ba-Re-Bop' },
      { label: 'DAHR: Decca matrix L 4009 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000270432' },
      { label: 'Pancocojams: article excerpt on the Baba Leba records', url: 'https://pancocojams.blogspot.com/2019/06/article-excerpt-about-some-baba-leba-be.html' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1219. The Train Kept A-Rollin' ─────────────────────────────
  {
    id: 'the-train-kept-a-rollin',
    rank: 1219,
    title: 'The Train Kept A-Rollin\'',
    year: 1951,
    music: ['Tiny Bradshaw', 'Lois Mann', 'Howard Kay'],
    lyrics: [],
    origin: 'A jump blues recorded by Tiny Bradshaw and His Orchestra for King in Cincinnati in 1951 and issued in December 1951 as King 4497, backed with "Knockin\' Blues". The King label credits "Bradshaw-Mann"; Lois Mann was a pseudonym of the label owner Syd Nathan, and later credits add Howard Kay. It did not chart, but Johnny Burnette and the Rock and Roll Trio reworked it as rockabilly in 1956, the Yardbirds recorded it in 1965 and Aerosmith in 1973 and 1974. Dancers use Bradshaw\'s record for Lindy hop.',
    firstRecording: {
      performer: 'Tiny Bradshaw and His Orchestra',
      recorded: '1951',
      certainty: 'earliest-known',
      note: 'Wikipedia gives the session as 6 October 1951 in Cincinnati and the issue as December 1951; Tim\'s Blackcat says it was recorded in July 1951, so only the year is used. Wikipedia says the lyrics borrow from "Cow-Cow Boogie" (1942); no earlier record of the melody was found.',
    },
    facts: [
      'Wikipedia: Johnny Burnette and the Rock and Roll Trio recorded it on 2 July 1956 and Coral issued it in September 1956, backed with "Honey Hush"; length 2:17.',
      'Wikipedia: the Yardbirds recorded it in September 1965 for Having a Rave Up (released 15 November 1965, 3:28) and reworked it as "Stroll On" with new lyrics in October 1966 for the film Blowup.',
      'Wikipedia: Aerosmith recorded it between 17 December 1973 and 14 January 1974 for Get Your Wings (released 15 March 1974, 5:33).',
      'Wikipedia: Led Zeppelin played it live in 1968 and 1969 but never released a studio version.',
    ],
    sources: [
      { label: 'Wikipedia: The Train Kept A-Rollin\'', url: 'https://en.wikipedia.org/wiki/The_Train_Kept_A-Rollin%27' },
      { label: 'Tim\'s Blackcat: Tiny Bradshaw', url: 'https://tims.blackcat.nl/messages/tiny_bradshaw.htm' },
      { label: 'Wikipedia: Tiny Bradshaw', url: 'https://en.wikipedia.org/wiki/Tiny_Bradshaw' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1220. Well Oh Well ─────────────────────────────
  {
    id: 'well-oh-well',
    rank: 1220,
    title: 'Well Oh Well',
    year: 1950,
    music: ['Tiny Bradshaw', 'Lois Mann', 'Henry Bernard'],
    lyrics: [],
    origin: 'A jump blues sung by Tiny Bradshaw and recorded with his orchestra for King on 8 February 1950 (Tim\'s Blackcat), issued as King 4357, backed with "I Hate You". It entered the Billboard R&B chart on 20 May 1950, peaked at number 2 and stayed 21 weeks; it was Bradshaw\'s biggest hit. Wikipedia says it was based on Bing Crosby\'s 1944 hit "San Fernando Valley"; Moon Mullican covered it for King in 1950. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Tiny Bradshaw and His Orchestra',
      recorded: '1950-02-08',
      certainty: 'earliest-known',
      note: 'Tim\'s Blackcat (a discography summary) says the vocal was cut at Bradshaw\'s second King session, 8 February 1950, and the record was out by April 1950 (Spontaneous Lunacy, King 4357). Wikipedia and Spontaneous Lunacy say it reworks "San Fernando Valley" (Gordon Jenkins; first sung by Roy Rogers in a 1943 film, Bing Crosby\'s Decca recording 29 December 1943 per a DAHR snippet) as a sequel; whether the melody is the same was not checked, so Bradshaw is kept as first.',
    },
    facts: [
      'Songwriter credits conflict: Wikipedia and Discogs name Lois Mann, Tiny Bradshaw and Henry Bernard; SecondHandSongs names Bradshaw, Henry Glover and Syd Nathan.',
      'It ranked number 7 on Billboard\'s 1950 year-end list of best-selling R&B records (Wikipedia).',
    ],
    sources: [
      { label: 'Wikipedia: Well Oh Well', url: 'https://en.wikipedia.org/wiki/Well_Oh_Well' },
      { label: 'Tim\'s Blackcat: Tiny Bradshaw', url: 'https://tims.blackcat.nl/messages/tiny_bradshaw.htm' },
      { label: 'Spontaneous Lunacy: Tiny Bradshaw, Well Oh Well', url: 'https://www.spontaneouslunacy.net/tiny-bradshaw-well-oh-well-king-4357/' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1221. Deacon's Hop ─────────────────────────────
  {
    id: 'deacons-hop',
    rank: 1221,
    title: 'Deacon\'s Hop',
    year: 1948,
    music: ['Big Jay McNeely'],
    lyrics: [],
    origin: 'A tenor saxophone instrumental by Big Jay McNeely, recorded with his Blue Jays in Los Angeles on 13 December 1948 (jazzdisco.org) and issued in January 1949 as Savoy 685, backed with "Artie\'s Jump". It was McNeely\'s first hit and topped the Billboard R&B chart in early 1949. The year 1949 is the release year. Dancers use it for Lindy hop and blues dancing.',
    firstRecording: {
      performer: 'Big Jay McNeely and His Blue Jays',
      recorded: '1948-12-13',
      certainty: 'earliest-known',
      note: 'jazzdisco.org\'s Savoy 1948 discography lists matrix SLA502-1 at a Los Angeles session on 13 December 1948, issued on Savoy 685. A blog quoting Jim Dawson gives 15 December 1948 and AllMusic\'s 1948–1950 album gives 29 November and 1 December 1948. The same jazzdisco page lists a 29 November 1948 session title "Sunday Dinner (Deacon\'s Hop)" (Savoy 698, billed to Deacon McNeely, 1949, issued after Savoy 685); whether it is the same tune was not established.',
    },
    facts: [
      'Spontaneous Lunacy: his brother Bob McNeely quit before the session, so the trombonist Britt Woodman played the low parts; Ralph Bass of Savoy signed him after hearing him at Johnny Otis\'s Barrelhouse Club (Wikipedia).',
      'A blog on blues history says the tune is based on Lester Young\'s solo on Count Basie\'s 1940 "Broadway" (search result; not verified).',
    ],
    sources: [
      { label: 'jazzdisco.org: Savoy Records discography 1948', url: 'https://www.jazzdisco.org/savoy-records/discography-1948/' },
      { label: 'Wikipedia: Big Jay McNeely', url: 'https://en.wikipedia.org/wiki/Big_Jay_McNeely' },
      { label: 'Spontaneous Lunacy: Big Jay McNeely, The Deacon\'s Hop', url: 'https://www.spontaneouslunacy.net/big-jay-mcneely-the-deacons-hop-savoy-685/' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1222. Shout and Feel It ─────────────────────────────
  {
    id: 'shout-and-feel-it',
    rank: 1222,
    title: 'Shout and Feel It',
    year: 1937,
    music: ['Count Basie'],
    lyrics: [],
    origin: 'A Count Basie band riff swing number first documented in 1937. The earliest dated recording is a WOR Mutual radio broadcast from the Savoy Ballroom in Harlem on 30 June 1937, first issued decades later on the Everest LP Count Basie at the Savoy Ballroom (FS 318); no Basie studio or retail record of it from the period was found. It was heard again in the 1993 film Swing Kids and the 1999 Broadway revue Swing!. Dancers use the 1937 broadcast for Lindy hop.',
    firstRecording: null,
    facts: [
      'The Freddie Green Basie discography dates the Savoy Ballroom broadcast 30 June 1937; the Swing! cast album notes say the tune was heard on a June broadcast from the Savoy engagement and not recorded by Basie.',
      'Grove cites the riff from an air-shot first issued as Shout and Feel It, 1937, Alamac 2412; MusicBrainz also lists a Basie track on the Mosaic set The Savory Collection 1935–1940 (2018), also a broadcast or transcription source, undated.',
      'The Swing! cast album (Sony Classical, 18 January 2000) has Casey MacGill\'s "Kitchen Mechanics\' Night Out / Shout and Feel It" medley.',
    ],
    sources: [
      { label: 'Freddie Green discography: Basie recordings by date', url: 'https://m.freddiegreen.org/discog_cbo_date.html' },
      { label: 'Masterworks Broadway: Swing! cast recording notes', url: 'https://masterworksbroadway.com/music/swing-original-broadway-cast-recording-1999/' },
      { label: 'Wikipedia: Swing!', url: 'https://en.wikipedia.org/wiki/Swing!' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1223. (Mama) He Treats Your Daughter Mean ─────────────────────────────
  {
    id: 'mama-he-treats-your-daughter-mean',
    rank: 1223,
    title: 'Mama, He Treats Your Daughter Mean',
    year: 1952,
    music: ['Herb Lance', 'Charles Singleton', 'Johnny Wallace'],
    lyrics: [],
    origin: 'A blues written by Herb Lance and Johnny Wallace (later credits add Charles Singleton). Ruth Brown recorded it for Atlantic in New York on 19 December 1952 (jazzdisco.org) and Atlantic issued it on 14 January 1953 as Atlantic 986, backed with "R.B. Blues". It was her third number 1 on the R&B chart and her first pop chart hit. Dancers use it for Lindy hop and blues dancing.',
    firstRecording: {
      performer: 'Ruth Brown',
      recorded: '1952-12-19',
      certainty: 'earliest-known',
      note: 'jazzdisco.org\'s Atlantic 1952 discography lists matrix 960 at a New York session on 19 December 1952 with Taft Jordan, Mickey Baker and Connie Kay, issued on Atlantic 986; Wikipedia says December 1952 and a 14 January 1953 release (length 2:50). Wikipedia says the writers may have heard "One Dime Blues" (Blind Lemon Jefferson, 1920s), which has a line "Mama, don\'t treat your daughter mean"; it is a different song.',
    },
    facts: [
      'Brown re-recorded it in 1958 and again in 1962, when it reached number 99 on the pop chart (Wikipedia; singles table).',
      'Wikipedia lists covers by Anita Wood (1960), Sarah Vaughan (1962), Delaney and Bonnie (1970), Koko Taylor (1975) and Susan Tedeschi (1998).',
    ],
    sources: [
      { label: 'Wikipedia: (Mama) He Treats Your Daughter Mean', url: 'https://en.wikipedia.org/wiki/(Mama)_He_Treats_Your_Daughter_Mean' },
      { label: 'jazzdisco.org: Atlantic Records discography 1952', url: 'https://www.jazzdisco.org/atlantic-records/discography-1952/' },
      { label: 'Wikipedia: Ruth Brown', url: 'https://en.wikipedia.org/wiki/Ruth_Brown' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1224. Teardrops from My Eyes ─────────────────────────────
  {
    id: 'teardrops-from-my-eyes',
    rank: 1224,
    title: 'Teardrops from My Eyes',
    year: 1950,
    music: ['Rudy Toombs'],
    lyrics: [],
    origin: 'An uptempo blues written by Rudy Toombs. Ruth Brown recorded it for Atlantic in New York in September 1950 (jazzdisco.org; Wikipedia) and Atlantic issued it in October 1950 as Atlantic 919, backed with "Am I Making the Same Mistake Again". It was number 1 on the Billboard R&B chart for 11 weeks, her first of five number 1s, and was Atlantic\'s first release on 45 rpm. Dancers use it for Lindy hop and blues dancing.',
    firstRecording: {
      performer: 'Ruth Brown',
      recorded: '1950-09',
      certainty: 'earliest-known',
      note: 'jazzdisco.org\'s Atlantic 1950 discography lists matrix 514 at a New York session in September 1950 (no day), issued on Atlantic 919; Wikipedia agrees (released October 1950). Budd Johnson plays the tenor solo (Wikipedia). No earlier record of the song was found.',
    },
    facts: [
      'Wynonie Harris with Lucky Millinder and His Orchestra covered it for King (King 4419, October 1950); MusicBrainz and SecondHandSongs, both crowd-edited, date the session 18 October 1950.',
      'Wikipedia: Bill Haley and the Saddlemen recorded it for Atlantic soon after Brown\'s, but it was not released until 2006.',
      'Wikipedia lists covers by Louis Jordan, Rex Allen, June Hutton, Louis Prima, Wynonie Harris, B. B. King and Ray Charles.',
    ],
    sources: [
      { label: 'Wikipedia: Teardrops from My Eyes', url: 'https://en.wikipedia.org/wiki/Teardrops_from_My_Eyes' },
      { label: 'jazzdisco.org: Atlantic Records discography 1950', url: 'https://www.jazzdisco.org/atlantic-records/discography-1950/' },
      { label: 'Spontaneous Lunacy: Ruth Brown, Teardrops From My Eyes', url: 'https://www.spontaneouslunacy.net/ruth-brown-teardrops-from-my-eyes-atlantic-919/' },
    ],
    recordings: [], // TODO pending Spotify match
  },
];
