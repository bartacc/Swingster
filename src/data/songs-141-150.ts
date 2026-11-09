// Swingster catalog, tunes #141–#150 of https://www.jazzstandards.com/compositions/index.htm
//
// How this data was put together:
// - Song background ("facts") is paraphrased from each tune's JazzStandards.com page.
// - Recording dates are ORIGINAL session dates, never reissue dates. They come mainly from the dated
//   recording lists on ClassicJazzStandards.com (CJS), cross-checked against Wikipedia song articles,
//   the UCSB Discography of American Historical Recordings (DAHR) and jazzdisco.org.
// - Spotify access is banned for this account, so every song's recordings list is still empty. The
//   researched candidate versions, with session dates, sources and likely Spotify albums, are listed under
//   "Pending Spotify match" in research/first-recordings-141-150.md.

import type { Song } from '../catalog.ts';
import { cjs, wiki } from './helpers.ts';

export const songs: Song[] = [
  // ───────────────────────────── 141. Moonlight in Vermont ─────────────────────────────
  {
    id: 'moonlight-in-vermont',
    rank: 141,
    title: 'Moonlight in Vermont',
    year: 1944,
    music: ['Karl Suessdorf'],
    lyrics: ['John M. Blackburn'],
    origin: 'Popular song introduced on record by Margaret Whiting with Billy Butterfield’s orchestra for Capitol in 1944; it had been meant for, but dropped from, Universal’s 1943 film of the same name.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/moonlightinvermont.htm',
    firstRecording: {
      performer: 'Billy Butterfield and His Orchestra (Margaret Whiting, vocal)',
      recorded: '1944-09-20',
      certainty: 'earliest-known',
      note: 'CJS dates Whiting’s Capitol session with Butterfield to September 20, 1944, and Wikipedia says she introduced the song on a 1944 recording. No source says outright that no earlier recording exists, so this is the earliest known.',
    },
    facts: [
      'Margaret Whiting, the daughter of songwriter Richard Whiting, made it her first big hit for the young Capitol label; she later said Johnny Mercer coached her through the lyric by having her imagine Vermont in autumn.',
      'The record reportedly sold two million copies within two years and was a particular favourite with American troops overseas.',
      'Universal had planned to use it in its 1943 film Moonlight in Vermont but cut it before release.',
      'The lyric famously has no rhymes, and its A sections follow the 5-7-5 syllable pattern of a haiku.',
      'Johnny Smith’s 1952 recording with Stan Getz became the guitarist’s signature piece and one of the most influential jazz versions.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/moonlightinvermont.htm' },
      cjs('moonlight-in-vermont'),
      wiki('Moonlight_in_Vermont_(song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 142. Sweet and Lovely ─────────────────────────────
  {
    id: 'sweet-and-lovely',
    rank: 142,
    title: 'Sweet and Lovely',
    year: 1931,
    music: ['Charles N. Daniels (as Jules Lemare)', 'Gus Arnheim'],
    lyrics: ['Harry Tobias'],
    origin: 'Tin Pan Alley song, credited “words and music” to Gus Arnheim, Charles N. Daniels and Harry Tobias; theme song of Arnheim’s Cocoanut Grove Orchestra in Los Angeles.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/sweetandlovely.htm',
    firstRecording: {
      performer: 'Guy Lombardo and His Royal Canadians (Carmen Lombardo, vocal)',
      recorded: '1931-07-17',
      certainty: 'earliest-known',
      note: 'DAHR dates Lombardo’s Columbia session (matrix W151692) to July 17, 1931, in New York, two days before Gus Arnheim’s Victor recording with Donald Novis (matrix PBVE-61099, July 19, 1931), which became the No. 1 hit. No source names either as the first recording.',
    },
    facts: [
      'JazzStandards.com argues that Daniels, who wrote under the pen names Jules Lemare and Neil Moret, was the real composer, Tobias the lyricist and bandleader Arnheim more businessman than songwriter.',
      'Arnheim’s record with Donald Novis held the No. 1 spot in 1931; Guy Lombardo, Bing Crosby, Ben Bernie and Russ Columbo also had hits with it that year.',
      'Crosby recorded it again after it reappeared in the 1944 film Two Girls and a Sailor, and it charted a second time.',
      'Thelonious Monk is the modern jazz player most tied to the tune, recording it solo, in trio and with Gerry Mulligan, John Coltrane and Charlie Rouse.',
      'The harmony of the bridge jumps between unrelated keys, which makes it a tune to learn from the page rather than by ear.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/sweetandlovely.htm' },
      wiki('Sweet_and_Lovely'),
      { label: 'UCSB DAHR: Victor matrix PBVE-61099 (Arnheim/Novis)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800031544' },
      { label: 'UCSB DAHR: Columbia matrix W151692 (Lombardo)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000041188' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 143. Gone with the Wind ─────────────────────────────
  {
    id: 'gone-with-the-wind',
    rank: 143,
    title: 'Gone with the Wind',
    year: 1937,
    music: ['Allie Wrubel'],
    lyrics: ['Herb Magidson'],
    origin: 'Tin Pan Alley song written in 1937 after the success of Margaret Mitchell’s novel; not from the 1939 film.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/gonewiththewind.htm',
    firstRecording: {
      performer: 'Guy Lombardo and His Royal Canadians (Carmen Lombardo, vocal)',
      recorded: '1937-05-28',
      certainty: 'earliest-known',
      note: 'The earliest dated recording on CJS. Claude Thornhill (Maxine Sullivan, vocal) followed on June 14 and Horace Heidt, whose record went to No. 1, on June 16, 1937 (CJS); Lennie Hayton recorded it for Decca on July 1, 1937 (DAHR). No source names a first recording.',
    },
    facts: [
      'Wrubel and Magidson wrote it soon after Margaret Mitchell’s novel became a sensation; Horace Heidt’s version reached No. 1 in 1937.',
      'Magidson had already written “The Continental”, the first song to win the Academy Award, and Wrubel later wrote “Zip-a-Dee-Doo-Dah”.',
      'Alec Wilder was puzzled that two otherwise unremarkable writers could produce a song this inventive.',
      'An Esquire all-star session pairing Johnny Hodges and Don Byas in 1946 was one of its first recordings in a jazz setting.',
      'Stan Getz’s 1950 ballad version and the medium-swing readings by Wes Montgomery and Ella Fitzgerald in 1960 are the usual reference points.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/gonewiththewind.htm' },
      cjs('gone-with-the-wind'),
      wiki('Gone_with_the_Wind_(song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 144. Old Folks ─────────────────────────────
  {
    id: 'old-folks',
    rank: 144,
    title: 'Old Folks',
    year: 1938,
    music: ['Willard Robison'],
    lyrics: ['Dedette Lee Hill'],
    origin: 'Popular song introduced in 1938 by Larry Clinton and His Orchestra with Bea Wain, whose record reached No. 4.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/oldfolks.htm',
    firstRecording: {
      performer: 'Larry Clinton and His Orchestra (Bea Wain, vocal)',
      recorded: '1938-09-01',
      certainty: 'earliest-known',
      note: 'DAHR dates Victor matrix BS-026689 to September 1, 1938. JazzStandards.com says Clinton introduced the song, which is not the same as calling this the first recording. Mildred Bailey followed on September 14 (DAHR, ARC matrix 23466) and Bing Crosby in October 1938.',
    },
    facts: [
      'It was one of the very few Willard Robison songs to reach the charts, thanks to Larry Clinton’s No. 4 record with Bea Wain.',
      'Robison came from rural Missouri and wrote nostalgic, folksy songs; Mildred Bailey, a friend, championed his work.',
      'Lyricist Dedette Lee Hill was married to Billy Hill, writer of cowboy hits like “The Last Round-Up”; her lyric sketches a pipe-smoking old man and ends with the thought that he will one day be gone.',
      'Don Byas’s 1946 Savoy recording is often called the first definitive jazz version.',
      'Miles Davis’s 1961 version on Someday My Prince Will Come is its best-known jazz recording.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/oldfolks.htm' },
      wiki('Old_Folks_(1938_song)'),
      { label: 'UCSB DAHR: Victor matrix BS-026689 (Larry Clinton)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200033443' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 145. Three Little Words ─────────────────────────────
  {
    id: 'three-little-words',
    rank: 145,
    title: 'Three Little Words',
    year: 1930,
    music: ['Harry Ruby'],
    lyrics: ['Bert Kalmar'],
    origin: 'Written for the RKO Amos ’n’ Andy film Check and Double Check (1930), where it is heard by Duke Ellington’s orchestra with the Rhythm Boys.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/threelittlewords.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Orchestra (The Rhythm Boys: Bing Crosby, Harry Barris, Al Rinker, vocal)',
      recorded: '1930-08-26',
      certainty: 'earliest-known',
      note: 'CJS and Wikipedia date the Victor session to August 26, 1930, in Hollywood, about six weeks before the film opened. Neither calls it the first recording, so it is labelled earliest known.',
    },
    facts: [
      'Ellington said the song had been meant for his drummer Sonny Greer, who got stage fright; Bing Crosby was brought in, and the director then used all three Rhythm Boys on the soundtrack.',
      'Because a white vocal group could not be shown with a black band, three of Ellington’s trumpeters mime the vocal with megaphones on screen.',
      'The record was Ellington’s first No. 1 hit.',
      'Check and Double Check was the band’s first major film and its first trip to the West Coast.',
      'Fred Astaire and Red Skelton played Kalmar and Ruby in the 1950 biopic named after the song, and Lester Young made it one of his signature tunes from 1944 on.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/threelittlewords.htm' },
      cjs('three-little-words-1'),
      wiki('Three_Little_Words_(song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 146. Flamingo ─────────────────────────────
  {
    id: 'flamingo',
    rank: 146,
    title: 'Flamingo',
    year: 1941,
    music: ['Theodor Grouya'],
    lyrics: ['Edmund Anderson'],
    origin: 'Popular song introduced by Duke Ellington’s orchestra with Herb Jeffries, in a Billy Strayhorn arrangement, on a Victor record made in December 1940.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/flamingo.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Famous Orchestra (Herb Jeffries, vocal)',
      recorded: '1940-12-28',
      certainty: 'earliest-known',
      note: 'JazzStandards.com and CJS both give the December 28, 1940, Victor session and say this version introduced the song; neither says in so many words that it was the first recording.',
    },
    facts: [
      'Herb Jeffries said composer Ted Grouya stopped him at a stage door in Philadelphia and asked him to pass the music to Ellington; Billy Strayhorn found it on Jeffries’ dressing table and started playing it.',
      'Ellington recorded it to fill out a session, and although an RCA executive was unimpressed, it reached the charts in 1941.',
      'Grouya later complained that Jeffries had altered some of the words, but dropped the matter once the song was a hit.',
      'Ellington counted it among his favourite records and credited Strayhorn’s chart with reinventing how a band could accompany a singer.',
      'Earl Bostic’s 1951 alto saxophone version topped the rhythm-and-blues chart, and Jimmy Smith’s 1958 recording made it a favourite of jazz organists.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/flamingo.htm' },
      cjs('flamingo'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 147. Like Someone in Love ─────────────────────────────
  {
    id: 'like-someone-in-love',
    rank: 147,
    title: 'Like Someone in Love',
    year: 1944,
    music: ['Jimmy Van Heusen'],
    lyrics: ['Johnny Burke'],
    origin: 'Written for the RKO film Belle of the Yukon (1944), where Dinah Shore introduced it.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/likesomeoneinlove.htm',
    firstRecording: {
      performer: 'Bing Crosby',
      recorded: '1944-05-03',
      certainty: 'earliest-known',
      note: 'DAHR dates Decca matrix L 3410 to May 3, 1944 (issued on Decca 18640), months before the film opened. Dinah Shore recorded it for Victor on November 21, 1944 (DAHR, matrix D4VB-1042). No source calls Crosby’s the first recording.',
    },
    facts: [
      'Dinah Shore sang it as a dance-hall singer in Belle of the Yukon, a Gold Rush musical comedy with Randolph Scott and Gypsy Rose Lee that did poorly at the box office.',
      'Bing Crosby took it to No. 15 in 1945; he had pushed for Van Heusen and Burke to write for his films, starting with Road to Zanzibar.',
      'William Zinsser called Van Heusen the house composer for the two great relaxed singers, Crosby and Sinatra.',
      'John Coltrane’s 1957 trio version and the title tracks of albums by Ella Fitzgerald (1957) and Art Blakey (1960) helped make it a jazz staple.',
      'Björk recorded a sparse harp-and-voice version on her 1993 album Debut.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/likesomeoneinlove.htm' },
      wiki('Like_Someone_in_Love'),
      { label: 'UCSB DAHR: Victor matrix D4VB-1042 (Dinah Shore)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/300001912' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 148. C Jam Blues ─────────────────────────────
  {
    id: 'c-jam-blues',
    rank: 148,
    title: 'C Jam Blues',
    year: 1942,
    music: ['Duke Ellington', 'Barney Bigard'],
    lyrics: [],
    origin: 'A two-note blues riff probably originated by Barney Bigard; first recorded by an Ellington small group as “C Blues” (1941), filmed in the Soundie Jam Session, and recorded by the full orchestra in January 1942. Later given words as “Duke’s Place”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/cjamblues.htm',
    firstRecording: {
      performer: 'Barney Bigard and His Orchestra (Ellington unit), as “C Blues”',
      recorded: '1941-09-29',
      certainty: 'earliest-known',
      note: 'DAHR dates the Bluebird side “C” Blues (matrix PBS-061690) to September 29, 1941, in Hollywood. JazzStandards.com calls Ellington’s Victor record of January 21, 1942 (Chicago, matrix BS-070683) the first recording under the title “C Jam Blues”, not counting the Soundie film.',
    },
    facts: [
      'Clarinettist Barney Bigard probably came up with the riff, with Ellington arranging it; Duke himself called it one of the band’s more or less trite numbers.',
      'It was introduced in the Soundie short Jam Session, filmed in late 1941, in which Ray Nance, Ben Webster, Rex Stewart, Tricky Sam Nanton and Sonny Greer solo in turn.',
      'The whole melody uses just two notes, G and C, which makes it a favourite first tune for jam sessions.',
      'After joining Louis Armstrong’s All Stars in 1947, Bigard played it as a nightly feature.',
      'Words were added in the late 1950s as “Duke’s Place”, sung by Armstrong on his 1961 album with Ellington; Bigard got no credit for the vocal version.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/cjamblues.htm' },
      wiki('C_Jam_Blues'),
      { label: 'UCSB DAHR: Victor matrix PBS-061690 (Bigard, “C” Blues)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200049317' },
      { label: 'UCSB DAHR: Victor matrix BS-070683 (Ellington)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200053345' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 149. Sometimes I'm Happy ─────────────────────────────
  {
    id: 'sometimes-im-happy',
    rank: 149,
    title: 'Sometimes I’m Happy',
    year: 1925,
    music: ['Vincent Youmans'],
    lyrics: ['Irving Caesar'],
    origin: 'Introduced in the short-lived A Night Out (Philadelphia, September 1925), then reused in Hit the Deck! (Philadelphia, March 1927; Broadway from April 1927), sung by Charles King and Louise Groody. The melody began as “Come On and Pet Me”, cut from Mary Jane McKane (1923).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/sometimesimhappy.htm',
    firstRecording: {
      performer: 'Victor Arden–Phil Ohman Orchestra',
      recorded: '1927-04-08',
      certainty: 'earliest-known',
      note: 'DAHR dates the Brunswick session (matrices E22320–E22323, issued on Brunswick 3527) to April 8, 1927, in New York. Charles King and Louise Groody recorded it for Victor on April 12 (DAHR, matrix BVE-38601) and Roger Wolfe Kahn on April 14, 1927 (CJS). No 1925 recording from A Night Out was found.',
    },
    facts: [
      'Youmans first wrote the melody as “Come On and Pet Me” for Mary Jane McKane, but it was cut; Irving Caesar remembered it and wrote new words in about half an hour.',
      'A Night Out folded in Philadelphia after two weeks, yet one critic there already thought the song was made for jazz bands and radio.',
      'In Hit the Deck! the song finally caught on; Roger Wolfe Kahn’s dance-band record outsold the stars’ own.',
      'Benny Goodman’s slower 1935 version, in a Fletcher Henderson arrangement with a Bunny Berigan solo, became a swing classic; Youmans himself said he found swing awful.',
      'Lester Young’s 1943 quartet recording with Slam Stewart and Sid Catlett is the essential small-group version.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/sometimesimhappy.htm' },
      cjs('sometimes-i-m-happy'),
      wiki('Sometimes_I%27m_Happy_(Sometimes_I%27m_Blue)'),
      { label: 'UCSB DAHR: Brunswick matrix E22320–E22323 (Arden–Ohman)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000223545' },
      { label: 'UCSB DAHR: Victor matrix BVE-38601 (King and Groody)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800012861' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 150. Gee Baby, Ain't I Good to You ─────────────────────────────
  {
    id: 'gee-baby-aint-i-good-to-you',
    rank: 150,
    title: 'Gee Baby, Ain’t I Good to You',
    year: 1929,
    music: ['Don Redman'],
    lyrics: ['Andy Razaf'],
    origin: 'Introduced by its composer, Don Redman, singing with McKinney’s Cotton Pickers on a 1929 Victor record; revived by the King Cole Trio in 1943.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/geebabyaintigoodtoyou.htm',
    firstRecording: {
      performer: 'McKinney’s Cotton Pickers (Don Redman, vocal)',
      recorded: '1929-11-05',
      certainty: 'documented',
      note: 'JazzStandards.com calls it the premiere recording; Wikipedia and CJS date it to November 5, 1929. Wikipedia says it was issued as “Gee, Ain’t I Good to You”.',
    },
    facts: [
      'Don Redman wrote it while music director of McKinney’s Cotton Pickers, the Detroit band he turned into a rival of Henderson and Ellington; “Cherry” dates from the same years.',
      'On the record Redman half speaks rather than sings, a soft style that suited the song.',
      'According to JazzStandards.com nobody recorded it again until Chu Berry’s 1941 session with Hot Lips Page singing.',
      'The King Cole Trio recorded it in November 1943 at one of its first Capitol sessions, and its 1944 chart hit made the song far more popular than in 1929.',
      'The gifts in the lyric were later updated, with a Packard coupe becoming a Cadillac.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/geebabyaintigoodtoyou.htm' },
      cjs('gee-baby-ain-t-i-good-to-you'),
      wiki('Gee,_Baby,_Ain%27t_I_Good_to_You'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },
];
