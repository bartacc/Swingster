// Swingster catalog, tunes #51–#60 of https://www.jazzstandards.com/compositions/index.htm
//
// How this data was put together (same method as songs-001-020.ts):
// - Song background ("facts") is paraphrased from each tune's JazzStandards.com page.
// - Recording dates are ORIGINAL session dates, never reissue dates. They come mainly from the dated
//   recording lists on ClassicJazzStandards.com (CJS), cross-checked against Wikipedia and the UCSB
//   Discography of American Historical Recordings (DAHR).
// - research/first-recordings-051-060.md records the evidence behind every firstRecording and date decision.
//
// STATUS: Spotify matching was done on 2026-11-09 with tracks:search/tracks:verify. The search hit a rate limit
// (~23.5 h, until 2026-11-10) after tunes #51 and part of #52, so only those have recordings; the rest are
// still pending (candidates in the research notes under "Pending Spotify match").

import type { Song } from '../catalog.ts';
import { CJS, JS, cjs, js, wiki } from './helpers.ts';

const DAHR = (path: string) => `https://adp.library.ucsb.edu/index.php/${path}`;

export const songs: Song[] = [
  // ───────────────────────────── 51. Come Rain or Come Shine ─────────────────────────────
  {
    id: 'come-rain-or-come-shine',
    rank: 51,
    title: 'Come Rain or Come Shine',
    year: 1946,
    music: ['Harold Arlen'],
    lyrics: ['Johnny Mercer'],
    origin: 'Broadway musical St. Louis Woman (opened March 30, 1946), introduced by Ruby Hill and Harold Nicholas.',
    jazzStandardsUrl: JS('comerainorcomeshine'),
    firstRecording: {
      performer: 'Tommy Dorsey and His Orchestra (Sy Oliver, vocal)',
      recorded: '1946-01-31',
      certainty: 'documented',
      note: 'Wikipedia lists it as the first recording; DAHR dates the Victor session to January 31, 1946, two months before the show opened. Margaret Whiting’s chart version followed on February 17, 1946.',
    },
    facts: [
      'St. Louis Woman was troubled from the start: the NAACP objected to its portrayal of Black characters, Lena Horne pulled out, and the show closed after 113 performances.',
      'Pearl Bailey made her Broadway debut in the show and won an award as the season’s best newcomer.',
      'Arlen’s melody hammers on a single repeated note for much of its opening phrase, an unusually bold device for a ballad.',
      'The original orchestrations were lost; the score had to be rebuilt for a 1998 Encores! concert revival starring Vanessa Williams.',
      'Margaret Whiting and, separately, Helen Forrest with Dick Haymes had modest chart hits with it in 1946.',
    ],
    sources: [js('comerainorcomeshine'), cjs('come-rain-or-come-shine'), wiki('Come_Rain_or_Come_Shine')],
    recordings: [
      {
        id: 'come-rain-or-come-shine--tommy-dorsey-1946',
        spotifyId: '3uaJAnNrontqIhyPbBLOKy',
        performer: 'Tommy Dorsey and His Orchestra',
        personnel: 'Sy Oliver, vocal',
        recorded: '1946-01-31',
        location: 'New York',
        originalRelease: 'Victor 20-1819 (78)',
        genre: 'Swing',
        style: 'Big band swing (vocal)',
        isFirstRecording: true,
        note: 'Recorded two months before the show opened, this is the earliest recording of the song.',
        sources: [DAHR('matrix/refer/300004532'), wiki('Come_Rain_or_Come_Shine').url],
      },
      {
        id: 'come-rain-or-come-shine--margaret-whiting-1946',
        spotifyId: '4Rtj06IXrBinM26upcDQeq',
        performer: 'Margaret Whiting with Paul Weston and His Orchestra',
        recorded: '1946-02-17',
        originalRelease: 'Capitol (78)',
        genre: 'Vocal jazz',
        style: 'Traditional pop (vocal)',
        note: 'Her chart hit helped make the song known beyond the stage show.',
        sources: [CJS('come-rain-or-come-shine')],
      },
      {
        id: 'come-rain-or-come-shine--sarah-vaughan-1950',
        spotifyId: '0aqQVWaifwDLqpQM2DpEC9',
        performer: 'Sarah Vaughan',
        personnel: 'Miles Davis, trumpet; Bennie Green, trombone; Budd Johnson, tenor saxophone; Tony Scott, clarinet; Jimmy Jones, piano; Mundell Lowe, guitar; Billy Taylor Jr., bass; J.C. Heard, drums',
        recorded: '1950-05-19',
        location: 'New York',
        originalRelease: 'Columbia (78)',
        genre: 'Vocal jazz',
        style: 'Vocal jazz',
        sources: [CJS('come-rain-or-come-shine')],
      },
      {
        id: 'come-rain-or-come-shine--art-blakey-1958',
        spotifyId: '6PuOYQZ8mZvvdExeT6uq96',
        performer: 'Art Blakey and the Jazz Messengers',
        personnel: 'Lee Morgan, trumpet; Benny Golson, tenor saxophone; Bobby Timmons, piano; Jymie Merritt, bass; Art Blakey, drums',
        recorded: '1958-10-30',
        location: 'New York',
        originalRelease: 'Moanin’ (Blue Note BLP 4003)',
        genre: 'Hard bop',
        style: 'Hard bop',
        sources: [CJS('come-rain-or-come-shine')],
      },
      {
        id: 'come-rain-or-come-shine--ray-charles-1959',
        spotifyId: '2htH7r8oqqEwp3BB6oh2cU',
        performer: 'Ray Charles with the Ralph Burns Orchestra',
        personnel: 'Ray Charles, vocal and piano',
        recorded: '1959-05-06',
        location: 'New York',
        originalRelease: 'The Genius of Ray Charles (Atlantic)',
        genre: 'Soul jazz',
        style: 'Soul jazz (vocal)',
        sources: [CJS('come-rain-or-come-shine')],
      },
      {
        id: 'come-rain-or-come-shine--bill-evans-1959',
        spotifyId: '0T3D4VoP2LSP1TemQBX7qV',
        performer: 'Bill Evans Trio',
        personnel: 'Bill Evans, piano; Scott LaFaro, bass; Paul Motian, drums',
        recorded: '1959-12-28',
        location: 'New York',
        originalRelease: 'Portrait in Jazz (Riverside RLP 12-315)',
        genre: 'Modal & post-bop',
        style: 'Modern jazz piano trio',
        sources: [CJS('come-rain-or-come-shine')],
      },
      {
        id: 'come-rain-or-come-shine--art-pepper-1960',
        spotifyId: '51B0IxdZ2k9RyQ1lJ8ufVq',
        performer: 'Art Pepper Quartet',
        personnel: 'Art Pepper, alto saxophone; Dolo Coker, piano; Jimmy Bond, bass; Frank Butler, drums',
        recorded: '1960-11-23',
        location: 'Los Angeles',
        originalRelease: 'Intensity (Contemporary)',
        genre: 'Cool jazz',
        style: 'West Coast jazz',
        sources: [CJS('come-rain-or-come-shine')],
      },
      {
        id: 'come-rain-or-come-shine--ella-fitzgerald-1961',
        spotifyId: '5icd26v7CGxvgqYv5BPumh',
        performer: 'Ella Fitzgerald with the Billy May Orchestra',
        recorded: '1961-01',
        originalRelease: 'Ella Fitzgerald Sings the Harold Arlen Song Book (Verve)',
        genre: 'Vocal jazz',
        style: 'Vocal jazz (songbook)',
        sources: [CJS('come-rain-or-come-shine'), wiki('Ella_Fitzgerald_Sings_the_Harold_Arlen_Song_Book').url],
      },
      {
        id: 'come-rain-or-come-shine--wes-montgomery-1962',
        spotifyId: '35jPV1DBeSV9RSlwT39FHF',
        performer: 'Wes Montgomery Quintet',
        personnel: 'Johnny Griffin, tenor saxophone; Wynton Kelly, piano; Wes Montgomery, guitar; Paul Chambers, bass; Jimmy Cobb, drums',
        recorded: '1962-06-25',
        location: 'Tsubo, Berkeley',
        originalRelease: 'Full House (Riverside)',
        genre: 'Hard bop',
        style: 'Hard bop (live)',
        sources: [CJS('come-rain-or-come-shine'), wiki('Full_House_(Wes_Montgomery_album)').url],
      },
      {
        id: 'come-rain-or-come-shine--modern-jazz-quartet-1993',
        spotifyId: '0cEAhkXapR1nLb9EzNnY4i',
        performer: 'Modern Jazz Quartet with Branford Marsalis',
        personnel: 'Milt Jackson, vibraphone; John Lewis, piano; Percy Heath, bass; Connie Kay, drums; Branford Marsalis, soprano saxophone',
        recorded: '1993-04-27',
        location: 'New York',
        originalRelease: 'MJQ & Friends: A 40th Anniversary Celebration (Atlantic)',
        genre: 'Cool jazz',
        style: 'Third stream / modern jazz',
        sources: [CJS('come-rain-or-come-shine')],
      },
    ],
  },

  // ───────────────────────────── 52. There Is No Greater Love ─────────────────────────────
  {
    id: 'there-is-no-greater-love',
    rank: 52,
    title: 'There Is No Greater Love',
    year: 1936,
    music: ['Isham Jones'],
    lyrics: ['Marty Symes'],
    origin: 'Introduced on record by Isham Jones and His Orchestra (Woody Herman, vocal), as the B-side of a song from the film The Music Goes ’Round (1936).',
    jazzStandardsUrl: JS('thereisnogreaterlove'),
    firstRecording: {
      performer: 'Isham Jones and His Orchestra (Woody Herman, vocal)',
      recorded: '1936-02-03',
      certainty: 'earliest-known',
      note: 'JazzStandards.com says Jones’ band introduced the song, and CJS dates the Decca session to February 3, 1936; neither explicitly calls it the first recording. JazzStandards.com dates Ellington’s version to 1935, but CJS and DAHR both give February 27, 1936.',
    },
    facts: [
      'It was the last hit for Isham Jones’ orchestra; soon afterwards Jones retired from leading and the band, under Woody Herman, began Herman’s half-century career as a bandleader.',
      'Duke Ellington recorded the first jazz version just weeks after Jones, in February 1936.',
      'Long treated as a ballad, it became a medium or up-tempo swinger after a 1958 session led by trombonist Frank Rosolino.',
      'Its A section opens with blues-like harmony and then runs down a cycle of fifths.',
      'Stefon Harris’s vibraphone version earned a Grammy nomination for best jazz instrumental solo.',
    ],
    sources: [js('thereisnogreaterlove'), cjs('there-is-no-greater-love')],
    recordings: [
      {
        id: 'there-is-no-greater-love--duke-ellington-1936',
        spotifyId: '1bc101FUQxcJbBS4emIsfU',
        performer: 'Duke Ellington and His Famous Orchestra',
        recorded: '1936-02-27',
        location: 'New York',
        originalRelease: 'Brunswick 7625 (78)',
        genre: 'Swing',
        style: 'Big band swing',
        sources: [CJS('there-is-no-greater-love'), DAHR('matrix/refer/2000655976')],
      },
      {
        id: 'there-is-no-greater-love--dinah-washington-1954',
        spotifyId: '0b31IdZ6sXhuBAocwAYFk0',
        performer: 'Dinah Washington with Clifford Brown',
        recorded: '1954-08',
        location: 'Los Angeles',
        originalRelease: 'Dinah Jams (EmArcy)',
        genre: 'Vocal jazz',
        style: 'Vocal jazz (jam session)',
        note: 'Recorded at a late-night jam-style session with an all-star group.',
        sources: [CJS('there-is-no-greater-love'), wiki('Dinah_Jams').url],
      },
    ],
  },

  // ───────────────────────────── 53. You Don't Know What Love Is ─────────────────────────────
  {
    id: 'you-dont-know-what-love-is',
    rank: 53,
    title: 'You Don’t Know What Love Is',
    year: 1941,
    music: ['Gene de Paul'],
    lyrics: ['Don Raye'],
    origin: 'Written for the Abbott and Costello film Keep ’Em Flying (1941); cut from the release, it was sung by Carol Bruce in Behind the Eight Ball (1942).',
    jazzStandardsUrl: JS('youdontknowwhatloveis'),
    firstRecording: {
      performer: 'Ella Fitzgerald',
      recorded: '1941-10-28',
      certainty: 'earliest-known',
      note: 'The earliest dated record we found: DAHR and the NYPL catalog (citing Ruppli’s Decca discography) date her Decca session to October 28, 1941, and originals.be calls it the oldest record version. Big-band versions by Harry James, Benny Goodman and Earl Hines (with Billy Eckstine, November 17, 1941) followed within weeks.',
    },
    facts: [
      'It was written for an Abbott and Costello picture, like “I’ll Remember April” from the same year.',
      'The 1941 recordings were all big-band vocals; it only entered the jazz canon in the 1950s, through Miles Davis, Chet Baker and others.',
      'Its minor key and dark harmony give it a brooding, film-noir mood that has made it a favourite for slow, intense ballad readings.',
      'Billie Holiday recorded it near the end of her life for Lady in Satin (1958).',
    ],
    sources: [
      js('youdontknowwhatloveis'),
      wiki('You_Don%27t_Know_What_Love_Is'),
      { label: 'UCSB Discography of American Historical Recordings', url: DAHR('matrix/refer/2000297989') },
    ],
    // TODO pending Spotify match (search rate-limited on 2026-11-09 before this tune was searched)
    recordings: [],
  },

  // ───────────────────────────── 54. But Not for Me ─────────────────────────────
  {
    id: 'but-not-for-me',
    rank: 54,
    title: 'But Not for Me',
    year: 1930,
    music: ['George Gershwin'],
    lyrics: ['Ira Gershwin'],
    origin: 'Broadway musical Girl Crazy (opened October 14, 1930), introduced by Ginger Rogers (with Willie Howard).',
    jazzStandardsUrl: JS('butnotforme'),
    firstRecording: {
      performer: 'Lee Wiley (with Max Kaminsky, Pee Wee Russell, Bud Freeman and Eddie Condon)',
      recorded: '1939-11-15',
      certainty: 'earliest-known',
      note: 'The earliest dated recording we found (CJS). JazzStandards.com calls it historically important and possibly the start of the song’s revival. Dance-band records from the 1930 show run may exist, but none could be documented.',
    },
    facts: [
      'Girl Crazy’s pit band was Red Nichols’ group, which included Benny Goodman, Glenn Miller, Jack Teagarden, Jimmy Dorsey and Gene Krupa.',
      'Its only pop-chart hit was Harry James’ 1941 recording with Helen Forrest, which reached No. 12 in 1942.',
      'Ira Gershwin filed it among what he called his “ladies in lament” songs.',
      'Ahmad Jamal’s 1958 live trio version from the Pershing Lounge became one of his signature recordings.',
      'Ella Fitzgerald’s version from her Gershwin Song Book won a Grammy in 1960.',
    ],
    sources: [js('butnotforme'), cjs('but-not-for-me'), wiki('But_Not_for_Me_(song)')],
    // TODO pending Spotify match (search rate-limited on 2026-11-09 before this tune was searched)
    recordings: [],
  },

  // ───────────────────────────── 55. On the Sunny Side of the Street ─────────────────────────────
  {
    id: 'on-the-sunny-side-of-the-street',
    rank: 55,
    title: 'On the Sunny Side of the Street',
    year: 1930,
    music: ['Jimmy McHugh'],
    lyrics: ['Dorothy Fields'],
    origin: 'Lew Leslie’s International Revue (Broadway, opened February 25, 1930), introduced by Harry Richman.',
    jazzStandardsUrl: JS('onthesunnysideofthestreet'),
    firstRecording: {
      performer: 'Ted Lewis and His Orchestra (Ted Lewis, vocal)',
      recorded: '1930-02-28',
      certainty: 'documented',
      note: 'Wikipedia says Ted Lewis made the first recording (Columbia 2144-D); CJS dates the session to February 28, 1930, three days after the revue opened.',
    },
    facts: [
      'The revue was a costly flop that ran 95 performances, yet it gave the world two standards: this song and “Exactly Like You”.',
      'A persistent rumour says Fats Waller wrote the tune and sold it for quick cash; manuscripts at Rutgers hint at it, but nothing is proven.',
      'Ted Lewis’s record reached No. 2 in 1930, and the song charted again in 1945 for Tommy Dorsey and for Jo Stafford.',
      'Lionel Hampton’s 1937 small-group version featured Johnny Hodges, who kept the tune in his repertoire for years.',
      'Its cheerful message made it a Depression-era favourite.',
    ],
    sources: [js('onthesunnysideofthestreet'), cjs('on-the-sunny-side-of-the-street'), wiki('On_the_Sunny_Side_of_the_Street')],
    // TODO pending Spotify match (search rate-limited on 2026-11-09 before this tune was searched)
    recordings: [],
  },

  // ───────────────────────────── 56. Misty ─────────────────────────────
  {
    id: 'misty',
    rank: 56,
    title: 'Misty',
    year: 1954,
    music: ['Erroll Garner'],
    lyrics: ['Johnny Burke'],
    origin: 'Composed by Erroll Garner as a piano instrumental and recorded for his album Contrasts; Johnny Burke added lyrics in 1955.',
    jazzStandardsUrl: JS('misty'),
    firstRecording: {
      performer: 'Erroll Garner Trio (Wyatt Ruther, bass; Eugene Heard, drums)',
      recorded: '1954-07-27',
      certainty: 'documented',
      note: 'JazzStandards.com, CJS and Wikipedia all name this Chicago session, issued on Contrasts (EmArcy), as the first recording.',
    },
    facts: [
      'Garner, who could not read or write music, is said to have conceived the melody on a plane and hummed it until he could get to a piano; accounts differ on the details.',
      'Garner worried that he had unconsciously borrowed the melody from somewhere else.',
      'Johnny Mathis’s 1959 vocal version became a million-seller and made it a pop standard.',
      'Clint Eastwood used it in the title of his first film as a director, Play Misty for Me (1971).',
      'ASCAP named it one of the 25 most performed standards of the 20th century.',
    ],
    sources: [js('misty'), cjs('misty'), wiki('Misty_(song)'), wiki('Contrasts_(Erroll_Garner_album)', 'Wikipedia: Contrasts')],
    // TODO pending Spotify match (search rate-limited on 2026-11-09 before this tune was searched)
    recordings: [],
  },

  // ───────────────────────────── 57. Love Is Here to Stay ─────────────────────────────
  {
    id: 'love-is-here-to-stay',
    rank: 57,
    title: 'Love Is Here to Stay',
    year: 1938,
    music: ['George Gershwin'],
    lyrics: ['Ira Gershwin'],
    origin: 'Film The Goldwyn Follies (1938), introduced by Kenny Baker.',
    jazzStandardsUrl: JS('loveisheretostay'),
    firstRecording: {
      performer: 'Larry Clinton and His Orchestra (Bea Wain, vocal)',
      recorded: '1938-01-05',
      certainty: 'earliest-known',
      note: 'The earliest dated recording we found (CJS), a few weeks before the film’s premiere. Red Norvo’s version with Mildred Bailey followed on January 21, 1938.',
    },
    facts: [
      'It was the last song George Gershwin composed; he died in July 1937, before the film came out.',
      'In The Goldwyn Follies it was barely noticed, partly drowned out by dialogue; it became a standard only after Gene Kelly sang it in An American in Paris (1951).',
      'George never wrote down the verse; Vernon Duke reconstructed it with help from Oscar Levant, who remembered George playing it.',
      'The title changed from “It’s Here to Stay” to “Our Love Is Here to Stay” and finally, in 1960, to “Love Is Here to Stay”.',
    ],
    sources: [js('loveisheretostay'), cjs('love-is-here-to-stay'), wiki('Love_Is_Here_to_Stay')],
    // TODO pending Spotify match (search rate-limited on 2026-11-09 before this tune was searched)
    recordings: [],
  },

  // ───────────────────────────── 58. Perdido ─────────────────────────────
  {
    id: 'perdido',
    rank: 58,
    title: 'Perdido',
    year: 1942,
    music: ['Juan Tizol'],
    lyrics: ['Ervin Drake', 'Hans Jan Lengsfelder'],
    origin: 'Instrumental by Ellington’s valve trombonist Juan Tizol, written for the Duke Ellington Orchestra; lyrics were added in 1944.',
    jazzStandardsUrl: JS('perdido'),
    firstRecording: {
      performer: 'Duke Ellington and His Famous Orchestra',
      recorded: '1941-12-03',
      certainty: 'documented',
      note: 'A radio transcription for Standard Radio; Wikipedia and JazzStandards.com both name it as the first recording. The Victor studio recording of January 21, 1942 is regarded as the original release.',
    },
    facts: [
      'Tizol said he wrote it on a train; Ellington arranged it the same day and the band played it at a dance that night.',
      'Ellington’s publisher plugged it as Latin America “in jitterbug time”.',
      'Its simple riff-based melody over stock chord changes made it a jam-session favourite.',
      'The Ellington band rarely sang it; Ella Fitzgerald’s 1957 version with Ellington was a notable exception.',
      'It was a tenor-sax battle piece for Illinois Jacquet and Flip Phillips at a 1947 Carnegie Hall concert.',
    ],
    sources: [js('perdido'), cjs('perdido'), wiki('Perdido_(song)')],
    // TODO pending Spotify match (search rate-limited on 2026-11-09 before this tune was searched)
    recordings: [],
  },

  // ───────────────────────────── 59. Tea for Two ─────────────────────────────
  {
    id: 'tea-for-two',
    rank: 59,
    title: 'Tea for Two',
    year: 1924,
    music: ['Vincent Youmans'],
    lyrics: ['Irving Caesar'],
    origin: 'Musical No, No, Nanette: a hit during its long 1924 Chicago tryout, then on Broadway from September 16, 1925.',
    jazzStandardsUrl: JS('teafortwo'),
    firstRecording: {
      performer: 'Benson Orchestra of Chicago',
      recorded: '1924-08-28',
      certainty: 'earliest-known',
      note: 'JazzStandards.com calls it the first instrumental version, and CJS dates it August 28, 1924; no source calls it the first recording outright. Marion Harris’s No. 1 vocal version followed on October 15, 1924.',
    },
    facts: [
      'The song was a hit in Chicago, where No, No, Nanette played for about a year before reaching New York.',
      'Youmans is said to have written the melody years earlier, while in the Navy; Caesar dashed off the lyric in one night as a placeholder.',
      'Art Tatum’s 1939 solo version, with its reharmonised choruses, influenced how jazz players treat standards and entered the Grammy Hall of Fame in 1986.',
      'Tommy Dorsey took a cha-cha version into the Top 10 in 1958.',
      'The 1971 Broadway revival of No, No, Nanette won four Tony Awards.',
    ],
    sources: [js('teafortwo'), cjs('tea-for-two'), wiki('Tea_for_Two_(song)')],
    // TODO pending Spotify match (search rate-limited on 2026-11-09 before this tune was searched)
    recordings: [],
  },

  // ───────────────────────────── 60. It Could Happen to You ─────────────────────────────
  {
    id: 'it-could-happen-to-you',
    rank: 60,
    title: 'It Could Happen to You',
    year: 1944,
    music: ['Jimmy Van Heusen'],
    lyrics: ['Johnny Burke'],
    origin: 'Paramount film And the Angels Sing (1944), introduced by Dorothy Lamour and Fred MacMurray.',
    jazzStandardsUrl: JS('itcouldhappentoyou'),
    firstRecording: {
      performer: 'Jo Stafford with Paul Weston and His Orchestra',
      recorded: '1943-12-03',
      certainty: 'documented',
      note: 'CJS says Jo Stafford recorded it first, on December 3, 1943, for Capitol, months before the film opened. (CJS’s text names Paul Whiteman’s orchestra, but its chart table and JazzStandards.com name Paul Weston’s.)',
    },
    facts: [
      'Jo Stafford had the first hit with it, reaching No. 10 in 1944; Bing Crosby’s version reached No. 18 later that year.',
      'Van Heusen built the tune on a chromatically rising bass line that gives it its bright, hopeful lift.',
      'Burke’s lyric hints at love without ever turning sentimental, which suits a light, casual delivery.',
      'Jazz players took it up around 1950, with versions by Erroll Garner and Bud Powell, and Miles Davis made it a quintet staple in 1956.',
    ],
    sources: [js('itcouldhappentoyou'), cjs('it-could-happen-to-you')],
    // TODO pending Spotify match (search rate-limited on 2026-11-09 before this tune was searched)
    recordings: [],
  },
];
