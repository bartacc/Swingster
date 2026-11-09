// Swingster catalog, tunes #781–#800 of https://www.jazzstandards.com/compositions/index.htm (LIGHT tier)
//
// How this data was put together:
// - JazzStandards.com has only a stub page for these tunes (credits, year, audio samples), so the song
//   background ("facts") is paraphrased from Wikipedia articles instead, where those exist.
// - First recordings and dates are ORIGINAL session dates, never reissue dates, taken from Wikipedia song and
//   album articles and from the UCSB Discography of American Historical Recordings (DAHR). ClassicJazzStandards.com
//   has no page for any tune in this batch.
// - Spotify must not be called for this batch, so every song's recordings list is empty. The researched candidate
//   versions are listed under "Pending Spotify match" in research/first-recordings-781-800.md.

import type { Song } from '../catalog.ts';
import { wiki } from './helpers.ts';

const JSU = (slug: string) => ({
  label: 'JazzStandards.com',
  url: `https://www.jazzstandards.com/compositions-7/${slug}.htm`,
});

export const songs: Song[] = [
  // ───────────────────────────── 781. Just a Closer Walk with Thee ─────────────────────────────
  {
    id: 'just-a-closer-walk-with-thee',
    rank: 781,
    title: 'Just a Closer Walk with Thee',
    year: null,
    music: ['Traditional'],
    lyrics: [],
    origin: 'Traditional spiritual; best-known printed version published in 1940 by Kenneth Morris.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/justacloserwalkwiththee.htm',
    firstRecording: {
      performer: 'Selah Jubilee Singers',
      recorded: '1941-10-08',
      certainty: 'earliest-known',
      note: 'Recorded in New York for Decca (7872). Wikipedia lists it as the earliest recording; no source was found that states outright that nothing earlier exists.',
    },
    facts: [
      'Nobody knows who wrote it; evidence points to nineteenth-century Black Southern churches, and similar choruses were already in print in the 1880s.',
      'Kenneth Morris published the best-known version in 1940, adding new words and a choral setting, reportedly after hearing a train porter sing it.',
      'It is among the most played hymns at New Orleans jazz funerals, where a band plays it slow on the way to the cemetery.',
      'Sister Rosetta Tharpe cut it with Lucky Millinder’s orchestra about two months after the first recording.',
    ],
    sources: [
      JSU('justacloserwalkwiththee'),
      wiki('Just_a_Closer_Walk_with_Thee'),
      { label: 'UCSB DAHR: Decca matrix 69798', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000297911' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 782. Namely You ─────────────────────────────
  {
    id: 'namely-you',
    rank: 782,
    title: 'Namely You',
    year: 1956,
    music: ['Gene De Paul'],
    lyrics: ['Johnny Mercer'],
    origin: 'Broadway musical Li’l Abner (opened November 15, 1956, St. James Theatre); sung by Edith Adams and Peter Palmer.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/namelyyou.htm',
    firstRecording: {
      performer: 'Original Broadway cast (Peter Palmer and Edith Adams)',
      recorded: '1956-11-18',
      certainty: 'earliest-known',
      note: 'Cast album for Columbia Masterworks; the 1956-11-18 date comes from a Cast Albums listing seen in search results, not opened. No earlier recording was found, but this was not exhaustively checked.',
    },
    facts: [
      'It is a duet sung on the cast album by Peter Palmer (Li’l Abner) and Edith Adams (Daisy Mae).',
      'Li’l Abner ran at the St. James Theatre, and the song’s music and lyrics are by Gene De Paul and Johnny Mercer.',
      'Sonny Rollins recorded it for Blue Note on September 22, 1957, with Wynton Kelly, Doug Watkins and Philly Joe Jones.',
    ],
    sources: [
      JSU('namelyyou'),
      wiki('Li%27l_Abner_(musical)'),
      { label: 'Cast Albums: Li’l Abner original Broadway cast', url: 'https://castalbums.org/releases/1074' },
      { label: 'Blue Note: Newk’s Time', url: 'https://www.bluenote.com/spotlight/sonny-rollins-newks-time/' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 783. Oh You Crazy Moon ─────────────────────────────
  {
    id: 'oh-you-crazy-moon',
    rank: 783,
    title: 'Oh You Crazy Moon',
    year: 1939,
    music: ['Jimmy Van Heusen'],
    lyrics: ['Johnny Burke'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/ohyoucrazymoon.htm',
    firstRecording: {
      performer: 'Tommy Dorsey and His Orchestra (Jack Leonard, vocal)',
      recorded: '1939-06-15',
      certainty: 'earliest-known',
      note: 'Victor 26287, New York, Studio 2 (DAHR matrix BS-037649). Wikipedia names Dorsey as the earliest 1939 recording; it says at least six more versions followed that year.',
    },
    facts: [
      'Tommy Dorsey recorded it in 1939, and at least six more versions followed within the year.',
      'It was a favorite of singers in the 1960s: Mel Tormé, Sarah Vaughan, Tony Bennett, Frank Sinatra and Peggy Lee all put it on albums.',
      'Wes Montgomery recorded it on his 1966 album California Dreaming.',
    ],
    sources: [
      JSU('ohyoucrazymoon'),
      wiki('Oh,_You_Crazy_Moon'),
      { label: 'UCSB DAHR: Victor matrix BS-037649', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200037858' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 784. Trust in Me ─────────────────────────────
  {
    id: 'trust-in-me',
    rank: 784,
    title: 'Trust in Me',
    year: 1936,
    music: ['Milton Ager', 'Jean Schwartz'],
    lyrics: ['Ned Wever'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/trustinme.htm',
    firstRecording: {
      performer: 'Wayne King and His Orchestra',
      recorded: '1936-12-22',
      certainty: 'earliest-known',
      note: 'Victor session in Chicago (DAHR matrix BS-01915), issued January 1937. JazzStandards.com lists the tune under 1936. A New York Victor session by Johnny Hamp followed on 1936-12-24. No source calls either the first recording.',
    },
    facts: [
      'Wayne King’s waltz-tempo dance-band version and Mildred Bailey’s record were the popular ones in 1937.',
      'Connee Boswell recorded it for Decca in February 1937, and Russ Morgan followed that June.',
      'Etta James’s 1961 revival reached No. 4 on the R&B chart and No. 30 on the pop chart.',
      'Jazz and vocal versions include Dinah Washington (1961), Chris Connor (1957) and Dakota Staton (1957).',
    ],
    sources: [
      JSU('trustinme'),
      wiki('Trust_in_Me_(1937_song)'),
      { label: 'UCSB DAHR: Victor matrix BS-01915', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200024924' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 785. The Things We Did Last Summer ─────────────────────────────
  {
    id: 'the-things-we-did-last-summer',
    rank: 785,
    title: 'The Things We Did Last Summer',
    year: 1946,
    music: ['Jule Styne'],
    lyrics: ['Sammy Cahn'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/thethingswedidlastsummer.htm',
    firstRecording: {
      performer: 'Frank Sinatra',
      recorded: '1946-07-24',
      certainty: 'earliest-known',
      note: 'Columbia session; Wikipedia gives it as the earliest dated recording, with Bing Crosby and Jimmy Dorsey following on 1946-08-01. No source states outright that it was first.',
    },
    facts: [
      'A nostalgic summer-romance ballad by the team of Jule Styne and Sammy Cahn.',
      'Jo Stafford’s Capitol record, arranged by Paul Weston, was the biggest hit, reaching No. 10 on Billboard.',
      'Vaughn Monroe also charted with it in 1946, and Shelley Fabares took it to No. 46 in 1962.',
    ],
    sources: [JSU('thethingswedidlastsummer'), wiki('The_Things_We_Did_Last_Summer')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 786. And the Angels Sing ─────────────────────────────
  {
    id: 'and-the-angels-sing',
    rank: 786,
    title: 'And the Angels Sing',
    year: 1939,
    music: ['Ziggy Elman'],
    lyrics: ['Johnny Mercer'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/andtheangelssing.htm',
    firstRecording: {
      performer: 'Benny Goodman and His Orchestra (Martha Tilton, vocal)',
      recorded: '1939-02-01',
      certainty: 'earliest-known',
      note: 'Victor 26170, New York (DAHR matrix BS-031875), a number-one hit in 1939. No earlier recording was found; Elman’s own “Frailach in Swing” theme was not checked.',
    },
    facts: [
      'Goodman’s record with Martha Tilton went to number one in 1939.',
      'Paramount later bought the title for a 1944 Dorothy Lamour film, originally called Four Angels.',
      'The same Goodman session produced “Sent for You Yesterday”, the flip side.',
    ],
    sources: [
      JSU('andtheangelssing'),
      wiki('And_the_Angels_Sing'),
      { label: 'UCSB DAHR: Victor matrix BS-031875', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200035587' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 787. Careless Love ─────────────────────────────
  {
    id: 'careless-love',
    rank: 787,
    title: 'Careless Love',
    year: 1921,
    music: ['W.C. Handy', 'Spencer Williams'],
    lyrics: ['Martha Koenig'],
    origin: 'Traditional 19th-century ballad, copyrighted by W.C. Handy in 1921 as “Loveless Love”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/carelesslove.htm',
    firstRecording: {
      performer: 'Original Tuxedo Jazz Orchestra (Papa Celestin, leader)',
      recorded: '1925-01-23',
      certainty: 'earliest-known',
      note: 'Corrected in review: OKeh matrix 8907, recorded in New Orleans on January 23, 1925 (UCSB DAHR), issued on OKeh 8198; the earliest dated recording found under this title, four months before Bessie Smith’s popular “Careless Love Blues” (Columbia, May 26, 1925). W. C. Handy’s 1921 “Loveless Love”, a related song with its own first recording (Ernest Hare, January 1921), is listed separately as #715.',
    },
    facts: [
      'It is a traditional ballad that Handy copyrighted in 1921 as “Loveless Love”, with published sources often citing 1926 for the “Careless Love” form.',
      'Bessie Smith had a hit with “Careless Love Blues” in 1925, and Papa Celestin’s band recorded it the same year.',
      'New Orleans cornetist Chris Kelly was known for an emotional reading.',
    ],
    sources: [
      JSU('carelesslove'), wiki('Careless_Love'),
      { label: 'UCSB DAHR: Edison matrix 7717', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000154721' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 788. If I Loved You ─────────────────────────────
  {
    id: 'if-i-loved-you',
    rank: 788,
    title: 'If I Loved You',
    year: 1945,
    music: ['Richard Rodgers'],
    lyrics: ['Oscar Hammerstein II'],
    origin: 'Broadway musical Carousel (opened April 19, 1945); introduced by John Raitt and Jan Clayton.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/ifilovedyou.htm',
    firstRecording: {
      performer: 'Harry James and His Orchestra (vocal Buddy DiVito)',
      recorded: '1945-04-25',
      certainty: 'earliest-known',
      note: 'Sweep: Columbia matrix HCO1370, April 25, 1945, issued on Columbia 36806 (UCSB DAHR, seen in search results), six days after Carousel opened. Sinatra’s version was recorded May 1, 1945 (CAST Albums), the cast album in mid-May, and Perry Como’s on May 19 (Wikipedia).',
    },
    facts: [
      'The song grew from lines of dialogue in Ferenc Molnár’s play Liliom, which Carousel adapts.',
      'Hit versions in 1945 included Frank Sinatra, Bing Crosby and Harry James.',
      'Gordon MacRae and Shirley Jones sang it in the 1956 film of Carousel.',
    ],
    sources: [
      JSU('ifilovedyou'),
      wiki('If_I_Loved_You'),
      { label: 'UCSB DAHR: Decca matrix 72863', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000301080' },
      { label: 'UCSB DAHR: Columbia 36806', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/497994' },
      { label: 'CAST Albums: Sinatra, You’ll Never Walk Alone / If I Loved You', url: 'https://castalbums.org/recordings/Youll-Never-Walk-Alone-If-I-Loved-You-1945-Frank-Sinatra/20848' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 789. The Best Thing for You ─────────────────────────────
  {
    id: 'the-best-thing-for-you',
    rank: 789,
    title: 'The Best Thing for You',
    year: 1950,
    music: ['Irving Berlin'],
    lyrics: ['Irving Berlin'],
    origin: 'Broadway musical Call Me Madam (1950); introduced by Ethel Merman and Paul Lukas.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/thebestthingforyou.htm',
    firstRecording: {
      performer: 'Bing Crosby',
      recorded: '1950-09-21',
      certainty: 'earliest-known',
      note: 'Earliest dated recording on Wikipedia. The original-cast album and the Perry Como and Doris Day singles of 1950 have no session dates in the sources read, so one may be earlier.',
    },
    facts: [
      'Berlin wrote it for Call Me Madam, where Ethel Merman and Paul Lukas introduced it; Merman and George Sanders sang it in the 1953 film.',
      'Perry Como and Doris Day also released it as singles in 1950.',
      'Chet Baker recorded it in 1977, but it was not released until 1989.',
    ],
    sources: [JSU('thebestthingforyou'), wiki('The_Best_Thing_for_You_(Would_Be_Me)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 790. Centerpiece ─────────────────────────────
  {
    id: 'centerpiece',
    rank: 790,
    title: 'Centerpiece',
    year: 1958,
    music: ['Harry Edison'],
    lyrics: ['Jon Hendricks'],
    origin: 'Instrumental by trumpeter Harry “Sweets” Edison, which Jon Hendricks later set with words.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/centerpiece.htm',
    firstRecording: {
      performer: 'Harry “Sweets” Edison',
      recorded: '1958-11',
      certainty: 'earliest-known',
      note: 'Sweep: the opening track of Edison’s Roulette album Sweetenings, recorded November 12–14, 1958 in New York with Jimmy Forrest (tenor saxophone) and Charlie Persip (drums), per Wikipedia; no per-track day is given. This instrumental predates the Lambert, Hendricks & Ross vocal version of August 1959.',
    },
    facts: [
      'It is a love song about feeling incomplete without a partner, in A-flat major.',
      'Joni Mitchell sang it in a medley with her own “Harry’s House” on The Hissing of Summer Lawns (1975).',
      'Roseanna Vitro included it on her 1984 debut album.',
    ],
    sources: [
      JSU('centerpiece'),
      wiki('Centerpiece_(song)'),
      { label: 'The Hottest New Group in Jazz (Wikipedia)', url: 'https://en.wikipedia.org/wiki/The_Hottest_New_Group_in_Jazz' },
      { label: 'Wikipedia: Sweetenings', url: 'https://en.wikipedia.org/wiki/Sweetenings' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 791. Sugar Blues ─────────────────────────────
  {
    id: 'sugar-blues',
    rank: 791,
    title: 'Sugar Blues',
    year: 1919,
    music: ['Clarence Williams'],
    lyrics: ['Lucy Fletcher'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/sugarblues.htm',
    firstRecording: {
      performer: 'Leona Williams and Her Dixie Band',
      recorded: '1922-08-19',
      certainty: 'earliest-known',
      note: 'Columbia single issued September 1922, per Wikipedia. Sara Martin recorded it with Clarence Williams the same year, with no exact date.',
    },
    facts: [
      'Written in 1919 and published in 1923, it became trumpeter Clyde McCoy’s signature in 1936, played with a growling wah-wah mute.',
      'Ella Fitzgerald recorded it with Chick Webb’s orchestra in 1939.',
      'Count Basie, Fats Waller and Bob Wills’s Texas Playboys also recorded it.',
    ],
    sources: [JSU('sugarblues'), wiki('Sugar_Blues_(song)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 792. Sentimental Journey ─────────────────────────────
  {
    id: 'sentimental-journey',
    rank: 792,
    title: 'Sentimental Journey',
    year: 1944,
    music: ['Les Brown', 'Ben Homer'],
    lyrics: ['Bud Green'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/sentimentaljourney.htm',
    firstRecording: {
      performer: 'Les Brown and His Band of Renown (Doris Day, vocal)',
      recorded: '1944-11-20',
      certainty: 'earliest-known',
      note: 'Columbia 36769, per Wikipedia, which gives it as the earliest recording; no source says outright it was the first.',
    },
    facts: [
      'It was Doris Day’s first number one and spent 23 weeks on the Billboard chart in 1945.',
      'Its release coincided with the end of the war in Europe, and it became an unofficial homecoming theme for returning servicemen.',
      'Ringo Starr used it as the title track of his 1970 debut album, and Bob Dylan covered it in 2017.',
    ],
    sources: [JSU('sentimentaljourney'), wiki('Sentimental_Journey_(song)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 793. Un Poco Loco ─────────────────────────────
  {
    id: 'un-poco-loco',
    rank: 793,
    title: 'Un Poco Loco',
    year: 1953,
    music: ['Bud Powell'],
    lyrics: [],
    origin: 'Afro-Cuban jazz piano trio piece by Bud Powell, first recorded in 1951.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/unpocoloco.htm',
    firstRecording: {
      performer: 'Bud Powell Trio (with Curly Russell and Max Roach)',
      recorded: '1951-05-01',
      certainty: 'earliest-known',
      note: 'Blue Note session produced by Alfred Lion, per Wikipedia; later on The Amazing Bud Powell, Volume 1. JazzStandards.com lists the tune under 1953, but Wikipedia dates the first recording to 1951. No earlier version was found.',
    },
    facts: [
      'It is a 32-bar tune using the Lydian scale and overlapping chords that suggest polytonality.',
      'Powell’s recording runs about 4:42.',
      'In the late 1980s critic Harold Bloom named it among the “sublime” American art works of the century.',
    ],
    sources: [JSU('unpocoloco'), wiki('Un_Poco_Loco')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 794. I’m Yours ─────────────────────────────
  {
    id: 'im-yours',
    rank: 794,
    title: 'I’m Yours',
    year: 1930,
    music: ['Johnny Green'],
    lyrics: ['Yip Harburg'],
    origin: 'Written for the Paramount film Leave It to Lester, which may never have been released; introduced by Ruth Etting.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/imyours.htm',
    firstRecording: {
      performer: 'Fred Rich and His Orchestra',
      recorded: '1930-06-07',
      certainty: 'earliest-known',
      note: 'Sweep: OKeh matrix W404211 (vocal take; W490082 is the instrumental), New York, June 7, 1930, credited to Green and Harburg (UCSB DAHR, seen in search results). It predates Ben Bernie (1930-08-22), Ruth Etting (1930-08-27) and Russ Morgan (1930-09-02).',
    },
    facts: [
      'Johnny Green and E.Y. “Yip” Harburg wrote it in 1930 for Leave It to Lester, a Paramount film that may never have been released.',
      'Ruth Etting is credited as its introducer.',
      'Billie Holiday later recorded it.',
    ],
    sources: [
      JSU('imyours'),
      { label: 'UCSB DAHR: Columbia matrix W150742', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000040288' },
      { label: 'Standard of the Day: I’m Yours', url: 'https://standardoftheday.blogspot.com/2011/11/im-yours.html' },
      { label: 'UCSB DAHR: OKeh matrix W404211', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000213151' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 795. Portrait of Jennie ─────────────────────────────
  {
    id: 'portrait-of-jennie',
    rank: 795,
    title: 'Portrait of Jennie',
    year: 1948,
    music: ['J. Russel Robinson'],
    lyrics: ['Gordon Burdge'],
    origin: 'Title song of the 1948 film Portrait of Jennie; sung on the soundtrack by Ronnie Deauville.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/portraitofjennie.htm',
    firstRecording: {
      performer: 'Nat King Cole Trio',
      recorded: '1948-12-21',
      certainty: 'earliest-known',
      note: 'Sweep: confirmed. Capitol session 1118, matrix 3808-2; Ruppli places it in Los Angeles, but the discography argues for Chicago, where the trio was playing that week, and says the trio overdubbed onto an orchestral track. Ronnie Deauville’s record was reviewed in Billboard on 1949-01-01, but no session date was found and UCSB DAHR lists no Deauville “Portrait of Jennie”, so it may be earlier.',
    },
    facts: [
      'Jazz versions often spell it “Portrait of Jenny”.',
      'Clifford Brown played it on his 1955 With Strings album, arranged by Neal Hefti, and J.J. Johnson and Red Garland also recorded it.',
      'Nat King Cole had a hit with it and later re-recorded it for his 1952 album Unforgettable.',
    ],
    sources: [
      JSU('portraitofjennie'), wiki('Portrait_of_Jennie_(song)'),
      { label: 'Nat King Cole Capitol discography 1948–1952', url: 'https://patsyclinediscography.com/natkingcole/nat-king-cole-capitol-1948-1952.php' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 796. Salt Peanuts ─────────────────────────────
  {
    id: 'salt-peanuts',
    rank: 796,
    title: 'Salt Peanuts',
    year: 1941,
    music: ['Dizzy Gillespie', 'Kenny Clarke'],
    lyrics: [],
    origin: 'Bebop contrafact of “I Got Rhythm”; copyrighted October 13, 1941.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/saltpeanuts.htm',
    firstRecording: {
      performer: 'Auld-Hawkins-Webster Saxtet (Georgie Auld, Coleman Hawkins, Ben Webster)',
      recorded: '1944-05-17',
      certainty: 'earliest-known',
      note: 'Apollo session. Wikipedia gives only the year 1944; the day comes from sources seen in search results (one calls it the first recording), so verify it.',
    },
    facts: [
      'It is a 32-bar AABA contrafact of Gershwin’s “I Got Rhythm” with a new melody.',
      'The tune was long misattributed to Charlie Parker; Gillespie and drummer Kenny Clarke are the credited writers.',
      'Gillespie’s May 11, 1945 Guild session with Parker is called the definitive version by one bebop historian.',
      'In 1978 President Jimmy Carter sang the two-word refrain at a White House concert with Gillespie.',
    ],
    sources: [
      JSU('saltpeanuts'),
      wiki('Salt_Peanuts'),
      { label: 'Plosin: Bird sessions (May 1945)', url: 'https://plosin.com/milesAhead/BirdSessions.aspx?s=450511' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 797. Let’s Do It (Let’s Fall in Love) ─────────────────────────────
  {
    id: 'lets-do-it-lets-fall-in-love',
    rank: 797,
    title: 'Let’s Do It (Let’s Fall in Love)',
    year: 1928,
    music: ['Cole Porter'],
    lyrics: ['Cole Porter'],
    origin: 'Broadway musical Paris (1928); introduced by Irène Bordoni.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/letsdoit.htm',
    firstRecording: {
      performer: 'Irving Aaronson and His Commanders',
      recorded: '1928-10-16',
      certainty: 'earliest-known',
      note: 'Date from a song-history database seen in search results; Wikipedia says only that Bing Crosby with the Dorsey Brothers, Rudy Vallée and Paul Whiteman recorded it in 1928, with no dates. Verify against DAHR.',
    },
    facts: [
      'Porter wrote it in 1928 for the musical Paris, and it was later used in the film Can-Can (1960).',
      'It is one of Porter’s list songs, a form he took from Gilbert and Sullivan.',
      'The original chorus had ethnic jokes that broadcasters later replaced with milder words.',
    ],
    sources: [
      JSU('letsdoit'),
      wiki('Let%27s_Do_It,_Let%27s_Fall_in_Love'),
      { label: 'Originals.be: Let’s Do It', url: 'https://www.originals.be/en/originals/3658' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 798. Monk’s Dream ─────────────────────────────
  {
    id: 'monks-dream',
    rank: 798,
    title: 'Monk’s Dream',
    year: 1962,
    music: ['Thelonious Monk'],
    lyrics: [],
    origin: 'Thelonious Monk original, first recorded for Prestige in 1952.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/monksdream.htm',
    firstRecording: {
      performer: 'Thelonious Monk Trio (Gary Mapp, bass; Art Blakey, drums)',
      recorded: '1952-10-15',
      certainty: 'earliest-known',
      note: 'Prestige session in New York, per Monk discographies seen in search results. JazzStandards.com lists the tune under 1962 (the Columbia album). Monk’s 1940s Blue Note sessions were not checked.',
    },
    facts: [
      'Monk first recorded it for Prestige in 1952, then re-cut it for Columbia on November 2, 1962 with Charlie Rouse, John Ore and Frankie Dunlop.',
      'The 1962 recording gave the title to Monk’s first Columbia album after five years at Riverside.',
    ],
    sources: [
      JSU('monksdream'),
      wiki('Monk%27s_Dream_(Thelonious_Monk_album)'),
      { label: 'Thelonious Monk discography (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Thelonious_Monk_discography' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 799. Chasin’ the Bird ─────────────────────────────
  {
    id: 'chasin-the-bird',
    rank: 799,
    title: 'Chasin’ the Bird',
    year: 1947,
    music: ['Charlie Parker'],
    lyrics: [],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/chasinthebird.htm',
    firstRecording: {
      performer: 'Charlie Parker Quintet (Miles Davis, Bud Powell, Tommy Potter, Max Roach)',
      recorded: '1947-05-08',
      certainty: 'earliest-known',
      note: 'Savoy session in New York, per Wikipedia, which does not call it the only or first version in so many words.',
    },
    facts: [
      'The theme is unusual for Parker: alto and trumpet play two interlocking melodies against each other, in counterpoint.',
      'It is an AABA tune in F built on the harmony of “I Got Rhythm”.',
    ],
    sources: [JSU('chasinthebird'), wiki('Chasin%27_the_Bird_(song)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 800. On a Clear Day (You Can See Forever) ─────────────────────────────
  {
    id: 'on-a-clear-day-you-can-see-forever',
    rank: 800,
    title: 'On a Clear Day (You Can See Forever)',
    year: 1966,
    music: ['Burton Lane'],
    lyrics: ['Alan Jay Lerner'],
    origin: 'Broadway musical On a Clear Day You Can See Forever (1965).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/onaclearday.htm',
    firstRecording: {
      performer: 'Johnny Mathis',
      recorded: '1965-08-27',
      certainty: 'earliest-known',
      note: 'Earliest dated recording on Wikipedia, orchestra conducted by Glenn Osser. The Broadway cast album and Robert Goulet’s 1965 record were not dated and may be earlier. JazzStandards.com lists 1966.',
    },
    facts: [
      'Lerner reportedly wrote ninety-one versions of the lyric.',
      'Lane worried about the title, which echoes California real-estate pitches, so he wanted it revealed only at the end of the song.',
      'Barbra Streisand sang it in the 1970 film, and Bill Evans recorded it on his 1970 album Alone.',
    ],
    sources: [JSU('onaclearday'), wiki('On_a_Clear_Day_You_Can_See_Forever_(song)')],
    // TODO pending Spotify match
    recordings: [],
  },
];
