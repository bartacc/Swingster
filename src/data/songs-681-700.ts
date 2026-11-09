// Swingster catalog, tunes #681–#700 of https://www.jazzstandards.com (LIGHT tier: JazzStandards.com has only a stub)
//
// How this data was put together:
// - Credits come from the JazzStandards.com stub page, checked against Wikipedia where it has an article.
// - "Facts" are paraphrased from Wikipedia and a few DAHR/discography pages (none of these tunes has a
//   ClassicJazzStandards.com page).
// - Recording dates are ORIGINAL session dates where a source gave one, never reissue dates. Where only a year
//   or month could be found, that precision is used and the note says so.
// - Spotify matching has not happened (the app’s API access is banned), so every song’s recordings list is empty.
//   The dated candidate versions are listed under "Pending Spotify match" in research/first-recordings-681-700.md.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 681. Strange Fruit ─────────────────────────────
  {
    id: 'strange-fruit',
    rank: 681,
    title: 'Strange Fruit',
    year: 1940,
    music: ['Lewis Allan (Abel Meeropol)'],
    lyrics: ['Lewis Allan (Abel Meeropol)'],
    origin: 'Protest song set to music by Abel Meeropol (writing as Lewis Allan) from his 1937 poem “Bitter Fruit”; introduced by Billie Holiday at Café Society, New York.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/strangefruit.htm',
    firstRecording: {
      performer: 'Billie Holiday (Commodore)',
      recorded: '1939-04-20',
      certainty: 'earliest-known',
      note: 'Holiday’s Commodore session is the version usually cited as the first recording, but no source I read states it outright. Her label Columbia declined the song, so she recorded it for the small Commodore label, with Vocalion handling distribution. She recorded it again for Commodore in 1944.',
    },
    facts: [
      'Meeropol first published the words as the poem “Bitter Fruit” in the union paper The New York Teacher in January 1937, then set it to music himself.',
      'Holiday’s own label, Columbia, refused to record it, so she cut it for the small Commodore label in 1939.',
      'The Commodore record eventually sold about a million copies and became her biggest seller; it entered the Grammy Hall of Fame in 1978 and the National Recording Registry in 2003.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/strangefruit.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Strange_Fruit' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 682. Lazy River ─────────────────────────────
  {
    id: 'lazy-river',
    rank: 682,
    title: 'Lazy River',
    year: 1931,
    music: ['Sidney Arodin'],
    lyrics: ['Hoagy Carmichael'],
    origin: 'Popular song also known as “Up a Lazy River”; Carmichael’s first recording was for Victor in late 1930.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/lazyriver.htm',
    firstRecording: {
      performer: 'Hoagy Carmichael and His Orchestra (Victor)',
      recorded: '1930-11-20',
      certainty: 'earliest-known',
      note: 'The UCSB DAHR lists Victor matrix BVE-64365, “Lazy river”, by the Hoagy Carmichael Orchestra with a first recording date of 1930-11-20. The year field of 1931 is the publication year. A jazz.com page claims a Fats Waller recording came a day earlier; I could not confirm that, so it is not used. No source I read says outright that this was the first recording.',
    },
    facts: [
      'The melody is credited to New Orleans clarinetist Sidney Arodin; Carmichael supplied the lyrics and arranged it.',
      'Carmichael recorded it for Victor in November 1930; sheet music appeared in 1931.',
      'Louis Armstrong recorded it for OKeh in Chicago on 3 November 1931 and kept it in his repertoire into the 1960s.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/lazyriver.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/(Up_A)_Lazy_River' },
      { label: 'UCSB DAHR: Sidney Arodin', url: 'https://adp.library.ucsb.edu/names/110395' },
      { label: 'UCSB DAHR: OKeh matrix W405058 (Armstrong)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000214158' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 683. Once I Loved ─────────────────────────────
  {
    id: 'once-i-loved',
    rank: 683,
    title: 'Once I Loved',
    year: 1963,
    music: ['Antonio Carlos Jobim'],
    lyrics: ['Vinicius de Moraes (Portuguese)', 'Ray Gilbert (English)'],
    origin: 'Bossa nova by Jobim, first recorded in Portuguese as “O Amor em Paz” (also rendered “Love in Peace”).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/onceiloved.htm',
    firstRecording: {
      performer: 'Agostinho dos Santos (as “O Amor em Paz”)',
      recorded: '1960',
      certainty: 'earliest-known',
      note: 'Wikipedia names Agostinho dos Santos’s 1960 recording as the first, giving the year only. The Portuguese original is “O Amor em Paz”. I could not find a session date. This predates JazzStandards.com’s year of 1963 because the English-lyric version came later.',
    },
    facts: [
      'Jobim wrote it in 1960 as “O Amor em Paz” with Portuguese words by Vinicius de Moraes; Ray Gilbert wrote the English lyric.',
      'Ted Gioia credits Frank Sinatra and Jobim’s 1967 album with making it one of Jobim’s most-covered songs.',
      'Gioia also observes that it works best at a medium tempo rather than as a slow ballad.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/onceiloved.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Once_I_Loved' },
      { label: 'Wikipedia: Cannonball’s Bossa Nova', url: 'https://en.wikipedia.org/wiki/Cannonball%27s_Bossa_Nova' },
      { label: 'Wikipedia: Francis Albert Sinatra & Antonio Carlos Jobim', url: 'https://en.wikipedia.org/wiki/Francis_Albert_Sinatra_%26_Antonio_Carlos_Jobim' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 684. Moon River ─────────────────────────────
  {
    id: 'moon-river',
    rank: 684,
    title: 'Moon River',
    year: 1961,
    music: ['Henry Mancini'],
    lyrics: ['Johnny Mercer'],
    origin: 'Song for Audrey Hepburn in the film Breakfast at Tiffany’s (1961); won the Academy Award for Best Original Song.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/moonriver.htm',
    firstRecording: {
      performer: 'Henry Mancini and His Orchestra (RCA Victor)',
      recorded: '1960-12-08',
      certainty: 'earliest-known',
      note: 'Wikipedia dates the instrumental album version by Mancini’s orchestra to 8 December 1960. Audrey Hepburn’s film vocal (also 1960-61) has no session date in the sources I read, so it may be earlier. No source states which was first.',
    },
    facts: [
      'Mercer’s working title was “Blue River”, and the lyric reflects his childhood in Savannah, Georgia.',
      'It won the Academy Award for Best Original Song and the 1962 Grammys for Record and Song of the Year.',
      'An inlet near Savannah was renamed Moon River in honour of Mercer and the song.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/moonriver.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Moon_River' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 685. Meditation ─────────────────────────────
  {
    id: 'meditation',
    rank: 685,
    title: 'Meditation',
    year: 1962,
    music: ['Antonio Carlos Jobim', 'Newton Mendonça'],
    lyrics: ['Newton Mendonça (Portuguese)', 'Norman Gimbel (English)'],
    origin: 'Bossa nova by Jobim and Newton Mendonça, originally “Meditação”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/meditation.htm',
    firstRecording: {
      performer: 'Maysa (as “Meditação”)',
      recorded: '1959',
      certainty: 'earliest-known',
      note: 'Wikipedia names Maysa’s 1959 album Maysa é Maysa... é Maysa, é Maysa! as the first recording, year only. Recorded under the Portuguese title “Meditação”. No session date found. This predates JazzStandards.com’s 1962 year, which is when the English-lyric version came out.',
    },
    facts: [
      'Jobim wrote the music with Newton Mendonça; the English lyric is by Norman Gimbel.',
      'Claudine Longet’s 1967 version, her first A&M single, reached No. 98 on the Hot 100.',
      'In Finland, Olavi Virta recorded it in 1963 as “Hymy, kukka ja rakkaus”.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/meditation.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Meditation_(Ant%C3%B4nio_Carlos_Jobim_song)' },
      { label: 'Wikipedia: Francis Albert Sinatra & Antonio Carlos Jobim', url: 'https://en.wikipedia.org/wiki/Francis_Albert_Sinatra_%26_Antonio_Carlos_Jobim' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 686. I’m Crazy ’Bout My Baby ─────────────────────────────
  {
    id: 'im-crazy-bout-my-baby',
    rank: 686,
    title: 'I’m Crazy ’Bout My Baby',
    year: 1931,
    music: ['Fats Waller'],
    lyrics: ['Alex Hill'],
    origin: 'Pop and jazz song of 1931, full title “I’m Crazy ’Bout My Baby (and My Baby’s Crazy ’Bout Me)”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/imcrazyboutmybaby.htm',
    firstRecording: {
      performer: 'Cab Calloway and His Orchestra',
      recorded: '1931-03-09',
      certainty: 'earliest-known',
      note: 'Earliest session date I found among the 1931 DAHR entries (listed on the DAHR Alex Hill page, seen via search snippet). Fats Waller’s Columbia W151417 recording is dated March 12-13, 1931 only by a fan blog, and the DAHR date was not seen; Alex Hill’s own earliest session was not checked. No source calls any version the first.',
    },
    facts: [
      'Within a few months of publication in 1931 it was recorded by several bands, including Cab Calloway, the Casa Loma Orchestra and Walter Ashby’s Memphis Stompers, according to DAHR listings.',
      'Fats Waller recorded it again with his Rhythm for Victor in August 1936.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/imcrazyboutmybaby.htm' },
      { label: 'UCSB DAHR: Alex Hill', url: 'https://adp.library.ucsb.edu/names/104820' },
      { label: 'Old Time Blues: Columbia 14593-D (Fats Waller)', url: 'https://oldtimeblues.net/2016/05/21/columbia-14593-d-thomas-fats-waller-and-his-hot-piano-1931/' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 687. Do You Know What It Means to Miss New Orleans ─────────────────────────────
  {
    id: 'do-you-know-what-it-means-to-miss-new-orleans',
    rank: 687,
    title: 'Do You Know What It Means to Miss New Orleans',
    year: 1946,
    music: ['Louis Alter'],
    lyrics: ['Eddie DeLange'],
    origin: 'Written for the film New Orleans (1947), where Louis Armstrong and Billie Holiday perform it.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/doyouknowwhatitmeanstomissneworleans.htm',
    firstRecording: {
      performer: 'Louis Armstrong and Billie Holiday (soundtrack for New Orleans)',
      recorded: '1946-09',
      certainty: 'earliest-known',
      note: 'Billie Holiday’s discography site (billieholiday.be) lists the film takes at Hal Roach Studios, Culver City, on 1946-09-11 and 1946-09-30, so only the month is given. Armstrong’s Dixieland Seven recorded it in October or December 1946 (sources disagree). Marilyn Maxwell sang it on radio on 1947-04-17 (a broadcast, not a recording session).',
    },
    facts: [
      'The song was first heard in the 1947 film New Orleans, where Armstrong played and Holiday sang it.',
      'Armstrong’s recording later served as the theme of the TV series Frank’s Place.',
      'Fats Domino recorded it in 1958 and again in 1993.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/doyouknowwhatitmeanstomissneworleans.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Do_You_Know_What_It_Means_to_Miss_New_Orleans%3F' },
      { label: 'billieholiday.be: 1946-09-30 session', url: 'https://billieholiday.be/session/0078_1946-sep-30.html' },
      { label: 'billieholiday.be: 1946-09-11 session', url: 'https://billieholiday.be/session/0184_1946-sep-11.html' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 688. Lost in the Stars ─────────────────────────────
  {
    id: 'lost-in-the-stars',
    rank: 688,
    title: 'Lost in the Stars',
    year: 1949,
    music: ['Kurt Weill'],
    lyrics: ['Maxwell Anderson'],
    origin: 'Title song of the 1949 Broadway musical Lost in the Stars, based on Alan Paton’s novel Cry, the Beloved Country; introduced on stage by Todd Duncan.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/lostinthestars.htm',
    firstRecording: {
      performer: 'Lotte Lenya',
      recorded: '1943',
      certainty: 'documented',
      note: 'Sweep: Wikipedia says Lenya “became the first to record the song” in 1943, in standard English before the 1949 show. The Kurt Weill Foundation’s Lenya discography lists “Six songs by Kurt Weill”, Bost BA8, “recorded 1943, released 1943”, opening with “Lost in the Stars”. No exact session date (one chronology suggests November 1943). It predates JazzStandards.com’s 1949 year, which is the Broadway show; Wikipedia says the song was written about 1938 for an earlier project.',
    },
    facts: [
      'The musical was based on the 1948 novel Cry, the Beloved Country and opened at the Music Box Theatre on 30 October 1949.',
      'It ran for 281 performances, closing on 1 July 1950.',
      'Todd Duncan created the role of Stephen Kumalo; the Decca cast album was recorded in early November 1949.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/lostinthestars.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Lost_in_the_Stars_(1949_musical)' },
      { label: 'Wikipedia: Lost in the Stars (song)', url: 'https://en.wikipedia.org/wiki/Lost_in_the_Stars_(song)' },
      { label: 'Kurt Weill Foundation: Lenya discography', url: 'https://www.kwf.org/research-center/lenya-discography/' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 689. It’s Magic ─────────────────────────────
  {
    id: 'its-magic',
    rank: 689,
    title: 'It’s Magic',
    year: 1948,
    music: ['Jule Styne'],
    lyrics: ['Sammy Cahn'],
    origin: 'Written for Doris Day’s film debut Romance on the High Seas (released in the UK as It’s Magic).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/itsmagic.htm',
    firstRecording: {
      performer: 'Doris Day',
      recorded: '1947-11-12',
      certainty: 'earliest-known',
      note: 'Sweep: Columbia 38188, recorded in New York on November 12, 1947 with George Siravo’s orchestra (45worlds and reissue listings, via search results; released April 1948). Tony Martin (Victor, November 19, 1947) and Dick Haymes (Decca, December 21, 1947) followed. Day’s film soundtrack vocal is undated.',
    },
    facts: [
      'Styne and Cahn wrote it for Doris Day’s Warner Bros. debut, Romance on the High Seas.',
      'It was nominated for the Academy Award for Best Song but lost to “Buttons and Bows”.',
      'Day’s Columbia single peaked at No. 2 in 1948; Bugs Bunny parodied the song in the 1951 cartoon Rabbit Every Monday.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/itsmagic.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/It%27s_Magic_(song)' },
      { label: '45worlds: Columbia 38188', url: 'https://mail.45worlds.com/78rpm/record/38188' },
      { label: 'UCSB DAHR: Victor 20-2862 (Tony Martin)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/438421' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 690. How Come You Do Me Like You Do ─────────────────────────────
  {
    id: 'how-come-you-do-me-like-you-do',
    rank: 690,
    title: 'How Come You Do Me Like You Do',
    year: 1924,
    music: ['Roy Bergere'],
    lyrics: ['Gene Austin'],
    origin: 'Vaudeville-duo song of 1924, a hit for Marion Harris that year.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/howcomeyoudomelikeyoudo.htm',
    firstRecording: {
      performer: 'Marion Harris (Brunswick, with Phil Ohman)',
      recorded: '1924-03-28',
      certainty: 'earliest-known',
      note: 'UCSB DAHR lists Brunswick matrix 12757-12759 (issued on Brunswick 2610) dated 1924-03-28, credited to Gene Austin and Roy Bergere. Viola McCoy’s Plaza version is dated May 1924. Not checked: whether Gene Austin himself recorded it earlier.',
    },
    facts: [
      'Gene Austin and Roy Bergere were a vaudeville comedy duo who wrote it in 1924; Austin’s big fame came later with “My Blue Heaven”.',
      'Marion Harris’s record made it a national hit in 1924.',
      'Betty Grable sang it in the 1955 film Three for the Show.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/howcomeyoudomelikeyoudo.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/How_Come_You_Do_Me_Like_You_Do%3F' },
      { label: 'UCSB DAHR: Brunswick matrix 12757-12759', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000218299' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 691. Doxy ─────────────────────────────
  {
    id: 'doxy',
    rank: 691,
    title: 'Doxy',
    year: 1954,
    music: ['Sonny Rollins'],
    lyrics: [],
    origin: 'Sonny Rollins composition built on the chord changes of “Ja-Da”; first recorded with Miles Davis.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/doxy.htm',
    firstRecording: {
      performer: 'Miles Davis with Sonny Rollins (Prestige)',
      recorded: '1954-06-29',
      certainty: 'earliest-known',
      note: 'Wikipedia’s Bags’ Groove article lists “Doxy” among the tracks recorded on 29 June 1954 (Davis, Rollins, Horace Silver, Percy Heath, Kenny Clarke), first issued on the 10-inch LP Miles Davis with Sonny Rollins. No source states that it was the tune’s first recording; I did not look for an earlier Rollins date.',
    },
    facts: [
      'The chord progression is borrowed from Bob Carleton’s 1918 song “Ja-Da”, making it a contrafact.',
      'Rollins has called the title a double entendre contrasting the sacred and the profane; a story about a bread spread served in a hotel is doubted by writers.',
      'Rollins named his own record label Doxy Records (2006) after the tune.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/doxy.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Doxy_(song)' },
      { label: 'Wikipedia: Bags’ Groove', url: 'https://en.wikipedia.org/wiki/Bags%27_Groove' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 692. Stuffy ─────────────────────────────
  {
    id: 'stuffy',
    rank: 692,
    title: 'Stuffy',
    year: 1945,
    music: ['Coleman Hawkins'],
    lyrics: [],
    origin: 'Instrumental by Coleman Hawkins, recorded for Capitol in Hollywood.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/stuffy.htm',
    firstRecording: {
      performer: 'Coleman Hawkins and His Orchestra (Capitol)',
      recorded: '1945-02',
      certainty: 'earliest-known',
      note: 'A library catalog record gives Hollywood, 23 February 1945; a reissue summary says the Capitol sessions were in February and March 1945, so only the month is used. Issued on Capitol 15254. Not checked: any earlier version; no Wikipedia page was found.',
    },
    facts: [
      'Hawkins recorded it with a Hollywood band in early 1945, with Howard McGhee and Sir Charles Thompson in the sessions’ lineup per a reissue listing.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/stuffy.htm' },
      { label: 'Library catalog record: Hawkins, Stuffy, Hollywood 1945', url: 'https://search.ub.tum.de/vufind/Record/DE-604.BV042771499' },
      { label: 'Jazz Music Archives: Coleman Hawkins 1945', url: 'https://www.jazzmusicarchives.com/album/coleman-hawkins/the-chronological-classics-coleman-hawkins-1945(compilation)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 693. Serenade in Blue ─────────────────────────────
  {
    id: 'serenade-in-blue',
    rank: 693,
    title: 'Serenade in Blue',
    year: 1942,
    music: ['Harry Warren'],
    lyrics: ['Mack Gordon'],
    origin: 'Introduced by Glenn Miller’s orchestra in the film Orchestra Wives (1942).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/serenadeinblue.htm',
    firstRecording: {
      performer: 'Glenn Miller and His Orchestra (Ray Eberle and the Modernaires)',
      recorded: '1942-05-20',
      certainty: 'earliest-known',
      note: 'Wikipedia gives Chicago, 20 May 1942, RCA Victor 27935-A; DAHR lists the matching Victor matrix PBS-072284 (date not seen). The film premiered in 1942; no source calls this the first recording.',
    },
    facts: [
      'Glenn Miller’s record reached No. 2 on the Billboard pop singles chart and ranked eleventh among the year’s best-sellers.',
      'On screen Lynn Bari appears to sing it, but Pat Friday supplied the voice.',
      'Charles Mingus, Stan Getz, Oscar Peterson and Dexter Gordon all recorded it in the 1950s-60s.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/serenadeinblue.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Serenade_in_Blue' },
      { label: 'UCSB DAHR: Victor matrix PBS-072284', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200054405' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 694. Dindi ─────────────────────────────
  {
    id: 'dindi',
    rank: 694,
    title: 'Dindi',
    year: 1965,
    music: ['Antonio Carlos Jobim'],
    lyrics: ['Aloysio de Oliveira (Portuguese)', 'Ray Gilbert (English)'],
    origin: 'Bossa nova written by Jobim for the Brazilian singer Sylvia Telles.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/dindi.htm',
    firstRecording: {
      performer: 'Sylvia Telles (Portuguese version)',
      recorded: '1959',
      certainty: 'earliest-known',
      note: 'Changed in review to earliest-known: Wikipedia says Telles was the first singer to record it in Portuguese, which is not an explicit first-recording claim; only the year (1959) is given. English-lyric versions by Jobim and Astrud Gilberto followed in 1965, the year JazzStandards.com gives, so the 1959 date predates it. No session date found.',
    },
    facts: [
      'Jobim wrote the piece especially for Sylvia Telles.',
      'The title refers to a Brazilian farm called Dirindi that Jobim and Vinicius de Moraes visited, according to Helena Jobim’s book.',
      'Jobim and Astrud Gilberto both recorded English-lyric versions in 1965.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/dindi.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Dindi' },
      { label: 'Wikipedia: Francis Albert Sinatra & Antonio Carlos Jobim', url: 'https://en.wikipedia.org/wiki/Francis_Albert_Sinatra_%26_Antonio_Carlos_Jobim' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 695. Day by Day ─────────────────────────────
  {
    id: 'day-by-day',
    rank: 695,
    title: 'Day by Day',
    year: 1945,
    music: ['Axel Stordahl', 'Paul Weston'],
    lyrics: ['Sammy Cahn'],
    origin: 'Ballad by Stordahl, Weston and Cahn, a Frank Sinatra Columbia record.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/daybyday.htm',
    firstRecording: {
      performer: 'Frank Sinatra (Columbia, Axel Stordahl)',
      recorded: '1945-08-22',
      certainty: 'earliest-known',
      note: 'A Wikipedia-derived page and a Columbia box-set listing give 22 August 1945, released January 1946. The Wikipedia text itself says only “1946” for Sinatra. A live radio performance on 1945-12-12 also exists. Not checked: other 1945 studio versions.',
    },
    facts: [
      'Sinatra’s Columbia record was made in August 1945 and issued in January 1946.',
      'Wikipedia describes it as a 1944 song, a year earlier than JazzStandards.com’s 1945.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/daybyday.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Day_by_Day_(1945_song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 696. Tuxedo Junction ─────────────────────────────
  {
    id: 'tuxedo-junction',
    rank: 696,
    title: 'Tuxedo Junction',
    year: 1940,
    music: ['Erskine Hawkins', 'William Johnson', 'Julian Dash'],
    lyrics: ['Buddy Feyne'],
    origin: 'Instrumental hit for Erskine Hawkins’s orchestra, named for a streetcar crossing in Birmingham, Alabama; lyrics added by Buddy Feyne.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/tuxedojunction.htm',
    firstRecording: {
      performer: 'Erskine Hawkins and His Orchestra (Bluebird)',
      recorded: '1939-07-18',
      certainty: 'earliest-known',
      note: 'UCSB DAHR lists Victor matrix BS-038421 dated 1939-07-18, New York, issued as Bluebird B-10409 (released 1939-09-11). Wikipedia says RCA released it in 1939. No source calls it the first recording, and JazzStandards.com lists the year as 1940.',
    },
    facts: [
      'It was written as an instrumental; Buddy Feyne added lyrics after asking Hawkins about the title.',
      '“Tuxedo Junction” was a streetcar crossing in Ensley, a suburb of Birmingham, Alabama.',
      'Glenn Miller’s version, recorded on 5 February 1940, reached No. 1 and sold 115,000 copies in its first week.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/tuxedojunction.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Tuxedo_Junction' },
      { label: 'UCSB DAHR: Victor matrix BS-038421', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200038284' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 697. Please Be Kind ─────────────────────────────
  {
    id: 'please-be-kind',
    rank: 697,
    title: 'Please Be Kind',
    year: 1938,
    music: ['Saul Chaplin'],
    lyrics: ['Sammy Cahn'],
    origin: 'Popular song of 1938 by Saul Chaplin and Sammy Cahn.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/pleasebekind.htm',
    firstRecording: {
      performer: 'Mildred Bailey (Brunswick)',
      recorded: '1938-02-10',
      certainty: 'earliest-known',
      note: 'Wikipedia lists Mildred Bailey’s Brunswick 8088, recorded 1938-02-10, as the earliest dated recording; it does not call it the first. Maxine Sullivan followed on 1938-03-01.',
    },
    facts: [
      'Bailey, Maxine Sullivan and Benny Goodman (vocal Martha Tilton) all recorded it within weeks in 1938.',
      'Django Reinhardt and the Quintet of the Hot Club of France recorded it in London on 1 September 1938.',
      'Ella Fitzgerald included it on Songs in a Mellow Mood (1954), and Ann-Margret on her 1961 debut album.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/pleasebekind.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Please_Be_Kind' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 698. The Look of Love ─────────────────────────────
  {
    id: 'the-look-of-love',
    rank: 698,
    title: 'The Look of Love',
    year: 1967,
    music: ['Burt Bacharach'],
    lyrics: ['Hal David'],
    origin: 'Written for the film Casino Royale (1967), sung by Dusty Springfield.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/thelookoflove.htm',
    firstRecording: {
      performer: 'Dusty Springfield (Casino Royale soundtrack)',
      recorded: '1967-01',
      certainty: 'earliest-known',
      note: 'Wikipedia’s song article gives a 29 January 1967 recording at Philips Studios, London, and the album article says January 1967, so only the month is used. A search result claims Stan Getz recorded an instrumental in December 1966; I could not verify this.',
    },
    facts: [
      'It was composed by Bacharach and Hal David for the spoof James Bond film Casino Royale (1967), sung on screen by Dusty Springfield.',
      'Springfield re-recorded it the same year for her album The Look of Love on Philips.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/thelookoflove.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/The_Look_of_Love_(1967_song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 699. Moose the Mooche ─────────────────────────────
  {
    id: 'moose-the-mooche',
    rank: 699,
    title: 'Moose the Mooche',
    year: 1946,
    music: ['Charlie Parker'],
    lyrics: [],
    origin: 'Charlie Parker bebop line on “I Got Rhythm” changes, recorded at his first Dial session in Los Angeles.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/moosethemooche.htm',
    firstRecording: {
      performer: 'Charlie Parker’s Septet (Dial)',
      recorded: '1946-03-28',
      certainty: 'earliest-known',
      note: 'Wikipedia gives 28 March 1946, Los Angeles, for Dial Records. Not checked: whether any source calls it explicitly the first, or an earlier broadcast.',
    },
    facts: [
      'It is a 32-bar AABA bebop line in B-flat built on the changes of “I Got Rhythm”.',
      'Some historians say the title refers to Emry “Moose the Mooche” Byrd, a drug dealer who supplied Parker for years.',
      'It is usually played fast; Wikipedia gives a quarter-note tempo of about 224.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/moosethemooche.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Moose_the_Mooche' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 700. Allen’s Alley ─────────────────────────────
  {
    id: 'allens-alley',
    rank: 700,
    title: 'Allen’s Alley',
    year: 1949,
    music: ['Denzil Best'],
    lyrics: [],
    origin: 'Denzil Best’s own title was “Wee”; the tune became known as “Allen’s Alley” after Coleman Hawkins’s 1946 record.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/allensalley.htm',
    firstRecording: {
      performer: 'Coleman Hawkins’s 52nd Street All Stars (RCA Victor)',
      recorded: '1946-02',
      certainty: 'earliest-known',
      note: 'A discography listing gives 27 February 1946 and a JazzWax piece also says February 1946, so only the month is used. The session, arranged by Leonard Feather, was credited “Allen’s Alley”, though Best titled it “Wee”. The 1946 date predates JazzStandards.com’s 1949 year (probably the year of another recording or publication). Not checked: any earlier Best recording.',
    },
    facts: [
      'Best’s own title was “Wee”; the Hawkins session was issued as “Allen’s Alley”.',
      'According to JazzWax, Leonard Feather arranged the RCA Victor session after the tune circulated among musicians on 52nd Street.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/allensalley.htm' },
      { label: 'All About Jazz: How “Wee” became “Allen’s Alley”', url: 'https://www.allaboutjazz.com/news/how-wee-became-allens-alley' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

];
