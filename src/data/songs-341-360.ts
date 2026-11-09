// Swingster catalog, tunes #341–#360 (LIGHT tier: JazzStandards.com has only a stub page for these).
//
// - Credits (music/lyrics) come from the JazzStandards.com stub; facts are paraphrased from Wikipedia
//   and a few UCSB DAHR matrix pages. ClassicJazzStandards.com has no page for any tune in this batch.
// - firstRecording is the earliest DATED recording found (session date, not release date); none is
//   labelled 'documented'. Tune #348 has null because sources disagree on Cliff Edwards's date.
// - Spotify matching is pending (account banned), so every recordings list is empty. Candidates are in
//   research/first-recordings-341-360.md under "Pending Spotify match".

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────── 341. Walkin’ ─────────────
  {
    id: 'walkin',
    rank: 341,
    title: 'Walkin’',
    year: 1949,
    music: ['Richard Carpenter'],
    lyrics: [],
    origin: 'Instrumental; the copyright lists manager Richard Carpenter, though other sources credit Jimmy Mundy, Gene Ammons or Miles Davis. Best known from Miles Davis’s 1954 Prestige session.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/walkin.htm',
    firstRecording: {
      performer: 'Gene Ammons (with Sonny Stitt), as “Gravy”',
      recorded: '1950',
      certainty: 'earliest-known',
      note: 'A web-search summary of discography notes says the tune was first recorded as “Gravy” by Gene Ammons and Sonny Stitt in April 1950, and retitled “Walkin’” for Davis’s 1954 date. Another page claims an October 1947 Leo Parker session with Ammons, unverified. Exact 1950 session date not confirmed; no source says explicitly it was first.',
    },
    facts: [
      'Miles Davis’s sextet recorded it on April 29, 1954, at Rudy Van Gelder’s studio with J. J. Johnson and Lucky Thompson; it was first issued on a 10-inch Prestige LP.',
      'The track helped define mid-1950s hard bop and stayed in Davis’s live sets for years.',
      'Producer Bob Weinstock named the record his personal favorite among those he produced.',
      'Authorship is disputed: the copyright names Richard Carpenter, a businessman and manager, while writers have credited Jimmy Mundy, Gene Ammons or Davis.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/walkin.htm' },
      { label: 'Wikipedia: Walkin’', url: 'https://en.wikipedia.org/wiki/Walkin%27' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 342. Muskrat Ramble ─────────────
  {
    id: 'muskrat-ramble',
    rank: 342,
    title: 'Muskrat Ramble',
    year: 1926,
    music: ['Kid Ory'],
    lyrics: ['Ray Gilbert'],
    origin: 'New Orleans-style jazz instrumental, first recorded by Louis Armstrong’s Hot Five; Ray Gilbert added lyrics around 1950.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/muskratramble.htm',
    firstRecording: {
      performer: 'Louis Armstrong and His Hot Five',
      recorded: '1926-02-26',
      certainty: 'earliest-known',
      note: 'Wikipedia gives February 26, 1926, in Chicago, as the earliest recording; it does not use the word “first”. Issued with the title misspelled “Muskat Ramble”.',
    },
    facts: [
      'Credit is disputed: Kid Ory said he wrote it in 1921 and that Lil Hardin named it, Armstrong claimed it, and Sidney Bechet said it was an older Buddy Bolden tune.',
      'It became the Hot Five’s most frequently re-recorded number.',
      'Ory reportedly got no royalties until clarinetist Barney Bigard raised the matter around 1947.',
      'Ray Gilbert’s 1950 lyrics were added without Ory’s permission; ASCAP later gave Gilbert a share retroactively.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/muskratramble.htm' },
      { label: 'Wikipedia: Muskrat Ramble', url: 'https://en.wikipedia.org/wiki/Muskrat_Ramble' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 343. Bags’ Groove ─────────────
  {
    id: 'bags-groove',
    rank: 343,
    title: 'Bags’ Groove',
    year: 1954,
    music: ['Milt Jackson'],
    lyrics: [],
    origin: 'Blues theme named after Jackson’s nickname “Bags”; best known from the 1954 Miles Davis session with Thelonious Monk.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/bagsgroove.htm',
    firstRecording: {
      performer: 'Milt Jackson Quintet (with Lou Donaldson, John Lewis, Percy Heath, Kenny Clarke)',
      recorded: '1952-04-07',
      certainty: 'earliest-known',
      note: 'Wikipedia dates the Blue Note session to April 7, 1952 (issued on Wizard of the Vibes). Not stated outright as the first, so earliest-known. JazzStandards.com’s 1954 is the year of the famous Miles Davis recording, not of the tune; Jackson’s session is two years earlier.',
    },
    facts: [
      'The title nods to Milt Jackson’s nickname, “Bags”.',
      'The famous Miles Davis recording was made December 24, 1954 for Prestige, with Jackson and Monk in the band.',
      'Davis asked Monk to lay out during his solo; Monk then took a celebrated solo of his own.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/bagsgroove.htm' },
      { label: 'Wikipedia: Bags’ Groove (composition)', url: 'https://en.wikipedia.org/wiki/Bags%27_Groove_(composition)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 344. Too Marvelous for Words ─────────────
  {
    id: 'too-marvelous-for-words',
    rank: 344,
    title: 'Too Marvelous for Words',
    year: 1937,
    music: ['Richard A. Whiting'],
    lyrics: ['Johnny Mercer'],
    origin: 'Film Ready, Willing and Able (1937); introduced by Wini Shaw and Ross Alexander.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/toomarvelousforwords.htm',
    firstRecording: {
      performer: 'Bing Crosby with Jimmy Dorsey’s orchestra',
      recorded: '1937-03-03',
      certainty: 'earliest-known',
      note: 'Date and Decca matrix DLA 738 from UCSB DAHR (found via search); Wikipedia calls it the earliest recording but no source reads as an explicit “first”.',
    },
    facts: [
      'Crosby’s Decca record spent ten weeks in the charts and reached the top; Leo Reisman also charted with it in 1937.',
      'It was the love theme of the 1947 film Dark Passage with Humphrey Bogart and Lauren Bacall.',
      'Alec Wilder described it as a model of pop songwriting.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/toomarvelousforwords.htm' },
      { label: 'Wikipedia: Too Marvelous for Words', url: 'https://en.wikipedia.org/wiki/Too_Marvelous_for_Words' },
      { label: 'UCSB DAHR: Decca matrix DLA 738', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000267161' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 345. They Say It’s Wonderful ─────────────
  {
    id: 'they-say-its-wonderful',
    rank: 345,
    title: 'They Say It’s Wonderful',
    year: 1946,
    music: ['Irving Berlin'],
    lyrics: ['Irving Berlin'],
    origin: 'Broadway musical Annie Get Your Gun (1946); introduced by Ethel Merman and Ray Middleton.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/theysayitswonderful.htm',
    firstRecording: {
      performer: 'Bing Crosby',
      recorded: '1946-01-22',
      certainty: 'earliest-known',
      note: 'Earliest dated recording on Wikipedia; Merman’s Decca cast-album recording is undated there and may be as early. Single released May 16, 1946.',
    },
    facts: [
      'Andy Russell, Perry Como, Bing Crosby and Frank Sinatra all had charting singles of it in 1946.',
      'The classic jazz reading is John Coltrane and Johnny Hartman’s, recorded March 7, 1963 at Van Gelder Studio; it opens their album.',
      'Merman cut a disco version in 1979 that stayed unreleased until a 2002 CD bonus track.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/theysayitswonderful.htm' },
      { label: 'Wikipedia: They Say It’s Wonderful', url: 'https://en.wikipedia.org/wiki/They_Say_It%27s_Wonderful' },
      { label: 'Wikipedia: John Coltrane and Johnny Hartman', url: 'https://en.wikipedia.org/wiki/John_Coltrane_and_Johnny_Hartman' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 346. Epistrophy ─────────────
  {
    id: 'epistrophy',
    rank: 346,
    title: 'Epistrophy',
    year: 1942,
    music: ['Thelonious Monk', 'Kenny Clarke', 'Cootie Williams'],
    lyrics: [],
    origin: 'Bebop-era instrumental co-written by Monk and drummer Kenny Clarke; first recorded by Cootie Williams’s band.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/epistrophy.htm',
    firstRecording: {
      performer: 'Cootie Williams and His Orchestra',
      recorded: '1942-04-01',
      certainty: 'earliest-known',
      note: 'Wikipedia’s list of Monk compositions gives April 1, 1942; Monk’s own first recording was July 2, 1948. Copyrighted June 2, 1941. Credit differs by source: JazzStandards.com also lists Williams.',
    },
    facts: [
      'Monk and Kenny Clarke co-wrote it; it was Monk’s first copyrighted tune (June 2, 1941).',
      'Cootie Williams recorded it in 1942, six years before Monk’s own first recording on July 2, 1948.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/epistrophy.htm' },
      { label: 'Wikipedia: Epistrophy (compositions by Monk)', url: 'https://en.wikipedia.org/wiki/Epistrophy_(composition)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 347. Rhythm-A-Ning ─────────────
  {
    id: 'rhythm-a-ning',
    rank: 347,
    title: 'Rhythm-A-Ning',
    year: 1958,
    music: ['Thelonious Monk'],
    lyrics: [],
    origin: 'Monk original on rhythm changes in B-flat; a staple of his live sets.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/rhythmaning.htm',
    firstRecording: {
      performer: 'Art Blakey’s Jazz Messengers with Thelonious Monk',
      recorded: '1957-05-15',
      certainty: 'earliest-known',
      note: 'Wikipedia’s list of Monk compositions gives May 15, 1957 for the first recording; JazzStandards.com files the tune under 1958 (release year of the album, Atlantic).',
    },
    facts: [
      'It is built on the chord changes of “I Got Rhythm” (rhythm changes in B-flat).',
      'It was a staple of Monk’s live repertoire.',
      'Jon Hendricks later wrote a lyric titled “Listen to Monk”.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/rhythmaning.htm' },
      { label: 'Wikipedia: Rhythm-a-ning (compositions by Monk)', url: 'https://en.wikipedia.org/wiki/Rhythm-a-ning' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 348. When You Wish Upon a Star ─────────────
  {
    id: 'when-you-wish-upon-a-star',
    rank: 348,
    title: 'When You Wish Upon a Star',
    year: 1940,
    music: ['Leigh Harline'],
    lyrics: ['Ned Washington'],
    origin: 'Disney film Pinocchio (1940), sung by Cliff Edwards as Jiminy Cricket.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/whenyouwishuponastar.htm',
    firstRecording: {
      performer: 'Cliff Edwards (Victor Young Orchestra)',
      recorded: '1939-12-13',
      certainty: 'earliest-known',
      note: 'Sweep: Decca matrix DLA 1897, Los Angeles, December 13, 1939 (DAHR), issued on Decca 3000 in Decca’s cover album of the Pinocchio score. The Victor soundtrack issue credited to “Jiminy Cricket” (matrix PBS-042393) is a dub from the film dated January 22, 1940 (DAHR); Edwards’s film sessions (a test take in autumn 1938, per Wikipedia) are not dated. No source calls any of these the first recording.',
    },
    facts: [
      'It won the 1940 Academy Award for Best Original Song, the first Disney song to do so.',
      'Cliff Edwards’s test take convinced the producers to make Jiminy Cricket the narrator and use the song as the title theme.',
      'Glenn Miller’s version with Ray Eberle topped the charts for five weeks in 1940.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/whenyouwishuponastar.htm' },
      { label: 'Wikipedia: When You Wish upon a Star', url: 'https://en.wikipedia.org/wiki/When_You_Wish_upon_a_Star' },
      { label: 'DAHR: Decca matrix DLA 1897 (Cliff Edwards)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000268320' },
      { label: 'DAHR: Victor matrix PBS-042393 (Pinocchio soundtrack)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200039989' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 349. When Lights Are Low ─────────────
  {
    id: 'when-lights-are-low',
    rank: 349,
    title: 'When Lights Are Low',
    year: 1936,
    music: ['Benny Carter'],
    lyrics: ['Spencer Williams'],
    origin: 'Written by Benny Carter and Spencer Williams; Carter recorded it in London in 1936.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/whenlightsarelow.htm',
    firstRecording: {
      performer: 'Benny Carter and His Swing Quartet (Elisabeth Welch, vocal)',
      recorded: '1936-06-20',
      certainty: 'earliest-known',
      note: 'From search-result summaries (London, Vocalion; June 20, 1936). The underlying page was not opened; no source says explicitly it was the first recording.',
    },
    facts: [
      'Benny Carter wrote the music and Spencer Williams, an early African American songwriter, the words.',
      'Lionel Hampton recorded it for Victor on September 11, 1939, with Coleman Hawkins, Chu Berry, Ben Webster, Benny Carter and Dizzy Gillespie.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/whenlightsarelow.htm' },
      { label: 'UCSB DAHR: Victor matrix BS-041406 (Hampton)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200039311' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 350. Work Song ─────────────
  {
    id: 'work-song',
    rank: 350,
    title: 'Work Song',
    year: 1960,
    music: ['Nat Adderley'],
    lyrics: ['Oscar Brown Jr.'],
    origin: 'Nat Adderley instrumental on his 1960 Riverside album Work Song; Oscar Brown Jr. added lyrics.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/worksong.htm',
    firstRecording: {
      performer: 'Nat Adderley',
      recorded: '1960-01',
      certainty: 'earliest-known',
      note: 'Wikipedia: Nat Adderley’s album Work Song was recorded January 25 and 27, 1960 (Riverside); it does not say explicitly this was first.',
    },
    facts: [
      'Nat Adderley was inspired by chain-gang convicts singing as they paved the street outside his family’s Florida home.',
      'It is a 16-bar minor blues in F minor.',
      'Oscar Brown Jr. added lyrics and recorded them in 1961 on Sin & Soul.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/worksong.htm' },
      { label: 'Wikipedia: Work Song (Nat Adderley song)', url: 'https://en.wikipedia.org/wiki/Work_Song_(Nat_Adderley_song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 351. 12th Street Rag ─────────────
  {
    id: '12th-street-rag',
    rank: 351,
    title: '12th Street Rag',
    year: 1914,
    music: ['Euday L. Bowman'],
    lyrics: ['Jack S. Sumner', 'Spencer Williams', 'Andy Razaf'],
    origin: 'Ragtime piano piece by Euday Bowman, published in 1914 and later given several lyrics.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/12thstreetrag.htm',
    firstRecording: {
      performer: 'Imperial Marimba Band (Edison)',
      recorded: '1920-09-22',
      certainty: 'earliest-known',
      note: 'Earliest dated recording found: UCSB DAHR lists Edison matrix 7541 on 1920-09-22; others in 1920 (Joe Green/Rega Dance Orchestra on OKeh in September, All Star Trio 10/5, Paul Whiteman 11/26). Bowman’s own undated record (Bowman 11748) may be earlier.',
    },
    facts: [
      'Bowman is said to have joked about writing a piece on “three notes”; a Dallas publisher first offered only ten dollars.',
      'The publisher simplified Bowman’s arrangement, which it thought too difficult.',
      'Pee Wee Hunt’s 1948 Capitol record was Billboard’s number-one single of the year, selling over three million copies.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/12thstreetrag.htm' },
      { label: 'Wikipedia: 12th Street Rag', url: 'https://en.wikipedia.org/wiki/12th_Street_Rag' },
      { label: 'UCSB DAHR: Edison matrix 7541', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000154547' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 352. Fly Me to the Moon (In Other Words) ─────────────
  {
    id: 'fly-me-to-the-moon',
    rank: 352,
    title: 'Fly Me to the Moon (In Other Words)',
    year: 1954,
    music: ['Bart Howard'],
    lyrics: ['Bart Howard'],
    origin: 'Cabaret song written as “In Other Words”; renamed officially in 1963.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/flymetothemoon.htm',
    firstRecording: {
      performer: 'Kaye Ballard (as “In Other Words”)',
      recorded: '1954',
      certainty: 'earliest-known',
      note: 'Wikipedia: first commercial recording, Decca, released April 1954 (B-side of “Lazy Afternoon”); session date not found. Recorded under the title “In Other Words”.',
    },
    facts: [
      'Bart Howard wrote it as “In Other Words”; Peggy Lee persuaded him in 1963 to rename it.',
      'It was composed in 3/4 time; Quincy Jones recast it in 4/4 for Frank Sinatra and Count Basie’s 1964 version.',
      'A Sinatra recording of it is linked with NASA’s Apollo missions.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/flymetothemoon.htm' },
      { label: 'Wikipedia: Fly Me to the Moon', url: 'https://en.wikipedia.org/wiki/Fly_Me_to_the_Moon' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 353. Where Are You ─────────────
  {
    id: 'where-are-you',
    rank: 353,
    title: 'Where Are You',
    year: 1936,
    music: ['Jimmy McHugh'],
    lyrics: ['Harold Adamson'],
    origin: 'Film Top of the Town (1937), premiered by Gertrude Niesen.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/whereareyou.htm',
    firstRecording: {
      performer: 'Connee Boswell',
      recorded: '1937-02-15',
      certainty: 'earliest-known',
      note: 'Wikipedia lists Boswell’s Decca session on 15 February 1937. Search summaries cite SecondHandSongs for possible 1936 versions (Sterling Young, October 1936; Bunny Berigan, December 1936) that were not verified. JazzStandards.com files the tune under 1936.',
    },
    facts: [
      'Gertrude Niesen introduced it in Top of the Town, which premiered April 18, 1937; her Brunswick record was popular.',
      'Mildred Bailey’s 1937 version is heard in John Cassavetes’s Love Streams (1984).',
      'Frank Sinatra made it the title song of his 1957 album, and Sonny Rollins played it on The Bridge (1962).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/whereareyou.htm' },
      { label: 'Wikipedia: Where Are You? (1937 song)', url: 'https://en.wikipedia.org/wiki/Where_Are_You%3F_(1937_song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 354. Now’s the Time ─────────────
  {
    id: 'nows-the-time',
    rank: 354,
    title: 'Now’s the Time',
    year: 1945,
    music: ['Charlie Parker'],
    lyrics: [],
    origin: 'Charlie Parker blues, first recorded for Savoy.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/nowsthetime.htm',
    firstRecording: {
      performer: 'Charlie Parker’s Re-Boppers (Miles Davis, Max Roach, Curley Russell)',
      recorded: '1945-11-26',
      certainty: 'earliest-known',
      note: 'Wikipedia dates the Savoy session to November 26, 1945; no explicit “first” statement.',
    },
    facts: [
      'It is a riff blues that shows Parker’s Kansas City roots.',
      'Its melody was reused in “The Hucklebuck”, a hit for Paul Williams a few years later.',
      'Several takes were made at the session; the fourth was originally issued.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/nowsthetime.htm' },
      { label: 'Wikipedia: Now’s the Time (composition)', url: 'https://en.wikipedia.org/wiki/Now%27s_the_Time_(composition)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 355. Ruby My Dear ─────────────
  {
    id: 'ruby-my-dear',
    rank: 355,
    title: 'Ruby My Dear',
    year: 1945,
    music: ['Thelonious Monk'],
    lyrics: [],
    origin: 'Monk ballad written around 1945 as “Manhattan Moods”; renamed for Rubie Richardson.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/rubymydear.htm',
    firstRecording: {
      performer: 'Thelonious Monk',
      recorded: '1947-10-24',
      certainty: 'earliest-known',
      note: 'Wikipedia: first recorded October 24, 1947 (Blue Note); a MusicBrainz entry agrees with that date.',
    },
    facts: [
      'Monk first called it “Manhattan Moods”, then renamed it for Rubie Richardson, his first love and his sister’s best friend.',
      'It is a 32-bar AABA ballad.',
      'Sally Swisher wrote lyrics; Carmen McRae recorded them in 1988 as “Dear Ruby”.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/rubymydear.htm' },
      { label: 'Wikipedia: Ruby, My Dear (composition)', url: 'https://en.wikipedia.org/wiki/Ruby,_My_Dear_(composition)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 356. All of You ─────────────
  {
    id: 'all-of-you',
    rank: 356,
    title: 'All of You',
    year: 1954,
    music: ['Cole Porter'],
    lyrics: ['Cole Porter'],
    origin: 'Broadway musical Silk Stockings (1955); introduced by Don Ameche.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/allofyou.htm',
    firstRecording: {
      performer: 'Original Broadway cast of Silk Stockings (Don Ameche and Hildegarde Neff)',
      recorded: '1955-03-06',
      certainty: 'earliest-known',
      note: 'Cast-album date (Webster Hall, New York) from a castalbums.org search result. Ahmad Jamal and the Modern Jazz Quartet also recorded it in 1955 (session dates not found).',
    },
    facts: [
      'Don Ameche introduced it in the 1955 musical Silk Stockings; Fred Astaire sang it in the 1957 film.',
      'Miles Davis’s Columbia recording appears on ’Round About Midnight (1957) and he revisited it in 1964.',
      'Keith Jarrett’s Tribute (1990) is a well-known solo-trio reading.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/allofyou.htm' },
      { label: 'Wikipedia: All of You (Cole Porter song)', url: 'https://en.wikipedia.org/wiki/All_of_You_(Cole_Porter_song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 357. I’m Glad There Is You ─────────────
  {
    id: 'im-glad-there-is-you',
    rank: 357,
    title: 'I’m Glad There Is You',
    year: 1941,
    music: ['Jimmy Dorsey', 'Paul Madeira'],
    lyrics: ['Jimmy Dorsey', 'Paul Madeira'],
    origin: 'Ballad by Jimmy Dorsey and Paul Mertz (Madeira), first recorded by Dorsey’s orchestra with Bob Eberly.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/imgladthereisyou.htm',
    firstRecording: {
      performer: 'Jimmy Dorsey and His Orchestra (Bob Eberly, vocal)',
      recorded: '1941-12-22',
      certainty: 'earliest-known',
      note: 'Wikipedia gives December 22, 1941, New York; issued by Decca in 1942. No explicit “first” claim.',
    },
    facts: [
      'Co-writer Paul Mertz, a jazz pianist and arranger, played on the 1927 “Singin’ the Blues”.',
      'Dorsey re-recorded it February 6, 1946 with Dee Parker.',
      'Frank Sinatra’s 1954 Columbia single reached No. 40 on Cashbox.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/imgladthereisyou.htm' },
      { label: 'Wikipedia: I’m Glad There Is You', url: 'https://en.wikipedia.org/wiki/I%27m_Glad_There_Is_You' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 358. Fine and Dandy ─────────────
  {
    id: 'fine-and-dandy',
    rank: 358,
    title: 'Fine and Dandy',
    year: 1930,
    music: ['Kay Swift'],
    lyrics: ['Paul James'],
    origin: 'Broadway musical Fine and Dandy (1930); lyrics by “Paul James”, pseudonym of James Warburg.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/fineanddandy.htm',
    firstRecording: {
      performer: 'Victor Arden–Phil Ohman Orchestra (Frank Luther, vocal)',
      recorded: '1930-10-08',
      certainty: 'earliest-known',
      note: 'DAHR: Victor matrix BVE-64304, 10/8/1930; the Dorsey Brothers’ OKeh session is dated 11/7/1930. No explicit “first” claim.',
    },
    facts: [
      'Lyricist Paul James was a pseudonym of banker James Warburg.',
      'Woody Herman’s “Keen and Peachy” uses the same chords with a new melody.',
      'New York weatherman Tex Antoine used it as his theme for many years.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/fineanddandy.htm' },
      { label: 'Wikipedia: Fine and Dandy (song)', url: 'https://en.wikipedia.org/wiki/Fine_and_Dandy_(song)' },
      { label: 'UCSB DAHR: Victor matrix BVE-64304', url: 'https://adpprod2.library.ucsb.edu/index.php/matrix/refer/800033431' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 359. On the Alamo ─────────────
  {
    id: 'on-the-alamo',
    rank: 359,
    title: 'On the Alamo',
    year: 1922,
    music: ['Isham Jones'],
    lyrics: ['Gus Kahn', 'Joe Lyons'],
    origin: 'Isham Jones hit of 1922; Gus Kahn wrote under the name Gilbert Keyes.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/onthealamo.htm',
    firstRecording: {
      performer: 'Isham Jones Orchestra',
      recorded: '1922-02',
      certainty: 'earliest-known',
      note: 'Wikipedia: recorded February 1922 for Brunswick (issued April 1922, Brunswick 2245); exact day not found.',
    },
    facts: [
      'Brunswick issued it as the B-side of “By the Sapphire Sea”; it reached No. 1 for four weeks and was the seventh-biggest single of 1922.',
      'Benny Goodman’s 1946 version featured Art Lund, and the Goodman sextet with Charlie Christian also recorded it.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/onthealamo.htm' },
      { label: 'Wikipedia: On the Alamo', url: 'https://en.wikipedia.org/wiki/On_the_Alamo' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 360. I Want a Little Girl ─────────────
  {
    id: 'i-want-a-little-girl',
    rank: 360,
    title: 'I Want a Little Girl',
    year: 1930,
    music: ['Murray Mencher'],
    lyrics: ['Billy Moll'],
    origin: '1930 song by Murray Mencher and Billy Moll.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/iwantalittlegirl.htm',
    firstRecording: {
      performer: 'McKinney’s Cotton Pickers (George Thomas, vocal)',
      recorded: '1930-07-30',
      certainty: 'earliest-known',
      note: 'DAHR: Victor matrix BVE-64007, 7/30/1930; repeated in Wikipedia’s Billy Moll article. Not stated as first.',
    },
    facts: [
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/iwantalittlegirl.htm' },
      { label: 'Wikipedia: I Want a Little Girl (song)', url: 'https://en.wikipedia.org/wiki/I_Want_a_Little_Girl_(song)' },
      { label: 'UCSB DAHR: Victor matrix BVE-64007', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000687720' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

];
