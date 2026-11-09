// Swingster catalog, tunes #901–#920 of https://www.jazzstandards.com/compositions/index.htm (LIGHT tier)
//
// How this data was put together:
// - JazzStandards.com has only a stub page for each of these tunes (credits and audio samples). Song background
//   ("facts") is paraphrased from Wikipedia, with DAHR and other pages noted per song.
// - First-recording dates are ORIGINAL session dates, never reissue dates; when a source gives only a month or
//   year, only that is stated. ClassicJazzStandards.com has no page for any of these tunes.
// - Spotify matching has not been done (the account's API access is banned), so every song's recordings list is
//   empty. The researched candidate versions are listed under "Pending Spotify match" in
//   research/first-recordings-901-920.md.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 901. Aunt Hagar’s Blues ─────────────────────────────
  {
    id: 'aunt-hagars-blues',
    rank: 901,
    title: 'Aunt Hagar’s Blues',
    year: 1920,
    music: ['W. C. Handy'],
    lyrics: ['J. Tim Brymn'],
    origin: 'Blues by W. C. Handy and J. Tim Brymn, also published as “Aunt Hagar’s Children” and “Aunt Hagar’s Children Blues”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/aunthagarsblues.htm',
    firstRecording: {
      performer: 'Tim Brymn’s Black Devil Four',
      recorded: '1921-04',
      certainty: 'earliest-known',
      note: 'Earliest dated recording found: OKeh matrix S-7856, listed by DAHR (seen only in a search snippet) as April 1921, New York; exact day not found. Wikipedia’s Alice Leslie Carter article calls her c. September 1921 recording the first vocal one, and a Brown and Terry Jazzola Boys side (OKeh S-70190) is also September 1921. No source calls any of them the first recording.',
    },
    facts: [
      'The song is a 1920 blues credited to W. C. Handy and J. Tim Brymn, and it is known under several titles, including “Aunt Hagar’s Children”.',
      'Critic Martin Williams judged Art Tatum’s 1949 Capitol recording so well paced and ornamented that it may be the masterpiece of Tatum’s recorded work.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/aunthagarsblues.htm' },
      { label: 'Wikipedia: Aunt Hagar’s Blues', url: 'https://en.wikipedia.org/wiki/Aunt_Hagar%27s_Blues' },
      { label: 'UCSB DAHR: OKeh 8054 (Aunt Hagar’s children blues)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/251987' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 902. I See Your Face Before Me ─────────────────────────────
  {
    id: 'i-see-your-face-before-me',
    rank: 902,
    title: 'I See Your Face Before Me',
    year: 1937,
    music: ['Arthur Schwartz'],
    lyrics: ['Howard Dietz'],
    origin: 'Broadway musical Between the Devil (1937); introduced by Evelyn Laye and Adele Dixon.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/iseeyourfacebeforeme.htm',
    firstRecording: {
      performer: 'Mildred Bailey',
      recorded: '1938-01-10',
      certainty: 'earliest-known',
      note: 'Wikipedia gives Mildred Bailey’s Vocalion recording (3931) as January 10, 1938. It gives no session dates for the Guy Lombardo and Casa Loma versions that charted after the show opened, so an earlier one is not ruled out. No source calls it the first recording.',
    },
    facts: [
      'Wikipedia: the song comes from the 1937 Broadway musical Between the Devil and was introduced there by Evelyn Laye and Adele Dixon.',
      'Nelson Riddle’s first-ever arrangement, written in 1938, was of this song; he later arranged it for Frank Sinatra’s In the Wee Small Hours (1955).',
      'Johnny Hartman’s 1980 version was used on the soundtrack of the film The Bridges of Madison County (1995).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/iseeyourfacebeforeme.htm' },
      { label: 'Wikipedia: I See Your Face Before Me', url: 'https://en.wikipedia.org/wiki/I_See_Your_Face_Before_Me' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 903. Equinox ─────────────────────────────
  {
    id: 'equinox',
    rank: 903,
    title: 'Equinox',
    year: 1960,
    music: ['John Coltrane'],
    lyrics: [],
    origin: 'Coltrane original, recorded for Atlantic in 1960 and first issued on Coltrane’s Sound (1964).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/equinox.htm',
    firstRecording: {
      performer: 'John Coltrane',
      recorded: '1960-10',
      certainty: 'earliest-known',
      note: 'Recorded at Atlantic Studios, New York, with McCoy Tyner, Steve Davis and Elvin Jones. Wikipedia gives the album dates as October 24 and 26, 1960; a track listing found by search puts Equinox on the 26th, but sources are not consistent, so only the month is stated. Coltrane had played it live before this session, but no earlier recording was found.',
    },
    facts: [
      'Coltrane’s wife Naima named the piece; Coltrane was born on the autumn equinox.',
      'It is a 12-bar minor blues with a 14-bar introduction, and was originally played in C-sharp minor, though players usually take it in C minor.',
      'The studio take stayed in the Atlantic vaults until Coltrane’s Sound appeared in June 1964; unlike Naima it never became a regular part of his repertoire.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/equinox.htm' },
      { label: 'Wikipedia: Equinox (composition)', url: 'https://en.wikipedia.org/wiki/Equinox_(composition)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 904. I’ve Got My Love to Keep Me Warm ─────────────────────────────
  {
    id: 'ive-got-my-love-to-keep-me-warm',
    rank: 904,
    title: 'I’ve Got My Love to Keep Me Warm',
    year: 1937,
    music: ['Irving Berlin'],
    lyrics: ['Irving Berlin'],
    origin: 'Film On the Avenue (1937), sung by Dick Powell and Alice Faye.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/ivegotmylovetokeepmewarm.htm',
    firstRecording: {
      performer: 'Ray Noble and His Orchestra (Howard Barrie, vocal)',
      recorded: '1937-01-05',
      certainty: 'earliest-known',
      note: 'Date from Wikipedia’s list of recordings (Noble January 5, Red Norvo with Mildred Bailey January 8, Billie Holiday January 12, 1937). Wikipedia does not call it the first recording.',
    },
    facts: [
      'It is a winter song rather than a Christmas song, since the lyric never mentions the holiday, yet it is part of the standard U.S. holiday repertoire.',
      'Les Brown’s instrumental, arranged by Skip Martin, was recorded in 1946 and became a million-seller, reaching the Billboard top ten in 1949.',
      'Brown reportedly recorded it only because Columbia asked him to, since he had already made it three years earlier.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/ivegotmylovetokeepmewarm.htm' },
      { label: 'Wikipedia: I’ve Got My Love to Keep Me Warm', url: 'https://en.wikipedia.org/wiki/I%27ve_Got_My_Love_to_Keep_Me_Warm' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 905. I Want to Talk About You ─────────────────────────────
  {
    id: 'i-want-to-talk-about-you',
    rank: 905,
    title: 'I Want to Talk About You',
    year: 1946,
    music: ['Billy Eckstine'],
    lyrics: ['Billy Eckstine'],
    origin: 'Written by Billy Eckstine; recorded by his big band in 1944.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/iwanttotalkaboutyou.htm',
    firstRecording: {
      performer: 'Billy Eckstine and His Orchestra',
      recorded: '1944-12-05',
      certainty: 'earliest-known',
      note: 'Dot Time Records and WRTI (found via search) give December 5, 1944, with an arrangement by Tadd Dameron; released in 1945; JazzStandards.com dates the tune 1946, later than the recording. Neither source page was opened in full and no source in hand says outright that it was the first recording.',
    },
    facts: [
      'Eckstine’s band recorded it on December 5, 1944, in an arrangement by Tadd Dameron, and the record came out in 1945.',
      'John Coltrane made it a showpiece ballad in the 1960s; a Birdland performance with McCoy Tyner, Jimmy Garrison and Elvin Jones is dated October 8, 1963 by MusicFactsDB (unverified).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/iwanttotalkaboutyou.htm' },
      { label: 'Wikipedia: I Want to Talk About You', url: 'https://en.wikipedia.org/wiki/I_Want_to_Talk_About_You' },
      { label: 'Dot Time Records: Catherine Russell, I Want To Talk About You', url: 'https://www.dottimerecords.com/dot-time-news/catherine-russell-i-want-to-talk-about-you/' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 906. The Continental ─────────────────────────────
  {
    id: 'the-continental',
    rank: 906,
    title: 'The Continental',
    year: 1934,
    music: ['Con Conrad'],
    lyrics: ['Herb Magidson'],
    origin: 'Film The Gay Divorcee (1934), introduced by Ginger Rogers and Fred Astaire; won the first Academy Award for Best Original Song.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/thecontinental.htm',
    firstRecording: {
      performer: 'Leo Reisman and His Orchestra',
      recorded: '1934-09',
      certainty: 'earliest-known',
      note: 'A 45worlds listing for Brunswick 6973 gives September 7, 1934 (community-submitted; day not confirmed). A Victor session by Angelo Ferdinando’s Hotel Great Northern Orchestra is dated 1934-09-10 (UCSB matrix BS-84248). The Lud Gluskin and Jolly Coburn hit versions have no dates found. No source calls any the first recording.',
    },
    facts: [
      'It was the first song to win the Academy Award for Best Original Song.',
      'The number is a dance as well as a song; in the 1934 film The Gay Divorcee it was introduced by Ginger Rogers and Fred Astaire.',
      'Hit records by Lud Gluskin, Jolly Coburn and Leo Reisman appeared around the film’s 1934 release.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/thecontinental.htm' },
      { label: 'Wikipedia: The Continental (song)', url: 'https://en.wikipedia.org/wiki/The_Continental_(song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 907. Moonlight Becomes You ─────────────────────────────
  {
    id: 'moonlight-becomes-you',
    rank: 907,
    title: 'Moonlight Becomes You',
    year: 1942,
    music: ['Jimmy Van Heusen'],
    lyrics: ['Johnny Burke'],
    origin: 'Paramount film Road to Morocco (1942).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/moonlightbecomesyou.htm',
    firstRecording: {
      performer: 'Bing Crosby',
      recorded: '1942-06-12',
      certainty: 'earliest-known',
      note: 'Wikipedia dates Crosby’s Decca session (arranged by Vic Schoen, Los Angeles) to June 12, 1942 and calls it the best known; it does not say it was the first. Harry James’ Columbia take is dated 1942-07-15 by DAHR.',
    },
    facts: [
      'Written for the Bing Crosby and Bob Hope film Road to Morocco (1942) and published on October 2, 1942.',
      'Crosby’s record, arranged by Paramount staff arranger Vic Schoen, was a hit in 1942; Glenn Miller and Harry James also charted with it that year.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/moonlightbecomesyou.htm' },
      { label: 'Wikipedia: Moonlight Becomes You (song)', url: 'https://en.wikipedia.org/wiki/Moonlight_Becomes_You_(song)' },
      { label: 'UCSB DAHR: Columbia matrix HCO852 (Harry James)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000617665' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 908. Wait Till You See Her ─────────────────────────────
  {
    id: 'wait-till-you-see-her',
    rank: 908,
    title: 'Wait Till You See Her',
    year: 1942,
    music: ['Richard Rodgers'],
    lyrics: ['Lorenz Hart'],
    origin: 'Broadway musical By Jupiter (1942), introduced by Ronald Graham.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/waittillyouseeher.htm',
    firstRecording: {
      performer: 'Sammy Davis Jr. (Morty Stevens, leader)',
      recorded: '1955-07-29',
      certainty: 'earliest-known',
      note: 'Sweep: Decca matrix L 8596, Los Angeles (DAHR), from the sessions for Just for Lovers. It was issued later, on a Decca EP or at the latest on the LP Forget-Me-Nots for First Nighters (DL 74381, 1963); sources disagree on the first issue. This is earlier than Frank Sinatra’s Capitol session of 1956-04-04. No 1940s recording was found.',
    },
    facts: [
      'The song was introduced in the Rodgers and Hart musical By Jupiter (1942) by Ronald Graham.',
      'It is sometimes titled “Wait Till You See Him” when sung by a man.',
      'Frank Sinatra’s April 4, 1956 recording was left off the original Close to You album and appeared only on its CD reissue.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/waittillyouseeher.htm' },
      { label: 'Wikipedia: Wait till You See Her', url: 'https://en.wikipedia.org/wiki/Wait_till_You_See_Her' },
      { label: 'UCSB DAHR: Decca matrix L 8596', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000275019' },
      { label: 'sammydavisjr.info: Forget-Me-Nots for First Nighters', url: 'https://sammydavisjr.info/music/releases/original-albums/forget-me-nots-for-first-nighters/' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 909. At Long Last Love ─────────────────────────────
  {
    id: 'at-long-last-love',
    rank: 909,
    title: 'At Long Last Love',
    year: 1937,
    music: ['Cole Porter'],
    lyrics: ['Cole Porter'],
    origin: 'Broadway musical You Never Know (1938), introduced by Clifton Webb.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/atlonglastlove.htm',
    firstRecording: {
      performer: 'Larry Clinton and His Orchestra (Bea Wain, vocal)',
      recorded: '1938-08',
      certainty: 'earliest-known',
      note: 'DAHR (via search snippet) lists Victor matrix BS-024427 as 8/15/1938; a Casa Loma/Decca listing carries the same day in Los Angeles, so only the month is stated. Kay Kyser’s Brunswick side is undated. No source calls any the first recording.',
    },
    facts: [
      'Porter wrote the song for the 1938 musical You Never Know, where Clifton Webb introduced it; the show ran only 78 performances at the Winter Garden.',
      'Several dance-band recordings, including Larry Clinton with Bea Wain and Kay Kyser, were issued in 1938.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/atlonglastlove.htm' },
      { label: 'Wikipedia: You Never Know (musical)', url: 'https://en.wikipedia.org/wiki/You_Never_Know_(musical)' },
      { label: 'UCSB DAHR: Victor matrix BS-024427 (Larry Clinton)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200032857' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 910. Dream Dancing ─────────────────────────────
  {
    id: 'dream-dancing',
    rank: 910,
    title: 'Dream Dancing',
    year: 1941,
    music: ['Cole Porter'],
    lyrics: ['Cole Porter'],
    origin: 'Film You’ll Never Get Rich (1941); Fred Astaire.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/dreamdancing.htm',
    firstRecording: {
      performer: 'Fred Astaire with the Delta Rhythm Boys (Harry Sosnik, conductor)',
      recorded: '1941-09-10',
      certainty: 'earliest-known',
      note: 'Decca 18188, New York; date from a library catalog citing Ruppli’s Decca discography (found via search). In the film the song was first heard as an instrumental. A 1941 Tony Pastor version exists but its date was not found.',
    },
    facts: [
      'Fred Astaire’s 1941 Decca record with the Delta Rhythm Boys is described as the first recording with vocals, since the song was introduced as an instrumental in the film.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/dreamdancing.htm' },
      { label: 'Wikipedia: Dream Dancing (Cole Porter song)', url: 'https://en.wikipedia.org/wiki/Dream_Dancing_(Cole_Porter_song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 911. Brazil ─────────────────────────────
  {
    id: 'brazil',
    rank: 911,
    title: 'Brazil',
    year: 1941,
    music: ['Ary Barroso'],
    lyrics: ['Bob Russell'],
    origin: 'Brazilian samba “Aquarela do Brasil” (1939) by Ary Barroso; English lyric by Bob Russell for the 1940s American market.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/brazil.htm',
    firstRecording: {
      performer: 'Francisco Alves (Radamés Gnattali, arranger)',
      recorded: '1939',
      certainty: 'earliest-known',
      note: 'Original Portuguese-language recording for Odeon (11768), released August 1939 per Wikipedia; session date not found. JazzStandards.com dates the tune 1941 (the English-lyric era), but the samba is from 1939. Recorded as “Aquarela do Brasil”; the English lyric version by Jimmy Dorsey is July 14, 1942.',
    },
    facts: [
      'Ary Barroso wrote the samba in early 1939 during a rainy night; the title means a watercolour of Brazil.',
      'Censors wanted to cut a line calling Brazil the land of samba and pandeiro, but Barroso persuaded them to keep it.',
      'It became famous abroad after Disney’s film Saludos Amigos (1942) featured it; Jimmy Dorsey’s English-lyric version was recorded July 14, 1942.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/brazil.htm' },
      { label: 'Wikipedia: Brazil (1939 song)', url: 'https://en.wikipedia.org/wiki/Brazil_(1939_song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 912. This Year’s Kisses ─────────────────────────────
  {
    id: 'this-years-kisses',
    rank: 912,
    title: 'This Year’s Kisses',
    year: 1937,
    music: ['Irving Berlin'],
    lyrics: ['Irving Berlin'],
    origin: 'Film On the Avenue (1937), introduced by Alice Faye.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/thisyearskisses.htm',
    firstRecording: {
      performer: 'Shep Fields and His Rippling Rhythm Orchestra',
      recorded: '1936-12-28',
      certainty: 'earliest-known',
      note: 'Wikipedia: Bluebird 6757. Benny Goodman’s version with Margaret McCrae followed on December 30, 1936. No source calls Fields the first.',
    },
    facts: [
      'Billie Holiday’s January 1937 record with Teddy Wilson was the session that first paired her with Lester Young.',
      'Critic Gary Giddins said that session inaugurated the uncanny bond between Holiday and Young.',
      'Lester Young revisited the tune in 1956 with Teddy Wilson, Freddie Green and Jo Jones, who were on the 1937 date.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/thisyearskisses.htm' },
      { label: 'Wikipedia: This Year’s Kisses', url: 'https://en.wikipedia.org/wiki/This_Year%27s_Kisses' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 913. There Are Such Things ─────────────────────────────
  {
    id: 'there-are-such-things',
    rank: 913,
    title: 'There Are Such Things',
    year: 1942,
    music: ['Abel Baer', 'George W. Meyer'],
    lyrics: ['Stanley Adams'],
    origin: 'Popular song of 1942; first hit was Tommy Dorsey with Frank Sinatra and the Pied Pipers.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/therearesuchthings.htm',
    firstRecording: {
      performer: 'Tommy Dorsey and His Orchestra (Frank Sinatra and the Pied Pipers)',
      recorded: '1942-07-01',
      certainty: 'earliest-known',
      note: 'DAHR Victor matrix BS-075400, 1942-07-01, New York, Victor 27974. Wikipedia calls it the first version, but gives no date; so no source I read explicitly states it was the first recording, and an earlier one was not ruled out.',
    },
    facts: [
      'The Dorsey and Sinatra record reached No. 1 on the best-selling records chart in 1942.',
      'It was among the Pied Pipers’ last recordings with Dorsey for RCA.',
      'Sinatra re-recorded it for I Remember Tommy (1961).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/therearesuchthings.htm' },
      { label: 'Wikipedia: There Are Such Things', url: 'https://en.wikipedia.org/wiki/There_Are_Such_Things' },
      { label: 'UCSB DAHR: Victor matrix BS-075400', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200055659' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 914. Chattanooga Choo Choo ─────────────────────────────
  {
    id: 'chattanooga-choo-choo',
    rank: 914,
    title: 'Chattanooga Choo Choo',
    year: 1941,
    music: ['Harry Warren'],
    lyrics: ['Mack Gordon'],
    origin: '20th Century Fox film Sun Valley Serenade (1941).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/chattanoogachoochoo.htm',
    firstRecording: {
      performer: 'Glenn Miller and His Orchestra (Tex Beneke, Paula Kelly and the Modernaires)',
      recorded: '1941-05-07',
      certainty: 'earliest-known',
      note: 'Wikipedia: recorded May 7, 1941 in Hollywood for Bluebird, released July 25, 1941. Wikipedia does not say whether this predates the film’s soundtrack.',
    },
    facts: [
      'Written for Sun Valley Serenade, it was allegedly conceived while the writers rode Southern Railway’s Birmingham Special.',
      'The Miller record was No. 1 for nine weeks and became the first certified gold record in February 1942.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/chattanoogachoochoo.htm' },
      { label: 'Wikipedia: Chattanooga Choo Choo', url: 'https://en.wikipedia.org/wiki/Chattanooga_Choo_Choo' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 915. (Please) Do It Again ─────────────────────────────
  {
    id: 'please-do-it-again',
    rank: 915,
    title: '(Please) Do It Again',
    year: 1922,
    music: ['George Gershwin'],
    lyrics: ['B. G. DeSylva'],
    origin: 'Written for the 1922 Broadway musical The French Doll (opened February 20, 1922, Lyceum Theatre), also known as “Do It Again”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/doitagain.htm',
    firstRecording: {
      performer: 'Paul Whiteman and His Orchestra',
      recorded: '1922-03-28',
      certainty: 'earliest-known',
      note: 'DAHR Victor matrix B-26247 (work title The French Doll), session 3/28/1922, released June 1922, conducted by Nathaniel Shilkret per DAHR. A 1922 Arthur Lange recording is listed by MusicBrainz but unconfirmed. No source calls it the first recording.',
    },
    facts: [
      'It first appeared in the 1922 show The French Doll, which opened on February 20 at the Lyceum Theatre.',
      'Paul Whiteman’s instrumental record was a success in 1922.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/doitagain.htm' },
      { label: 'Wikipedia: Do It Again (Gershwin and DeSylva song)', url: 'https://en.wikipedia.org/wiki/Do_It_Again_(George_Gershwin_and_Buddy_DeSylva_song)' },
      { label: 'UCSB DAHR: Victor matrix B-26247', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800000142' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 916. Tonight ─────────────────────────────
  {
    id: 'tonight',
    rank: 916,
    title: 'Tonight',
    year: 1957,
    music: ['Leonard Bernstein'],
    lyrics: ['Stephen Sondheim'],
    origin: 'Broadway musical West Side Story (1957); balcony scene sung by Tony and Maria.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/tonight.htm',
    firstRecording: {
      performer: 'Original Broadway Cast of West Side Story (Larry Kert and Carol Lawrence)',
      recorded: '1957-09-29',
      certainty: 'earliest-known',
      note: 'Columbia, 30th Street Studio, New York, three days after the show opened; track 6 “Tonight” credits Kert and Lawrence. Wikipedia does not call it the first recording of the song.',
    },
    facts: [
      '“Tonight” replaced “One Hand, One Heart” in the balcony scene, because writer Arthur Laurents felt that song was too pristine for it.',
      'Ferrante and Teicher’s instrumental was the first version to reach a Billboard chart, in October 1961.',
      'The 1961 film version, sung by Marni Nixon and Jimmy Bryant, ranks 59th on AFI’s 100 Years...100 Songs.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/tonight.htm' },
      { label: 'Wikipedia: Tonight (West Side Story song)', url: 'https://en.wikipedia.org/wiki/Tonight_(West_Side_Story_song)' },
      { label: 'Wikipedia: West Side Story (Original Broadway Cast)', url: 'https://en.wikipedia.org/wiki/West_Side_Story_(Original_Broadway_Cast)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 917. Away in a Manger ─────────────────────────────
  {
    id: 'away-in-a-manger',
    rank: 917,
    title: 'Away in a Manger',
    year: 1887,
    music: ['James R. Murray'],
    lyrics: [],
    origin: 'Christmas carol; text of unknown authorship, first printed in the 1880s, with James R. Murray’s melody published in 1887.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/awayinamanger.htm',
    firstRecording: {
      performer: 'Trapp Family Choir (Franz Wasner, conductor)',
      recorded: '1940-02-21',
      certainty: 'earliest-known',
      note: 'Sweep: Victor matrix BS-047083, New York, sung in English and issued on Victor Red Seal 2118 with “Children’s Blessing” (DAHR). It is the earliest dated recording found, but DAHR searches were thin for this carol, so an earlier record could exist. Victor’s “The Holy Child” (Mary Lewis, 1926) has “Luther’s cradle hymn” as an alternate title but is Easthope Martin’s song, not this carol.',
    },
    facts: [
      'The text was long attributed to Martin Luther but is now thought to be wholly American; it first appeared in 1882 as “Luther’s Cradle Song”.',
      'Nearly 200 musical settings exist; James R. Murray’s 1887 tune is the common American one, while William J. Kirkpatrick’s 1895 “Cradle Song” is standard in Britain, Ireland and Canada.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/awayinamanger.htm' },
      { label: 'Wikipedia: Away in a Manger', url: 'https://en.wikipedia.org/wiki/Away_in_a_Manger' },
      { label: 'UCSB DAHR: Victor matrix BS-047083', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200042366' },
      { label: 'UCSB DAHR: Victor 2118', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/18697' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 918. All Alone ─────────────────────────────
  {
    id: 'all-alone',
    rank: 918,
    title: 'All Alone',
    year: 1924,
    music: ['Irving Berlin'],
    lyrics: ['Irving Berlin'],
    origin: 'Waltz ballad added to The Music Box Revue of 1924, sung by Grace Moore and Oscar Shaw.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/allalone.htm',
    firstRecording: {
      performer: 'Abe Lyman’s California Orchestra',
      recorded: '1924-09-10',
      certainty: 'earliest-known',
      note: 'Sweep: Brunswick matrices 13762–13765, New York, issued on Brunswick 2742 (DAHR). It is the earliest dated version found. Carl Fenton’s Brunswick followed on 1924-09-26, Al Jolson’s (with Ray Miller’s orchestra) on 1924-10-02, and Lewis James’ Victor on 1924-10-30.',
    },
    facts: [
      'Grace Moore and Oscar Shaw introduced it on Broadway, sitting at opposite ends of the stage and each singing into a telephone.',
      'Many successful records of it were made in 1925, including those by Al Jolson, John McCormack and Paul Whiteman.',
      'Thelonious Monk recorded it solo for Thelonious Himself (1957).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/allalone.htm' },
      { label: 'Wikipedia: All Alone (Irving Berlin song)', url: 'https://en.wikipedia.org/wiki/All_Alone_(Irving_Berlin_song)' },
      { label: 'UCSB DAHR: Brunswick matrix 13762-13765', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000218742' },
      { label: 'UCSB DAHR: Brunswick matrix 13864-13867 (Al Jolson)', url: 'https://adp.library.ucsb.edu/index.php/matrix/detail/2000218788/13864-13867-All_alone' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 919. You Are My Sunshine ─────────────────────────────
  {
    id: 'you-are-my-sunshine',
    rank: 919,
    title: 'You Are My Sunshine',
    year: 1940,
    music: ['Jimmie Davis', 'Charles Mitchell'],
    lyrics: ['Jimmie Davis', 'Charles Mitchell'],
    origin: 'Country song copyrighted in 1940 by Jimmie Davis and Charles Mitchell; authorship disputed.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/youaremysunshine.htm',
    firstRecording: {
      performer: 'Pine Ridge Boys (Marv Taylor and Doug Spivey)',
      recorded: '1939-08-22',
      certainty: 'earliest-known',
      note: 'Wikipedia: Bluebird, Atlanta, released October 6, 1939. Davis and Mitchell’s own Decca record followed on February 5, 1940. Wikipedia does not call the Pine Ridge Boys’ record the first, but it is the earliest dated one.',
    },
    facts: [
      'Authorship is disputed: Paul Rice and the family of Oliver Hood each claim to have written it, and Davis and Mitchell copyrighted it in 1940.',
      'Louisiana made it a state song in 1977, in honour of Davis, who was governor.',
      'The Library of Congress added it to the National Recording Registry in 2013.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/youaremysunshine.htm' },
      { label: 'Wikipedia: You Are My Sunshine', url: 'https://en.wikipedia.org/wiki/You_Are_My_Sunshine' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 920. I Can’t Stop Loving You ─────────────────────────────
  {
    id: 'i-cant-stop-loving-you',
    rank: 920,
    title: 'I Can’t Stop Loving You',
    year: 1958,
    music: ['Don Gibson'],
    lyrics: ['Don Gibson'],
    origin: 'Country song written by Don Gibson in 1957; recorded as “I Can’t Stop Lovin’ You”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/icantstoplovingyou.htm',
    firstRecording: {
      performer: 'Don Gibson',
      recorded: '1957-12-03',
      certainty: 'earliest-known',
      note: 'Wikipedia: RCA Studio B, Nashville, produced by Chet Atkins; issued as the B-side of “Oh Lonesome Me”. Wikipedia does not label it the first recording, but no earlier one appears in its text.',
    },
    facts: [
      'Gibson wrote it on June 7, 1957, in Knoxville, alongside “Oh Lonesome Me”.',
      'More than 700 artists had recorded it by Gibson’s death in 2003.',
      'Ray Charles’ 1962 version topped the Billboard Hot 100 for five weeks; Count Basie’s 1963 Quincy Jones arrangement won a 1964 Grammy.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/icantstoplovingyou.htm' },
      { label: 'Wikipedia: I Can’t Stop Loving You', url: 'https://en.wikipedia.org/wiki/I_Can%27t_Stop_Loving_You' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

];
