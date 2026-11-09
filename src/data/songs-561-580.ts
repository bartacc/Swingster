// Swingster catalog, tunes #561–#580 of https://www.jazzstandards.com/compositions/index.htm (LIGHT tier)
//
// How this data was put together:
// - JazzStandards.com has only a stub page for each of these tunes (credits and a few audio samples), so
//   "music"/"lyrics" come from the stub and facts are paraphrased from Wikipedia and from discography entries
//   (UCSB DAHR, cast-album databases) where they exist. ClassicJazzStandards.com has no page for any of them.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where sources disagree on the day, the
//   date is shortened to what they agree on (see the notes in research/first-recordings-561-580.md).
// - Spotify matching was not possible (the account's API access is banned), so every song's recordings list
//   is still empty. The researched candidate versions are listed under "Pending Spotify match" in
//   research/first-recordings-561-580.md.

import type { Song } from '../catalog.ts';

const jsPage = (url: string) => ({ label: 'JazzStandards.com', url });
const wp = (page: string, label = 'Wikipedia') => ({ label, url: `https://en.wikipedia.org/wiki/${page}` });

export const songs: Song[] = [
  // ───────────────────────────── 561. Young and Foolish ─────────────────────────────
  {
    id: 'young-and-foolish',
    rank: 561,
    title: 'Young and Foolish',
    year: 1954,
    music: ['Albert Hague'],
    lyrics: ['Arnold B. Horwitt'],
    origin: 'Broadway musical Plain and Fancy (1955).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/youngandfoolish.htm',
    firstRecording: {
      performer: 'Original Broadway cast (David Daniels and Gloria Marlowe)',
      recorded: '1955-02-06',
      certainty: 'earliest-known',
      note: 'Cast-album databases (castalbums.org, AllMusic) date the Plain and Fancy cast recording to February 6, 1955, at the Mark Hellinger Theatre, New York. No source calls it the first recording; Jo Stafford and the McGuire Sisters also issued singles in 1955 but I found no session dates for them.',
    },
    facts: [
      'The song was written for the 1955 Broadway musical Plain and Fancy, with music by Albert Hague and words by Arnold B. Horwitt.',
      'Pianist Bill Evans recorded it twice in very different settings: on a 1958 album, according to one blog, and in June 1975 as a duet with Tony Bennett on The Tony Bennett/Bill Evans Album.',
    ],
    sources: [
      jsPage('https://www.jazzstandards.com/compositions-5/youngandfoolish.htm'),
      wp('Young_and_Foolish'),
      { label: 'Cast Albums: Plain and Fancy (Original Broadway Cast)', url: 'https://castalbums.org/recordings/Plain-and-Fancy-1955-Original-Broadway-Cast/1752' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 562. Seven Come Eleven ─────────────────────────────
  {
    id: 'seven-come-eleven',
    rank: 562,
    title: 'Seven Come Eleven',
    year: 1940,
    music: ['Benny Goodman', 'Charlie Christian'],
    lyrics: [],
    origin: 'Small-group instrumental for the Benny Goodman Sextet, featuring Charlie Christian on electric guitar.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/sevencomeeleven.htm',
    firstRecording: {
      performer: 'Benny Goodman Sextet (featuring Charlie Christian)',
      recorded: '1939',
      certainty: 'earliest-known',
      note: 'Issued on Columbia 35349. Sources disagree on the session day (an Eastman School PDF and a 78-rpm listing say November 22, 1939; a German library record says October 2, 1939), so only the year is given. No source calls it the first recording, but it is the earliest one I found.',
    },
    facts: [
      'The Columbia 78-rpm release of the Sextet’s version is catalogued as Columbia 35349; it was later gathered on a 1955 Columbia LP of Charlie Christian with the Goodman Sextet and Orchestra.',
      'Some listings credit Goodman alone as the writer, others Goodman with Christian.',
      'Guitarist Herb Ellis and Joe Pass named a 1973 live album Seven, Come Eleven after the tune.',
    ],
    sources: [
      jsPage('https://www.jazzstandards.com/compositions-5/sevencomeeleven.htm'),
      { label: 'Eastman School: Benny Goodman small groups (PDF)', url: 'https://www.midside.com/pdf/eastman/spring07/jcm441/bennyg_small_groups.pdf' },
      { label: '45worlds: Columbia 35349', url: 'https://mail.45worlds.com/78rpm/record/35349' },
      wp('Seven,_Come_Eleven'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 563. Canadian Sunset ─────────────────────────────
  {
    id: 'canadian-sunset',
    rank: 563,
    title: 'Canadian Sunset',
    year: 1956,
    music: ['Eddie Heywood'],
    lyrics: ['Norman Gimbel'],
    origin: 'Instrumental hit for pianist Eddie Heywood; words by Norman Gimbel were added afterwards.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/canadiansunset.htm',
    firstRecording: {
      performer: 'Eddie Heywood and Hugo Winterhalter',
      recorded: '1956',
      certainty: 'earliest-known',
      note: 'Wikipedia lists this RCA Victor single (6537) as the earliest dated version, released in July 1956; the session date was not found. No source calls it the first recording.',
    },
    facts: [
      'The Heywood and Winterhalter single reached No. 2 on the Billboard Hot 100 and No. 7 on the R&B chart in 1956; its B-side was “This Is Real (We’re in Love, We’re in Love, We’re in Love)”.',
      'Andy Williams had a vocal hit with it the same year, peaking at No. 7 on Billboard.',
      'The easy-listening version by Sounds Orchestral (conducted by Johnny Pearson) charted in 1965, and the tune went on to jazz covers by Gene Ammons (1960), Wes Montgomery and Earl Klugh (2008).',
    ],
    sources: [
      jsPage('https://www.jazzstandards.com/compositions-5/canadiansunset.htm'),
      wp('Canadian_Sunset'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 564. I Must Have That Man ─────────────────────────────
  {
    id: 'i-must-have-that-man',
    rank: 564,
    title: 'I Must Have That Man',
    year: 1928,
    music: ['Jimmy McHugh'],
    lyrics: ['Dorothy Fields'],
    origin: 'Broadway revue Blackbirds of 1928, where it was sung by Adelaide Hall.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/imusthavethatman.htm',
    firstRecording: {
      performer: 'Blackbirds Orchestra with Adelaide Hall (Lew Leslie directing)',
      recorded: '1928-08-14',
      certainty: 'earliest-known',
      note: 'DAHR dates Brunswick matrix E28059 to August 14, 1928. Wikipedia’s Blackbirds of 1928 discography also lists an unissued Victor test by Hall on June 21, 1928, which is earlier but is a test, not a release. No source calls either one the first recording.',
    },
    facts: [
      'It comes from Blackbirds of 1928, the revue that also gave jazz “I Can’t Give You Anything but Love” and “Diga Diga Do”, all with music by Jimmy McHugh and words by Dorothy Fields.',
      'Adelaide Hall sang it in the show and cut it for Brunswick in the summer of 1928.',
      'Several other 1928 versions followed quickly, including ones by Annette Hanshaw and Lee Morse on Columbia.',
    ],
    sources: [
      jsPage('https://www.jazzstandards.com/compositions-5/imusthavethatman.htm'),
      wp('Blackbirds_of_1928'),
      { label: 'UCSB DAHR: Brunswick matrix E28059', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000227226' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 565. Moanin' ─────────────────────────────
  {
    id: 'moanin',
    rank: 565,
    title: 'Moanin’',
    year: 1959,
    music: ['Bobby Timmons'],
    lyrics: ['Jon Hendricks'],
    origin: 'Hard-bop composition by pianist Bobby Timmons, title track of the Art Blakey and the Jazz Messengers album Moanin’ (Blue Note).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/moanin.htm',
    firstRecording: {
      performer: 'Art Blakey and the Jazz Messengers',
      recorded: '1958-10-30',
      certainty: 'earliest-known',
      note: 'Recorded at Van Gelder Studio, Hackensack, NJ, with Lee Morgan, Benny Golson, Bobby Timmons, Jymie Merritt and Art Blakey; issued January 1959 on Blue Note. Wikipedia presents it as the original recording but does not use the word “first”. JazzStandards.com lists Charles Mingus’s “Moanin’” as a sample, but that is a different Mingus composition.',
    },
    facts: [
      'Benny Golson has said that Timmons used to noodle an eight-bar funky lick between tunes; Golson urged him to build it into a full piece and write a bridge.',
      'Golson says the band premiered it at a club date in Columbus, Ohio, and the audience loved it.',
      'Lambert, Hendricks & Ross later popularised a vocal version with words by Jon Hendricks.',
      'The original recording entered the Grammy Hall of Fame in 1998 and the album followed in 2001.',
    ],
    sources: [
      jsPage('https://www.jazzstandards.com/compositions-5/moanin.htm'),
      wp('Moanin%27_(song)'),
      wp('Moanin%27', 'Wikipedia (album)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 566. Drop Me off in Harlem ─────────────────────────────
  {
    id: 'drop-me-off-in-harlem',
    rank: 566,
    title: 'Drop Me off in Harlem',
    year: 1933,
    music: ['Duke Ellington'],
    lyrics: ['Nick A. Kenny'],
    origin: 'Ellington instrumental from the Cotton Club years; Nick Kenny’s words were added later. Also known as “Drop Me Off at Harlem”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/dropmeoffinharlem.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Famous Orchestra',
      recorded: '1933-02',
      certainty: 'earliest-known',
      note: 'Brunswick matrix B13081 (as “Drop Me Off at Harlem”). Wikipedia gives February 16, 1933; DAHR gives February 17, 1933, so only the month is stated. No source calls it the first recording.',
    },
    facts: [
      'According to a biographer cited on Wikipedia, the title came from a remark in a taxi: Kenny asked “Where to, Duke?” and Ellington said to drop him off at Harlem.',
      'Kenny turned the remark into lyrics and handed them to Ellington a few days later at the Cotton Club.',
      'The 1933 recording features Ellington’s piano intro, then solos from Lawrence Brown (trombone), several trumpeters (Arthur Whetsel, Freddie Jenkins, Cootie Williams) and Barney Bigard (clarinet).',
      'The Ellington–Louis Armstrong recording from The Great Summit (1961) appears in the 1989 film Harlem Nights.',
    ],
    sources: [
      jsPage('https://www.jazzstandards.com/compositions-5/dropmeoffinharlem.htm'),
      wp('Drop_Me_Off_in_Harlem'),
      { label: 'UCSB DAHR: Brunswick matrix B13081', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000596677' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 567. Love You Madly ─────────────────────────────
  {
    id: 'love-you-madly',
    rank: 567,
    title: 'Love You Madly',
    year: 1950,
    music: ['Duke Ellington'],
    lyrics: ['Duke Ellington'],
    origin: 'Ellington composition of 1950; JazzStandards.com credits words and music to Duke Ellington and Billy Strayhorn, though one database lists Ellington alone.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/loveyoumadly.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Orchestra',
      recorded: '1950',
      certainty: 'earliest-known',
      note: 'Discography listings place the Columbia session in New York in late 1950 (one gives November 20, another lists a December 18 session), so only the year is stated. Not confirmed as the first recording of the tune.',
    },
    facts: [],
    sources: [
      jsPage('https://www.jazzstandards.com/compositions-5/loveyoumadly.htm'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 568. (I'll Be Glad When You're Dead) You Rascal You ─────────────────────────────
  {
    id: 'you-rascal-you',
    rank: 568,
    title: '(I’ll Be Glad When You’re Dead) You Rascal You',
    year: 1931,
    music: ['Sam Theard'],
    lyrics: ['Sam Theard'],
    origin: 'Song by New Orleans entertainer Sam Theard, written in 1929 and legally titled “I’ll Be Glad When You’re Dead”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/yourascalyou.htm',
    firstRecording: {
      performer: 'Clarence Williams',
      recorded: '1930-06-18',
      certainty: 'earliest-known',
      note: 'DAHR lists OKeh matrix W404219 (“You rascal you”, Clarence Williams, composer Sam Theard) on June 18, 1930. This is the earliest dated recording I found, not a stated “first”. The song’s big year was 1931, with hits by Louis Armstrong, Cab Calloway and Red Nichols.',
    },
    facts: [
      'The lyric is a string of threats and complaints aimed at a man who has run off with the singer’s wife.',
      'In 1931 it was a hit for Cab Calloway, Red Nichols and His Five Pennies and Louis Armstrong, and the Mills Brothers took it to No. 3 in 1932.',
      'Theard wrote a follow-up in 1930 called “I Done Caught That Rascal Now”.',
      'Serge Gainsbourg recorded a French version, “Vieille canaille”, in a reggae style in 1979.',
    ],
    sources: [
      jsPage('https://www.jazzstandards.com/compositions-5/yourascalyou.htm'),
      wp('You_Rascal_You'),
      { label: 'UCSB DAHR: OKeh matrix W404219', url: 'https://adpprod1.library.ucsb.edu/index.php/matrix/refer/2000213166' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 569. No Moon at All ─────────────────────────────
  {
    id: 'no-moon-at-all',
    rank: 569,
    title: 'No Moon at All',
    year: 1948,
    music: ['David A. Mann'],
    lyrics: ['Redd Evans'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/nomoonatall.htm',
    firstRecording: {
      performer: 'King Cole Trio',
      recorded: '1947-11-03',
      certainty: 'earliest-known',
      note: 'Sweep: The Complete Capitol Recordings of the Nat King Cole Trio lists “No Moon At All” under the session heading “NYC, November 3, 1947” (Österreichische Mediathek catalogue of the set). Issued on Capitol 15358 (45worlds, Jan 1949). Doris Day is said to have sung it first, but no dated Day recording was found; Page Cavanaugh (Victor D9VB-0104) is 1949.',
    },
    facts: [
      'Wikipedia dates the song to 1947 (JazzStandards.com says 1948) and says Doris Day sang it first; the earliest dated recording found is the King Cole Trio’s of November 3, 1947.',
    ],
    sources: [
      jsPage('https://www.jazzstandards.com/compositions-5/nomoonatall.htm'),
      wp('No_Moon_at_All'),
      { label: 'Österreichische Mediathek: Complete Capitol Recordings of the Nat King Cole Trio, disc 11', url: 'https://www.mediathek.at/atom/2B96A725-3D8-00030-002C04DE-2716657C/pool/bibl' },
      { label: 'Originals.be: No Moon at All', url: 'https://www.originals.be/en/originals/15125' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 570. All the Way ─────────────────────────────
  {
    id: 'all-the-way',
    rank: 570,
    title: 'All the Way',
    year: 1957,
    music: ['Jimmy Van Heusen'],
    lyrics: ['Sammy Cahn'],
    origin: 'Film The Joker Is Wild (1957), in which Frank Sinatra introduced it.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/alltheway.htm',
    firstRecording: {
      performer: 'Frank Sinatra (Nelson Riddle arrangement)',
      recorded: '1957',
      certainty: 'earliest-known',
      note: 'Wikipedia says the song was introduced in the film by Sinatra and that his 1957 Capitol recording is the best-selling version; the session date was not found. No source calls it the first recording.',
    },
    facts: [
      'Sinatra’s Nelson Riddle-arranged version won the 1957 Academy Award for Best Original Song.',
      'The Capitol single reached No. 2 in airplay on Billboard and No. 3 on the UK chart, with “Chicago (That Toddlin’ Town)” on the flip side.',
      'Sinatra recut it with Riddle for his 1963 album Sinatra’s Sinatra.',
    ],
    sources: [
      jsPage('https://www.jazzstandards.com/compositions-5/alltheway.htm'),
      wp('All_the_Way_(Frank_Sinatra_song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 571. That's a Plenty ─────────────────────────────
  {
    id: 'thats-a-plenty',
    rank: 571,
    title: 'That’s a Plenty',
    year: 1914,
    music: ['Lew Pollack'],
    lyrics: ['Ray Gilbert'],
    origin: 'Ragtime piano composition by Lew Pollack, later a Dixieland standard; Ray Gilbert’s lyrics were added decades later.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/thatsaplenty.htm',
    firstRecording: {
      performer: 'Prince’s Band',
      recorded: '1914-07-07',
      certainty: 'documented',
      note: 'Wikipedia states the first recording was made on July 7, 1914, by Prince’s Band (Columbia A-5582).',
    },
    facts: [
      'It began as a rag but is now played mainly as part of the Dixieland repertoire, usually as an instrumental.',
      'The New Orleans Rhythm Kings recorded it in 1923.',
      'It is not the same song as an earlier, unrelated 1909 “That’s a Plenty” by Henry Creamer and Bert Williams.',
      'Jackie Gleason used it in his TV shows in the 1950s and 1960s.',
    ],
    sources: [
      jsPage('https://www.jazzstandards.com/compositions-5/thatsaplenty.htm'),
      wp('That%27s_a_Plenty'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 572. Detour Ahead ─────────────────────────────
  {
    id: 'detour-ahead',
    rank: 572,
    title: 'Detour Ahead',
    year: 1948,
    music: ['Lou Carter', 'Herb Ellis', 'Johnny Frigo'],
    lyrics: ['Lou Carter', 'Herb Ellis', 'Johnny Frigo'],
    origin: 'Written by the three members of the Soft Winds trio (guitarist Herb Ellis, bassist Johnny Frigo, pianist Lou Carter).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/detourahead.htm',
    firstRecording: {
      performer: 'Woody Herman and His Orchestra (vocal by Mary Ann McCall)',
      recorded: '1949',
      certainty: 'earliest-known',
      note: 'One source calls the Herman band’s record the first, and a music database gives July 14, 1949; I could not check that against a discography, so only the year is stated. Claimed by one source to be a hit for the Soft Winds in 1948, unverified.',
    },
    facts: [
      'Ellis, Frigo and Carter wrote it in 1947 as the Soft Winds trio, after leaving Jimmy Dorsey’s orchestra.',
      'Frigo has long maintained that the tune was his alone.',
      'Billie Holiday cut it with the Tiny Grimes Sextet around 1951, and Bill Evans’s trio included it on Waltz for Debby.',
    ],
    sources: [
      jsPage('https://www.jazzstandards.com/compositions-5/detourahead.htm'),
      wp('Detour_Ahead'),
      { label: 'MusicFactsDB: Detour Ahead by Woody Herman', url: 'https://musicfactsdb.com/Recording/Index/27792692' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 573. Dedicated to You ─────────────────────────────
  {
    id: 'dedicated-to-you',
    rank: 573,
    title: 'Dedicated to You',
    year: 1936,
    music: ['Saul Chaplin', 'Hy Zaret'],
    lyrics: ['Sammy Cahn'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/dedicatedtoyou.htm',
    firstRecording: {
      performer: 'Andy Kirk and His Twelve Clouds of Joy (vocal by Pha Terrell)',
      recorded: '1936-12-09',
      certainty: 'earliest-known',
      note: 'DAHR lists Decca matrix 61466 on December 9, 1936. A WGTE blog post also calls the Kirk band’s record the first, but it is not an authoritative source, so this is labelled earliest-known.',
    },
    facts: [
      'Sammy Cahn, Saul Chaplin and Hy Zaret are the credited writers; the split between music and lyrics given here follows the JazzStandards.com stub and was not checked elsewhere.',
      'The Andy Kirk record featured Pha Terrell, who sang with the band from 1933 to 1941.',
      'Its best-known jazz reading is by John Coltrane and Johnny Hartman, who sang it on their joint album.',
    ],
    sources: [
      jsPage('https://www.jazzstandards.com/compositions-5/dedicatedtoyou.htm'),
      { label: 'UCSB DAHR: Decca matrix 61466', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000289579' },
      { label: 'WGTE: Dedicated to You, notes on the eight versions', url: 'https://www.wgte.org/blog/this-weeks-song-of-the-week-dedicated-to-you-notes-on-the-eight-versions' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 574. Lonesome Road ─────────────────────────────
  {
    id: 'lonesome-road',
    rank: 574,
    title: 'Lonesome Road',
    year: 1928,
    music: ['Nathaniel Shilkret'],
    lyrics: ['Gene Austin'],
    origin: 'Popular song of 1927–28 by bandleader Nathaniel Shilkret and singer Gene Austin; also known as “The Lonesome Road”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/lonesomeroad.htm',
    firstRecording: {
      performer: 'Gene Austin with Nathaniel Shilkret directing the Victor Orchestra',
      recorded: '1927-09',
      certainty: 'earliest-known',
      note: 'Victor matrix BVE-39188. Wikipedia says Austin first recorded it on September 16, 1927, while a DAHR date listing points to September 15, so only the month is stated. JazzStandards.com dates the song to 1928.',
    },
    facts: [
      'Wikipedia counts more than two hundred recordings, including Louis Armstrong’s from 1931 and Frank Sinatra’s.',
      'Sinatra recorded it for the album A Swingin’ Affair!.',
    ],
    sources: [
      jsPage('https://www.jazzstandards.com/compositions-5/lonesomeroad.htm'),
      wp('The_Lonesome_Road'),
      { label: 'UCSB DAHR: Victor matrix BVE-39188', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800013450' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 575. A-Tisket, A-Tasket ─────────────────────────────
  {
    id: 'a-tisket-a-tasket',
    rank: 575,
    title: 'A-Tisket, A-Tasket',
    year: 1938,
    music: ['Van Alexander', 'Ella Fitzgerald'],
    lyrics: ['Van Alexander', 'Ella Fitzgerald'],
    origin: 'Ella Fitzgerald and Al Feldman (later Van Alexander) built a swing number on an old nursery rhyme for Chick Webb’s orchestra.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/atisketatasket.htm',
    firstRecording: {
      performer: 'Chick Webb and His Orchestra (vocal by Ella Fitzgerald)',
      recorded: '1938-05-02',
      certainty: 'earliest-known',
      note: 'DAHR lists Decca matrix 63693 on May 2, 1938; issued as Decca 1840 in June 1938 with “Liza” on the flip side. Earlier versions of the nursery rhyme itself are not recordings of this song.',
    },
    facts: [
      'The tune and words come from a children’s rhyme first noted in the United States in 1879 as a circle game.',
      'Fitzgerald’s version was her breakthrough hit with Webb’s band and reached No. 1 on the jukebox and Your Hit Parade lists.',
      'Fitzgerald and Webb followed it with a sequel, “I Found My Yellow Basket”.',
      'She sang it again on screen in the 1942 Abbott and Costello film Ride ’Em Cowboy.',
    ],
    sources: [
      jsPage('https://www.jazzstandards.com/compositions-5/atisketatasket.htm'),
      wp('A-Tisket,_A-Tasket'),
      { label: 'UCSB DAHR: Decca matrix 63693', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000291806' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 576. Moment's Notice ─────────────────────────────
  {
    id: 'moments-notice',
    rank: 576,
    title: 'Moment’s Notice',
    year: 1957,
    music: ['John Coltrane'],
    lyrics: [],
    origin: 'Written by John Coltrane for his only Blue Note album as leader, Blue Train.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/momentsnotice.htm',
    firstRecording: {
      performer: 'John Coltrane',
      recorded: '1957-09-15',
      certainty: 'earliest-known',
      note: 'Blue Train session at Van Gelder Studio, Hackensack, NJ (Coltrane, Lee Morgan, Curtis Fuller, Kenny Drew, Paul Chambers, Philly Joe Jones); issued January 1958 on Blue Note. Wikipedia says Coltrane never recorded it again, so this is the only Coltrane version.',
    },
    facts: [
      'The tune is known for quick-moving, unusual harmonic twists; it and “Lazy Bird” show Coltrane’s first recorded use of his so-called Coltrane changes.',
      'Coltrane never recorded it again after Blue Train, but other soloists adopted it as a standard from the 1970s on.',
      'Later versions include McCoy Tyner (1977), Dexter Gordon (1978), George Coleman (1979) and Keith Jarrett in a 1998 concert released in 2018.',
    ],
    sources: [
      jsPage('https://www.jazzstandards.com/compositions-5/momentsnotice.htm'),
      wp('Moment%27s_Notice'),
      wp('Blue_Train_(album)', 'Wikipedia (Blue Train)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 577. Walkin' My Baby Back Home ─────────────────────────────
  {
    id: 'walkin-my-baby-back-home',
    rank: 577,
    title: 'Walkin’ My Baby Back Home',
    year: 1930,
    music: ['Fred Ahlert'],
    lyrics: ['Roy Turk'],
    origin: 'Tin Pan Alley song by Fred Ahlert and Roy Turk; title song of the 1953 film Walking My Baby Back Home.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/walkinmybabybackhome.htm',
    firstRecording: {
      performer: 'Maurice Chevalier',
      recorded: '1931-02-22',
      certainty: 'earliest-known',
      note: 'Wikipedia’s earliest dated session is Chevalier’s for Victor in New York on February 22, 1931. It does not name a first recording, and 1931 hits by Nick Lucas, Ted Weems, the Charleston Chasers and Lee Morse may be as early or earlier.',
    },
    facts: [
      'Four versions charted in 1931: Nick Lucas, Ted Weems, the Charleston Chasers and Lee Morse.',
      'Nat King Cole’s recording of September 4, 1951 reached No. 8 in 1952, and Johnnie Ray’s hit from February 1952 reached No. 4.',
      'Donald O’Connor sang it in the 1953 film that took its title from the song.',
      'Monica Zetterlund’s Swedish-language version, “Sakta vi gå genom stan” (1962), became a beloved tribute to Stockholm.',
    ],
    sources: [
      jsPage('https://www.jazzstandards.com/compositions-5/walkinmybabybackhome.htm'),
      wp('Walkin%27_My_Baby_Back_Home_(song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 578. Alexander's Ragtime Band ─────────────────────────────
  {
    id: 'alexanders-ragtime-band',
    rank: 578,
    title: 'Alexander’s Ragtime Band',
    year: 1911,
    music: ['Irving Berlin'],
    lyrics: ['Irving Berlin'],
    origin: 'Tin Pan Alley song published March 18, 1911 by the Ted Snyder Company; Emma Carus sang it in Chicago on April 18, 1911.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/alexandersragtimeband.htm',
    firstRecording: {
      performer: 'Arthur Collins and Byron G. Harlan',
      recorded: '1911-05-23',
      certainty: 'earliest-known',
      note: 'Wikipedia lists this Victor session in Camden, NJ as the first recording, but the article does not state it in so many words, so it is labelled earliest-known.',
    },
    facts: [
      'Despite the title it is closer to a march than a rag, with little syncopation.',
      'It sequelled Berlin’s 1910 song “Alexander and His Clarinet”.',
      'The sheet music sold about a million copies in 1911 and another million in 1912, and the Collins and Harlan record was the top seller in the U.S. for ten straight weeks.',
      'Scott Joplin’s heirs claimed the melody was borrowed from Joplin; Berlin denied it.',
    ],
    sources: [
      jsPage('https://www.jazzstandards.com/compositions-5/alexandersragtimeband.htm'),
      wp('Alexander%27s_Ragtime_Band'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 579. Everything I Have Is Yours ─────────────────────────────
  {
    id: 'everything-i-have-is-yours',
    rank: 579,
    title: 'Everything I Have Is Yours',
    year: 1933,
    music: ['Burton Lane'],
    lyrics: ['Harold Adamson'],
    origin: 'Film Dancing Lady (1933), where it was sung by Art Jarrett.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/everythingihaveisyours.htm',
    firstRecording: {
      performer: 'George Olsen and His Orchestra',
      recorded: '1933-08-18',
      certainty: 'earliest-known',
      note: 'Wikipedia lists George Olsen (Columbia, August 18, 1933) as the first recording; it does not appear to say so in explicit terms, so it is labelled earliest-known.',
    },
    facts: [
      'It was first sung on screen by Art Jarrett in the 1933 film Dancing Lady.',
      'A 1952 MGM musical was titled after the song but is otherwise unrelated to Dancing Lady.',
      'Billie Holiday recorded it in April 1952 and again on August 25, 1955 with Jimmy Rowles and Barney Kessel, issued on Velvet Mood.',
      'Billy Eckstine’s recording of May 20, 1947 was a minor hit in 1948.',
    ],
    sources: [
      jsPage('https://www.jazzstandards.com/compositions-5/everythingihaveisyours.htm'),
      wp('Everything_I_Have_Is_Yours_(song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 580. Penthouse Serenade ─────────────────────────────
  {
    id: 'penthouse-serenade',
    rank: 580,
    title: 'Penthouse Serenade',
    year: 1931,
    music: ['Val Burton', 'Will Jason'],
    lyrics: ['Val Burton', 'Will Jason'],
    origin: 'Song by Val Burton and Will Jason, also known as “When We’re Alone”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/penthouseserenade.htm',
    firstRecording: {
      performer: 'Tom Gerun and His Orchestra (Brunswick Studio Orchestra, Scrappy Lambert, vocal)',
      recorded: '1931-12-08',
      certainty: 'earliest-known',
      note: 'Sweep: Brunswick matrix E37451-A, recorded in New York on December 8, 1931 and issued on Brunswick 6236 (DAHR, via search results). Later dated versions: Selvin’s Orchestra (OKeh, January 12, 1932), Arden-Ohman (Victor, January 14, 1932), Ben Selvin (Columbia, January 15, 1932), Sylvia Froos and Ruth Etting.',
    },
    facts: [
      'The best-known instrumental treatment is Nat King Cole’s quartet version, which gave its name to his 1952 Capitol album Penthouse Serenade.',
      'That album was reissued as a 12-inch LP in 1955 and again with extra tracks in 1998.',
    ],
    sources: [
      jsPage('https://www.jazzstandards.com/compositions-5/penthouseserenade.htm'),
      wp('Penthouse_Serenade', 'Wikipedia (Nat King Cole album)'),
      { label: 'UCSB DAHR: Brunswick matrix E37451 (Tom Gerun)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000234734' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },
];
