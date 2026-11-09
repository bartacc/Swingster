// Swingster catalog, tunes #721–#740 of https://www.jazzstandards.com/compositions/index.htm (LIGHT tier)
//
// How this data was put together:
// - JazzStandards.com has only a stub page for these tunes (credits and audio samples). Song background
//   ("facts") is paraphrased from Wikipedia and, for a few, UCSB DAHR / discography listings.
// - First-recording dates are ORIGINAL session dates, never reissue dates (see the research notes).
// - Spotify matching has not been done (the account's API access is banned), so every song's recordings
//   list is empty. The researched candidates are in "Pending Spotify match" in
//   research/first-recordings-721-740.md.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 721. Happiness Is a Thing Called Joe ─────────────────────────────
  {
    id: 'happiness-is-a-thing-called-joe',
    rank: 721,
    title: 'Happiness Is a Thing Called Joe',
    year: 1942,
    music: ['Harold Arlen'],
    lyrics: ['Yip Harburg'],
    origin: 'Film musical Cabin in the Sky (1943); sung in the film by Ethel Waters.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/happinessisathingcalledjoe.htm',
    firstRecording: {
      performer: 'Ethel Waters with the MGM Studio Orchestra (Cabin in the Sky soundtrack)',
      recorded: '1943',
      certainty: 'earliest-known',
      note: 'The soundtrack recording from the 1943 film is the only early recording Wikipedia dates, and only to the year; no source calls it the first recording. The film premiered in 1943, a year after the JazzStandards.com date.',
    },
    facts: [
      'Arlen and Harburg wrote it for the 1943 MGM film musical Cabin in the Sky, where Ethel Waters sang it.',
      'It was nominated for the Academy Award for Best Original Song but lost to “You’ll Never Know.”',
      'Cher released a version in October 2020 in support of Joe Biden’s presidential campaign.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-7/happinessisathingcalledjoe.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Happiness_Is_a_Thing_Called_Joe' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 722. Unforgettable ─────────────────────────────
  {
    id: 'unforgettable',
    rank: 722,
    title: 'Unforgettable',
    year: 1951,
    music: ['Irving Gordon'],
    lyrics: ['Irving Gordon'],
    origin: 'Pop song by Irving Gordon, introduced on record by Nat King Cole.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/unforgettable.htm',
    firstRecording: {
      performer: 'Nat King Cole (Nelson Riddle, arranger)',
      recorded: '1951-08-17',
      certainty: 'earliest-known',
      note: 'Capitol session in Hollywood, issued October 1951. Wikipedia calls it the original but does not say no earlier recording exists; earlier versions were not specifically searched for.',
    },
    facts: [
      'Irving Gordon’s working title was “Uncomparable”; his publisher asked him to change it.',
      'Cole’s 1951 Capitol single, arranged by Nelson Riddle, peaked at No. 14 on Billboard’s pop singles chart and was later inducted into the Grammy Hall of Fame.',
      'In 1991 his daughter Natalie Cole built a “duet” by editing his 1951 recording; it won Record and Song of the Year Grammys.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-7/unforgettable.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Unforgettable_(Nat_King_Cole_song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 723. For You ─────────────────────────────
  {
    id: 'for-you',
    rank: 723,
    title: 'For You',
    year: 1930,
    music: ['Joe Burke'],
    lyrics: ['Al Dubin'],
    origin: 'Popular song of 1930 by Joe Burke and Al Dubin; later associated with a Mack Sennett short featuring Bing Crosby.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/foryou.htm',
    firstRecording: {
      performer: 'Tom Clines and His Music (vocal Jack Carney)',
      recorded: '1930-04',
      certainty: 'earliest-known',
      note: 'Sweep: Brunswick matrix E32641, New York, April 1930, issued on Brunswick 4772 (UCSB DAHR, seen in search results; credits Burke and Dubin). The Regent Club Orchestra’s Brunswick E35247 has a later matrix number and no date.',
    },
    facts: [
      'Joe Burke wrote the music and Al Dubin the words in 1930; M. Witmark & Sons published the sheet music.',
      'Ricky Nelson’s 1963-64 version was the best-known pop hit of the song, reaching No. 6 on the Billboard Hot 100.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-7/foryou.htm' },
      { label: 'UCSB DAHR: Brunswick matrix E35247', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000232695' },
      { label: 'Wikipedia (For You, Ricky Nelson song)', url: 'https://en.wikipedia.org/wiki/For_You_(Ricky_Nelson_song)' },
      { label: 'UCSB DAHR: Brunswick matrix E32641', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000231462' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 724. Be My Love ─────────────────────────────
  {
    id: 'be-my-love',
    rank: 724,
    title: 'Be My Love',
    year: 1949,
    music: ['Nicholas Brodszky'],
    lyrics: ['Sammy Cahn'],
    origin: 'Film musical The Toast of New Orleans (1950); sung by Mario Lanza and Kathryn Grayson.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/bemylove.htm',
    firstRecording: {
      performer: 'Mario Lanza (Ray Sinatra, orchestra)',
      recorded: '1950-06-27',
      certainty: 'earliest-known',
      note: 'RCA Victor recording made for the film The Toast of New Orleans; no source calls it the first recording.',
    },
    facts: [
      'Written for Mario Lanza, who sang it with Kathryn Grayson in The Toast of New Orleans.',
      'Lanza’s record reached No. 1 on Billboard and became his first gold record.',
      'It was nominated for an Oscar for Best Original Song but lost to “Mona Lisa.”',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-7/bemylove.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Be_My_Love' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 725. Memphis Blues ─────────────────────────────
  {
    id: 'memphis-blues',
    rank: 725,
    title: 'Memphis Blues',
    year: 1912,
    music: ['W. C. Handy'],
    lyrics: ['George A. Norton'],
    origin: 'Instrumental first published by W. C. Handy in 1912 as “Mr. Crump”, a campaign tune for Memphis mayoral candidate Edward Crump.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/memphisblues.htm',
    firstRecording: {
      performer: 'Victor Military Band',
      recorded: '1914-07-15',
      certainty: 'earliest-known',
      note: 'Victor 17619, Camden NJ; Prince’s Band recorded it nine days later. Wikipedia does not mention a recording by Handy himself; earlier versions were not specifically searched for.',
    },
    facts: [
      'Handy first published the tune in 1912 under the title “Mr. Crump”, based on a campaign song for Memphis mayoral candidate Edward Crump.',
      'He sold the rights cheaply; lyricist George A. Norton added words in New York, and sales took off in 1915-16.',
      'The Victor Military Band’s 1914 record was added to the US National Recording Registry in 2019.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-7/memphisblues.htm' },
      { label: 'Wikipedia (The Memphis Blues)', url: 'https://en.wikipedia.org/wiki/The_Memphis_Blues' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 726. I Can’t Escape from You ─────────────────────────────
  {
    id: 'i-cant-escape-from-you',
    rank: 726,
    title: 'I Can’t Escape from You',
    year: 1936,
    music: ['Richard A. Whiting'],
    lyrics: ['Leo Robin'],
    origin: 'Paramount film Rhythm on the Range (1936); sung by Bing Crosby.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/icantescapefromyou.htm',
    firstRecording: {
      performer: 'Eddy Duchin and His Orchestra (Jerry Cooper, vocal)',
      recorded: '1936-05-29',
      certainty: 'earliest-known',
      note: 'Victor session listed by Wikipedia; Crosby’s hit Decca recording followed on 1936-07-17. No source calls Duchin’s the first.',
    },
    facts: [
      'Whiting and Robin wrote it for the Paramount film Rhythm on the Range, in which Bing Crosby sings it to Frances Farmer.',
      'Crosby’s Decca record with the Jimmy Dorsey Orchestra reached No. 7 and spent 11 weeks on the hit parade.',
      'Other 1936 versions came from Bunny Berigan, Erskine Hawkins and Jimmie Lunceford.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-7/icantescapefromyou.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/I_Can%27t_Escape_from_You_(Bing_Crosby_song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 727. Sidewinder ─────────────────────────────
  {
    id: 'sidewinder',
    rank: 727,
    title: 'Sidewinder',
    year: 1959,
    music: ['Lee Morgan'],
    lyrics: [],
    origin: 'Title track of Lee Morgan’s Blue Note album The Sidewinder. JazzStandards.com dates the tune 1959; the album session was in December 1963.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/sidewinder.htm',
    firstRecording: {
      performer: 'Lee Morgan (Joe Henderson, Barry Harris, Bob Cranshaw, Billy Higgins)',
      recorded: '1963-12-21',
      certainty: 'earliest-known',
      note: 'Blue Note session at Van Gelder Studio, Englewood Cliffs, by the composer himself. JazzStandards.com lists the tune as 1959, but no 1959 recording was found.',
    },
    facts: [
      'Morgan said the title came from a TV “bad guy”, not the snake.',
      'Blue Note issued it as a single (BN 1911), and it reached No. 81 on the Billboard Hot 100.',
      'A 1965 World Series Chrysler ad used the recording without permission; Chrysler stopped running it and settled.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-7/sidewinder.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/The_Sidewinder_(composition)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 728. Violets for Your Furs ─────────────────────────────
  {
    id: 'violets-for-your-furs',
    rank: 728,
    title: 'Violets for Your Furs',
    year: 1941,
    music: ['Matt Dennis'],
    lyrics: ['Tom Adair'],
    origin: 'Pop ballad of 1941, first recorded by Tommy Dorsey with a vocal by Frank Sinatra.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/violetsforyourfurs.htm',
    firstRecording: {
      performer: 'Tommy Dorsey and His Orchestra (Frank Sinatra, vocal)',
      recorded: '1941',
      certainty: 'documented',
      note: 'Wikipedia states the song was first recorded in 1941 by Dorsey with Sinatra (Victor, released November 1941); exact session date not found.',
    },
    facts: [
      'Matt Dennis wrote the music and Tom Adair the words; Tommy Dorsey’s record with Frank Sinatra came out in November 1941.',
      'It is said to be about Lana Turner, who often pinned flowers to her furs while seeing Sinatra.',
      'John Coltrane, Billie Holiday and Chet Baker all recorded it in the 1950s.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-7/violetsforyourfurs.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Violets_for_Your_Furs' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 729. God Rest Ye Merry Gentlemen ─────────────────────────────
  {
    id: 'god-rest-ye-merry-gentlemen',
    rank: 729,
    title: 'God Rest Ye Merry Gentlemen',
    year: null,
    music: ['Traditional'],
    lyrics: [],
    origin: 'Traditional English Christmas carol.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/godrestyemerrygentlemen.htm',
    firstRecording: {
      performer: 'Royal Military Band',
      recorded: '1904',
      certainty: 'earliest-known',
      note: 'Sweep: Songs with Earlier Histories calls the British Royal Military Band’s 1904 record the earliest known recording, with the Edison Carol Singers following in 1905; neither is dated more exactly. The earliest exact date in UCSB DAHR is Edison matrix 5677 by the Carol Singers, July 11, 1917.',
    },
    facts: [
      'The earliest known text is in an anonymous manuscript of the early 1650s; the earliest printed edition is a broadsheet from about 1760.',
      '“Rest” originally meant “keep”, so the title wishes the gentlemen well rather than telling them to rest.',
      'Charles Dickens refers to it in A Christmas Carol (1843).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-7/godrestyemerrygentlemen.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/God_Rest_You_Merry,_Gentlemen' },
      { label: 'Songs with Earlier Histories: God Rest Ye Merry, Gentlemen', url: 'https://www.songswithearlierhistories.com/?p=7061' },
      { label: 'UCSB DAHR: Edison matrix 5677', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000152894' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 730. Meaning of the Blues ─────────────────────────────
  {
    id: 'meaning-of-the-blues',
    rank: 730,
    title: 'Meaning of the Blues',
    year: 1957,
    music: ['Bobby Troup'],
    lyrics: ['Leah Worth'],
    origin: 'Written by Bobby Troup for his wife Julie London’s album About the Blues (1957).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/meaningoftheblues.htm',
    firstRecording: {
      performer: 'Julie London (Russ Garcia, arranger; Barney Kessel, guitar)',
      recorded: '1957',
      certainty: 'documented',
      note: 'Wikipedia lists London’s About the Blues as the first recording; other sources give the album sessions as 1956-57 at Radio Recorders, Hollywood, and no exact date was found. Miles Davis and Gil Evans recorded it for Miles Ahead in May 1957.',
    },
    facts: [
      'Despite the title it is not a blues: it is a 32-bar ABAC form in a minor key.',
      'Miles Davis and Gil Evans recorded it in 1957 for Miles Ahead; Keith Jarrett played it on Standards (1983).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-7/meaningoftheblues.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Meaning_of_the_Blues' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 731. Amazing Grace ─────────────────────────────
  {
    id: 'amazing-grace',
    rank: 731,
    title: 'Amazing Grace',
    year: null,
    music: ['Traditional'],
    lyrics: ['John Newton'],
    origin: 'Hymn with words by John Newton (1772) to the tune “New Britain” (paired in 1835).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/amazinggrace.htm',
    firstRecording: {
      performer: 'Sacred Harp Choir (a cappella)',
      recorded: '1922',
      certainty: 'earliest-known',
      note: 'Wikipedia names this as the first recording of the hymn, year only; the exact session date and any earlier jazz-related recording were not found.',
    },
    facts: [
      'John Newton, a former slave-ship worker turned abolitionist, wrote the words in late 1772.',
      'William Walker paired them with the tune “New Britain” in his 1835 Southern Harmony.',
      'The Royal Scots Dragoon Guards’ 1972 bagpipe instrumental was No. 1 in the UK for five weeks.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-7/amazinggrace.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Amazing_Grace' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 732. Rose of the Rio Grande ─────────────────────────────
  {
    id: 'rose-of-the-rio-grande',
    rank: 732,
    title: 'Rose of the Rio Grande',
    year: 1922,
    music: ['Harry Warren'],
    lyrics: ['Edgar Leslie'],
    origin: 'Popular song of 1922, published by Stark & Cowan.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/roseoftheriogrande.htm',
    firstRecording: {
      performer: 'Ross Gorman and His Virginians',
      recorded: '1922-10-16',
      certainty: 'earliest-known',
      note: 'Victor matrix B-26964, per a DAHR-derived listing at UCSB; the DAHR page itself was not opened. No source calls it the first recording.',
    },
    facts: [
      'Harry Warren wrote the music and Edgar Leslie the words in 1922; Stark & Cowan published it in New York.',
      'It was an early hit for Harry Warren, later a major film composer.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-7/roseoftheriogrande.htm' },
      { label: 'UCSB DAHR: Ross Gorman, Victor B-26964', url: 'https://adp.library.ucsb.edu/index.php/names/103142' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 733. Big Foot ─────────────────────────────
  {
    id: 'big-foot',
    rank: 733,
    title: 'Big Foot',
    year: 1948,
    music: ['Charlie Parker'],
    lyrics: [],
    origin: 'Charlie Parker composition, first recorded for Dial as “Drifting on a Reed”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/bigfoot.htm',
    firstRecording: {
      performer: 'Charlie Parker (as “Drifting on a Reed”)',
      recorded: '1947-12-17',
      certainty: 'earliest-known',
      note: 'Dial session listed by Wikipedia’s Charlie Parker Savoy and Dial sessions article; discographies list the tune as “Drifting on a Reed [Big Foot]”. A conflicting date of 1947-11-04 appeared in one source and looks like a mix-up. JazzStandards.com dates the tune 1948 (live “Big Foot” performances).',
    },
    facts: [
      'The tune was first recorded in the studio as “Drifting on a Reed”; “Big Foot” is an alternate title.',
      'Parker’s Dial recording is from December 1947, while JazzStandards.com dates the tune 1948.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-7/bigfoot.htm' },
      { label: 'Wikipedia: Charlie Parker’s Savoy and Dial sessions', url: 'https://en.wikipedia.org/wiki/Charlie_Parker%27s_Savoy_and_Dial_sessions' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 734. You Do Something to Me ─────────────────────────────
  {
    id: 'you-do-something-to-me',
    rank: 734,
    title: 'You Do Something to Me',
    year: 1929,
    music: ['Cole Porter'],
    lyrics: ['Cole Porter'],
    origin: 'Broadway musical Fifty Million Frenchmen (1929); introduced by Genevieve Tobin and William Gaxton.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/youdosomethingtome.htm',
    firstRecording: {
      performer: 'Clicquot Club Eskimos (Harry Reser)',
      recorded: '1929',
      certainty: 'earliest-known',
      note: 'Wikipedia names this as the earliest recording, year only. Other 1929 78s exist (Hotel Pennsylvania Music, Jack Albion); no exact session dates were found.',
    },
    facts: [
      'It is the opening number of Cole Porter’s first fully integrated book musical, Fifty Million Frenchmen.',
      'A phrase from the song is quoted in the film Blazing Saddles (1974).',
      'Ella Fitzgerald recorded it for her 1956 Cole Porter Songbook and Sonny Rollins for The Bridge.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-7/youdosomethingtome.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/You_Do_Something_to_Me_(Cole_Porter_song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 735. I’ll Walk Alone ─────────────────────────────
  {
    id: 'ill-walk-alone',
    rank: 735,
    title: 'I’ll Walk Alone',
    year: 1944,
    music: ['Jule Styne'],
    lyrics: ['Sammy Cahn'],
    origin: 'Film musical Follow the Boys (1944); sung by Dinah Shore.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/illwalkalone.htm',
    firstRecording: {
      performer: 'Dinah Shore',
      recorded: '1944',
      certainty: 'earliest-known',
      note: 'Victor 20-1586, released 1944-05-19. Wikipedia gives both March and 1944-04-11 as the recording date, so only the year is used. Martha Tilton released a rival version in 1944 (undated).',
    },
    facts: [
      'Dinah Shore’s recording was her first No. 1 hit and stayed in the Billboard top ten for twenty weeks.',
      'It was nominated for an Oscar but lost to “Swinging on a Star.”',
      'Don Cornell took it back into the top ten in 1952.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-7/illwalkalone.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/I%27ll_Walk_Alone' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 736. Organ Grinder’s Swing ─────────────────────────────
  {
    id: 'organ-grinders-swing',
    rank: 736,
    title: 'Organ Grinder’s Swing',
    year: 1936,
    music: ['Will Hudson'],
    lyrics: ['Irving Mills', 'Mitchell Parish'],
    origin: 'Swing instrumental of 1936 by Will Hudson, associated with Jimmie Lunceford’s orchestra.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/organgrindersswing.htm',
    firstRecording: {
      performer: 'Jimmie Lunceford and His Orchestra',
      recorded: '1936-08-31',
      certainty: 'earliest-known',
      note: 'Decca 61246 per DAHR and other sources. A Victor side by the Jolly Coburn Orchestra dated 1936-08-21 appeared in a Will Hudson discography listing, but its title was not confirmed.',
    },
    facts: [
      'Hudson reportedly based the tune on the nursery rhyme “I Love Coffee, I Love Tea.”',
      'It appeared in a 1937 Popeye cartoon, Organ Grinder’s Swing.',
      'Ella Fitzgerald recorded it with Count Basie in 1979 on A Classy Pair.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-7/organgrindersswing.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Organ_Grinder%27s_Swing' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 737. The One I Love (Belongs to Somebody Else) ─────────────────────────────
  {
    id: 'the-one-i-love-belongs-to-somebody-else',
    rank: 737,
    title: 'The One I Love (Belongs to Somebody Else)',
    year: 1924,
    music: ['Isham Jones'],
    lyrics: ['Gus Kahn'],
    origin: 'Popular song of 1924 by bandleader Isham Jones and lyricist Gus Kahn.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/theoneilove.htm',
    firstRecording: {
      performer: 'Isham Jones and His Orchestra',
      recorded: '1923-12-21',
      certainty: 'earliest-known',
      note: 'Brunswick 2555, recorded in New York and issued March 1924, per Wikipedia. No source calls it the first recording.',
    },
    facts: [
      'Isham Jones’s Brunswick record reached No. 5 and Al Jolson’s version No. 2 in spring 1924.',
      'Doris Day sang it in the 1951 film I’ll See You in My Dreams, based on Gus Kahn’s life.',
      'Frank Sinatra recorded it with Tommy Dorsey in 1940 and again for No One Cares (1959).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-7/theoneilove.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/The_One_I_Love_(Belongs_to_Somebody_Else)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 738. Jeep Is Jumpin’ ─────────────────────────────
  {
    id: 'jeep-is-jumpin',
    rank: 738,
    title: 'Jeep Is Jumpin’',
    year: 1938,
    music: ['Duke Ellington', 'Johnny Hodges'],
    lyrics: [],
    origin: 'Small-group Ellington-circle swing tune, first issued under Johnny Hodges’s name on Vocalion.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/jeepisjumpin.htm',
    firstRecording: {
      performer: 'Johnny Hodges and His Orchestra',
      recorded: '1938-08-24',
      certainty: 'earliest-known',
      note: 'Vocalion V4386, released October 1938; the date comes from a single secondary listing (liner-note style) and was not confirmed in a primary discography.',
    },
    facts: [
      'It was issued on Vocalion V4386 in October 1938 under Johnny Hodges’s name, backed with “Prelude to a Kiss”.',
      'Duke Ellington played piano on the Hodges small-group session.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-7/jeepisjumpin.htm' },
      { label: '45worlds: Vocalion V4386', url: 'https://mail.45worlds.com/78rpm/record/v4386' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 739. One for My Baby (And One More for the Road) ─────────────────────────────
  {
    id: 'one-for-my-baby-and-one-more-for-the-road',
    rank: 739,
    title: 'One for My Baby (And One More for the Road)',
    year: 1943,
    music: ['Harold Arlen'],
    lyrics: ['Johnny Mercer'],
    origin: 'Film musical The Sky’s the Limit (1943); introduced by Fred Astaire.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/oneformybaby.htm',
    firstRecording: {
      performer: 'Fred Astaire (film soundtrack recording)',
      recorded: '1943',
      certainty: 'earliest-known',
      note: 'Wikipedia lists Astaire’s 1943 film recording as the earliest; Mercer followed in 1946 and Sinatra in 1947. Exact date not found.',
    },
    facts: [
      'Arlen called it a “tapeworm”: at 58 bars it runs far longer than the usual 32 and changes key.',
      'Frank Sinatra recorded it many times, most famously on Only the Lonely (1958).',
      'Bette Midler sang an adapted version to Johnny Carson on his penultimate Tonight Show in 1992.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-7/oneformybaby.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/One_for_My_Baby' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 740. Deep in a Dream ─────────────────────────────
  {
    id: 'deep-in-a-dream',
    rank: 740,
    title: 'Deep in a Dream',
    year: 1938,
    music: ['Jimmy Van Heusen'],
    lyrics: ['Eddie DeLange'],
    origin: 'Popular ballad of 1938 by Jimmy Van Heusen and Eddie DeLange.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/deepinadream.htm',
    firstRecording: {
      performer: 'Bob Crosby and His Orchestra (Marion Mann, vocal)',
      recorded: '1938-10',
      certainty: 'earliest-known',
      note: 'One source gives October 1938 for Crosby’s recording; Artie Shaw with Helen Forrest followed on 1938-11-17 (Victor BS-028975, DAHR). Exact Crosby date not confirmed.',
    },
    facts: [
      'Jimmy Van Heusen wrote the music and Eddie DeLange the words in 1938.',
      'Artie Shaw’s Bluebird record with Helen Forrest (B-10046) was released in December 1938.',
      'Frank Sinatra recorded it for In the Wee Small Hours (1955).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-7/deepinadream.htm' },
      { label: 'UCSB DAHR: Victor matrix BS-028975', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200034892' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

];
