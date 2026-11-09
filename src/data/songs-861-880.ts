// Swingster catalog, tunes #861–#880 of https://www.jazzstandards.com/compositions-8/ (LIGHT tier)
//
// How this data was put together:
// - JazzStandards.com has only a stub page for each of these tunes (credits, year, ~6 audio samples), so the
//   short "facts" come from Wikipedia and from UCSB DAHR / discography pages, paraphrased. Some tunes have no
//   reliable extra facts and carry fewer of them.
// - Recording dates are ORIGINAL session dates, never reissue dates. ClassicJazzStandards.com has no page
//   for any tune in this batch. Where sources disagreed on a day, the date is shortened to what they agree on.
// - Spotify matching is not done: every song's recordings list is empty. The researched candidate versions
//   are listed under "Pending Spotify match" in research/first-recordings-861-880.md.

import type { Song } from '../catalog.ts';
import { wiki } from './helpers.ts';

export const songs: Song[] = [
  // ───────────────────────────── 861. Wild Man Blues ─────────────────────────────
  {
    id: 'wild-man-blues',
    rank: 861,
    title: 'Wild Man Blues',
    year: 1927,
    music: ['Louis Armstrong', 'Jelly Roll Morton'],
    lyrics: [],
    origin: 'Instrumental blues from the 1927 Chicago sessions of Johnny Dodds, Louis Armstrong and Jelly Roll Morton.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/wildmanblues.htm',
    firstRecording: {
      performer: 'Johnny Dodds’ Black Bottom Stompers (with Louis Armstrong)',
      recorded: '1927-04-22',
      certainty: 'earliest-known',
      note: 'A jazz.com page and a Hot Seven blog give April 22, 1927 for the Dodds session, with Armstrong’s Hot Seven following on May 7 and Morton’s Red Hot Peppers on June 4 (the last from DAHR matrix BVE-38629). The Dodds date rests on one blog, so it is not confirmed.',
    },
    facts: [
      'Wikipedia credits Jelly Roll Morton as the composer, with Louis Armstrong often named as co-composer because of his arrangement.',
      'Three recordings were made within about six weeks in spring 1927: Johnny Dodds’ group, Armstrong’s Hot Seven and Morton’s Red Hot Peppers.',
      'A 1997 documentary about a New Orleans jazz band’s 1996 European tour took its title from the tune.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/wildmanblues.htm' },
      wiki('Wild_Man_Blues'),
      { label: 'UCSB DAHR: Victor matrix BVE-38629', url: 'https://adpprod2.library.ucsb.edu/index.php/matrix/refer/800012889' },
      { label: 'Dippermouth blog: 85 Years of the Hot Seven', url: 'https://dippermouth.blogspot.com/2012/06/85-years-of-hot-seven-wild-man-blues.html' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 862. My Reverie ─────────────────────────────
  {
    id: 'my-reverie',
    rank: 862,
    title: 'My Reverie',
    year: 1938,
    music: ['Larry Clinton', 'Claude Debussy (melody adapted from Rêverie)'],
    lyrics: ['Larry Clinton'],
    origin: 'Dance-band song built on Debussy’s 1890 piano piece Rêverie.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/myreverie.htm',
    firstRecording: {
      performer: 'Larry Clinton and His Orchestra (Bea Wain, vocal)',
      recorded: '1938-07-16',
      certainty: 'earliest-known',
      note: 'DAHR dates Victor matrix BS-024049 to July 16, 1938 (Victor 26006). No source calls it the first recording, but it is the earliest dated one found.',
    },
    facts: [
      'The melody is taken from Claude Debussy’s 1890 piano piece Rêverie; Larry Clinton added the lyrics and the dance-band arrangement.',
      'Clinton’s record with Bea Wain topped the Billboard record-buying guide in 1938, and Bing Crosby, Mildred Bailey, Glenn Miller and Eddy Duchin all charted with it the same year.',
      'It has stayed in the jazz and vocal repertoire, with versions by Sarah Vaughan, Ella Fitzgerald, Tony Bennett and Betty Carter.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/myreverie.htm' },
      wiki('My_Reverie'),
      { label: 'UCSB DAHR: Victor matrix BS-024049', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200032735' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 863. For Sentimental Reasons ─────────────────────────────
  {
    id: 'for-sentimental-reasons',
    rank: 863,
    title: 'For Sentimental Reasons',
    year: 1945,
    music: ['William Best'],
    lyrics: ['Deek Watson'],
    origin: 'Also known as “(I Love You) For Sentimental Reasons”; first recorded by vocal group The Brown Dots, whose leader Deek Watson wrote the words.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/forsentimentalreasons.htm',
    firstRecording: {
      performer: 'Deek Watson and The Brown Dots (Joe King, lead)',
      recorded: '1945',
      certainty: 'earliest-known',
      note: 'Wikipedia and vocal-group history sites place the Brown Dots’ Manor recording in 1945; the group recut it in September 1946, so Manor catalog numbers differ between sources. No session day was found, and no source calls it the first recording in so many words.',
    },
    facts: [
      'Pat Best later claimed Deek Watson had no part in writing it, but Watson’s 1967 autobiography says the two wrote it together.',
      'The King Cole Trio’s Capitol single reached No. 1 on the Billboard best-seller chart after entering it on November 22, 1946.',
      'Versions by Eddy Howard, Dinah Shore and Charlie Spivak were also hits in early 1947, and Sam Cooke took it up in 1957.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/forsentimentalreasons.htm' },
      wiki('(I_Love_You)_For_Sentimental_Reasons'),
      wiki('The_Brown_Dots'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 864. Maybe You'll Be There ─────────────────────────────
  {
    id: 'maybe-youll-be-there',
    rank: 864,
    title: 'Maybe You’ll Be There',
    year: 1947,
    music: ['Rube Bloom'],
    lyrics: ['Sammy Gallop'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/maybeyoullbethere.htm',
    firstRecording: {
      performer: 'Gordon Jenkins and His Orchestra (Charles LaVere, vocal)',
      recorded: '1947-02-27',
      certainty: 'earliest-known',
      note: 'Sweep: Decca matrix L 4366, Los Angeles, first issued on Decca 23864 with “Linda” and later on Decca 24403 (DAHR). It became a hit only in 1948. No earlier dated recording was found.',
    },
    facts: [
      'Published in 1947, the song was a pop hit the following year: Gordon Jenkins’ Decca record, with pianist Charles LaVere singing, entered the Billboard best-seller chart on June 11, 1948 and peaked at No. 3.',
      'Jazz and vocal singers have kept it going, among them June Christy (1956), Frank Sinatra (1957), Etta Jones (1961) and Diana Krall (2002).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/maybeyoullbethere.htm' },
      wiki('Maybe_You%27ll_Be_There'),
      { label: 'UCSB DAHR: Decca matrix L 4366', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000270789' },
      { label: 'UCSB DAHR: Decca 23864', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/318971' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 865. I'll Close My Eyes ─────────────────────────────
  {
    id: 'ill-close-my-eyes',
    rank: 865,
    title: 'I’ll Close My Eyes',
    year: 1945,
    music: ['William Gordon Reid'],
    lyrics: ['Buddy Kaye'],
    origin: 'Billy Reid (the British songwriter credited as William Gordon Reid on JazzStandards.com) wrote the tune; Buddy Kaye supplied the American lyric.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/illclosemyeyes.htm',
    firstRecording: {
      performer: 'Dorothy Squires (with Billy Reid’s original words)',
      recorded: '1945',
      certainty: 'earliest-known',
      note: 'Sweep: Wikipedia lists Squires’ 1945 recording with Reid’s original lyric; discographies show it on Parlophone F.2102 (UK) and A7531 (Australia, 1945, matrix CE-11404-1). Only the year is known, but it is clearly earlier than Johnny Desmond’s Victor session of 1946-12-06, the first dated recording with Buddy Kaye’s American words.',
    },
    facts: [
      'The song was first published in 1945, with Billy Reid’s own words predating Buddy Kaye’s American lyric.',
      'Dinah Washington’s version comes from her album The Swingin’ Miss “D”, recorded in December 1956.',
      'It later became a jazz ballad staple for organists and saxophonists, including Jimmy Smith and Cannonball Adderley.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/illclosemyeyes.htm' },
      wiki('I%27ll_Close_My_Eyes_(song)'),
      { label: 'Wikipedia: I’ll Close My Eyes (song)', url: 'https://en.wikipedia.org/wiki/I%27ll_Close_My_Eyes_(song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 866. I Waited for You ─────────────────────────────
  {
    id: 'i-waited-for-you',
    rank: 866,
    title: 'I Waited for You',
    year: 1946,
    music: ['Walter Gilbert Fuller', 'Dizzy Gillespie'],
    lyrics: [],
    origin: 'Ballad from Dizzy Gillespie’s mid-1940s big band book, co-written with arranger Gil Fuller.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/iwaitedforyou.htm',
    firstRecording: {
      performer: 'Dizzy Gillespie and His Orchestra (Kenny Hagood, vocal)',
      recorded: '1946',
      certainty: 'earliest-known',
      note: 'A 1946 Gillespie big-band studio listing credits Kenny Hagood on the vocal, but I found no session day. Other early traces are a live Spotlite Club recording from the band’s May–June 1946 engagement and an undated 1945 broadcast medley. Dates need a second look.',
    },
    facts: [
      'Gil Fuller, an arranger who wrote for the Gillespie band, shares the credit with Dizzy.',
      'Gillespie came back to it in May 1962 for his Verve/Philips small-group sessions.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/iwaitedforyou.htm' },
      wiki('Gil_Fuller'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 867. New Orleans ─────────────────────────────
  {
    id: 'new-orleans',
    rank: 867,
    title: 'New Orleans',
    year: 1932,
    music: ['Hoagy Carmichael'],
    lyrics: [],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/neworleans.htm',
    firstRecording: {
      performer: 'Bennie Moten’s Kansas City Orchestra (Jimmy Rushing, vocal)',
      recorded: '1932-12-13',
      certainty: 'earliest-known',
      note: 'DAHR lists Victor matrix BS-74850 on December 13, 1932. Wikipedia says the Casa Loma Orchestra also recorded it as an up-tempo number, but I found no date for that, so an earlier Casa Loma side is possible.',
    },
    facts: [
      'The tune borrows its chord progression from the bridges of “You Took Advantage of Me” and “Wrap Your Troubles in Dreams.”',
      'Moten’s band and the Casa Loma Orchestra played it fast; it only caught on after Carmichael cut a slower version with Scottish singer Ella Logan.',
      'DAHR dates the Carmichael–Ella Logan Brunswick record to October 18, 1938.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/neworleans.htm' },
      wiki('New_Orleans_(Hoagy_Carmichael_song)'),
      { label: 'UCSB DAHR: Brunswick matrix LA1733', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000665173' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 868. Conception ─────────────────────────────
  {
    id: 'conception',
    rank: 868,
    title: 'Conception',
    year: 1950,
    music: ['George Shearing'],
    lyrics: [],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/conception.htm',
    firstRecording: {
      performer: 'George Shearing Quintet',
      recorded: '1949',
      certainty: 'earliest-known',
      note: 'A Lewis Porter article says Shearing recorded it in 1949 and copyrighted the sheet music in 1950; I found no session day. Not confirmed from a discography.',
    },
    facts: [
      'Miles Davis reworked the bridge and chords in 1950, turning it into “Deception”; a June 30, 1950 Birdland recording is listed as “Conception/Deception.”',
      'Bud Powell’s biographer Peter Pullman argues Powell wrote some or all of it; Lewis Porter disputes that.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/conception.htm' },
      wiki('Conception_(song)'),
      { label: 'Lewis Porter: George Shearing, Conception', url: 'https://lewisporter.substack.com/p/george-shearing-2-conception-not' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 869. At Last ─────────────────────────────
  {
    id: 'at-last',
    rank: 869,
    title: 'At Last',
    year: 1942,
    music: ['Harry Warren'],
    lyrics: ['Mack Gordon'],
    origin: 'Film Sun Valley Serenade (1941), performed by Glenn Miller’s orchestra; the vocal version appeared in Orchestra Wives (1942).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/atlast.htm',
    firstRecording: {
      performer: 'Glenn Miller and His Orchestra (Pat Friday and John Payne, vocal)',
      recorded: '1941',
      certainty: 'earliest-known',
      note: 'Sweep: recorded at the 20th Century-Fox studio in Los Angeles for Sun Valley Serenade during the band’s Fox sessions of March 24 to May 3, 1941; the vocal sequence was cut from the film. The take was later issued on RCA Victor’s soundtrack set (EPBT-3064 / LPT-3064, 1954). Dennis Spragg’s Glenn Miller Archive booklet does not give the exact day. The well-known commercial Victor record with Ray Eberle followed on 1942-05-20.',
    },
    facts: [
      'The song was written for the 1941 film Sun Valley Serenade, where Miller’s orchestra played it as an instrumental.',
      'Etta James recorded it in 1960 in an arrangement by Riley Hampton, making it the title track of her debut album At Last! and her signature song.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/atlast.htm' },
      wiki('At_Last'),
      { label: 'Dennis M. Spragg: Sun Valley Serenade (Glenn Miller Archive booklet)', url: 'https://dennismspragg.com/wp-content/uploads/2025/03/Sun-Valley-Serenade.pdf' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 870. Jim ─────────────────────────────
  {
    id: 'jim',
    rank: 870,
    title: 'Jim',
    year: 1941,
    music: ['Caesar Petrillo', 'Edward Ross'],
    lyrics: ['Nelson Shawn'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/jim.htm',
    firstRecording: {
      performer: 'Dinah Shore (with Paul Wetstein’s orchestra)',
      recorded: '1941-05-09',
      certainty: 'earliest-known',
      note: 'DAHR lists Victor matrix BS-063876 (Bluebird B-11204) on May 9, 1941. Jimmy Dorsey’s Decca version followed on August 1, 1941 per Wikipedia. No source calls Shore’s record the first.',
    },
    facts: [
      'Wikipedia says “Edward Ross” was a pseudonym of Milton Samuels, who co-wrote the music with Caesar Petrillo.',
      'Jimmy Dorsey’s Decca record (Decca 3963) was released in September 1941.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/jim.htm' },
      wiki('Jim_(song)'),
      { label: 'UCSB DAHR: Victor matrix BS-063876', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200050194' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 871. Yours Is My Heart Alone ─────────────────────────────
  {
    id: 'yours-is-my-heart-alone',
    rank: 871,
    title: 'Yours Is My Heart Alone',
    year: 1929,
    music: ['Franz Lehár'],
    lyrics: ['Ludwig Herzer', 'Beda Fritz Loehner', 'Harry B. Smith'],
    origin: 'Aria “Dein ist mein ganzes Herz” from Lehár’s operetta Das Land des Lächelns (The Land of Smiles), written for the tenor Richard Tauber.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/yoursismyheartalone.htm',
    firstRecording: {
      performer: 'Richard Tauber (as “Dein ist mein ganzes Herz”)',
      recorded: '1929-10',
      certainty: 'earliest-known',
      note: 'Wikipedia gives October 3, 1929; DAHR (Decca matrix BE8597) gives 10/3 or 10/4, so only the month is used. This is before the operetta’s October 10, 1929 Berlin premiere. First recorded under its German title.',
    },
    facts: [
      'Das Land des Lächelns premiered at Berlin’s Metropol Theater on October 10, 1929, and Tauber’s record was made a few days earlier.',
      'English-language dance-band and vocal versions came in 1940, including Bing Crosby (March 22) and Frank Sinatra with Tommy Dorsey (March 25).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/yoursismyheartalone.htm' },
      wiki('Yours_Is_My_Heart_Alone'),
      { label: 'UCSB DAHR: Decca matrix BE8597', url: 'https://adpprod2.library.ucsb.edu/index.php/matrix/refer/2000355304' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 872. Bad and the Beautiful (Theme from the) ─────────────────────────────
  {
    id: 'bad-and-the-beautiful-theme-from-the',
    rank: 872,
    title: 'Bad and the Beautiful (Theme from the)',
    year: 1953,
    music: ['David Raksin'],
    lyrics: [],
    origin: 'Theme of the MGM film The Bad and the Beautiful (Vincente Minnelli, released 1952–53; sources differ), also known as “Love Is for the Very Young.”',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/badandthebeautiful.htm',
    firstRecording: {
      performer: 'Percy Faith and His Orchestra',
      recorded: '1953-04-16',
      certainty: 'earliest-known',
      note: 'Sweep: Percy Faith’s Columbia version (on Music from Hollywood) is dated 1953-04-16 by percyfaith.info, which compiles Sony and Alan Bunting’s discography. Victor Young’s Decca record followed the next day (matrix 84347, 1953-04-17, DAHR). Raksin’s MGM film score was recorded in 1952 for the film, but no dated issued record of it was found.',
    },
    facts: [
      'David Raksin reportedly wrote the theme over a weekend; director Vincente Minnelli and producer John Houseman were at first unenthusiastic.',
      'Raksin recorded a concert version with the New Philharmonia Orchestra, released by RCA in 1976.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/badandthebeautiful.htm' },
      wiki('David_Raksin'),
      { label: 'Percy Faith recordings 1944–1976 (percyfaith.info)', url: 'https://www.percyfaith.info/discography/recordings?page=1' },
      { label: 'UCSB DAHR: Decca 28735 (Victor Young)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/322598' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 873. My Honey's Lovin' Arms ─────────────────────────────
  {
    id: 'my-honeys-lovin-arms',
    rank: 873,
    title: 'My Honey’s Lovin’ Arms',
    year: 1922,
    music: ['Joseph Meyer'],
    lyrics: ['Herman Ruby'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/myhoneyslovinarms.htm',
    firstRecording: {
      performer: 'The Virginians',
      recorded: '1922-03',
      certainty: 'earliest-known',
      note: 'DAHR lists Victor matrix B-26241 (Victor 18881) but two DAHR pages give 3/9/1922 and 3/22/1922, so only the month is used. Isham Jones (about July 1922) and Frank Crumit (August 15, 1922) followed.',
    },
    facts: [
      'It appeared on records within months of publication: the Virginians on Victor, Isham Jones on Brunswick and Frank Crumit on Columbia, all in 1922.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/myhoneyslovinarms.htm' },
      { label: 'UCSB DAHR: Herman Ruby', url: 'https://adpprod2.library.ucsb.edu/names/108740' },
      { label: 'UCSB DAHR: Victor 18881', url: 'https://adpprod1.library.ucsb.edu/index.php/objects/refer/13826' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 874. The World Is Waiting for the Sunrise ─────────────────────────────
  {
    id: 'the-world-is-waiting-for-the-sunrise',
    rank: 874,
    title: 'The World Is Waiting for the Sunrise',
    year: 1919,
    music: ['Ernest Seitz'],
    lyrics: ['Eugene Lockhart'],
    origin: 'Written by the Canadian concert pianist Ernest Seitz, who published it under the pseudonym Raymond Roberts.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/theworldiswaitingforthesunrise.htm',
    firstRecording: {
      performer: 'Charles Hackett',
      recorded: '1921-03-09',
      certainty: 'earliest-known',
      note: 'DAHR lists a Columbia recording (matrix 79783) by the tenor on 3/9/1921, and Wikipedia says the earliest documented recordings date from 1921. Not stated as the first.',
    },
    facts: [
      'Seitz was embarrassed about writing popular music, so Chappell first published it in 1919 under the name Raymond Roberts.',
      'Isham Jones’ Brunswick version of about July 1922 was a hit.',
      'Les Paul and Mary Ford recorded it in July 1951 for Capitol, reaching No. 3 on the Billboard chart in October.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/theworldiswaitingforthesunrise.htm' },
      wiki('The_World_Is_Waiting_for_the_Sunrise'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 875. Bohemia After Dark ─────────────────────────────
  {
    id: 'bohemia-after-dark',
    rank: 875,
    title: 'Bohemia After Dark',
    year: 1955,
    music: ['Oscar Pettiford'],
    lyrics: [],
    origin: 'Bebop tune by bassist Oscar Pettiford named for Café Bohemia in Greenwich Village.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/bohemiaafterdark.htm',
    firstRecording: {
      performer: 'Kenny Clarke (album Bohemia After Dark, Savoy), with Cannonball and Nat Adderley',
      recorded: '1955',
      certainty: 'earliest-known',
      note: 'Sources date the album to June 28 and July 14, 1955 at Van Gelder Studio, Hackensack, but I could not tell which date produced the title track. I did not check for a Pettiford recording earlier than this album.',
    },
    facts: [
      'The tune is dedicated to Café Bohemia, the Greenwich Village club.',
      'The album was the first on which Cannonball and Nat Adderley recorded.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/bohemiaafterdark.htm' },
      wiki('Bohemia_After_Dark'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 876. Off Minor ─────────────────────────────
  {
    id: 'off-minor',
    rank: 876,
    title: 'Off Minor',
    year: 1947,
    music: ['Thelonious Monk'],
    lyrics: [],
    origin: 'Monk composition, said by one source to have been titled “What Now” before 1947.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/offminor.htm',
    firstRecording: {
      performer: 'Bud Powell Trio (Curly Russell, bass; Max Roach, drums)',
      recorded: '1947-01-10',
      certainty: 'earliest-known',
      note: 'Sweep: recorded in New York for Deluxe, matrix 2996, but held back until Roost issued it in 1949 (Roost 513, with “I’ll Remember April”); jazzdisco.org and Wikipedia date the session January 10, 1947. That is nine months before Monk’s own Blue Note trio session of 1947-10-24.',
    },
    facts: [
      'Monk’s own trio recording, made in October 1947, was issued on Blue Note 547, paired with “Evonce.”',
      'It later appeared on the Blue Note LP Genius of Modern Music, Volume One (BLP 1510).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/offminor.htm' },
      wiki('The_Complete_Blue_Note_Recordings_of_Thelonious_Monk'),
      { label: 'Blue Note history blog: 1947 October 24', url: 'https://bluenotehistory.blogspot.com/2023/05/1947-october-24.html' },
      { label: 'jazzdisco.org: Bud Powell catalog', url: 'https://www.jazzdisco.org/bud-powell/catalog/' },
      { label: 'Wikipedia: Bud Powell Trio (album)', url: 'https://en.wikipedia.org/wiki/Bud_Powell_Trio' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 877. You'll Never Know ─────────────────────────────
  {
    id: 'youll-never-know',
    rank: 877,
    title: 'You’ll Never Know',
    year: 1943,
    music: ['Harry Warren'],
    lyrics: ['Mack Gordon'],
    origin: 'Film Hello, Frisco, Hello (1943), sung by Alice Faye.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/youllneverknow.htm',
    firstRecording: {
      performer: 'Dick Haymes (with The Song Spinners)',
      recorded: '1943-05-27',
      certainty: 'earliest-known',
      note: 'Two sources date the Haymes Decca session to May 27, 1943, in New York. The film opened March 11, 1943, so a soundtrack recording by Alice Faye pre-dates it but has no date I found.',
    },
    facts: [
      'It won the 1943 Academy Award for Best Original Song.',
      'The film Hello, Frisco, Hello opened on March 11, 1943.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/youllneverknow.htm' },
      wiki('You%27ll_Never_Know'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 878. The Best Is Yet to Come ─────────────────────────────
  {
    id: 'the-best-is-yet-to-come',
    rank: 878,
    title: 'The Best Is Yet to Come',
    year: 1959,
    music: ['Cy Coleman'],
    lyrics: ['Carolyn Leigh'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/thebestisyettocome.htm',
    firstRecording: {
      performer: 'Tony Bennett (Cy Coleman, arranger and conductor)',
      recorded: '1960-07-30',
      certainty: 'earliest-known',
      note: 'A Tony Bennett discography blog gives July 30, 1960 for his single; I found no earlier recording. Coleman performed it on Playboy’s Penthouse before that, but that was not a record.',
    },
    facts: [
      'Some accounts say it was written with Tony Bennett in mind.',
      'Frank Sinatra recorded it on June 9, 1964 with Count Basie’s band and Quincy Jones’ arrangement for It Might as Well Be Swing.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/thebestisyettocome.htm' },
      wiki('The_Best_Is_Yet_to_Come'),
      { label: 'Tony Bennett discography: The Best Is Yet to Come', url: 'https://discography.bloggingtonybennett.com/song/the-best-is-yet-to-come/' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 879. Triste ─────────────────────────────
  {
    id: 'triste',
    rank: 879,
    title: 'Triste',
    year: 1967,
    music: ['Antonio Carlos Jobim'],
    lyrics: [],
    origin: 'Bossa nova song by Jobim, first heard on his album Wave.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/triste.htm',
    firstRecording: {
      performer: 'Antonio Carlos Jobim (album Wave, arranged by Claus Ogerman)',
      recorded: '1967',
      certainty: 'earliest-known',
      note: 'One source gives the Wave sessions as May 22–24 and June 15, 1967 at Rudy Van Gelder’s studio, but not which day produced “Triste.” I did not check for earlier Brazilian recordings.',
    },
    facts: [
      'Wave was produced by Creed Taylor, arranged and conducted by Claus Ogerman, and engineered by Rudy Van Gelder.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/triste.htm' },
      wiki('Wave_(Jobim_album)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 880. Haunted Heart ─────────────────────────────
  {
    id: 'haunted-heart',
    rank: 880,
    title: 'Haunted Heart',
    year: 1948,
    music: ['Arthur Schwartz'],
    lyrics: ['Howard Dietz'],
    origin: 'Broadway revue Inside U.S.A. (1948).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/hauntedheart.htm',
    firstRecording: {
      performer: 'Perry Como (Russ Case’s orchestra)',
      recorded: '1947-12-09',
      certainty: 'earliest-known',
      note: 'Sweep: Victor matrix D7VB-2631, issued on Victor 20-2713 with “Carolina Moon” (DAHR); it was made before Inside U.S.A. opened. Jo Stafford’s Capitol 15023 came out in January 1948, but its session date was not found (78discography leaves it blank).',
    },
    facts: [
      'It was the biggest hit to come out of the revue Inside U.S.A., with Perry Como and Jo Stafford both having hit records.',
      'Renée Fleming used it as the title of a 2005 album.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/hauntedheart.htm' },
      wiki('Haunted_Heart'),
      wiki('Inside_U.S.A._(musical)'),
      { label: 'UCSB DAHR: Victor matrix D7VB-2631', url: 'https://adp.library.ucsb.edu/index.php/matrix/detail/300010377/D7VB-2631-Haunted_heart' },
      { label: 'UCSB DAHR: Victor 20-2713', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/16656' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },
];
