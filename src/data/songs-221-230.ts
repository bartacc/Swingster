// Swingster catalog, tunes #221–#230 of https://www.jazzstandards.com/compositions/index.htm
//
// How this data was put together:
// - Song background ("facts") is paraphrased from each tune's JazzStandards.com page.
// - Recording dates are ORIGINAL session dates, never reissue dates. ClassicJazzStandards.com (CJS) has no
//   page for any tune in this batch, so dates come from Wikipedia song/album articles, the UCSB Discography
//   of American Historical Recordings (DAHR) and the JazzStandards.com text; where those give only a year
//   or disagree, the date is kept at the precision they agree on (see note fields).
// - Spotify matching is on hold (API access banned), so every song's recordings list is still empty. The
//   researched candidate versions are listed under "Pending Spotify match" in
//   research/first-recordings-221-230.md.

import type { Song } from '../catalog.ts';
import { wiki } from './helpers.ts';

export const songs: Song[] = [
  // ───────────────────────────── 221. Chelsea Bridge ─────────────────────────────
  {
    id: 'chelsea-bridge',
    rank: 221,
    title: 'Chelsea Bridge',
    year: 1941,
    music: ['Billy Strayhorn'],
    lyrics: [],
    origin: 'Instrumental written by Billy Strayhorn for the Duke Ellington Orchestra in 1941; no show or film.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/chelseabridge.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Famous Orchestra',
      recorded: '1941',
      certainty: 'earliest-known',
      note: 'The Ellington band’s 1941 Victor recording (the Blanton–Webster band) is the earliest recording found, but the search results disagree on the session date (September 1941 is the most often cited; February and December 1941 also turned up), so only the year is given. No source read says it was the first recording.',
    },
    facts: [
      'Strayhorn wrote it during the 1941 ASCAP radio ban, when Ellington needed new material by writers outside ASCAP; his son Mercer and Strayhorn were brought to California to supply it.',
      'Biographer David Hajdu calls it closer to Debussy than Ellington, an impressionist miniature that Strayhorn said was inspired by a painting by Whistler.',
      'Another author notes that Strayhorn had never seen Chelsea Bridge itself; his picture may really have shown Battersea Bridge, a little farther west.',
      'Ella Fitzgerald sang it wordlessly on her 1957 Duke Ellington Songbook, and the Four Freshmen recorded it in 1958 with an uncredited lyric attributed to Bill Comstock.',
      'Strayhorn himself recorded it on The Peaceful Side (1961) and again in a 1965 session with Willie Ruff on French horn and Clark Terry.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/chelseabridge.htm' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 222. Have You Met Miss Jones ─────────────────────────────
  {
    id: 'have-you-met-miss-jones',
    rank: 222,
    title: 'Have You Met Miss Jones',
    year: 1937,
    music: ['Richard Rodgers'],
    lyrics: ['Lorenz Hart'],
    origin: 'Broadway musical I’d Rather Be Right (1937); sung by Joy Hodges and Austin Marshall.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/haveyoumetmissjones.htm',
    firstRecording: {
      performer: 'Joe Rines and His Orchestra',
      recorded: '1937',
      certainty: 'earliest-known',
      note: 'Wikipedia lists Joe Rines and His Orchestra (1937) first, with a 1937 Benny Goodman Camel Caravan radio performance (with Teddy Wilson and Gene Krupa) next; it gives no exact dates, and it is not clear which came first. No source calls either the first recording.',
    },
    facts: [
      'I’d Rather Be Right was a satire of Washington politics starring George M. Cohan as President Roosevelt; it ran 290 performances.',
      'Nearly all its songs were topical and faded with the show; this ballad, sung by the young lovers, is the one that survived.',
      'The bridge, which moves through keys a major third apart, has been suggested as a possible inspiration for Coltrane’s Giant Steps.',
      'Female singers often change the title line to “Sir Jones”; Robbie Williams sang it in the 2001 film Bridget Jones’s Diary, which revived interest in the song.',
      'Tony Bennett used it as an album title, and it has been recorded by Ahmad Jamal, Red Garland, Cal Tjader and Stéphane Grappelli among many others.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/haveyoumetmissjones.htm' },
      wiki('Have_You_Met_Miss_Jones%3F'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 223. In Your Own Sweet Way ─────────────────────────────
  {
    id: 'in-your-own-sweet-way',
    rank: 223,
    title: 'In Your Own Sweet Way',
    year: 1955,
    music: ['Dave Brubeck'],
    lyrics: ['Iola Brubeck'],
    origin: 'Jazz composition by Dave Brubeck, copyrighted 1955 but written earlier; the title was given by Paul Desmond.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/inyourownsweetway.htm',
    firstRecording: {
      performer: 'Miles Davis Quintet (with Sonny Rollins)',
      recorded: '1956-03',
      certainty: 'earliest-known',
      note: 'Earliest dated studio recording found: Davis’s March 1956 pickup session with Sonny Rollins (issued on Collectors’ Items). Brubeck’s own solo-piano version was recorded April 18–19, 1956 (Wikipedia), but Wikipedia also says at least one earlier concert recording exists, so nothing is called the first. Exact day of the Davis session not confirmed (March 16, 1956 turned up but is not tied to this track).',
    },
    facts: [
      'Brubeck says he wrote it around 1952–53 in about half an hour, after Paul Desmond complained the quartet played almost only standards; Desmond supplied the title.',
      'The sheet music is copyrighted 1955, but Brubeck’s first released version was his solo piano album Brubeck Plays Brubeck (1956), recorded at home on an Ampex tape machine.',
      'Miles Davis recorded it twice in 1956, first with Sonny Rollins and then with John Coltrane, adding altered chords and an eight-bar interlude.',
      'Iola Brubeck wrote an unusual lyric about a charmer whose “sweet way” upends the world.',
      'Bill Evans recorded it twice in 1962, once solo and once with his trio.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/inyourownsweetway.htm' },
      wiki('In_Your_Own_Sweet_Way'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 224. Bugle Call Rag ─────────────────────────────
  {
    id: 'bugle-call-rag',
    rank: 224,
    title: 'Bugle Call Rag',
    year: 1922,
    music: ['Jack Pettis', 'Billy Meyers', 'Elmer Schoebel'],
    lyrics: [],
    origin: 'Dixieland and jazz-band instrumental, first recorded by the New Orleans Rhythm Kings under the title “Bugle Call Blues”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/buglecallrag.htm',
    firstRecording: {
      performer: 'New Orleans Rhythm Kings',
      recorded: '1922-08-29',
      certainty: 'documented',
      note: 'JazzStandards.com states this was the first recording; Wikipedia gives August 29, 1922, in Richmond, Indiana, for Gennett (4967-B). It was issued as “Bugle Call Blues”, possibly a labeling slip, but the tune was copyrighted as “Bugle Call Rag”.',
    },
    facts: [
      'The first record was issued under the title “Bugle Call Blues”; the published sheet music uses “Rag”.',
      'Henry “Red” Allen recorded it in 1932, and the Benny Goodman and Glenn Miller orchestras later made it a swing-era showpiece.',
      'Goodman’s arrangement by Deane Kincaide is built on short riffs and solos at a very fast tempo, designed to show off the band’s ensemble work.',
      'It spawned spin-offs: Ellington’s The Sergeant Was Shy reworks it, and Stuff Smith called his 1965 Paris version “Bugle Call Blues”.',
      'It appears in films including Orchestra Wives (1942), Stage Door Canteen (1943) and The Benny Goodman Story.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/buglecallrag.htm' },
      wiki('Bugle_Call_Rag'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 225. When You’re Smiling ─────────────────────────────
  {
    id: 'when-youre-smiling',
    rank: 225,
    title: 'When You’re Smiling',
    year: 1928,
    music: ['Mark Fisher', 'Larry Shay'],
    lyrics: ['Joe Goodwin'],
    origin: 'Tin Pan Alley pop song, popularized by Seger Ellis and then Louis Armstrong; no stage show.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/whenyouresmiling.htm',
    firstRecording: {
      performer: 'Seger Ellis',
      recorded: '1928',
      certainty: 'earliest-known',
      note: 'Wikipedia calls Seger Ellis’s 1928 record the first popular recording; no exact date or label found. JazzStandards.com says Ellis popularized the tune. Louis Armstrong’s first recording followed in 1929.',
    },
    facts: [
      'A song encyclopedia quoted on the page says Seger Ellis popularized it but Louis Armstrong made it a standard; Armstrong recorded it in 1929, 1932 and 1956.',
      'Armstrong’s version is heard in the 1984 film The Cotton Club; Frank Sinatra sang it in Meet Danny Wilson (1952).',
      'Gunther Schuller singled out the January 1938 Billie Holiday and Lester Young recording, led by Teddy Wilson, as a superior example of their partnership.',
      'The lyric is a plain advice to stay cheerful: smile and the whole world smiles with you.',
      'It has been recorded by Count Basie, Stan Kenton, Duke Ellington, Dave Brubeck, Art Pepper and Joe Pass, plus many Dixieland groups.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/whenyouresmiling.htm' },
      wiki('When_You%27re_Smiling'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 226. I’m Coming Virginia ─────────────────────────────
  {
    id: 'im-coming-virginia',
    rank: 226,
    title: 'I’m Coming Virginia',
    year: 1927,
    music: ['Donald Heywood'],
    lyrics: ['Will Marion Cook'],
    origin: 'Popular song recorded by Ethel Waters in 1926 and featured in her 1927 Broadway revue Africana; also known as “I’m Comin’ Home Virginia”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/imcomingvirginia.htm',
    firstRecording: {
      performer: 'Ethel Waters (with Will Marion Cook’s Singing Orchestra)',
      recorded: '1926-09-18',
      certainty: 'earliest-known',
      note: 'Date from Wikipedia and from redhotjazz.com as quoted on JazzStandards.com; Columbia. JazzStandards.com says Waters popularized the song, not that this was the first recording.',
    },
    facts: [
      'Ethel Waters recorded it in September 1926; in her autobiography she appears to credit Heywood with both words and music, though JazzStandards.com lists Will Marion Cook as lyricist.',
      'She sang it in Africana (1927), her first Broadway show, which gave Broadway audiences their first theatre hearing of the song.',
      'Bix Beiderbecke’s May 1927 cornet feature with Frankie Trumbauer’s group, backed by Eddie Lang on guitar, made it a favorite among jazz musicians.',
      'Bobby Hackett recreated Bix’s solo at Benny Goodman’s 1938 Carnegie Hall concert.',
      'Alec Wilder called it an unusual and very good song, a 24-measure tune with continuous motion.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/imcomingvirginia.htm' },
      wiki('I%27m_Coming_Virginia'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 227. I Hear a Rhapsody ─────────────────────────────
  {
    id: 'i-hear-a-rhapsody',
    rank: 227,
    title: 'I Hear a Rhapsody',
    year: 1940,
    music: ['George Fragos', 'Jack Baker', 'Dick Gasparre'],
    lyrics: ['George Fragos', 'Jack Baker', 'Dick Gasparre'],
    origin: 'Pop song of 1940–41 with no stage origin; sung by Tony Martin in the 1952 film Clash by Night.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/iheararhapsody.htm',
    firstRecording: {
      performer: 'Charlie Barnet and His Orchestra (Bob Carroll, vocal)',
      recorded: '1940-10-14',
      certainty: 'earliest-known',
      note: 'Earliest dated recording in the Wikipedia article (Bluebird, issued 1941); Jimmy Dorsey followed on 1940-12-09. No source calls it the first recording.',
    },
    facts: [
      'The three writers share equal credit for both words and music; Gasparre was a pianist who led a society orchestra.',
      'In 1941 it charted for Jimmy Dorsey (two weeks at No. 1), Charlie Barnet (five weeks at No. 2), Dinah Shore and Al Donahue.',
      'Frank Sinatra revived it in 1952, and Tony Martin sang it in the film noir Clash by Night, whose soundtrack included jazzmen Benny Carter and Coleman Hawkins.',
      'Chris Tyle says John Coltrane’s 1957 hard-bop version arguably put the tune into the jazz vernacular; Jackie McLean recorded it the same year.',
      'Bill Evans and Jim Hall played it as a slow ballad on Undercurrent (1962).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/iheararhapsody.htm' },
      wiki('I_Hear_a_Rhapsody'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 228. Spring Is Here ─────────────────────────────
  {
    id: 'spring-is-here',
    rank: 228,
    title: 'Spring Is Here',
    year: 1938,
    music: ['Richard Rodgers'],
    lyrics: ['Lorenz Hart'],
    origin: 'Broadway musical I Married an Angel (1938); introduced by Dennis King and Vivienne Segal.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/springishere.htm',
    firstRecording: {
      performer: 'Leo Reisman and His Orchestra (Felix Knight, vocal)',
      recorded: '1938-05-05',
      certainty: 'earliest-known',
      note: 'DAHR gives May 5, 1938, New York (Victor 25842, matrix BS-022989). It is the earliest dated recording found, not stated to be the first.',
    },
    facts: [
      'Rodgers and Hart wrote two songs called “Spring Is Here”; the 1929 show of that name had an upbeat number that was forgotten, and the jazz ballad comes from I Married an Angel.',
      'I Married an Angel ran 338 performances, with ballets choreographed by George Balanchine.',
      'Leo Reisman’s record (with Felix Knight) reached No. 14 in 1938, and Buddy Clark’s reached No. 19.',
      'Alec Wilder called it a “shattering ballad”; the closing line “Spring is here, I hear” is much admired.',
      'Chris Connor, Ella Fitzgerald, Bill Evans and Bobby Hutcherson are among those who recorded it.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/springishere.htm' },
      { label: 'UCSB DAHR: Victor matrix BS-022989', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200032278' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 229. I’m Beginning to See the Light ─────────────────────────────
  {
    id: 'im-beginning-to-see-the-light',
    rank: 229,
    title: 'I’m Beginning to See the Light',
    year: 1944,
    music: ['Duke Ellington', 'Johnny Hodges', 'Harry James'],
    lyrics: ['Don George'],
    origin: 'Pop song of 1944 with no stage origin; later featured in the Broadway revue Sophisticated Ladies (1981).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/imbeginningtoseethelight.htm',
    firstRecording: {
      performer: 'Harry James and His Orchestra (Kitty Kallen, vocal)',
      recorded: '1944-11-21',
      certainty: 'earliest-known',
      note: 'Wikipedia dates the James/Columbia session to November 21, 1944, ten days before Ellington’s (December 1, 1944, with Joya Sherrill). No source says it was the first recording.',
    },
    facts: [
      'Ellington and Harry James worked Johnny Hodges’s melody into a song, and Don George wrote the lyric.',
      'It charted three times in 1945: Harry James with Kitty Kallen went to No. 1, Ellington with Joya Sherrill to No. 6, and Ella Fitzgerald with the Ink Spots to No. 5.',
      'Joya Sherrill was only seventeen and had just joined the Ellington band when they recorded it.',
      'George’s lyric lists lantern-shine and other images of light, and ends by mixing light and heat.',
      'Paul Weston and Jo Stafford, as Jonathan and Darlene Edwards, parodied it out of key.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/imbeginningtoseethelight.htm' },
      wiki('I%27m_Beginning_to_See_the_Light'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 230. Just in Time ─────────────────────────────
  {
    id: 'just-in-time',
    rank: 230,
    title: 'Just in Time',
    year: 1956,
    music: ['Jule Styne'],
    lyrics: ['Betty Comden', 'Adolph Green'],
    origin: 'Broadway musical Bells Are Ringing (1956); introduced by Sydney Chaplin, and later sung by Judy Holliday and Dean Martin in the 1960 film.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/justintime.htm',
    firstRecording: {
      performer: 'Tony Bennett',
      recorded: '1956-09-19',
      certainty: 'earliest-known',
      note: 'Wikipedia: Bennett recorded it September 19, 1956 (Columbia, single issued October 8, 1956). The original-cast album date was not found, so an earlier cast recording cannot be ruled out.',
    },
    facts: [
      'Styne first played the tune at parties; Comden and Green wanted something like a Vincent Youmans number, with a simple melody over changing bass harmony.',
      'The melody uses essentially two notes until the release; Styne said Youmans inspired the repeated-figure idea.',
      'Bells Are Ringing ran a record-breaking 926 performances and won Tonys for Judy Holliday and Sydney Chaplin.',
      'Gerry Mulligan, who plays Holliday’s blind date in the film, became involved with her, and they recorded Holliday with Mulligan in 1961.',
      'Tony Bennett had a hit with it, and Sinatra’s swinging Billy May arrangement from 1958 is among the best known.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/justintime.htm' },
      wiki('Just_in_Time_(song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },
];
