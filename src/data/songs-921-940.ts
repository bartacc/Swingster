// Swingster catalog, tunes #921–#940 of https://www.jazzstandards.com/compositions/index.htm (LIGHT tier)
//
// How this data was put together:
// - JazzStandards.com has only a stub page for each of these tunes (credits and a few audio samples), so
//   `facts` are short and paraphrased from Wikipedia and DAHR/discography search results. None of these tunes
//   has a ClassicJazzStandards.com page.
// - Recording dates are ORIGINAL session dates, never reissue dates (DAHR matrix dates, Wikipedia).
// - Spotify matching is not done: every song's recordings list is empty. The researched candidate versions
//   are listed under "Pending Spotify match" in research/first-recordings-921-940.md.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 921. Any Old Time ─────────────────────────────
  {
    id: 'any-old-time',
    rank: 921,
    title: 'Any Old Time',
    year: 1930,
    music: ['Artie Shaw'],
    lyrics: [],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/anyoldtime.htm',
    firstRecording: {
      performer: 'Artie Shaw and His Orchestra (Billie Holiday, vocal)',
      recorded: '1938-07-24',
      certainty: 'earliest-known',
      note: 'Recorded for Bluebird (B-7759, Victor matrix BS-024083) in New York. DAHR and a Billie Holiday session discography both give July 24, 1938. No source calls it the first recording, and no earlier version was found. JazzStandards.com files the tune under 1930; the first dated recording found is from 1938.',
    },
    facts: [
      'Billie Holiday’s one record with Shaw’s band is this song, which Shaw arranged.',
      'The Bluebird record was pulled soon after it appeared because Holiday was under contract to Brunswick and had not cleared the session with her label.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/anyoldtime.htm' },
      { label: 'UCSB DAHR: Victor matrix BS-024083', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200032760' },
      { label: 'Billie Holiday session list (1938-07-24)', url: 'https://billieholiday.be/session/0033_1938-jul-24.html' },
      { label: 'Artie Shaw official site', url: 'https://artieshaw.com/?p=1500' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 922. My Baby Just Cares for Me ─────────────────────────────
  {
    id: 'my-baby-just-cares-for-me',
    rank: 922,
    title: 'My Baby Just Cares for Me',
    year: 1930,
    music: ['Walter Donaldson'],
    lyrics: ['Gus Kahn'],
    origin: 'Written for the film version of the musical Whoopee! (1930), where Eddie Cantor sang it.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/mybabyjustcaresforme.htm',
    firstRecording: {
      performer: 'Ted Weems and His Orchestra (Art Jarrett, vocal)',
      recorded: '1930-07-25',
      certainty: 'earliest-known',
      note: 'Victor matrix BVE-64001 (Victor 22499), recorded in Camden, NJ, per DAHR; SecondHandSongs lists it as the first recording but gives no stated source, so it is not marked documented. Cantor’s own recording was not found in DAHR, so an earlier version cannot be ruled out. Lloyd Keating followed on 1930-09-16.',
    },
    facts: [
      'It was written for the film of Whoopee! and became a signature tune for Eddie Cantor.',
      'Nina Simone recorded a slow, piano-led version in late 1957 for her debut album Little Girl Blue (released 1959).',
      'After a 1987 Chanel No. 5 TV commercial in Britain, Simone’s record became a UK top-10 hit, and an Aardman claymation video followed.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/mybabyjustcaresforme.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/My_Baby_Just_Cares_for_Me' },
      { label: 'UCSB DAHR: Victor matrix BVE-64001', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800033264' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 923. Peace ─────────────────────────────
  {
    id: 'peace',
    rank: 923,
    title: 'Peace',
    year: 1959,
    music: ['Horace Silver'],
    lyrics: ['Horace Silver'],
    origin: 'Horace Silver composition from his Blue Note album Blowin’ the Blues Away.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/peace.htm',
    firstRecording: {
      performer: 'Horace Silver Quintet',
      recorded: '1959-08',
      certainty: 'documented',
      note: 'Wikipedia’s song article says it was first recorded on August 29, 1959, at Van Gelder Studio, Englewood Cliffs, with Blue Mitchell, Junior Cook, Gene Taylor and Louis Hayes. The album article and a Blue Note discography put the take on August 30, so only the month is given.',
    },
    facts: [
      'Silver said the melody came while he was idly playing the piano, and that he felt an angelic presence.',
      'Unlike most of Silver’s hits it is a slow ballad with an unusual ten-bar form.',
      'It was issued as a single in 1959, paired with “Sister Sadie”; Silver later recorded a vocal version with Andy Bey.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/peace.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Peace_(Horace_Silver_song)' },
      { label: 'Wikipedia (album)', url: 'https://en.wikipedia.org/wiki/Blowin%27_the_Blues_Away' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 924. There’s a Lull in My Life ─────────────────────────────
  {
    id: 'theres-a-lull-in-my-life',
    rank: 924,
    title: 'There’s a Lull in My Life',
    year: 1937,
    music: ['Harry Revel'],
    lyrics: ['Mack Gordon'],
    origin: 'Written for the 20th Century-Fox film Wake Up and Live (1937).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/theresalullinmylife.htm',
    firstRecording: {
      performer: 'Teddy Wilson and His Orchestra (Helen Ward, vocal)',
      recorded: '1937-04-23',
      certainty: 'earliest-known',
      note: 'From a Teddy Wilson session listing (Brunswick 7884) found by search; not cross-checked against DAHR. Alice Faye’s hit record, Ellington/Ivie Anderson and George Hall (all 1937) were not dated, so an earlier version cannot be ruled out.',
    },
    facts: [
      'It is a torch ballad from the 1937 film Wake Up and Live.',
      'It became Alice Faye’s only major hit record.',
      'Popular 1937 versions also came from Teddy Wilson with Helen Ward, George Hall’s orchestra, and Duke Ellington with Ivie Anderson.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/theresalullinmylife.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/There%27s_a_Lull_in_My_Life' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 925. Stormy Monday Blues ─────────────────────────────
  {
    id: 'stormy-monday-blues',
    rank: 925,
    title: 'Stormy Monday Blues',
    year: 1942,
    music: ['Billy Eckstine', 'Earl Hines', 'Bob Crowder'],
    lyrics: [],
    origin: 'Slow blues written for Earl Hines’s big band, with a Billy Eckstine vocal; not T-Bone Walker’s 1947 “Call It Stormy Monday”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/stormymondayblues.htm',
    firstRecording: {
      performer: 'Earl Hines and His Orchestra (Billy Eckstine, vocal)',
      recorded: '1942-03-19',
      certainty: 'documented',
      note: 'Wikipedia: “first recorded in 1942 by Earl Hines and His Orchestra with Billy Eckstine”; its infobox and DAHR (Victor matrix BS-073462, Bluebird) date the session 1942-03-19.',
    },
    facts: [
      'Hines’s record reached number one on Billboard’s Harlem Hit Parade and was his only chart entry.',
      'It opens with Hines’s piano over a walking bass, and the second half features a trumpet solo by Maurice “Shorty” McConnell.',
      'Eckstine recorded it again in 1959 with Count Basie, and the song is often confused with T-Bone Walker’s different 1947 tune.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/stormymondayblues.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Stormy_Monday_Blues' },
      { label: 'UCSB DAHR: Victor matrix BS-073462', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200054751' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 926. Change Partners ─────────────────────────────
  {
    id: 'change-partners',
    rank: 926,
    title: 'Change Partners',
    year: 1937,
    music: ['Irving Berlin'],
    lyrics: ['Irving Berlin'],
    origin: 'Film Carefree (1938), introduced by Fred Astaire; also known as “Change Partners and Dance with Me”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/changepartners.htm',
    firstRecording: {
      performer: 'Fred Astaire (Ray Noble and His Orchestra)',
      recorded: '1938-03-24',
      certainty: 'earliest-known',
      note: 'Recorded in Los Angeles for Brunswick 8189, per Wikipedia and a 78-rpm listing; released July 1938, before the film. Jimmy Dorsey, Ozzie Nelson and Lawrence Welk (also 1938) were not dated.',
    },
    facts: [
      'Astaire sang it in the 1938 film Carefree; it was nominated for the Best Original Song Oscar but lost to “Thanks for the Memory”.',
      'The 1938 hit versions included those by Astaire, Ozzie Nelson, Jimmy Dorsey and Lawrence Welk.',
      'JazzStandards.com dates the song to 1937; the film is from 1938.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/changepartners.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Change_Partners' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 927. They All Laughed ─────────────────────────────
  {
    id: 'they-all-laughed',
    rank: 927,
    title: 'They All Laughed',
    year: 1936,
    music: ['George Gershwin'],
    lyrics: ['Ira Gershwin'],
    origin: 'Film Shall We Dance (1937), sung by Fred Astaire and Ginger Rogers.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/theyalllaughed.htm',
    firstRecording: {
      performer: 'Fred Astaire (Johnny Green and His Orchestra)',
      recorded: '1937-03-18',
      certainty: 'earliest-known',
      note: 'Per Wikipedia (via search), recorded in Los Angeles for Brunswick. Not cross-checked on DAHR. No earlier recording was found.',
    },
    facts: [
      'George and Ira Gershwin wrote it for the 1937 Astaire-Rogers film Shall We Dance, where Rogers and Astaire perform it in a song-and-dance routine.',
      'Astaire recorded it the same year with Johnny Green’s orchestra for Brunswick.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/theyalllaughed.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/They_All_Laughed_(song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 928. Hello Young Lovers ─────────────────────────────
  {
    id: 'hello-young-lovers',
    rank: 928,
    title: 'Hello Young Lovers',
    year: 1951,
    music: ['Richard Rodgers'],
    lyrics: ['Oscar Hammerstein II'],
    origin: 'Broadway musical The King and I (1951), introduced by Gertrude Lawrence.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/helloyounglovers.htm',
    firstRecording: {
      performer: 'Frank Sinatra (Axel Stordahl and His Orchestra)',
      recorded: '1951-03-02',
      certainty: 'earliest-known',
      note: 'Per Wikipedia’s song article, which dates the Sinatra record to March 2, 1951, before Perry Como (March 20) and Bing Crosby (April 9). The original-cast Decca session is dated 1951-04-17 (Decca session list via search).',
    },
    facts: [
      'It was sung on Broadway by Gertrude Lawrence as Anna, and in the film Marni Nixon dubbed Deborah Kerr.',
      'Sinatra, Perry Como and Bing Crosby all recorded it within weeks in spring 1951.',
      'Hank Mobley (1961) and Nancy Wilson (1962, title track with George Shearing’s strings) brought it into jazz.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/helloyounglovers.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Hello_Young_Lovers_(song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 929. Kansas City ─────────────────────────────
  {
    id: 'kansas-city',
    rank: 929,
    title: 'Kansas City',
    year: 1952,
    music: ['Mike Stoller'],
    lyrics: ['Jerry Leiber'],
    origin: 'R&B song written for Little Willie Littlefield, who recorded it as “K.C. Loving”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/kansascity.htm',
    firstRecording: {
      performer: 'Little Willie Littlefield (as “K. C. Loving”)',
      recorded: '1952',
      certainty: 'documented',
      note: 'Wikipedia: “First recorded by Little Willie Littlefield” in 1952, at his first Federal session in Los Angeles (Federal 12110), retitled “K. C. Loving” by Ralph Bass. A search result gave August 12, 1952 for the session, which I could not confirm, so only the year is given.',
    },
    facts: [
      'Leiber and Stoller, then 19, had never visited Kansas City; Big Joe Turner records inspired the song.',
      'Littlefield’s record, retitled “K. C. Loving”, did not chart nationally; Wilbert Harrison’s 1959 version went to number one and stayed seven weeks.',
      'It has been recorded in more than three hundred versions.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/kansascity.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Kansas_City_(Leiber_and_Stoller_song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 930. Roll ’Em Pete ─────────────────────────────
  {
    id: 'roll-em-pete',
    rank: 930,
    title: 'Roll ’Em Pete',
    year: 1941,
    music: ['Pete Johnson'],
    lyrics: ['Joe Turner'],
    origin: 'Boogie-woogie blues from Kansas City clubs; Johnson’s signature piece with Big Joe Turner shouting.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/rollempete.htm',
    firstRecording: {
      performer: 'Pete Johnson and Big Joe Turner',
      recorded: '1938-12-30',
      certainty: 'documented',
      note: 'Wikipedia: “originally recorded in December 1938 by Big Joe Turner and Pete Johnson”, with the Vocalion session on December 30, 1938. JazzStandards.com files the tune under 1941, when Columbia issued it in the album Boogie Woogie. At the Carnegie Hall concert a week earlier they recorded an earlier version under the title “It’s All Right Baby”.',
    },
    facts: [
      'Johnson and Turner built it as a stretched-out club feature in Kansas City, with Turner adding stock or improvised verses.',
      'Critics call it an early forerunner of rock and roll: it has a straight rhythm and one of the earliest recorded backbeats.',
      'It entered the Blues Hall of Fame in 2018.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/rollempete.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Roll_%27Em_Pete' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 931. Every Tub ─────────────────────────────
  {
    id: 'every-tub',
    rank: 931,
    title: 'Every Tub',
    year: 1938,
    music: ['Count Basie', 'Eddie Durham'],
    lyrics: [],
    origin: 'Count Basie band instrumental recorded for Decca in 1938.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/everytub.htm',
    firstRecording: {
      performer: 'Count Basie and His Orchestra',
      recorded: '1938-02-16',
      certainty: 'earliest-known',
      note: 'DAHR: Decca matrix 63287, released as Decca 1728, recorded in New York on February 16, 1938. No source calls it the first, and the King Oliver version in JazzStandards.com’s sample list is undated.',
    },
    facts: [
      'Basie’s band recorded it for Decca on February 16, 1938 (Decca 1728); some discography entries credit only Eddie Durham as composer.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/everytub.htm' },
      { label: 'UCSB DAHR: Decca matrix 63287', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000291400' },
      { label: 'Wikipedia (album)', url: 'https://en.wikipedia.org/wiki/The_Original_American_Decca_Recordings' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 932. Ring Dem Bells ─────────────────────────────
  {
    id: 'ring-dem-bells',
    rank: 932,
    title: 'Ring Dem Bells',
    year: 1930,
    music: ['Duke Ellington'],
    lyrics: ['Irving Mills'],
    origin: 'Duke Ellington piece from the 1930 RKO film Check and Double Check.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/ringdembells.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Orchestra',
      recorded: '1930-08',
      certainty: 'earliest-known',
      note: 'DAHR listings via search show Victor sessions in Hollywood on 1930-08-20 (Victor 22528) and 1930-08-26, with an OKeh recording on 1930-10-30 (matrix W404519). Which August date is the first was not settled, so only the month is given.',
    },
    facts: [
      'Ellington recorded it for Victor in Hollywood in August 1930, while he was making the film Check and Double Check, and for OKeh that October.',
      'Irving Mills is credited as co-writer.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/ringdembells.htm' },
      { label: 'UCSB DAHR: OKeh matrix W404519', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000213529' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 933. Rocks in My Bed ─────────────────────────────
  {
    id: 'rocks-in-my-bed',
    rank: 933,
    title: 'Rocks in My Bed',
    year: 1941,
    music: ['Duke Ellington'],
    lyrics: ['Duke Ellington'],
    origin: 'Introduced by Big Joe Turner in the 1941 revue Jump for Joy.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/rocksinmybed.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Famous Orchestra (Ivie Anderson, vocal)',
      recorded: '1941-09-26',
      certainty: 'earliest-known',
      note: 'DAHR: Victor matrix PBS-061685, recorded in Hollywood on September 26, 1941 (Victor 27639). Turner sang it in the revue, which opened in July 1941, but no earlier record was found.',
    },
    facts: [
      'Big Joe Turner introduced it in the Ellington revue Jump for Joy in 1941, and said he helped Ellington shape it.',
      'The words came from a conversation between two women that Ellington overheard.',
      'A scholar argues that Billy Strayhorn’s reharmonization for Ivie Anderson’s 1941 record marks his move from arranger to co-composer.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/rocksinmybed.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Rocks_in_My_Bed' },
      { label: 'UCSB DAHR: Victor matrix PBS-061685', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200049312' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 934. Let Me Off Uptown ─────────────────────────────
  {
    id: 'let-me-off-uptown',
    rank: 934,
    title: 'Let Me Off Uptown',
    year: 1941,
    music: ['Earl Bostic', 'Redd Evans'],
    lyrics: [],
    origin: 'Swing single by Gene Krupa’s orchestra with Anita O’Day and Roy Eldridge, 1941.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/letmeoffuptown.htm',
    firstRecording: {
      performer: 'Gene Krupa and His Orchestra (Anita O’Day and Roy Eldridge)',
      recorded: '1941-05',
      certainty: 'earliest-known',
      note: 'Wikipedia says May 1941, issued on OKeh in June 1941 as the A-side of “Flamingo”. A Krupa discography lists 05/08/1941 (matrix 30443-1), but its day-first/month-first format is unclear, so only the month is given.',
    },
    facts: [
      'The title refers to Harlem, then New York’s uptown, and O’Day visited Harlem and took diction lessons to get the word “uptown” right.',
      'The record reached No. 10 on the Billboard chart in 1941 and was filmed as a soundie in 1942.',
      'Eldridge, a Black trumpeter, played with an otherwise white band, which is often cited as a sign of jazz integration.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/letmeoffuptown.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Let_Me_off_Uptown' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 935. Jump for Joy ─────────────────────────────
  {
    id: 'jump-for-joy',
    rank: 935,
    title: 'Jump for Joy',
    year: 1941,
    music: ['Duke Ellington'],
    lyrics: ['Sid Kuller', 'Paul Francis Webster'],
    origin: 'Title song of Ellington’s 1941 Los Angeles revue Jump for Joy, which opened July 10, 1941 at the Mayan Theater.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/jumpforjoy.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Orchestra',
      recorded: '1941-07-02',
      certainty: 'earliest-known',
      note: 'A Victor discography and Hollywood session database give 2 July 1941 (Herb Jeffries vocal; Victor 27517). A second take with Ivie Anderson was made the same day but issued much later. Sources disagree on which vocalist is on the first issued disc.',
    },
    facts: [
      'The revue opened in Los Angeles in July 1941, with Ivie Anderson and Herb Jeffries in the cast.',
      'Victor recorded the title song on July 2, 1941, just before the opening, with a second Ivie Anderson take left unissued for years.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/jumpforjoy.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Jump_for_Joy_(1941_revue)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 936. Make Believe ─────────────────────────────
  {
    id: 'make-believe',
    rank: 936,
    title: 'Make Believe',
    year: 1927,
    music: ['Jerome Kern'],
    lyrics: ['Oscar Hammerstein II'],
    origin: 'Broadway musical Show Boat (opened December 27, 1927), introduced by Norma Terris and Howard Marsh.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/makebelieve.htm',
    firstRecording: {
      performer: 'Paul Whiteman and His Orchestra (Bing Crosby, vocal)',
      recorded: '1928-01-27',
      certainty: 'earliest-known',
      note: 'Wikipedia calls this “the first successful recording” (not the first recording), and DAHR (Victor BVE-41470) dates it 1928-01-27. Another Whiteman “Make believe” matrix (B-24893) in the search is likely an older song; not checked.',
    },
    facts: [
      'In the show Ravenal and Magnolia sing it as a duet in Act I, and in Act II Ravenal sings it to his daughter before he leaves.',
      'It was not used in the 1929 part-talkie film.',
      'Whiteman’s record with Bing Crosby on January 27, 1928 was the first successful recording.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/makebelieve.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Make_Believe_(Jerome_Kern_song)' },
      { label: 'UCSB DAHR: Victor matrix BVE-41470', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800015704' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 937. It All Depends on You ─────────────────────────────
  {
    id: 'it-all-depends-on-you',
    rank: 937,
    title: 'It All Depends on You',
    year: 1926,
    music: ['Ray Henderson'],
    lyrics: ['Lew Brown', 'BG De Sylva'],
    origin: 'Written for the musical Big Boy (Al Jolson); later in the film The Singing Fool (1928).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/italldependsonyou.htm',
    firstRecording: {
      performer: 'Ben Bernie and His Hotel Roosevelt Orchestra',
      recorded: '1927-02-17',
      certainty: 'earliest-known',
      note: 'From a DAHR Brunswick matrix listing (via search). The same search gave Paul Whiteman’s Victor session as 1927-03-09. A 1926 recording, possibly by Jolson, cannot be ruled out: I found no source naming one.',
    },
    facts: [
      'It was written for the Al Jolson vehicle Big Boy and was the first DeSylva-Brown-Henderson song for that show, per Stanley Green.',
      'Jolson’s later film The Singing Fool (1928) featured it.',
      'Many dance bands recorded it in 1927, and later versions include Frank Sinatra and Lester Young.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/italldependsonyou.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/It_All_Depends_on_You' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 938. Mambo Inn ─────────────────────────────
  {
    id: 'mambo-inn',
    rank: 938,
    title: 'Mambo Inn',
    year: 1952,
    music: ['Mario Bauza', 'Bobby Woodlen', 'Grace Samson'],
    lyrics: [],
    origin: 'Afro-Cuban jazz piece associated with Machito and his Afro-Cubans.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/mamboinn.htm',
    firstRecording: null,
    facts: [
      'Liner notes describe it as the “national anthem” of mambo music.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/mamboinn.htm' },
      { label: 'Fresh Sound: Machito, Tremendo Cumbán (listing)', url: 'https://www.freshsoundrecords.com/machito-albums/1281-tremendo-cumban.html' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 939. Rosalie ─────────────────────────────
  {
    id: 'rosalie',
    rank: 939,
    title: 'Rosalie',
    year: 1937,
    music: ['Cole Porter'],
    lyrics: ['Cole Porter'],
    origin: 'Cole Porter’s title song for the MGM film Rosalie (1937), which used new Porter songs in place of most of the 1928 stage score.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/rosalie.htm',
    firstRecording: {
      performer: 'Leo Reisman and His Orchestra (Lee Sullivan, vocal)',
      recorded: '1937-10-13',
      certainty: 'earliest-known',
      note: 'DAHR: Victor matrix BS-014671, recorded 1937-10-13. Other 1937 versions (Sammy Kaye, Jan Garber, Horace Heidt, Louis Prima, Artie Shaw) were not dated, so an earlier one is possible; Artie Shaw’s date was disputed (1937 vs 1939).',
    },
    facts: [
      'The 1937 film Rosalie starred Nelson Eddy and Eleanor Powell.',
      'It replaced most of the 1928 Broadway score with new songs by Cole Porter.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/rosalie.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Rosalie_(1937_film)' },
      { label: 'UCSB DAHR: Victor matrix BS-014671', url: 'https://adp.library.ucsb.edu/index.php/matrix/detail/200029777/BS-014671-Rosalie' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 940. You’re the Top ─────────────────────────────
  {
    id: 'youre-the-top',
    rank: 940,
    title: 'You’re the Top',
    year: 1934,
    music: ['Cole Porter'],
    lyrics: ['Cole Porter'],
    origin: 'Broadway musical Anything Goes (1934), introduced by Ethel Merman and William Gaxton.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/yourethetop.htm',
    firstRecording: {
      performer: 'Paul Whiteman and His Orchestra (Johnny Hauser and Peggy Healy, vocal)',
      recorded: '1934-10-26',
      certainty: 'earliest-known',
      note: 'From a Victor card seen via search (BS-84772, release 1934-11-19). Wikipedia’s song article dates Cole Porter’s own voice-and-piano record 1934-11-26, which would be later; a secondary source said Porter’s was the same day as Whiteman’s, unverified.',
    },
    facts: [
      'Porter reportedly wrote it in Paris at Le Boeuf sur le Toit, playing a rhyming word game of superlatives with Lela Emery.',
      'Whiteman’s Victor record was the best-selling version and reached the top five.',
      'Porter called it a trick the public would soon tire of, yet it inspired hundreds of parodies, and P. G. Wodehouse adapted the lyric for the London production.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/yourethetop.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/You%27re_the_Top' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

];
