// Swingster catalog, tunes #941–#960 of https://www.jazzstandards.com/compositions/index.htm (LIGHT tier)
//
// How this data was put together:
// - Credits and year come from each tune's JazzStandards.com stub page; "facts" are paraphrased from
//   Wikipedia song/album articles (ClassicJazzStandards.com has no page for any tune in this batch).
// - Recording dates are ORIGINAL session dates, never reissue dates, from Wikipedia and UCSB DAHR
//   matrix dates seen in search snippets (direct DAHR fetches return 403).
// - Spotify matching has not been done (account banned), so every song's recordings list is empty. The
//   researched candidate versions are listed under "Pending Spotify match" in
//   research/first-recordings-941-960.md.

import type { Song } from '../catalog.ts';
import { wiki } from './helpers.ts';

export const songs: Song[] = [
  // ───────────────────────────── 941. Fine and Mellow ─────────────────────────────
  {
    id: 'fine-and-mellow',
    rank: 941,
    title: 'Fine and Mellow',
    year: 1940,
    music: ['Billie Holiday'],
    lyrics: ['Billie Holiday'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/fineandmellow.htm',
    firstRecording: {
      performer: 'Billie Holiday',
      recorded: '1939-04-20',
      certainty: 'documented',
      note: 'Wikipedia says Holiday wrote the song and first recorded it on April 20, 1939, for Commodore (trumpet obligato by Frankie Newton per a Billie Holiday discography).',
    },
    facts: [
      'A blues in which the singer complains about the bad treatment she gets from her man.',
      'Holiday’s best-known later performance came on the 1957 television special The Sound of Jazz, with a front line of tenor saxophone, trombone and baritone saxophone stars.',
      'Lou Rawls changed the point of view to a girlfriend, and Eva Cassidy gave it a defiant reading.',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/fineandmellow.htm' }, wiki('Fine_and_Mellow')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 942. Four Brothers ─────────────────────────────
  {
    id: 'four-brothers',
    rank: 942,
    title: 'Four Brothers',
    year: 1948,
    music: ['Jimmy Giuffre'],
    lyrics: [],
    origin: 'Written by Jimmy Giuffre in 1947 for the saxophone section of Woody Herman’s Second Herd.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/fourbrothers.htm',
    firstRecording: {
      performer: 'Woody Herman and His Orchestra',
      recorded: '1947-12-27',
      certainty: 'earliest-known',
      note: 'Wikipedia gives Herman’s Columbia recording of December 27, 1947, as the notable original recording (Zoot Sims, Serge Chaloff, Herbie Steward, Stan Getz). No source calls it the first recording; Giuffre’s own versions date from 1955 and 1958.',
    },
    facts: [
      'Giuffre built the tune on the chord changes of “Jeepers Creepers”.',
      'It was written for the “Four Brothers” sax section of Woody Herman’s second band, which is why that band is also known as the Four Brothers Band.',
      'All four saxophonists played in the light, nearly vibrato-free manner of their idol Lester Young.',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/fourbrothers.htm' }, wiki('Four_Brothers_(jazz_standard)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 943. Christmas Time Is Here ─────────────────────────────
  {
    id: 'christmas-time-is-here',
    rank: 943,
    title: 'Christmas Time Is Here',
    year: 1966,
    music: ['Vince Guaraldi'],
    lyrics: ['Lee Mendelson'],
    origin: 'Written for the CBS television special A Charlie Brown Christmas (1965).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/christmastimeishere.htm',
    firstRecording: {
      performer: 'Vince Guaraldi Trio',
      recorded: '1965',
      certainty: 'earliest-known',
      note: 'Recorded in autumn 1965 for A Charlie Brown Christmas; Wikipedia gives the album sessions as six sessions between September 17 and October 28, 1965, without a date for this track. The vocal version features children from St. Paul’s Episcopal Church, San Rafael.',
    },
    facts: [
      'Guaraldi wrote it as an instrumental to accompany the opening of the TV special; producer Lee Mendelson, seeing it needed words, wrote the lyric himself in about ten minutes.',
      'The vocal was sung by a children’s choir from St. Paul’s Episcopal Church in San Rafael, California, who had worked with Guaraldi on his earlier jazz mass album.',
      'Drummer Jerry Granelli remarked that Guaraldi, who had always wanted to write a standard, had finally done so.',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/christmastimeishere.htm' }, wiki('Christmas_Time_Is_Here'), wiki('A_Charlie_Brown_Christmas_(album)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 944. Time Out ─────────────────────────────
  {
    id: 'time-out',
    rank: 944,
    title: 'Time Out',
    year: 1937,
    music: ['Edgar William Battle', 'Eddie Durham'],
    lyrics: [],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/timeout.htm',
    firstRecording: {
      performer: 'Count Basie and His Orchestra',
      recorded: '1937-08-09',
      certainty: 'earliest-known',
      note: 'Decca matrix 62513, New York, 9 August 1937, per a DAHR listing seen in search results (DAHR page itself returned 403). Wikipedia’s Decca reissue track list credits Durham alone. No source calls it the first recording.',
    },
    facts: [],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/timeout.htm' }],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 945. What a Wonderful World ─────────────────────────────
  {
    id: 'what-a-wonderful-world',
    rank: 945,
    title: 'What a Wonderful World',
    year: 1967,
    music: ['Bob Thiele (as George Douglas)'],
    lyrics: ['George David Weiss'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/whatawonderfulworld.htm',
    firstRecording: {
      performer: 'Louis Armstrong',
      recorded: '1967-08-16',
      certainty: 'documented',
      note: 'Wikipedia: “first recorded by Louis Armstrong on August 16, 1967” (ABC Records, produced by Bob Thiele; Las Vegas accounts place it at United Recording after Armstrong’s Tropicana show).',
    },
    facts: [
      'Thiele wrote under the pseudonym George Douglas; his real name has been used for the composer credit since 1988.',
      'ABC president Larry Newton disliked the song and refused to promote it, so it did poorly in the US at first yet topped the UK chart in April 1968.',
      'Reissued after it was heard in the film Good Morning, Vietnam, it reached No. 32 on the Billboard Hot 100 in 1988; Armstrong’s record entered the Grammy Hall of Fame in 1999.',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/whatawonderfulworld.htm' }, wiki('What_a_Wonderful_World')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 946. So Rare ─────────────────────────────
  {
    id: 'so-rare',
    rank: 946,
    title: 'So Rare',
    year: 1937,
    music: ['Jerry Herst'],
    lyrics: ['Jack Sharpe'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/sorare.htm',
    firstRecording: {
      performer: 'Carl Ravell and His Orchestra',
      recorded: '1937-06-04',
      certainty: 'earliest-known',
      note: 'Wikipedia: Ravell’s session of 4 June 1937 was “the earliest recording of the song”, though unclear whether it was the first released; the earliest popular versions were Guy Lombardo and Gus Arnheim in 1937.',
    },
    facts: [
      'Fred Astaire sang it on his radio show The Packard Hour before it was recorded or published, according to a writer on the show.',
      'Jimmy Dorsey’s rhythm-and-blues-flavored remake, recorded on 11 November 1956, reached No. 2 on the pop chart in 1957, the biggest big-band hit of the early rock and roll years.',
      'Dorsey died of lung cancer less than two months after the record hit.',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/sorare.htm' }, wiki('So_Rare')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 947. You Made Me Love You ─────────────────────────────
  {
    id: 'you-made-me-love-you',
    rank: 947,
    title: 'You Made Me Love You',
    year: 1913,
    music: ['James V. Monaco'],
    lyrics: ['Joseph McCarthy'],
    origin: 'Introduced in the Broadway revue The Honeymoon Express (1913); full title “You Made Me Love You (I Didn’t Want to Do It)”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/youmademeloveyou.htm',
    firstRecording: {
      performer: 'Al Jolson',
      recorded: '1913-06-04',
      certainty: 'earliest-known',
      note: 'Wikipedia: Jolson was “one of the earliest singers to record the song”, on June 4, 1913 (Columbia A-1374). Grace La Rue recorded it in London on 22 August 1913. No source calls Jolson’s the first.',
    },
    facts: [
      'Jolson’s 1913 record was an international hit; Columbia in Britain had to import 25,000 copies from the US to meet demand.',
      'In 1937 Roger Edens wrote extra lyrics for Judy Garland, a teenage fan of Clark Gable, and she sang them to Gable at his birthday party, which led to her being added to Broadway Melody of 1938.',
      'Harry James’s million-selling trumpet version of late 1941 peaked at No. 5 and was inducted into the Grammy Hall of Fame in 2010.',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/youmademeloveyou.htm' }, wiki('You_Made_Me_Love_You_(I_Didn%27t_Want_to_Do_It)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 948. Opus One ─────────────────────────────
  {
    id: 'opus-one',
    rank: 948,
    title: 'Opus One',
    year: 1943,
    music: ['Sy Oliver'],
    lyrics: ['Sid Garris'],
    origin: 'Written for Tommy Dorsey’s band; originally titled “Opus No. 1” (also Opus No. One).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/opusone.htm',
    firstRecording: {
      performer: 'Tommy Dorsey and His Orchestra (as “Opus No. 1”)',
      recorded: '1944-11-14',
      certainty: 'earliest-known',
      note: 'Victor D4VB-1033, 14 November 1944 (Victor ledger as quoted in search results). Issued as Victor 20-1608, probably December 1944. Anita O’Day’s vocal with Gene Krupa followed on 1945-08-21. No source calls Dorsey’s the first; earlier versions were not found.',
    },
    facts: [
      'Sy Oliver wrote it while arranging for Tommy Dorsey, whose band he joined in 1939 after leaving Jimmie Lunceford.',
      'The title was changed from “Opus No. 1” to “Opus One” to suit the lyric added later.',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/opusone.htm' }, wiki('Opus_No._1')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 949. Easy Does It ─────────────────────────────
  {
    id: 'easy-does-it',
    rank: 949,
    title: 'Easy Does It',
    year: 1940,
    music: ['Sy Oliver'],
    lyrics: ['Trummy Young'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/easydoesit.htm',
    firstRecording: {
      performer: 'Tommy Dorsey and His Orchestra',
      recorded: '1939-10-25',
      certainty: 'earliest-known',
      note: 'Sweep: Victor matrix BS-044018, Studio A, Chicago; take 2 was issued on Victor 26429 (released 1939-12-08) with “Am I Proud?” (DAHR). This predates Bob Chester’s Bluebird session (1940-01-02) and the Smoothies (1940-01-03).',
    },
    facts: [
      'Tommy Dorsey’s instrumental record, cut in Chicago in October 1939, came out on Victor 26429 in December 1939, backed with “Am I Proud?”.',
      'Victor’s label credits the tune to Sy Oliver and Trummy Young.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/easydoesit.htm' },
      { label: 'UCSB DAHR: Victor matrix BS-044018', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200041010' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 950. All My Life ─────────────────────────────
  {
    id: 'all-my-life',
    rank: 950,
    title: 'All My Life',
    year: 1936,
    music: ['Sam H. Stept'],
    lyrics: ['Sidney D. Mitchell'],
    origin: 'Introduced by Phil Regan in the film Laughing Irish Eyes (1936).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/allmylife.htm',
    firstRecording: {
      performer: 'Phil Regan',
      recorded: '1936-02-20',
      certainty: 'earliest-known',
      note: 'SecondHandSongs (as quoted in a search result) lists Regan as first recording and first release, 20 February 1936. Date not independently confirmed.',
    },
    facts: [],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/allmylife.htm' }],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 951. Straighten Up and Fly Right ─────────────────────────────
  {
    id: 'straighten-up-and-fly-right',
    rank: 951,
    title: 'Straighten Up and Fly Right',
    year: 1944,
    music: ['Nat “King” Cole'],
    lyrics: ['Irving Mills'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/straightenupandflyright.htm',
    firstRecording: {
      performer: 'King Cole Trio',
      recorded: '1943-11-30',
      certainty: 'earliest-known',
      note: 'Wikipedia: recorded for Capitol at C.P. MacGregor Studios, Hollywood, 30 November 1943, Johnny Mercer producing. No source calls it the first recording. JazzStandards.com lists 1944 (the release).',
    },
    facts: [
      'Cole based it on a folk tale his preacher father used in a sermon, about a buzzard who gives other animals rides and then eats them.',
      'The harmonic structure follows George and Ira Gershwin’s “I Got Rhythm”.',
      'It was the trio’s biggest single, No. 1 on the Harlem Hit Parade for ten nonconsecutive weeks, and Cole sold his publishing share for $50 before it took off.',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/straightenupandflyright.htm' }, wiki('Straighten_Up_and_Fly_Right')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 952. Maiden Voyage ─────────────────────────────
  {
    id: 'maiden-voyage',
    rank: 952,
    title: 'Maiden Voyage',
    year: 1965,
    music: ['Herbie Hancock'],
    lyrics: [],
    origin: 'Title track of Herbie Hancock’s 1965 Blue Note album Maiden Voyage.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/maidenvoyage.htm',
    firstRecording: {
      performer: 'Herbie Hancock',
      recorded: '1965-03-17',
      certainty: 'earliest-known',
      note: 'Wikipedia: album recorded by Rudy Van Gelder on March 17, 1965 (Hancock, George Coleman, Freddie Hubbard, Ron Carter, Tony Williams). An earlier attempt six days before, with Stu Martin on drums, was rejected and lost.',
    },
    facts: [
      'It was used in a Yardley commercial and was labeled “TV Jingle” on the master tape until a friend of Hancock’s sister suggested the title.',
      'A modal 32-bar AABA piece with only two chords per section, voiced in perfect fourths.',
      'Hancock has called it his favorite of his own compositions.',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/maidenvoyage.htm' }, wiki('Maiden_Voyage_(composition)'), wiki('Maiden_Voyage_(Herbie_Hancock_album)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 953. The Creole Love Call ─────────────────────────────
  {
    id: 'the-creole-love-call',
    rank: 953,
    title: 'The Creole Love Call',
    year: 1928,
    music: ['Duke Ellington'],
    lyrics: [],
    origin: 'Also known as “Creole Love Song”; Ellington’s 1927 Victor record with Adelaide Hall’s wordless vocal.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/thecreolelovecall.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Orchestra (Adelaide Hall, vocal)',
      recorded: '1927-10-26',
      certainty: 'earliest-known',
      note: 'Victor 21137, matrix BVE-39370-1, 26 October 1927 (discography entries; location New York or Camden NJ is disputed). Wikipedia calls it a 1927 song credited to Ellington, Bubber Miley and Rudy Jackson. No source calls it the first; earlier versions were not found.',
    },
    facts: [
      'Wikipedia credits Ellington, Bubber Miley and Rudy Jackson and associates the song with vocalist Adelaide Hall.',
      'Ellington’s record entered the Billboard chart in 1928 at No. 19.',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/thecreolelovecall.htm' }, wiki('Creole_Love_Call')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 954. Singin’ in the Rain ─────────────────────────────
  {
    id: 'singin-in-the-rain',
    rank: 954,
    title: 'Singin’ in the Rain',
    year: 1929,
    music: ['Nacio Herb Brown'],
    lyrics: ['Arthur Freed'],
    origin: 'Introduced on Broadway by Doris Eaton Travis in The Hollywood Music Box Revue (1929) and popularized by Cliff Edwards and the Brox Sisters in The Hollywood Revue of 1929.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/singinintherain.htm',
    firstRecording: {
      performer: 'The Rounders',
      recorded: '1929-04-26',
      certainty: 'earliest-known',
      note: 'SecondHandSongs lists The Rounders (US) as first recording, 26 April 1929 (as quoted in a search result; not independently confirmed). Cliff Edwards recorded it for Columbia on 28 May 1929.',
    },
    facts: [
      'Wikipedia: Gus Arnheim, Earl Burtnett and Cliff Edwards all had hits with it in 1929.',
      'Arthur Freed later built the 1952 film Singin’ in the Rain around his and Brown’s back catalog; Gene Kelly’s puddle dance ranked third on AFI’s 100 Years…100 Songs.',
      'The chorus has an unusual form; the song entered the US public domain on January 1, 2025.',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/singinintherain.htm' }, wiki('Singin%27_in_the_Rain_(song)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 955. Idaho ─────────────────────────────
  {
    id: 'idaho',
    rank: 955,
    title: 'Idaho',
    year: 1942,
    music: ['Jesse A. Stone'],
    lyrics: ['Jesse A. Stone'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/idaho.htm',
    firstRecording: {
      performer: 'Alvino Rey and His Orchestra (Yvonne King, vocal)',
      recorded: '1941-09-19',
      certainty: 'earliest-known',
      note: 'Sweep: Victor matrix BS-067885, issued on Bluebird B-11331 (released 1941-10-24) with “It Isn’t a Dream Anymore” (DAHR and 45worlds). This predates Benny Goodman’s session of 1942-05-14 and Guy Lombardo’s of 1942-06-02.',
    },
    facts: [
      'Jesse Stone’s early writing shows a strong blues influence, and “Idaho” was an early success of his.',
      'Benny Goodman’s version peaked at No. 4 in 1942, and Guy Lombardo’s sold about three million copies.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/idaho.htm' }, wiki('Idaho_(Jesse_Stone_song)'),
      { label: 'UCSB DAHR: Bluebird B-11331', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/59936' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 956. Sweethearts on Parade ─────────────────────────────
  {
    id: 'sweethearts-on-parade',
    rank: 956,
    title: 'Sweethearts on Parade',
    year: 1928,
    music: ['Carmen Lombardo'],
    lyrics: ['Charles Newman'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/sweetheartsonparade.htm',
    firstRecording: {
      performer: 'Guy Lombardo and His Royal Canadians',
      recorded: '1928-11-10',
      certainty: 'earliest-known',
      note: 'Chicago, 10 November 1928, Columbia 1628-D (Canadian Songwriters Hall of Fame, via search result). Lillie Delk Christian with Louis Armstrong recorded it for OKeh on 1928-12-12 (DAHR). No source calls Lombardo’s the first; Brunswick sides by Carmen Lombardo and Lew White exist but were undated.',
    },
    facts: [],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/sweetheartsonparade.htm' }],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 957. Temptation ─────────────────────────────
  {
    id: 'temptation',
    rank: 957,
    title: 'Temptation',
    year: 1933,
    music: ['Nacio Herb Brown'],
    lyrics: ['Arthur Freed'],
    origin: 'Introduced by Bing Crosby in the film Going Hollywood (1933).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/temptation.htm',
    firstRecording: {
      performer: 'Bing Crosby (Lennie Hayton’s orchestra)',
      recorded: '1933-10-22',
      certainty: 'earliest-known',
      note: 'Wikipedia: Crosby recorded it on October 22, 1933, reaching No. 3 in the charts. Ferde Grofé followed on 1933-11-21. No source says Crosby’s was the first recording.',
    },
    facts: [
      'Bing Crosby introduced it in the 1933 film Going Hollywood and his record spent 12 weeks in the charts, peaking at No. 3.',
      'Red Ingle’s 1947 country parody “Tim-tay-shun”, sung by Jo Stafford under a pseudonym, topped the US charts; Billy Eckstine recorded it on 1947-12-30.',
      'The Everly Brothers took it to No. 1 in the UK in 1961.',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/temptation.htm' }, wiki('Temptation_(1933_song)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 958. Auld Lang Syne ─────────────────────────────
  {
    id: 'auld-lang-syne',
    rank: 958,
    title: 'Auld Lang Syne',
    year: null,
    music: ['Traditional'],
    lyrics: [],
    origin: 'Scottish song; poem by Robert Burns (1788) based on an older folk song, set to the traditional tune in 1799.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/auldlangsyne.htm',
    firstRecording: {
      performer: 'Diamond Four',
      recorded: '1897-10',
      certainty: 'earliest-known',
      note: 'Sweep: Berliner matrix 899, New York, issued on 7-inch Berliner 899 (DAHR). It is the earliest dated recording found. An Edison Male Quartette cylinder (Edison 2202) is dated only “circa 1898”, and a claim that Emile Berliner recorded it in 1890 has no primary source.',
    },
    facts: [
      'The Scots title means roughly “old long since”, i.e. “times gone by”.',
      'Burns wrote the poem in 1788 from an older Scottish folk song; the standard pentatonic tune was attached in 1799.',
      'It is traditionally sung at midnight on Hogmanay (New Year’s Eve) and is also used at funerals, graduations and farewells.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/auldlangsyne.htm' }, wiki('Auld_Lang_Syne'),
      { label: 'UCSB DAHR: Berliner matrix 899', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000148272' },
      { label: 'Tinfoil.com: Cylinder of the Month (Edison 2202)', url: 'https://tinfoil.com/cm-1212.htm' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 959. Heat Wave ─────────────────────────────
  {
    id: 'heat-wave',
    rank: 959,
    title: 'Heat Wave',
    year: 1933,
    music: ['Irving Berlin'],
    lyrics: ['Irving Berlin'],
    origin: 'Irving Berlin’s song for the Broadway revue As Thousands Cheer (1933), introduced by Ethel Waters.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/heatwave.htm',
    firstRecording: {
      performer: 'Ethel Waters (Ben Selvin’s orchestra)',
      recorded: '1933-10-10',
      certainty: 'earliest-known',
      note: 'Columbia matrix W152521, Columbia 2826-D, 10 October 1933 (DAHR via search result). No source calls it the first recording.',
    },
    facts: [
      'Ethel Waters introduced it in the show; three hit records appeared in 1933, by Waters, by the Casa Loma Orchestra with Mildred Bailey, and by Meyer Davis.',
      'It was heard in the films Alexander’s Ragtime Band (1938, Ethel Merman) and There’s No Business Like Show Business (1954, Marilyn Monroe).',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/heatwave.htm' }, wiki('Heat_Wave_(Irving_Berlin_song)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 960. String of Pearls ─────────────────────────────
  {
    id: 'string-of-pearls',
    rank: 960,
    title: 'String of Pearls',
    year: 1941,
    music: ['Jerry Gray'],
    lyrics: ['Eddie De Lange'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/stringofpearls.htm',
    firstRecording: {
      performer: 'Glenn Miller and His Orchestra',
      recorded: '1941-11-08',
      certainty: 'earliest-known',
      note: 'Wikipedia: recorded November 8, 1941, RCA Bluebird B-11382 (B side of “Day Dreaming”), with Bobby Hackett’s cornet solo. No source calls it the first recording.',
    },
    facts: [
      'Miller’s Bluebird record hit No. 1 for two weeks in 1942 in a 21-week chart run; Bobby Hackett played the cornet solo.',
      'Connee Boswell’s 1942 Decca disc was among the first vocal versions.',
      'The tune appeared in the film The Glenn Miller Story (1953).',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/stringofpearls.htm' }, wiki('A_String_of_Pearls_(song)')],
    // TODO pending Spotify match
    recordings: [],
  },

];
