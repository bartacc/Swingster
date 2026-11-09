// Swingster catalog, tunes #381–#400 of https://www.jazzstandards.com/compositions/index.htm (LIGHT tier)
//
// How this data was put together:
// - Credits come from each tune's JazzStandards.com stub page; facts are paraphrased from Wikipedia, UCSB DAHR and
//   other pages listed in each song's sources (none of these tunes has a ClassicJazzStandards.com page).
// - Recording dates are ORIGINAL session dates where found; firstRecording is the earliest dated recording found.
// - Spotify access is banned for this account, so every song's recordings list is empty. Candidate versions are
//   listed under "Pending Spotify match" in research/first-recordings-381-400.md.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 381. Soon ─────────────────────────────
  {
    id: 'soon',
    rank: 381,
    title: 'Soon',
    year: 1929,
    music: ['George Gershwin'],
    lyrics: ['Ira Gershwin'],
    origin: 'Introduced by Margaret Schilling and Jerry Goff in the 1930 revision of the Gershwins’ Broadway musical Strike Up the Band (the 1927 original had flopped in Philadelphia).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/soon.htm',
    firstRecording: {
      performer: 'Red Nichols Strike Up the Band Orchestra',
      recorded: '1930-01-17',
      certainty: 'earliest-known',
      note: 'Brunswick matrix E31884-E31885 per UCSB DAHR, New York. One source also lists a Victor Arden-Phil Ohman recording from January 31, 1930, so this looks earliest, but no source calls it the first recording.',
    },
    facts: [
      'Soon was added for the 1930 rewrite of Strike Up the Band, a satirical musical that had closed out of town in 1927 before being reworked.',
      'The tune is copyrighted 1929 and entered the US public domain in January 2025, according to Wikipedia.',
      'Jazz players picked it up as a ballad: Curtis Fuller recorded it on The Opener and Cannonball Adderley on Them Dirty Blues.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/soon.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Soon_(1927_song)' },
      { label: 'UCSB DAHR: Brunswick matrix E31884-E31885', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000231088' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 382. Corcovado (Quiet Nights of Quiet Stars) ─────────────────────────────
  {
    id: 'corcovado-quiet-nights-of-quiet-stars',
    rank: 382,
    title: 'Corcovado (Quiet Nights of Quiet Stars)',
    year: 1962,
    music: ['Antonio Carlos Jobim'],
    lyrics: ['Gene Lees'],
    origin: 'Bossa nova written by Antonio Carlos Jobim in 1960 (Portuguese title after the Corcovado mountain in Rio de Janeiro); English lyric by Gene Lees.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/corcovado.htm',
    firstRecording: {
      performer: 'João Gilberto',
      recorded: '1960',
      certainty: 'earliest-known',
      note: 'On the Odeon album O Amor, o Sorriso e a Flor (1960); Wikipedia also lists Sylvia Telles (Amor em Hi-Fi, 1960). Session dates not found, so which came first is unknown. The tune’s year (1962) is the date of the English lyric/standard-era dating on JazzStandards.com; the song itself dates from 1960. The English lyric version came later (Tony Bennett, 1963, with words by Buddy Kaye).',
    },
    facts: [
      'Jobim wrote the song in 1960; the title is the Portuguese name of the Rio mountain topped by the Christ the Redeemer statue.',
      'The best-known version is on Getz/Gilberto, recorded March 18-19, 1963, in New York with Stan Getz, João and Astrud Gilberto.',
      'Tony Bennett made the first popular English-language cover in 1963 with a Buddy Kaye lyric; Gene Lees’ lyric became the one used in later versions.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/corcovado.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Corcovado_(song)' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Getz/Gilberto' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 383. Hot House ─────────────────────────────
  {
    id: 'hot-house',
    rank: 383,
    title: 'Hot House',
    year: 1945,
    music: ['Tadd Dameron'],
    lyrics: [],
    origin: 'Bebop instrumental by Tadd Dameron, built on the chord changes of Cole Porter’s “What Is This Thing Called Love?”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/hothouse.htm',
    firstRecording: {
      performer: 'Dizzy Gillespie and His All Star Quintet (with Charlie Parker)',
      recorded: '1945-05-11',
      certainty: 'earliest-known',
      note: 'Guild session, New York, per a Parker session listing and a library catalogue record; not confirmed against a primary discography here. Wikipedia only says 1945.',
    },
    facts: [
      'Hot House is a contrafact: a new melody over the harmony of Cole Porter’s “What Is This Thing Called Love?”.',
      'Dizzy Gillespie and Charlie Parker’s quintet made it a bebop anthem.',
      'The live Jazz at Massey Hall album (May 1953) is its most frequently cited version.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/hothouse.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Hot_House_(composition)' },
      { label: 'Charlie Parker session listing (plosin.com)', url: 'https://plosin.com/milesAhead/BirdSessions.aspx?s=450511' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 384. Hallelujah ─────────────────────────────
  {
    id: 'hallelujah',
    rank: 384,
    title: 'Hallelujah',
    year: 1927,
    music: ['Vincent Youmans'],
    lyrics: ['Clifford Grey', 'Leo Robin'],
    origin: 'Song from Vincent Youmans’ 1927 Broadway musical Hit the Deck.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/hallelujah.htm',
    firstRecording: {
      performer: 'The Revelers',
      recorded: '1927-04-25',
      certainty: 'earliest-known',
      note: 'Victor matrix BVE-38489 (Victor 20609), New York, per UCSB DAHR; the earliest dated version found, but the search did not cover all of DAHR and no source calls it the first.',
    },
    facts: [
      'It was recorded in 1927 by several dance-era acts, among them The Revelers (Victor, April 25) and pianist Pauline Alpert (Victor, June 3).',
      'Later jazz players such as Bud Powell and Kenny Burrell (At the Five Spot Cafe) turned the show tune into a bop vehicle.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/hallelujah.htm' },
      { label: 'UCSB DAHR: Victor matrix BVE-38489', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800012749' },
      { label: 'UCSB DAHR: Victor matrix BVE-38858', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800013119' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Hit_the_Deck_(musical)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 385. Topsy ─────────────────────────────
  {
    id: 'topsy',
    rank: 385,
    title: 'Topsy',
    year: 1937,
    music: ['Edgar Battle', 'Eddie Durham'],
    lyrics: [],
    origin: 'Swing instrumental by Edgar Battle and Eddie Durham, introduced on record by Count Basie’s orchestra.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/topsy.htm',
    firstRecording: {
      performer: 'Count Basie and His Orchestra',
      recorded: '1937-08-09',
      certainty: 'earliest-known',
      note: 'Decca matrix 62514, New York, per UCSB DAHR. Wikipedia’s August 9, 1937 date matches the session date.',
    },
    facts: [
      'Benny Goodman’s version reached No. 14 on the pop charts in 1938.',
      'Drummer Cozy Cole’s 1958 two-part reworking, “Topsy II”, reached No. 3 on the Hot 100 and spent six weeks at No. 1 on the R&B chart.',
      'Eddie Durham, co-writer, also played on the Basie session.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/topsy.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Topsy_(instrumental)' },
      { label: 'UCSB DAHR: Decca matrix 62514', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000290627' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 386. I Wished on the Moon ─────────────────────────────
  {
    id: 'i-wished-on-the-moon',
    rank: 386,
    title: 'I Wished on the Moon',
    year: 1935,
    music: ['Ralph Rainger'],
    lyrics: ['Dorothy Parker'],
    origin: 'Film song from The Big Broadcast of 1936, sung by Bing Crosby; lyric by Dorothy Parker.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/iwishedonthemoon.htm',
    firstRecording: {
      performer: 'Little Jack Little',
      recorded: '1935-06-28',
      certainty: 'earliest-known',
      note: 'Columbia 3068 per Wikipedia (not checked against DAHR); no source says it was the first recording.',
    },
    facts: [
      'Several versions were cut within weeks in mid-1935: Little Jack Little (June 28), Ruth Etting (July 1), Teddy Wilson with Billie Holiday (July 2) and Ray Noble with Al Bowlly (July 20).',
      'Bing Crosby’s August 14, 1935 record with the Dorsey Brothers reached No. 2; he reportedly insisted on singing a single chorus.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/iwishedonthemoon.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/I_Wished_on_the_Moon' },
      { label: 'UCSB DAHR: Victor matrix BS-92750', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200020686' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 387. All or Nothing At All ─────────────────────────────
  {
    id: 'all-or-nothing-at-all',
    rank: 387,
    title: 'All or Nothing At All',
    year: 1940,
    music: ['Arthur Altman'],
    lyrics: ['Jack Lawrence'],
    origin: 'Pop song published June 20, 1939 by Leeds Music; the best-known first version is Frank Sinatra’s with the Harry James band.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/allornothingatall.htm',
    firstRecording: {
      performer: 'Harry James and His Orchestra (Frank Sinatra, vocal)',
      recorded: '1939-08-31',
      certainty: 'earliest-known',
      note: 'Columbia, New York, per Wikipedia. Another account says publisher Lou Levy also placed it with Freddy Martin and Jimmy Dorsey; their dates were not found, so this may not be the first.',
    },
    facts: [
      'Sinatra’s 1939 record sold poorly at first; Columbia reissued it in 1943 during the musicians’ strike and it became a hit.',
      'Sinatra often called it his first hit.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/allornothingatall.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/All_or_Nothing_at_All' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 388. Crazy He Calls Me ─────────────────────────────
  {
    id: 'crazy-he-calls-me',
    rank: 388,
    title: 'Crazy He Calls Me',
    year: 1949,
    music: ['Carl Sigman'],
    lyrics: ['Bob Russell'],
    origin: '1949 song by Carl Sigman and Bob Russell, published by Massey Music.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/crazyhecallsme.htm',
    firstRecording: {
      performer: 'Billie Holiday (with Gordon Jenkins and His Orchestra)',
      recorded: '1949-10-19',
      certainty: 'earliest-known',
      note: 'Decca matrix 75422 / Decca 24796 per UCSB DAHR and a search summary. No source read says explicitly that it was the first recording.',
    },
    facts: [
      'Billie Holiday’s Decca record with Gordon Jenkins is usually named first among recordings.',
      'Aretha Franklin recorded it on Soul ’69, and Linda Ronstadt on What’s New (1983).',
      'Gal Costa sang a Portuguese-language version, “Louca Me Chamam”, in 1977.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/crazyhecallsme.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Crazy_He_Calls_Me' },
      { label: 'UCSB DAHR: Decca matrix 75422', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000303639' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 389. Early Autumn ─────────────────────────────
  {
    id: 'early-autumn',
    rank: 389,
    title: 'Early Autumn',
    year: 1949,
    music: ['Ralph Burns', 'Woody Herman'],
    lyrics: ['Johnny Mercer'],
    origin: 'Grew out of the fourth part of Ralph Burns’ “Summer Sequence”, recorded by Woody Herman’s Second Herd; Mercer added words in 1952.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/earlyautumn.htm',
    firstRecording: {
      performer: 'Woody Herman and His Orchestra (Stan Getz solo)',
      recorded: '1948-12-30',
      certainty: 'earliest-known',
      note: 'Capitol session of 30 December 1948 per a jazz history source. Wikipedia instead dates the original to December 27, 1947, which other writers say is the shelved Columbia “Summer Sequence Part IV”; sources conflict.',
    },
    facts: [
      'Stan Getz’s short ballad solo on Herman’s record helped make his name.',
      'Johnny Mercer wrote the lyric in 1952 after Herman asked for one; Jo Stafford’s 1952 vocal reached No. 25.',
      'Wikipedia notes the song is a Grammy Hall of Fame recipient.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/earlyautumn.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Early_Autumn_(song)' },
      { label: 'All About Jazz: history of Early Autumn', url: 'https://www.allaboutjazz.com/news/history-of-early-autumn' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 390. From This Moment On ─────────────────────────────
  {
    id: 'from-this-moment-on',
    rank: 390,
    title: 'From This Moment On',
    year: 1950,
    music: ['Cole Porter'],
    lyrics: ['Cole Porter'],
    origin: 'Written for Cole Porter’s Out of This World (1950) but cut before Broadway; later used in the 1953 MGM film Kiss Me Kate.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/fromthismomenton.htm',
    firstRecording: {
      performer: 'Doris Day',
      recorded: '1950',
      certainty: 'earliest-known',
      note: 'Columbia single; one reissue listing dates it December 4, 1950 (provisional). Guy Lombardo recorded it in December 1950 too, so which came first is unclear.',
    },
    facts: [
      'Director George Abbott dropped it from Out of This World before the Broadway opening.',
      'It was revived for the 1953 film Kiss Me Kate, sung by Ann Miller, Tommy Rall, Bob Fosse and Bobby Van.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/fromthismomenton.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/From_This_Moment_On_(Cole_Porter_song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 391. Too Close for Comfort ─────────────────────────────
  {
    id: 'too-close-for-comfort',
    rank: 391,
    title: 'Too Close for Comfort',
    year: 1956,
    music: ['Jerry Bock'],
    lyrics: ['Larry Holofcener', 'George David Weiss'],
    origin: 'From the Broadway musical Mr. Wonderful (1956), starring Sammy Davis Jr.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/toocloseforcomfort.htm',
    firstRecording: {
      performer: 'Sammy Davis Jr.',
      recorded: '1956',
      certainty: 'earliest-known',
      note: 'Decca single released March 3, 1956, before the show opened; session date not found, so only the year is given.',
    },
    facts: [
      'Sammy Davis Jr. released it on Decca before Mr. Wonderful premiered.',
      'Eydie Gormé’s 1956 single reached No. 39; Ella Fitzgerald and Joe Williams also recorded it that year.',
      'Dianne Reeves sang it on the Grammy-winning Good Night, and Good Luck soundtrack (2005).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/toocloseforcomfort.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Too_Close_for_Comfort_(song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 392. The End of a Love Affair ─────────────────────────────
  {
    id: 'the-end-of-a-love-affair',
    rank: 392,
    title: 'The End of a Love Affair',
    year: 1950,
    music: ['Edward C. Redding'],
    lyrics: ['Edward C. Redding'],
    origin: 'Ballad written and published in 1950 by Edward C. Redding.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/theendofaloveaffair.htm',
    firstRecording: {
      performer: 'Margaret Whiting (Frank De Vol Orchestra)',
      recorded: '1951-05-10',
      certainty: 'earliest-known',
      note: 'Sweep: Capitol session #2166, Los Angeles, May 10, 1951 (margaretwhiting.com discography); issued as the B-side of “Everlasting”. musicfactsdb lists it as the earliest recording of the song, with Mabel Mercer next in 1953. No source calls it the first recording.',
    },
    facts: [
      'One account says Redding played the unpublished song for Mabel Mercer’s circle at Tony’s on 52nd Street, thinking it suited her style.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/theendofaloveaffair.htm' },
      { label: 'Blogging Tony Bennett: End of a Love Affair', url: 'https://discography.bloggingtonybennett.com/song/end-of-a-love-affair/' },
      { label: 'Margaret Whiting discography', url: 'https://margaretwhiting.com/discography.htm' },
      { label: 'musicfactsdb: The End of a Love Affair', url: 'https://musicfactsdb.com/Work/Recordings/7526091' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 393. You’re My Everything ─────────────────────────────
  {
    id: 'youre-my-everything',
    rank: 393,
    title: 'You’re My Everything',
    year: 1931,
    music: ['Harry Warren'],
    lyrics: ['Mort Dixon', 'Joe Young'],
    origin: 'From the 1931 Broadway revue The Laugh Parade, starring Ed Wynn (opened November 2, 1931); sung there by Jeanne Aubert and Lawrence Gray.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/youremyeverything.htm',
    firstRecording: {
      performer: 'Victor Arden-Phil Ohman Orchestra (Frank Luther, vocal)',
      recorded: '1931-09',
      certainty: 'earliest-known',
      note: 'Month from a collector site (Elsie Carlisle); not confirmed in DAHR. Abe Lyman followed in October 1931.',
    },
    facts: [
      'It was written for The Laugh Parade, which opened in New York on November 2, 1931.',
      'Hit versions in 1931-32 came from the Arden-Ohman Orchestra with Frank Luther, Russ Columbo and Ben Selvin.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/youremyeverything.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/You%27re_My_Everything_(1931_song)' },
      { label: 'Elsie Carlisle recordings site', url: 'https://www.elsiecarlisle.com/?p=2418' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 394. Bernie’s Tune ─────────────────────────────
  {
    id: 'bernies-tune',
    rank: 394,
    title: 'Bernie’s Tune',
    year: 1953,
    music: ['Bernie Miller'],
    lyrics: ['Jerry Leiber', 'Mike Stoller'],
    origin: 'Minor-key 32-bar jam tune by Washington, D.C. pianist Bernie Miller; popularized by the Gerry Mulligan Quartet.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/berniestune.htm',
    firstRecording: {
      performer: 'Brew Moore (with Paul Bley, piano)',
      recorded: '1950',
      certainty: 'earliest-known',
      note: 'Recorded for Canadian television in 1950 and later issued on The Kerouac Connection, per JazzStandards.com; the Mulligan Quartet’s better-known version is 1952-08-16. This predates the 1953 year because JazzStandards.com uses the copyright year, while recordings existed from at least 1950.',
    },
    facts: [
      'Mulligan’s quartet with Chet Baker recorded it in 1952 at Phil Turetsky’s Laurel Canyon bungalow; with “Lullaby of the Leaves” it launched Pacific Jazz.',
      'Mulligan said he never knew Bernie Miller and refused a credit for himself.',
      'In 1976 Mulligan wrote a new tune on the same changes, “Idol Gossip”.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/berniestune.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Bernie%27s_Tune' },
      { label: 'Wikipedia: Gerry Mulligan Quartet Volume 1', url: 'https://en.wikipedia.org/wiki/Gerry_Mulligan_Quartet_Volume_1' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 395. You’ve Changed ─────────────────────────────
  {
    id: 'youve-changed',
    rank: 395,
    title: 'You’ve Changed',
    year: 1942,
    music: ['Carl Fischer'],
    lyrics: ['Bill Carey'],
    origin: 'Ballad by pianist Carl Fischer and lyricist Bill Carey, first recorded by Harry James with Dick Haymes.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/youvechanged.htm',
    firstRecording: {
      performer: 'Harry James and His Orchestra (Dick Haymes, vocal)',
      recorded: '1941-10-24',
      certainty: 'earliest-known',
      note: 'Per Wikipedia, which says it was first recorded then (read via a search snippet); sheet music is dated 1942.',
    },
    facts: [
      'Carl Fischer was a pianist known for accompanying Billie Holiday and Harry James.',
      'Dexter Gordon and Lou Donaldson recorded it as a tenor and alto ballad.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/youvechanged.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/You%27ve_Changed_(1941_song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 396. The Masquerade Is Over ─────────────────────────────
  {
    id: 'the-masquerade-is-over',
    rank: 396,
    title: 'The Masquerade Is Over',
    year: 1938,
    music: ['Allie Wrubel'],
    lyrics: ['Herb Magidson'],
    origin: '1938 popular song by Allie Wrubel and Herb Magidson; listed on some records as “(I’m Afraid) The Masquerade Is Over”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/themasqueradeisover.htm',
    firstRecording: {
      performer: 'Larry Clinton and His Orchestra (Bea Wain, vocal)',
      recorded: '1939-01-20',
      certainty: 'earliest-known',
      note: 'Victor matrix BS-031812, New York, per UCSB DAHR. Jayne Dover with Van Alexander followed on 1939-01-23, Jimmy Dorsey on 1939-02-10. No 1938 recording found.',
    },
    facts: [
      'Jazz players recorded it long after the swing era, e.g. Gene Ammons, Lou Donaldson and Nancy Wilson with Cannonball Adderley.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/themasqueradeisover.htm' },
      { label: 'UCSB DAHR: Victor matrix BS-031812', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200035534' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 397. Dark Eyes ─────────────────────────────
  {
    id: 'dark-eyes',
    rank: 397,
    title: 'Dark Eyes',
    year: 1884,
    music: ['Florian Hermann'],
    lyrics: ['Yevhen Hrebinka'],
    origin: 'Russian romance “Ochi chyornye”: Hrebinka’s poem (1843) set to the melody of Florian Hermann’s piano piece “Valse hommage”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/darkeyes.htm',
    firstRecording: {
      performer: 'Serge A. Borowsky (orchestra conducted by Nathaniel Shilkret)',
      recorded: '1922-10-19',
      certainty: 'earliest-known',
      note: 'Sweep: Victor matrix B-26973 “Ochi chernyia”, recorded October 19, 1922 (DAHR), issued in July 1924 on Victor 77515. It is the earliest dated recording found in DAHR; the Russian Eagle Orchestra’s Victor B-28908 (November 5, 1923) and the Russkyj Chor Petrushki’s Columbia 89821 (March 1924) follow. Earlier Russian records (e.g. by Chaliapin) may exist but were not found dated. No source calls any of them the first.',
    },
    facts: [
      'The lyrics first appeared in Literaturnaya Gazeta on January 17, 1843; the melody comes from Hermann’s piano waltz “Valse hommage” (1879).',
      'Feodor Chaliapin’s rewritten version made it a typical gypsy-style romance.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/darkeyes.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Dark_Eyes_(Russian_song)' },
      { label: 'DAHR: Victor matrix B-26973 (Serge A. Borowsky)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800000903' },
      { label: 'DAHR: Victor 77515', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/49313' },
      { label: 'DAHR: Victor matrix B-28908 (Russian Eagle Orchestra)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800002964' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 398. A Flower Is a Lovesome Thing ─────────────────────────────
  {
    id: 'a-flower-is-a-lovesome-thing',
    rank: 398,
    title: 'A Flower Is a Lovesome Thing',
    year: 1944,
    music: ['Billy Strayhorn'],
    lyrics: [],
    origin: 'Billy Strayhorn instrumental written for the Ellington orchestra, built as an alto feature for Johnny Hodges.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/aflowerisalovesomething.htm',
    firstRecording: {
      performer: 'Johnny Hodges All-Stars',
      recorded: '1946',
      certainty: 'earliest-known',
      note: 'Capitol Transcriptions session per a jazz-writer account; exact date not found. The piece was in the Ellington book by February 1941, and JazzStandards.com dates it 1944.',
    },
    facts: [
      'It was in the Ellington band book by early 1941 but not recorded until 1946.',
      'Vince Guaraldi named a whole album after it.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/aflowerisalovesomething.htm' },
      { label: 'Daily Kos: Black Music Sunday, Billy Strayhorn', url: 'https://www.dailykos.com/stories/2024/5/5/2237386/-Black-Music-Sunday-A-jazzy-bouquet-for-May-starring-Billy-Strayhorn' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 399. The Surrey with the Fringe on Top ─────────────────────────────
  {
    id: 'the-surrey-with-the-fringe-on-top',
    rank: 399,
    title: 'The Surrey with the Fringe on Top',
    year: 1943,
    music: ['Richard Rodgers'],
    lyrics: ['Oscar Hammerstein II'],
    origin: 'From the Rodgers and Hammerstein musical Oklahoma! (1943).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/thesurreywiththefringeontop.htm',
    firstRecording: {
      performer: 'Alfred Drake (Oklahoma! original cast)',
      recorded: '1943-10-20',
      certainty: 'earliest-known',
      note: 'Decca matrix 71459 (Act 2, Scene 1), New York, per UCSB DAHR; cast-album track, no source calls it the first recording.',
    },
    facts: [
      'Wikipedia notes jazz pianist Ahmad Jamal recorded it in 1952.',
      'Wes Montgomery, McCoy Tyner and Joshua Redman have all recorded it.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/thesurreywiththefringeontop.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/The_Surrey_with_the_Fringe_on_Top' },
      { label: 'UCSB DAHR: Decca matrix 71459', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000299676' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 400. Watch What Happens ─────────────────────────────
  {
    id: 'watch-what-happens',
    rank: 400,
    title: 'Watch What Happens',
    year: 1964,
    music: ['Michel Legrand'],
    lyrics: ['Norman Gimbel', 'Jacques Demy'],
    origin: 'From Jacques Demy’s film The Umbrellas of Cherbourg (1964); French lyric by Demy, English lyric by Norman Gimbel.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/watchwhathappens.htm',
    firstRecording: {
      performer: 'Michel Legrand (film soundtrack; Georges Blaness sings Roland Cassard)',
      recorded: '1964',
      certainty: 'earliest-known',
      note: 'Sweep: the tune is “Récit de Cassard” in The Umbrellas of Cherbourg, sung in the film by Georges Blaness (Wikipedia). The soundtrack session date was not found; the film opened February 19, 1964 and Philips issued the soundtrack in 1964 (BnF), so the year shown is that release year, which is clearly before Tony Bennett’s 1965 recording. A Tony Bennett fan site says Bennett’s was the first recording apart from the soundtrack and the first in English.',
    },
    facts: [
      'A fan discography says Tony Bennett made the first English-language recording after the film soundtrack (1965, with Don Costa).',
      'Oscar Peterson and Vince Guaraldi are among the jazz pianists who recorded it.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/watchwhathappens.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/The_Umbrellas_of_Cherbourg' },
      { label: 'Blogging Tony Bennett: Watch What Happens', url: 'https://discography.bloggingtonybennett.com/?p=2285' },
      { label: 'Blogging Tony Bennett: Watch What Happens', url: 'https://bloggingtonybennett.com/?p=12303' },
      { label: 'BnF: Les Parapluies de Cherbourg (Philips, 1964)', url: 'https://catalogue.bnf.fr/ark:/12148/cb37974792q' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

];
