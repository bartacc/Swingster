// Swingster catalog, tunes #641–#660 of https://www.jazzstandards.com/compositions/index.htm (LIGHT tier)
//
// How this data was put together:
// - JazzStandards.com has only a stub for each of these tunes; credits come from the stub, and the short
//   "facts" are paraphrased from Wikipedia (and DAHR / discography pages where cited).
// - ClassicJazzStandards.com has no page for any tune in this batch.
// - Recording dates are session dates where a source gives them, otherwise the year only.
// - Spotify matching has not been done (account banned), so every song's recordings list is empty. The
//   candidate versions are listed under "Pending Spotify match" in research/first-recordings-641-660.md.

import type { Song } from '../catalog.ts';
import { wiki } from './helpers.ts';
void wiki;

export const songs: Song[] = [
  // ───────────── 641. On the Trail ─────────────
  {
    id: 'on-the-trail',
    rank: 641,
    title: 'On the Trail',
    year: 1933,
    music: ['Ferde Grofé'],
    lyrics: [],
    origin: 'Movement of Ferde Grofé’s Grand Canyon Suite, first performed by Paul Whiteman’s orchestra at Chicago’s Studebaker Theatre on November 22, 1931.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/onthetrail.htm',
    firstRecording: {
      performer: 'Paul Whiteman and His Orchestra',
      recorded: '1932-04',
      certainty: 'earliest-known',
      note: 'Whiteman recorded the Grand Canyon Suite movements for RCA Victor in Camden on April 26, 27 and 28, 1932; the sources read do not say which day “On the Trail” was cut. A Nathaniel Shilkret transcription of the movement from 1932 is also mentioned. The 1931 concert premiere is not a recording. JazzStandards.com dates the tune 1933; the suite itself dates from 1931.',
    },
    facts: [
      'The tune is the third movement of Grofé’s Grand Canyon Suite, written for Paul Whiteman’s orchestra.',
      'The suite was first scored for Whiteman’s twenty-piece ensemble and was a hit at its premiere.',
      'Whiteman’s 1932 Victor recording of the suite came out on four double-sided 78s (Victor 36052 to 36055).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/onthetrail.htm' },
      { label: 'Wikipedia: Grand Canyon Suite', url: 'https://en.wikipedia.org/wiki/Grand_Canyon_Suite' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 642. Baia ─────────────
  {
    id: 'baia',
    rank: 642,
    title: 'Baia',
    year: 1938,
    music: ['Ary Evangelista Barroso'],
    lyrics: ['Ray Gilbert'],
    origin: 'Brazilian song by Ary Barroso, originally “Na Baixa do Sapateiro” (1938); retitled “Baía” with new English lyrics by Ray Gilbert for Disney’s The Three Caballeros.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/baia.htm',
    firstRecording: {
      performer: 'Carmen Miranda',
      recorded: '1938',
      certainty: 'earliest-known',
      note: 'Recorded for Odeon in 1938 under the original Portuguese title “Na Baixa do Sapateiro”; issued as the B-side of “Salada Mista”. Exact session date not found. Barroso’s own recording with Laurindo Almeida and Garoto on guitars followed in 1939.',
    },
    facts: [
      'The Brazilian original, “Na Baixa do Sapateiro”, was first recorded by Carmen Miranda in 1938 and was the B-side of “Salada Mista”.',
      'Its title refers to a street in Salvador, Bahia, once lined with cobblers’ workshops.',
      'The English “Baía” lyrics by Ray Gilbert, written for The Three Caballeros, are not a translation of Barroso’s Portuguese words.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/baia.htm' },
      { label: 'Wikipedia: Na Baixa do Sapateiro', url: 'https://en.wikipedia.org/wiki/Na_Baixa_do_Sapateiro' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 643. Lazy Afternoon ─────────────
  {
    id: 'lazy-afternoon',
    rank: 643,
    title: 'Lazy Afternoon',
    year: 1954,
    music: ['Jerome Moross'],
    lyrics: ['John Latouche'],
    origin: 'Broadway musical The Golden Apple (1954).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/lazyafternoon.htm',
    firstRecording: {
      performer: 'Kaye Ballard (original cast)',
      recorded: '1954',
      certainty: 'earliest-known',
      note: 'Sweep: Year only. Kaye Ballard, as Helen, sings it on the RCA Victor original cast album of The Golden Apple (LOC-1014), issued in 1954 after the March 11, 1954 opening (Wikipedia; castalbums via search). No session date was found; no other 1954 recording was found.',
    },
    facts: [
      'The song comes from the 1954 musical The Golden Apple, with music by Jerome Moross and lyrics by John Latouche.',
      'It later gave its name to albums by Barbra Streisand (1975), Shirley Horn (1979, titled A Lazy Afternoon) and Harold Land (1995).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/lazyafternoon.htm' },
      { label: 'Wikipedia: Lazy Afternoon (disambiguation)', url: 'https://en.wikipedia.org/wiki/Lazy_Afternoon' },
      { label: 'Wikipedia: The Golden Apple (musical)', url: 'https://en.wikipedia.org/wiki/The_Golden_Apple_(musical)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 644. Shoe Shine Boy ─────────────
  {
    id: 'shoe-shine-boy',
    rank: 644,
    title: 'Shoe Shine Boy',
    year: 1936,
    music: ['Saul Chaplin'],
    lyrics: ['Sammy Cahn'],
    origin: 'Popular song by Saul Chaplin and Sammy Cahn, 1936.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/shoeshineboy.htm',
    firstRecording: {
      performer: 'Jones-Smith Incorporated (Count Basie small group with Lester Young)',
      recorded: '1936',
      certainty: 'earliest-known',
      note: 'Chicago session for Vocalion/Columbia. Sources disagree on the month (October 9 versus November 9, 1936), so only the year is given. Earliest dated recording found; no source calls it the first. DAHR (matrix C1657) notes that the composer credit is unverified.',
    },
    facts: [
      'The Jones-Smith Incorporated record, a quintet cut from Count Basie’s band, is widely described as Lester Young’s first appearance on record.',
      'The group was Carl “Tatti” Smith (trumpet), Lester Young (tenor sax), Count Basie (piano) and Walter Page (bass), with Jo Jones on drums per reissue listings.',
      'Jimmy Rushing sings only on the other side of the session, “Evenin’”; “Shoe Shine Boy” is an instrumental.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/shoeshineboy.htm' },
      { label: 'UCSB DAHR: Columbia matrix C1657', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000661912' },
      { label: 'NPR Blog Supreme', url: 'https://www.npr.org/blogs/ablogsupreme/2009/05/the_boss_lady_sings_shoe_shine.html' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 645. Under a Blanket of Blue ─────────────
  {
    id: 'under-a-blanket-of-blue',
    rank: 645,
    title: 'Under a Blanket of Blue',
    year: 1933,
    music: ['Jerry Livingston'],
    lyrics: ['Al J. Neiburg', 'Marty Symes'],
    origin: 'Tin Pan Alley song, 1933.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/underablanketofblue.htm',
    firstRecording: {
      performer: 'Glen Gray and the Casa Loma Orchestra (Kenny Sargent, vocal)',
      recorded: '1933',
      certainty: 'earliest-known',
      note: 'Brunswick 6584; Wikipedia lists it as the first recording. Session date not found, so only the year is given.',
    },
    facts: [
      'Glen Gray’s Casa Loma Orchestra, with Kenny Sargent singing, took the song to No. 6 on Billboard on July 1, 1933.',
      'Don Bestor’s orchestra followed a month later with a version that reached No. 8.',
      'Ella Fitzgerald and Louis Armstrong recorded it on Ella and Louis (1956).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/underablanketofblue.htm' },
      { label: 'Wikipedia: Under a Blanket of Blue', url: 'https://en.wikipedia.org/wiki/Under_a_Blanket_of_Blue' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 646. The Second Time Around ─────────────
  {
    id: 'the-second-time-around',
    rank: 646,
    title: 'The Second Time Around',
    year: 1960,
    music: ['Jimmy Van Heusen'],
    lyrics: ['Sammy Cahn'],
    origin: 'Film High Time (1960), sung by Bing Crosby.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/thesecondtimearound.htm',
    firstRecording: {
      performer: 'Bing Crosby (Henry Mancini conducting)',
      recorded: '1960-08-25',
      certainty: 'earliest-known',
      note: 'Recorded for the film High Time and issued as an MGM single in September 1960. Date from Wikipedia’s song article (via search snippet); no source calls it the first recording.',
    },
    facts: [
      'Van Heusen and Cahn wrote the song for the 1960 Bing Crosby film High Time.',
      'Crosby sang it with Henry Mancini and his orchestra.',
      'Frank Sinatra recorded it in December 1960, and it was reported as the first release on his Reprise label.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/thesecondtimearound.htm' },
      { label: 'Wikipedia: The Second Time Around (1960 song)', url: 'https://en.wikipedia.org/wiki/The_Second_Time_Around_(1960_song)' },
      { label: 'uDiscover Music: Sinatra and The Second Time Around', url: 'https://www.udiscovermusic.com/stories/second-time-around-frank-sinatra' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 647. Trinkle Tinkle ─────────────
  {
    id: 'trinkle-tinkle',
    rank: 647,
    title: 'Trinkle Tinkle',
    year: 1952,
    music: ['Thelonious Monk'],
    lyrics: [],
    origin: 'Thelonious Monk composition, first recorded for Prestige in 1952.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/trinkletinkle.htm',
    firstRecording: {
      performer: 'Thelonious Monk Trio',
      recorded: '1952-12-18',
      certainty: 'earliest-known',
      note: 'Prestige session with Gary Mapp (bass) and Max Roach (drums); issued in 1953. Earliest dated recording found; no source calls it the first.',
    },
    facts: [
      'Monk cut it at his December 18, 1952 Prestige trio session, with Gary Mapp on bass and Max Roach on drums.',
      'The tracks from this session fed Monk’s first 10-inch LP for Prestige, issued in 1953.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/trinkletinkle.htm' },
      { label: 'Wikipedia: Thelonious Monk Trio', url: 'https://en.wikipedia.org/wiki/Thelonious_Monk_Trio' },
      { label: 'Wikipedia: Thelonious (album)', url: 'https://en.wikipedia.org/wiki/Thelonious_(album)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 648. West End Blues ─────────────
  {
    id: 'west-end-blues',
    rank: 648,
    title: 'West End Blues',
    year: 1928,
    music: ['King Oliver'],
    lyrics: ['Clarence Williams'],
    origin: 'Twelve-bar blues by King Oliver, recorded in 1928.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/westendblues.htm',
    firstRecording: {
      performer: 'King Oliver and His Dixie Syncopators',
      recorded: '1928-06-11',
      certainty: 'documented',
      note: 'Sweep: Wikipedia states that King Oliver and his Dixie Syncopators “made the first recording for Brunswick Records on June 11, 1928”. Louis Armstrong’s Hot Five version followed on June 28, 1928.',
    },
    facts: [
      'The title refers to a lakeside resort at the end of a New Orleans trolley line.',
      'Clarence Williams added lyrics, but the tune is mostly played as an instrumental.',
      'Louis Armstrong’s June 28, 1928 Hot Five version, with a famous opening cadenza, entered the Grammy Hall of Fame in 1979.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/westendblues.htm' },
      { label: 'Wikipedia: West End Blues', url: 'https://en.wikipedia.org/wiki/West_End_Blues' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 649. Danny Boy ─────────────
  {
    id: 'danny-boy',
    rank: 649,
    title: 'Danny Boy',
    year: null,
    music: ['Traditional'],
    lyrics: [],
    origin: 'Frederic Weatherly’s 1910 lyrics set to the Irish “Londonderry Air” in 1913.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/dannyboy.htm',
    firstRecording: {
      performer: 'Ernestine Schumann-Heink',
      recorded: '1917-09-26',
      certainty: 'documented',
      note: 'Sweep: Wikipedia says Schumann-Heink “produced the first recording of ‘Danny Boy’ in 1915”. DAHR shows Victor matrix C-16502: take 1 of September 15, 1915 was destroyed, and the issued master (take 3, Victor 88592) was recorded in Camden on September 26, 1917 (via search results). The date given is the issued take.',
    },
    facts: [
      'Frederic Weatherly, an English lawyer, wrote the words in 1910, and they were fitted to the traditional Irish “Londonderry Air” in 1913.',
      'Accounts of how words and tune came together conflict.',
      'Contralto Ernestine Schumann-Heink made the first recording; her 1915 attempt was destroyed and the issued Victor take dates from September 26, 1917.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/dannyboy.htm' },
      { label: 'Wikipedia: Danny Boy', url: 'https://en.wikipedia.org/wiki/Danny_Boy' },
      { label: 'UCSB DAHR: Victor matrix C-16502 (Schumann-Heink)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/700001496' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 650. Ain’t She Sweet ─────────────
  {
    id: 'aint-she-sweet',
    rank: 650,
    title: 'Ain’t She Sweet',
    year: 1927,
    music: ['Milton Ager'],
    lyrics: ['Jack Yellen'],
    origin: 'Tin Pan Alley song of 1927, written by Milton Ager for his daughter.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/aintshesweet.htm',
    firstRecording: {
      performer: 'Gene Austin',
      recorded: '1927-03',
      certainty: 'earliest-known',
      note: 'Victor 20568, recorded in New York in March 1927 (day not given). Wikipedia calls it the original recording.',
    },
    facts: [
      'Milton Ager wrote it for his daughter, later the political commentator Shana Alexander.',
      'Gene Austin’s Victor record of March 1927 was the original recording.',
      'The Beatles taped it in Hamburg in June 1961 with Bert Kaempfert; their remake was released in 1964 and reached No. 19 in the US.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/aintshesweet.htm' },
      { label: 'Wikipedia: Ain’t She Sweet', url: 'https://en.wikipedia.org/wiki/Ain%27t_She_Sweet' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 651. Deep River ─────────────
  {
    id: 'deep-river',
    rank: 651,
    title: 'Deep River',
    year: null,
    music: ['Traditional'],
    lyrics: [],
    origin: 'African American spiritual.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/deepriver.htm',
    firstRecording: {
      performer: 'Oscar Seagle',
      recorded: '1916-12-02',
      certainty: 'earliest-known',
      note: 'Sweep: Columbia matrix 47205, recorded in New York on December 2, 1916 and issued on Columbia A2165 (1917), with H. T. Burleigh’s arrangement (DAHR, via search results; a St. Olaf article describes the Burleigh-Seagle record of December 1916). Earliest dated recording found; Marian Anderson (1923) and Paul Robeson (1927) came later.',
    },
    facts: [
      'The spiritual first appeared in print in J.B.T. Marsh’s 1876 book The Story of the Jubilee Singers.',
      'Harry T. Burleigh’s arrangement, in his 1916 collection, made it a concert favorite.',
      'Oscar Seagle recorded Burleigh’s arrangement for Columbia in December 1916; Marian Anderson (1923) and Paul Robeson (1927) recorded it later.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/deepriver.htm' },
      { label: 'Wikipedia: Deep River (song)', url: 'https://en.wikipedia.org/wiki/Deep_River_(song)' },
      { label: 'UCSB DAHR: Columbia matrix 47205 (Oscar Seagle)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000024488' },
      { label: 'St. Olaf American Music: Burleigh, Seagle and Deep River', url: 'https://pages.stolaf.edu/americanmusic/2023/09/27/burleigh-seagle-and-deep-river-collaboration-across-racial-lines-in-the-early-20th-century' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 652. Tune Up ─────────────
  {
    id: 'tune-up',
    rank: 652,
    title: 'Tune Up',
    year: 1953,
    music: ['Miles Davis'],
    lyrics: [],
    origin: 'Credited to Miles Davis, but generally believed to be by Eddie “Cleanhead” Vinson.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/tuneup.htm',
    firstRecording: {
      performer: 'Miles Davis',
      recorded: '1953-05-19',
      certainty: 'earliest-known',
      note: 'Prestige session at WOR Studios, New York; later issued on Blue Haze (1956). Sources agree on the date; no source calls it the first recording in so many words.',
    },
    facts: [
      'Eddie “Cleanhead” Vinson is generally thought to have written it, and gave Davis permission to record it.',
      'Davis first recorded it for Prestige on May 19, 1953 at WOR Studios in New York.',
      'The 1953 recording was released on Blue Haze in October 1956; Davis’s quintet also redid it in October 1956.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/tuneup.htm' },
      { label: 'Wikipedia: Tune Up', url: 'https://en.wikipedia.org/wiki/Tune_Up' },
      { label: 'Miles Ahead session database', url: 'https://plosin.com/milesAhead/Sessions.aspx?s=530519' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 653. Tain’t Nobody’s Business If I Do ─────────────
  {
    id: 'taint-nobodys-business-if-i-do',
    rank: 653,
    title: 'Tain’t Nobody’s Business If I Do',
    year: 1922,
    music: ['Porter Grainger', 'Everett Robbins'],
    lyrics: ['Porter Grainger', 'Everett Robbins'],
    origin: 'Vaudeville blues published in 1922.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/taintnobodysbusinessifido.htm',
    firstRecording: {
      performer: 'Anna Meyers with the Original Memphis Five',
      recorded: '1922-10-19',
      certainty: 'earliest-known',
      note: 'Recorded in New York as “’Tain’t Nobody’s Biz-ness if I Do”; Pathé Actuelle 78. Wikipedia names it the first recording.',
    },
    facts: [
      'Porter Grainger and Everett Robbins wrote it in 1922; Clarence Williams is sometimes listed as co-author.',
      'It became one of the first blues standards.',
      'Bessie Smith recorded it on April 26, 1923, and Jimmy Witherspoon’s 1947 version topped the 1949 R&B charts.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/taintnobodysbusinessifido.htm' },
      { label: 'Wikipedia: ’Tain’t Nobody’s Bizness If I Do', url: 'https://en.wikipedia.org/wiki/%27Tain%27t_Nobody%27s_Bizness_If_I_Do' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 654. Jordu ─────────────
  {
    id: 'jordu',
    rank: 654,
    title: 'Jordu',
    year: 1953,
    music: ['Duke Jordan'],
    lyrics: [],
    origin: 'Bebop composition by pianist Duke Jordan.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/jordu.htm',
    firstRecording: {
      performer: 'Duke Jordan Trio',
      recorded: '1954-01-28',
      certainty: 'earliest-known',
      note: 'Recorded in New York as “Minor Escamp” with Gene Ramey (bass) and Lee Abrams (drums); issued on Swing (Vogue). JazzStandards.com dates the tune 1953.',
    },
    facts: [
      'It was first recorded by Duke Jordan’s trio under the title “Minor Escamp”.',
      'Clifford Brown and Max Roach recorded it in Los Angeles on August 3, 1954, and are credited with popularizing it.',
      'Later versions include Barney Kessel (The Poll Winners, 1957) and Dizzy Gillespie (Birks’ Works, 1957).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/jordu.htm' },
      { label: 'Wikipedia: Jordu', url: 'https://en.wikipedia.org/wiki/Jordu' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 655. Peg O’ My Heart ─────────────
  {
    id: 'peg-o-my-heart',
    rank: 655,
    title: 'Peg O’ My Heart',
    year: 1913,
    music: ['Fred Fisher'],
    lyrics: ['Alfred Bryan'],
    origin: 'Tin Pan Alley song published in 1913, named after the play Peg o’ My Heart.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/pegomyheart.htm',
    firstRecording: {
      performer: 'Charles W. Harrison (Victor); a Trinity Choir Victor side of July 17, 1913 is also reported',
      recorded: '1913-07',
      certainty: 'earliest-known',
      note: 'DAHR lists Harrison’s Victor B-13628 as July 24, 1913; another source reports an earlier Trinity Choir record (July 17, 1913). Henry Burr’s Columbia version followed on August 1, 1913. Unresolved which was first.',
    },
    facts: [
      'Fred Fisher wrote the music and Alfred Bryan the words, publishing it in 1913.',
      'The title came from the hit play Peg o’ My Heart starring Laurette Taylor.',
      'The Harmonicats’ 1947 instrumental revival became a hit and is known for its echo effect.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/pegomyheart.htm' },
      { label: 'Wikipedia: Peg O’ My Heart', url: 'https://en.wikipedia.org/wiki/Peg_O%27_My_Heart' },
      { label: 'UCSB DAHR: Columbia A1404', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/190549' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 656. Take Five ─────────────
  {
    id: 'take-five',
    rank: 656,
    title: 'Take Five',
    year: 1960,
    music: ['Paul Desmond'],
    lyrics: [],
    origin: 'Dave Brubeck Quartet album Time Out (recorded 1959).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/takefive.htm',
    firstRecording: {
      performer: 'Dave Brubeck Quartet',
      recorded: '1959-07-01',
      certainty: 'earliest-known',
      note: 'CBS 30th Street Studio, New York; an earlier attempt on June 25, 1959 was abandoned. Issued on Time Out and as a single. JazzStandards.com dates the tune 1960.',
    },
    facts: [
      'Paul Desmond wrote it after drummer Joe Morello asked for something in 5/4 time.',
      'The quartet debuted it live at Newport on July 5, 1959, four days after the recording.',
      'It became a sleeper hit in 1961 and is the best-selling jazz single ever.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/takefive.htm' },
      { label: 'Wikipedia: Take Five', url: 'https://en.wikipedia.org/wiki/Take_Five' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 657. Nobody Else but Me ─────────────
  {
    id: 'nobody-else-but-me',
    rank: 657,
    title: 'Nobody Else but Me',
    year: 1946,
    music: ['Jerome Kern'],
    lyrics: ['Oscar Hammerstein II'],
    origin: '1946 Broadway revival of Show Boat.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/nobodyelsebutme.htm',
    firstRecording: {
      performer: 'Jan Clayton (Show Boat revival cast)',
      recorded: '1946',
      certainty: 'earliest-known',
      note: 'Cast album, 1946; exact session date not found. Wikipedia lists it as the first recording.',
    },
    facts: [
      'It was the last song Jerome Kern wrote before his death in November 1945.',
      'It was written for the 1946 Broadway revival of Show Boat, where Magnolia sings it.',
      'Later jazz readings include Bill Evans (1976–78) and Brad Mehldau (1997).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/nobodyelsebutme.htm' },
      { label: 'Wikipedia: Nobody Else but Me', url: 'https://en.wikipedia.org/wiki/Nobody_Else_but_Me' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 658. Ja-Da ─────────────
  {
    id: 'ja-da',
    rank: 658,
    title: 'Ja-Da',
    year: 1918,
    music: ['Bob Carleton'],
    lyrics: ['Bob Carleton'],
    origin: '1918 novelty song by Bob Carleton, full title “Ja Da, Ja Da, Jing, Jing, Jing!”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/jada.htm',
    firstRecording: {
      performer: 'Original New Orleans Jazz Band or Arthur Fields',
      recorded: '1918',
      certainty: 'earliest-known',
      note: 'Wikipedia lists both 1918 recordings without saying which came first; exact dates not found.',
    },
    facts: [
      'Alec Wilder called the tune “bone simple”.',
      'Alice Faye sang it in the 1939 film Rose of Washington Square.',
      'Hot Tuna reworked it as “Keep On Truckin’” in 1972.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/jada.htm' },
      { label: 'Wikipedia: Ja-Da', url: 'https://en.wikipedia.org/wiki/Ja-Da' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 659. No More ─────────────
  {
    id: 'no-more',
    rank: 659,
    title: 'No More',
    year: 1944,
    music: ['Toots Camarata'],
    lyrics: ['Bob Russell'],
    origin: '1944 song, first recorded by Billie Holiday for Decca.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/nomore.htm',
    firstRecording: {
      performer: 'Billie Holiday (Toots Camarata, arranger/conductor)',
      recorded: '1944-10-04',
      certainty: 'earliest-known',
      note: 'Decca, New York. Wikipedia names it as the first recording; no source says so in stronger terms.',
    },
    facts: [
      'Billie Holiday reportedly named it among her favorite songs.',
      'Toots Camarata conducted and arranged her Decca session.',
      'Later vocal versions include Dinah Washington (Dinah Jams, 1954) and June Christy (Fair and Warmer!, 1957).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/nomore.htm' },
      { label: 'Wikipedia: No More (1944 song)', url: 'https://en.wikipedia.org/wiki/No_More_(1944_song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 660. You Turned the Tables on Me ─────────────
  {
    id: 'you-turned-the-tables-on-me',
    rank: 660,
    title: 'You Turned the Tables on Me',
    year: 1936,
    music: ['Louis Alter'],
    lyrics: ['Sidney D. Mitchell'],
    origin: 'Film Sing, Baby, Sing (1936), performed by Alice Faye.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/youturnedthetablesonme.htm',
    firstRecording: {
      performer: 'Benny Goodman and His Orchestra (Helen Ward, vocal)',
      recorded: '1936-08-13',
      certainty: 'earliest-known',
      note: 'Victor 25391. Earliest recording Wikipedia documents; the film performance is not a recording.',
    },
    facts: [
      'Louis Alter and Sidney Mitchell wrote it for the 1936 film Sing, Baby, Sing, where Alice Faye sang it.',
      'Benny Goodman’s record with Helen Ward reached No. 3 on Your Hit Parade in November 1936.',
      'Goodman re-recorded it with Martha Tilton for the 1956 film The Benny Goodman Story.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/youturnedthetablesonme.htm' },
      { label: 'Wikipedia: You Turned the Tables on Me', url: 'https://en.wikipedia.org/wiki/You_Turned_the_Tables_on_Me' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

];
