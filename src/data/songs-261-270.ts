// Swingster catalog, tunes #261–#270 of https://www.jazzstandards.com/compositions-2/
//
// How this data was put together:
// - Song background ("facts") is paraphrased from each tune's JazzStandards.com page.
// - Recording dates are ORIGINAL session dates, never reissue dates. ClassicJazzStandards.com has no pages for
//   these ten tunes, so dates come from Wikipedia song/album articles and the UCSB Discography of American
//   Historical Recordings (DAHR), as listed per song in research/first-recordings-261-270.md.
// - Spotify matching has not been done (the account's API access is banned), so every song's recordings list
//   is still empty. The researched candidate versions, with session dates, sources, likely Spotify albums and
//   expected track lengths, are listed under "Pending Spotify match" in that research file.

import type { Song } from '../catalog.ts';
import { wiki } from './helpers.ts';

export const songs: Song[] = [
  // ───────────────────────────── 261. That’s All ─────────────────────────────
  {
    id: 'thats-all',
    rank: 261,
    title: 'That’s All',
    year: 1952,
    music: ['Bob Haymes'],
    lyrics: ['Alan Brandt'],
    origin: 'Standalone popular song, written in 1952; introduced on record by Nat King Cole in 1953.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/thatsall.htm',
    firstRecording: {
      performer: 'Nat King Cole',
      recorded: '1953',
      certainty: 'earliest-known',
      note: 'JazzStandards.com says Cole introduced the song in 1953 and Wikipedia calls his the first recording, but no exact session date was found. Ben Webster’s version (New York, 1953-05-21, per Wikipedia’s King of the Tenors article) is close in time; JazzStandards.com dates Webster to 1952, which the album article does not support.',
    },
    facts: [
      'Alan Brandt, a publicist who wrote his first play at 75, supplied the lyric; Bob Haymes, a singer and broadcaster and the younger brother of Dick Haymes, wrote the melody.',
      'Despite Nat King Cole’s 1953 record, the song had no real hit phase; it became a standard anyway, and Bobby Darin’s 1959 album That’s All (a Grammy-winning breakthrough with adult audiences) is what put it on the map.',
      'Alec Wilder admired it as one of the last free-flowing, natural melodies in the grand pop style, noting its simple A-A1-B-A form and octave leaps in the release.',
      'The lyric offers humble love, with country walks in springtime and a hand to hold in autumn, rather than riches.',
      'Dick Haymes, whose own career peaked in the 1940s, did not record his brother’s song until 1976.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/thatsall.htm' },
      wiki('That%27s_All_(1952_song)'),
      wiki('King_of_the_Tenors'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 262. Once in a While ─────────────────────────────
  {
    id: 'once-in-a-while',
    rank: 262,
    title: 'Once in a While',
    year: 1937,
    music: ['Michael Edwards'],
    lyrics: ['Bud Green'],
    origin: 'Popular song of 1937; a hit for Tommy Dorsey that year. Sung in a 1941 soundie and featured in the 1950 film I’ll Get By.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/onceinawhile.htm',
    firstRecording: {
      performer: 'Tommy Dorsey and His Orchestra (Jack Leonard, vocal, with vocal quartet)',
      recorded: '1937-07-21',
      certainty: 'earliest-known',
      note: 'Victor matrix BS-011363, New York, July 21, 1937 (DAHR; issued on Victor 25686). It is the earliest dated recording found; no source calls it the first. Harriet Hilliard with Ozzie Nelson recorded it on 1937-11-02, and Wikipedia says Louis Armstrong also recorded it in 1937.',
    },
    facts: [
      'Michael Edwards was also a classical violinist, organist and arranger; Bud Green, who wrote the words, was a harmonica player and co-writer of hits such as “Alabamy Bound” and “Sentimental Journey.”',
      'Tommy Dorsey’s 1937 record spent seven weeks at number one on the charts of the day, and Horace Heidt, Louis Armstrong, Patti Page (1952) and the doo-wop Chimes (1961) all charted with it later.',
      'Gary Giddins credits Rahsaan Roland Kirk’s mid-1960s recording with reviving jazz interest in this “neglected ballad”; Kirk’s idol Don Byas had recorded a memorable version in 1945.',
      'Clifford Brown played it only once on record, in a long ballad feature at Birdland in 1954 with the newly formed Jazz Messengers.',
      'Pete Rugolo’s 1956 arrangement for his album Music for Hi-Fi Bugs opens with horns in slow, fugue-like octave unison and no rhythm section.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/onceinawhile.htm' },
      wiki('Once_in_a_While_(1937_song)'),
      { label: 'UCSB DAHR: Victor matrix BS-011363', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200028306' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 263. Naima ─────────────────────────────
  {
    id: 'naima',
    rank: 263,
    title: 'Naima',
    year: 1959,
    music: ['John Coltrane'],
    lyrics: [],
    origin: 'Jazz composition by John Coltrane, written for his first wife; the album version is on Giant Steps (Atlantic, released February 1960).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/naima.htm',
    firstRecording: {
      performer: 'John Coltrane (with Cedar Walton, Paul Chambers, Lex Humphries)',
      recorded: '1959-03-26',
      certainty: 'earliest-known',
      note: 'Per Wikipedia’s Giant Steps article, two alternate takes of “Naima” were cut on March 26, 1959, but left off the original album and issued later as reissue bonus tracks. The take on the album was recorded December 2, 1959, with Wynton Kelly, Paul Chambers and Jimmy Cobb. JazzStandards.com says May 1959 with Tommy Flanagan and Art Taylor; Wikipedia says the May 1959 sessions did not include “Naima,” so that statement is not followed.',
    },
    facts: [
      'Coltrane wrote it for his first wife, Juanita Austin, nicknamed Naima or Nita; according to Lewis Porter, he also wrote “Wise One” for her and “Syeeda’s Flute Song” for her daughter.',
      'Porter reports that Coltrane thought it his best composition, and it stayed in his repertoire even after the marriage ended.',
      'The album version is a hymn-like melody over a one-note bass pedal; critic John Litweiler heard in it quiet, sunlit calm amid Coltrane’s storms.',
      'During a 1961 Village Vanguard engagement Coltrane recorded several versions with Eric Dolphy on bass clarinet; by the 1966 Live at the Village Vanguard Again! the piece had turned into dense, furious free playing.',
      'Jon Hendricks and Mark Murphy both put their own lyrics to it in 1975, and Archie Shepp’s 1964 Four for Coltrane treated it in an Ellingtonian setting.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/naima.htm' },
      wiki('Giant_Steps'),
      wiki('The_Complete_1961_Village_Vanguard_Recordings'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 264. Them There Eyes ─────────────────────────────
  {
    id: 'them-there-eyes',
    rank: 264,
    title: 'Them There Eyes',
    year: 1930,
    music: ['Maceo Pinkard', 'Doris Tauber'],
    lyrics: ['William G. Tracey'],
    origin: 'Popular song of 1930, introduced by the Gus Arnheim orchestra; sung in the 1931 film Let’s Do Things.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/themthereeyes.htm',
    firstRecording: {
      performer: 'Gus Arnheim and His Cocoanut Grove Orchestra (with Bing Crosby and the Rhythm Boys)',
      recorded: '1930-11-20',
      certainty: 'earliest-known',
      note: 'Wikipedia gives November 20, 1930 as the earliest dated recording; JazzStandards.com says the Arnheim orchestra introduced the song. No source states outright that it was the first recording.',
    },
    facts: [
      'The three writers share credit, but JazzStandards.com says Pinkard and Tauber probably wrote the music and Tracey the words; it was the biggest hit for both Tracey and Tauber.',
      'Gus Arnheim’s orchestra introduced it, and in the 1931 film Let’s Do Things two young actresses sang it in a music store. Bing Crosby and the Rhythm Boys’ record charted for five weeks, peaking at number seven.',
      'Authors Jasen and Jones note that the tune keeps flirting with B-minor and has a surprising octave drop, and call Louis Armstrong’s April 1931 record a definitive early version.',
      'Billie Holiday’s 1939 version became the model for how singers phrase it, and Diana Ross sang it as Holiday in the 1972 film Lady Sings the Blues.',
      'Alec Wilder called it a “jazz musician’s favorite,” a melody that keeps just missing cliche.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/themthereeyes.htm' },
      wiki('Them_There_Eyes'),
      { label: 'UCSB DAHR: OKeh matrix W404872 (Armstrong)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000213947' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 265. Almost Like Being in Love ─────────────────────────────
  {
    id: 'almost-like-being-in-love',
    rank: 265,
    title: 'Almost Like Being in Love',
    year: 1947,
    music: ['Frederick Loewe'],
    lyrics: ['Alan Jay Lerner'],
    origin: 'Broadway musical Brigadoon (opened March 13, 1947); introduced by David Brooks. Gene Kelly sang it in the 1954 film.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/almostlikebeinginlove.htm',
    firstRecording: {
      performer: 'Frank Sinatra (Axel Stordahl orchestra)',
      recorded: '1947',
      certainty: 'earliest-known',
      note: 'Sinatra, Mildred Bailey and Mary Martin (with Guy Lombardo) all charted with it in 1947, and a Victor cast-album recording with Marion Bell also exists. Their order was not established and no exact day is confirmed for Sinatra (one source says 1947-01-09, another possibly 1947-03-11), so only the year is given. Not stated by any source to be the first.',
    },
    facts: [
      'Brigadoon, a fantasy about a Scottish village that appears only once every hundred years, was the first musical to win the Drama Critics Circle Award for best play.',
      'Among the show’s songs, this became the one jazz musicians prefer; in 1947 Frank Sinatra, Mildred Bailey and Mary Martin all had chart records of it.',
      'Gene Kelly sang it as Tommy in the 1954 film, and Nat King Cole’s recording plays at the end of the 1993 film Groundhog Day.',
      'Jazz readings include Charlie Parker’s 1952 big-band session arranged by Joe Lippman, and Sonny Rollins with the Modern Jazz Quartet.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/almostlikebeinginlove.htm' },
      wiki('Almost_Like_Being_in_Love'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 266. As Time Goes By ─────────────────────────────
  {
    id: 'as-time-goes-by',
    rank: 266,
    title: 'As Time Goes By',
    year: 1931,
    music: ['Herman Hupfeld'],
    lyrics: ['Herman Hupfeld'],
    origin: 'Broadway musical Everybody’s Welcome (1931), sung by Frances Williams; later the signature song of the 1942 film Casablanca.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/astimegoesby.htm',
    firstRecording: {
      performer: 'Rudy Vallée',
      recorded: '1931-07-25',
      certainty: 'earliest-known',
      note: 'Wikipedia dates Vallée’s Victor recording to July 25, 1931 and calls it the first recording, but JazzStandards.com says Frances Williams, who sang it in the show, also recorded it in 1931 and no date was found for hers.',
    },
    facts: [
      'Herman Hupfeld wrote words and music for the 1931 Broadway show Everybody’s Welcome; Rudy Vallée’s and Jacques Renard’s 1931 records were hits, then the song was largely forgotten.',
      'It reached the film indirectly: a Cornell student who loved Frances Williams’s record later wrote the unproduced play Everybody Comes to Rick’s, which became Casablanca.',
      'Composer Max Steiner wanted it replaced, but Ingrid Bergman was no longer available for reshoots, so he wove it into the score; Dooley Wilson sang it on screen.',
      'A musicians’ strike kept new versions from being made, so Victor reissued Vallée’s 1931 record, which then topped the hit parade for four weeks.',
      'Billie Holiday recorded it for Commodore in 1944; William Zinsser notes that jazz musicians seldom play it unless asked.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/astimegoesby.htm' },
      wiki('As_Time_Goes_By_(song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 267. Indian Summer ─────────────────────────────
  {
    id: 'indian-summer',
    rank: 267,
    title: 'Indian Summer',
    year: 1919,
    music: ['Victor Herbert'],
    lyrics: ['Al Dubin'],
    origin: 'Victor Herbert’s 1919 piano piece “An American Idyll,” given a lyric by Al Dubin in 1939.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/indiansummer.htm',
    firstRecording: {
      performer: 'Tommy Dorsey and His Orchestra (Jack Leonard, vocal)',
      recorded: '1939-09-27',
      certainty: 'earliest-known',
      note: 'DAHR lists Victor matrix BS-042738 (Dorsey with Jack Leonard) as recorded 9/27/1939; it is the earliest dated recording of the lyric version found. Glenn Miller recorded it 1939-11-05 (Wikipedia). JazzStandards.com attributes the Dorsey hit to Frank Sinatra in 1940, which was not supported by the DAHR entry. Recordings of the instrumental piece before 1939 were not searched for.',
    },
    facts: [
      'Herbert composed it as a piano piece in 1919, titled “An American Idyll”; Al Dubin’s lyric came in 1939 after Herbert’s daughter invited lyricists to try the tune.',
      'Tommy Dorsey’s record was a number-one hit, and Glenn Miller’s with Ray Eberle charted for ten weeks, peaking at number eight.',
      'Alec Wilder wrote that the melody, a 32-bar A-B-A-C form, sings through without a single cliche or let-down and bears no European mark.',
      'Sidney Bechet’s 1940 soprano sax version is among the first jazz readings, followed by Coleman Hawkins in 1945 and Stan Getz in 1949.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/indiansummer.htm' },
      wiki('Indian_Summer_(Victor_Herbert_song)'),
      { label: 'UCSB DAHR: Victor matrix BS-046832 (Bechet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200042249' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 268. Margie ─────────────────────────────
  {
    id: 'margie',
    rank: 268,
    title: 'Margie',
    year: 1920,
    music: ['Con Conrad', 'J. Russel Robinson'],
    lyrics: ['Benny Davis'],
    origin: 'Popular song of 1920, named for Eddie Cantor’s young daughter; Cantor sang it at the Winter Garden and in the revue The Midnight Rounders (1921).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/margie.htm',
    firstRecording: {
      performer: 'Rega Dance Orchestra',
      recorded: '1920-10',
      certainty: 'earliest-known',
      note: 'DAHR lists OKeh matrix S-7615 as October 1920 in New York (no day), and Wikipedia agrees. The Original Dixieland Jazz Band recorded it for Victor on 1920-12-01 (DAHR matrix B-24581). Gene Rodemich’s 1920 chart hit also exists but was not dated. No source calls any of them the first.',
    },
    facts: [
      'The song was named for Eddie Cantor’s five-year-old daughter, and his 1921 record spent five weeks at number one.',
      'J. Russel Robinson, a ragtime pianist, belonged to the Original Dixieland Jazz Band, whose 1921 record also charted.',
      'Con Conrad won an Oscar for “The Continental” (1934) and also wrote “Prisoner of Love.”',
      'Jimmie Lunceford’s Sy Oliver arrangement with Trummy Young revived the song in 1938.',
      'The song appears in films including Stella Dallas (1937), Margie (1946) and The Eddie Cantor Story (1953).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/margie.htm' },
      wiki('Margie_(song)'),
      { label: 'UCSB DAHR: Victor matrix B-24581 (ODJB)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/700009797' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 269. Sugar (That Sugar Baby O’ Mine) ─────────────────────────────
  {
    id: 'sugar-that-sugar-baby-o-mine',
    rank: 269,
    title: 'Sugar (That Sugar Baby O’ Mine)',
    year: 1927,
    music: ['Maceo Pinkard'],
    lyrics: ['Sidney D. Mitchell', 'Edna Alexander'],
    origin: 'Tin Pan Alley song by Maceo Pinkard; heard as an instrumental in the 1940 film Second Chorus and sung by Peggy Lee in Pete Kelly’s Blues (1955).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/sugar.htm',
    firstRecording: {
      performer: 'Ethel Waters (Maceo Pinkard, piano)',
      recorded: '1926-02-20',
      certainty: 'documented',
      note: 'JazzStandards.com (quoting Jasen and Jones) says Ethel Waters made the first recording on February 20, 1926, for Columbia with Pinkard at the piano. DAHR confirms Columbia matrix W141707 dated 2/20/1926. The date precedes the song’s 1927 year in the catalog list; sources variously date the song 1926–27.',
    },
    facts: [
      'Pinkard also wrote “Sweet Georgia Brown” and “Them There Eyes”; Edna Alexander, credited on “Sugar,” was his wife, and “Alex Belledna” was a pseudonym he used on other songs.',
      'Jasen and Jones call the tune lazy-sounding and musically hip: like “Sweet Georgia Brown,” it never goes where it seems to be going.',
      'Paul Whiteman’s 1928 record reached the charts, and Vic Damone’s 1953 revival reached number 13.',
      'Billie Holiday recorded it in 1939 with a Teddy Wilson septet featuring Benny Carter, and Peggy Lee sang it in Pete Kelly’s Blues (1955).',
      'It is not Stanley Turrentine’s 1970 tune of the same name, which features a George Benson guitar solo.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/sugar.htm' },
      { label: 'UCSB DAHR: Columbia matrix W141707 (Ethel Waters)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000031471' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 270. I Loves You Porgy ─────────────────────────────
  {
    id: 'i-loves-you-porgy',
    rank: 270,
    title: 'I Loves You Porgy',
    year: 1935,
    music: ['George Gershwin'],
    lyrics: ['Ira Gershwin', 'DuBose Heyward'],
    origin: 'Folk opera Porgy and Bess (premiered 1935; opened at the Alvin Theatre, New York, October 10, 1935); introduced by Anne Brown as Bess, with Todd Duncan as Porgy.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/ilovesyouporgy.htm',
    firstRecording: {
      performer: 'Anne Brown and Todd Duncan (Decca Symphony Orchestra, Eva Jessye Choir)',
      recorded: '1942-05-23',
      certainty: 'earliest-known',
      note: 'DAHR lists Decca matrix 70754 with this date. JazzStandards.com mentions 1935 selections recorded by white opera singers, and it was not checked whether this number was among them. Stage premieres do not count as recordings.',
    },
    facts: [
      'Porgy and Bess grew from DuBose Heyward’s 1926 novel Porgy and his 1927 play; Heyward and Ira Gershwin share the credit for this lyric.',
      'The opera ran only 124 performances in 1935 to mixed reviews, and George Gershwin, who thought it his best work, did not live to see its acclaim.',
      'Billie Holiday brought the song into jazz in the 1940s, and the Miles Davis and Gil Evans version (1958) and Nina Simone’s 1959 single are two of its best-known versions.',
      'Nina Simone’s debut single reached the Billboard top 20.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/ilovesyouporgy.htm' },
      wiki('I_Loves_You,_Porgy'),
      { label: 'UCSB DAHR: Decca matrix 70754 (Brown/Duncan)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000298867' },
      { label: 'UCSB DAHR: Decca matrix 74652 (Holiday)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000302869' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },
];
