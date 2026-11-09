// Swingster catalog, tunes #321–#340 of https://www.jazzstandards.com/ (LIGHT tier: JazzStandards.com has
// only a stub page for each of these).
//
// How this data was put together:
// - Credits (music / lyrics) come from the JazzStandards.com stub page, checked against Wikipedia where a
//   song article exists.
// - Facts are paraphrased from Wikipedia and, where noted, other pages listed in each song's sources.
// - Recording dates are ORIGINAL session dates, never reissue dates. None of these songs has a
//   ClassicJazzStandards.com page, so the earliest recordings come from Wikipedia and DAHR (UCSB).
// - Spotify is not being used for this batch, so every song's recordings list is empty. The candidate
//   versions are listed under "Pending Spotify match" in research/first-recordings-321-340.md.

import type { Song } from '../catalog.ts';
import { wiki } from './helpers.ts';

export const songs: Song[] = [
  // ───────────────────────────── 321. Bemsha Swing ─────────────────────────────
  {
    id: 'bemsha-swing',
    rank: 321,
    title: 'Bemsha Swing',
    year: 1952,
    music: ['Thelonious Monk', 'Denzil Best'],
    lyrics: [],
    origin: 'Instrumental co-written by pianist Thelonious Monk and drummer Denzil Best; first recorded by Monk’s trio for Prestige.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/bemshaswing.htm',
    firstRecording: {
      performer: 'Thelonious Monk Trio',
      recorded: '1952-12-18',
      certainty: 'earliest-known',
      note: 'Prestige session at Beltone Studios, New York, later issued on the Thelonious Monk Trio album. Search results state it was first recorded on this date, but I did not read a page that says so outright, and the drummer on the session is reported inconsistently.',
    },
    facts: [
      'The tune was copyrighted under the spelling “Bimsha Swing”, a nod to “Bimshire”, a nickname for Barbados, the home of Denzil Best’s family.',
      'Best, a bebop drummer, shares the writing credit with Monk.',
      'Its short, bouncing theme became a favourite for later pianists and for horn players such as John Coltrane, who recorded it with Don Cherry.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/bemshaswing.htm' },
      wiki('List_of_compositions_by_Thelonious_Monk', 'Wikipedia: Monk compositions'),
      { label: 'Boise Jazz Society: What’s in a Name?', url: 'https://boisejazzsociety.org/jazznotes/whats-in-a-name' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 322. Please Send Me Someone to Love ─────────────────────────────
  {
    id: 'please-send-me-someone-to-love',
    rank: 322,
    title: 'Please Send Me Someone to Love',
    year: 1950,
    music: ['Percy Mayfield'],
    lyrics: ['Percy Mayfield'],
    origin: 'Rhythm-and-blues ballad written and first recorded by Percy Mayfield for Specialty Records.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/pleasesendmesomeonetolove.htm',
    firstRecording: {
      performer: 'Percy Mayfield',
      recorded: '1950-08-16',
      certainty: 'earliest-known',
      note: 'Mayfield’s own Specialty record, cut in Hollywood on this date and released that September; produced by Art Rupe. Wikipedia describes it as the original but does not say in so many words that no earlier recording exists.',
    },
    facts: [
      'Mayfield’s record topped Billboard’s R&B chart for two weeks and stayed on it for 27 weeks, making it his biggest hit.',
      'Critics hear in the lyric both a love song and a plea for a world without prejudice.',
      'It has been taken up by singers across genres, from Dinah Washington (1951) and the Moonglows (1957) to Sade for the Philadelphia soundtrack (1993).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/pleasesendmesomeonetolove.htm' },
      wiki('Please_Send_Me_Someone_to_Love'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 323. A Child Is Born ─────────────────────────────
  {
    id: 'a-child-is-born',
    rank: 323,
    title: 'A Child Is Born',
    year: 1969,
    music: ['Thad Jones'],
    lyrics: ['Alec Wilder'],
    origin: 'Instrumental ballad by trumpeter-composer Thad Jones, written not long after he co-founded the Thad Jones/Mel Lewis Orchestra; Alec Wilder added words later.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/achildisborn.htm',
    firstRecording: {
      performer: 'Richard Davis (Roland Hanna, piano)',
      recorded: '1969',
      certainty: 'earliest-known',
      note: 'Wikipedia says the piece was first recorded by Richard Davis’s band with Roland Hanna on the album Muses for Richard Davis (MPS, recorded in Germany, 1969). Exact session date not found. The Thad Jones/Mel Lewis version on Consummation was cut at A&R Studios in January and May 1970.',
    },
    facts: [
      'Wikipedia traces the first recording to Richard Davis’s 1969 album, a few months before Thad Jones’s own big-band version on Consummation (1970).',
      'The original performance has no lyrics; Alec Wilder wrote his words afterwards, independently, after hearing the music.',
      'Roland Hanna, who played on that first recording, is reported to have claimed the tune as his own, although his album introduces it as Thad Jones’s.',
      'Because of its title and gentle mood it is a regular on jazz Christmas albums.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/achildisborn.htm' },
      wiki('A_Child_Is_Born_(jazz_standard)'),
      { label: 'KUVO: Stories of Standards', url: 'https://www.kuvo.org/?p=21722' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 324. Born to Be Blue ─────────────────────────────
  {
    id: 'born-to-be-blue',
    rank: 324,
    title: 'Born to Be Blue',
    year: 1946,
    music: ['Mel Tormé', 'Robert Wells'],
    lyrics: ['Mel Tormé', 'Robert Wells'],
    origin: 'Torch song by Mel Tormé and Robert Wells, written the same year as their “The Christmas Song”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/borntobeblue.htm',
    firstRecording: {
      performer: 'Mel Tormé (Sonny Burke and His Orchestra)',
      recorded: '1946-06-04',
      certainty: 'earliest-known',
      note: 'uDiscover Music describes this as Tormé’s first cut of the song, with Sonny Burke’s orchestra. DAHR dates a Charlie Spivak Orchestra version to 1947-01-24. I did not read a source saying outright that no earlier record exists.',
    },
    facts: [
      'Tormé wrote it with his regular partner Robert Wells, the lyricist of “The Christmas Song”.',
      'Tormé’s original was not a hit, but it grew into one of his most admired torch songs.',
      'It later became a favourite of instrumentalists, from Grant Green and Wes Montgomery to Chet Baker, whose life story inspired a 2015 film of the same name.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/borntobeblue.htm' },
      wiki('Born_to_Be_Blue_(Mel_Torm%C3%A9_song)'),
      { label: 'uDiscover Music: Born To Be Blue', url: 'https://www.udiscovermusic.com/stories/mel-torme-born-to-be-blue-song/' },
      { label: 'UCSB DAHR: Robert Wells', url: 'https://adp.library.ucsb.edu/names/359266' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 325. Midnight Sun ─────────────────────────────
  {
    id: 'midnight-sun',
    rank: 325,
    title: 'Midnight Sun',
    year: 1947,
    music: ['Lionel Hampton', 'Sonny Burke'],
    lyrics: ['Johnny Mercer'],
    origin: 'Instrumental by Lionel Hampton and Sonny Burke (JazzStandards.com credits Burke under his full name, J. Francis Burke); Johnny Mercer added a lyric in the 1950s.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/midnightsun.htm',
    firstRecording: {
      performer: 'Lionel Hampton and His Orchestra',
      recorded: '1947-11-10',
      certainty: 'earliest-known',
      note: 'Los Angeles, Decca matrix L 4546, with solos by Hampton and trumpeter Wendell Culley, per a Wikipedia mirror and a discography entry. I did not check DAHR directly.',
    },
    facts: [
      'It began as an instrumental feature for Hampton’s big band, with Sonny Burke, a Decca arranger and producer, as co-writer.',
      'Sources give 1954 for Mercer’s lyric; one account has him starting the words while driving from Palm Springs to Los Angeles after hearing the tune on the radio.',
      'Wikipedia’s dedicated article lists the 1947 song under Hampton and Burke, with Mercer’s lyric added later.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/midnightsun.htm' },
      wiki('Midnight_Sun_(Lionel_Hampton_and_Sonny_Burke_song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 326. Winter Wonderland ─────────────────────────────
  {
    id: 'winter-wonderland',
    rank: 326,
    title: 'Winter Wonderland',
    year: 1934,
    music: ['Felix Bernard'],
    lyrics: ['Richard B. Smith'],
    origin: 'Popular song published in 1934; first recorded by bandleader Richard Himber.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/winterwonderland.htm',
    firstRecording: {
      performer: 'Richard Himber and His Orchestra',
      recorded: '1934',
      certainty: 'earliest-known',
      note: 'Wikipedia says Himber made the original recording but gives no session date.',
    },
    facts: [
      'Lyricist Richard B. Smith reportedly drew on the snow in a park in his home town of Honesdale, Pennsylvania, and wrote the words while being treated for tuberculosis in a Scranton sanatorium.',
      'A children’s version printed in 1947 swapped the romantic bridge (a snowman parson) for a circus clown.',
      'More than 200 artists have covered it; ASCAP named the Eurythmics’ 1987 recording the most-performed version in 2007.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/winterwonderland.htm' },
      wiki('Winter_Wonderland'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 327. Blue and Sentimental ─────────────────────────────
  {
    id: 'blue-and-sentimental',
    rank: 327,
    title: 'Blue and Sentimental',
    year: 1938,
    music: ['Count Basie', 'Jerry Livingston'],
    lyrics: ['Mack David'],
    origin: 'Written for the Count Basie Orchestra and recorded by it in 1938.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/blueandsentimental.htm',
    firstRecording: {
      performer: 'Count Basie and His Orchestra',
      recorded: '1938-06-06',
      certainty: 'earliest-known',
      note: 'Date from Wikipedia’s list of recordings; JazzStandards.com credits Basie, Mack David and Jerry Livingston. Wikipedia does not call it the first recording outright.',
    },
    facts: [
      'The song was written and first recorded in 1938, credited to Basie with songwriters Jerry Livingston and Mack David.',
      'Basie cut it again in 1947 with a vocal by Bob Bailey, and that version charted briefly in 1948.',
      'Ike Quebec later recorded an album named after the tune (released 1962), and it has since been a tenor-sax ballad favourite.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/blueandsentimental.htm' },
      wiki('Blue_and_Sentimental'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 328. Will You Still Be Mine ─────────────────────────────
  {
    id: 'will-you-still-be-mine',
    rank: 328,
    title: 'Will You Still Be Mine',
    year: 1940,
    music: ['Matt Dennis'],
    lyrics: ['Tom Adair'],
    origin: 'Song by Matt Dennis and Tom Adair, first recorded by Connie Haines with the Tommy Dorsey Orchestra.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/willyoustillbemine.htm',
    firstRecording: {
      performer: 'Tommy Dorsey and His Orchestra (Connie Haines, vocal)',
      recorded: '1941',
      certainty: 'earliest-known',
      note: 'Victor matrix BS-060900, listed by DAHR as 1941-02-17 in one source I saw, while another account puts Haines’s vocal about two weeks after the Feb. 17 session, so only the year is used. The recording has not been verified to be the first.',
    },
    facts: [
      'Lyricist Tom Adair showed Matt Dennis the lyric in 1940 and Dennis wrote the tune; he gave it to Tommy Dorsey, whose band recorded it.',
      'The same pair wrote “Everything Happens to Me”, which Frank Sinatra introduced with the Dorsey band.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/willyoustillbemine.htm' },
      { label: 'Steyn Online: Everything Happens to Me', url: 'https://www.steynonline.com/6935/everything-happens-to-me' },
      { label: 'UCSB DAHR: Matt Dennis', url: 'https://adp.library.ucsb.edu/index.php/talent/refer/153638' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 329. Fascinating Rhythm ─────────────────────────────
  {
    id: 'fascinating-rhythm',
    rank: 329,
    title: 'Fascinating Rhythm',
    year: 1924,
    music: ['George Gershwin'],
    lyrics: ['Ira Gershwin'],
    origin: 'Broadway musical Lady, Be Good! (1924), introduced by Cliff Edwards with Fred and Adele Astaire. Also known as “Fascinatin’ Rhythm”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/fascinatingrhythm.htm',
    firstRecording: {
      performer: 'Cliff “Ukulele Ike” Edwards',
      recorded: '1924-12-18',
      certainty: 'earliest-known',
      note: 'Edwards, who introduced the song on stage, recorded it for Perfect (115690). Wikipedia lists it as the earliest dated session; later December 1924 sessions include Sam Lanin (Dec. 24) and Paul Whiteman (Dec. 29).',
    },
    facts: [
      'The song was published on December 12, 1924, and Cliff Edwards recorded it six days later.',
      'Tony Bennett, billed as Joe Bari, recorded it in 1949; his 2018 duet with Diana Krall earned a Guinness record for the longest gap between two recordings of one song by the same artist.',
      'Its stuttering riff is said to have inspired the main riff of Deep Purple’s “Burn” (1974).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/fascinatingrhythm.htm' },
      wiki('Fascinating_Rhythm'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 330. On the Street Where You Live ─────────────────────────────
  {
    id: 'on-the-street-where-you-live',
    rank: 330,
    title: 'On the Street Where You Live',
    year: 1956,
    music: ['Frederick Loewe'],
    lyrics: ['Alan Jay Lerner'],
    origin: 'Broadway musical My Fair Lady (1956), sung by Freddy Eynsford-Hill (John Michael King in the original cast).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/onthestreetwhereyoulive.htm',
    firstRecording: {
      performer: 'Original Broadway cast of My Fair Lady (John Michael King; Franz Allers conducting)',
      recorded: '1956-03',
      certainty: 'earliest-known',
      note: 'The cast album was recorded at Columbia’s 30th Street Studio in New York; catalogues give March 25, 1956, while Wikipedia’s album infobox says March 24, so only the month is used. It was released April 2, 1956. Wikipedia’s song article names only Vic Damone and Bing Crosby (radio) among the 1956 versions, and I did not find Damone’s session date.',
    },
    facts: [
      'In the show Freddy Eynsford-Hill sings it; in the 1964 film Bill Shirley dubbed it for Jeremy Brett.',
      'Vic Damone’s recording reached No. 1 on the UK singles chart in 1958 and closes the first episode of Mad Men.',
      'Jazz players adopted it quickly; Shelly Manne and his friends recorded it on a My Fair Lady album.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/onthestreetwhereyoulive.htm' },
      wiki('On_the_Street_Where_You_Live'),
      wiki('My_Fair_Lady_(Broadway_cast_recording)', 'Wikipedia: cast recording'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 331. When It’s Sleepy Time Down South ─────────────────────────────
  {
    id: 'when-its-sleepy-time-down-south',
    rank: 331,
    title: 'When It’s Sleepy Time Down South',
    year: 1931,
    music: ['Clarence Muse', 'Leon René', 'Otis René'],
    lyrics: ['Clarence Muse', 'Leon René', 'Otis René'],
    origin: 'Song by Clarence Muse and the René brothers, sung by Nina Mae McKinney in the film Safe in Hell (1931). Also known as “Sleepy Time Down South”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/whenitssleepytimedownsouth.htm',
    firstRecording: {
      performer: 'Louis Armstrong and His Orchestra',
      recorded: '1931-04-20',
      certainty: 'earliest-known',
      note: 'Recorded April 20, 1931, released that November; Wikipedia lists it as the earliest dated version but does not call it the first recording.',
    },
    facts: [
      'Armstrong made it his theme song and recorded it almost a hundred times.',
      'Its lyric about the Great Migration contains racial stereotypes, and Armstrong’s popularity with some African-American listeners suffered because of it, though it also widened his audience.',
      'Paul Whiteman’s record with Mildred Bailey was a popular version in 1931 as well.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/whenitssleepytimedownsouth.htm' },
      wiki('When_It%27s_Sleepy_Time_Down_South'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 332. Never Let Me Go ─────────────────────────────
  {
    id: 'never-let-me-go',
    rank: 332,
    title: 'Never Let Me Go',
    year: 1956,
    music: ['Jay Livingston'],
    lyrics: ['Raymond B. Evans'],
    origin: 'Written by Jay Livingston and Ray Evans for the Paramount film The Scarlet Hour (1956), where it was sung by Nat King Cole. Not the same song as Johnny Ace’s 1954 “Never Let Me Go”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/neverletmego.htm',
    firstRecording: {
      performer: 'Nat King Cole',
      recorded: '1956',
      certainty: 'earliest-known',
      note: 'Cole sang it in The Scarlet Hour and recorded it for Capitol (a UK 78 with it as the B-side appeared in May 1956). A catalogue entry gives a Cole/Riddle session window of 1955-12-20 to 1956-01-21, but I could not tie it to this song, so only the year is used.',
    },
    facts: [
      'The songwriting team of Jay Livingston and Ray Evans wrote it for the film The Scarlet Hour.',
      'Nat King Cole sang it in the film and recorded it for Capitol.',
      'Don’t confuse it with Johnny Ace’s 1954 R&B song of the same title.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/neverletmego.htm' },
      wiki('Never_Let_Me_Go_(song)', 'Wikipedia: Never Let Me Go (disambiguation)'),
      { label: 'Livingston and Evans: Never Let Me Go', url: 'https://livingstonandevans.com/never-let-me-go/' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 333. My Favorite Things ─────────────────────────────
  {
    id: 'my-favorite-things',
    rank: 333,
    title: 'My Favorite Things',
    year: 1959,
    music: ['Richard Rodgers'],
    lyrics: ['Oscar Hammerstein II'],
    origin: 'Broadway musical The Sound of Music (1959), introduced by Mary Martin as Maria. Also spelled “My Favourite Things”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/myfavoritethings.htm',
    firstRecording: {
      performer: 'Original Broadway cast of The Sound of Music (Mary Martin)',
      recorded: '1959',
      certainty: 'earliest-known',
      note: 'Wikipedia lists the 1959 cast recording but gives no session date; Mark Murphy’s 1961 version is the earliest dated jazz recording it names.',
    },
    facts: [
      'John Coltrane recorded a roughly 14-minute version in E minor in October 1960; released in March 1961 as the title track of My Favorite Things, it became his signature concert piece.',
      'Julie Andrews first sang it on a 1961 Garry Moore Show Christmas special, years before the 1965 film.',
      'Its winter imagery made it a Christmas standard, and Ariana Grande’s “7 Rings” (2019) interpolates the melody.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/myfavoritethings.htm' },
      wiki('My_Favorite_Things_(song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 334. Poinciana ─────────────────────────────
  {
    id: 'poinciana',
    rank: 334,
    title: 'Poinciana',
    year: 1936,
    music: ['Nat Simon'],
    lyrics: ['Buddy Bernier'],
    origin: 'Popular song (1936) developed from a Cuban folk song, “La canción del árbol”; Spanish words by Manuel Lliso. Also known as “Song of the Tree”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/poinciana.htm',
    firstRecording: {
      performer: 'Bing Crosby',
      recorded: '1943-10-01',
      certainty: 'earliest-known',
      note: 'Wikipedia gives this as the earliest dated recording; it also mentions a 1943 Glenn Miller Army Air Force Band version with no date. Other sources say Miller played it in the late 1930s, and Benny Carter and Crosby both released it in 1944, so an earlier record cannot be ruled out.',
    },
    facts: [
      'Simon said the tune came to him in a Manhattan restaurant, where he sketched it on a tablecloth; Bernier wrote his words in about half an hour from a postcard of a royal poinciana tree.',
      'It was overlooked for years, partly because it ran longer than the usual song, until Jerry Wald’s band featured it in 1943.',
      'Ahmad Jamal’s 1958 Pershing recording turned it into a jazz hit and a signature piece.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/poinciana.htm' },
      wiki('Poinciana_(song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 335. Bewitched ─────────────────────────────
  {
    id: 'bewitched',
    rank: 335,
    title: 'Bewitched',
    year: 1941,
    music: ['Richard Rodgers'],
    lyrics: ['Lorenz Hart'],
    origin: 'Broadway musical Pal Joey (opened December 25, 1940), introduced by Vivienne Segal. Full title “Bewitched, Bothered and Bewildered”; published 1941.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/bewitched.htm',
    firstRecording: {
      performer: 'Doris Day with The Mellomen (John Rarig, conductor)',
      recorded: '1949-05-13',
      certainty: 'earliest-known',
      note: 'Columbia 38698. Wikipedia lists it as the earliest dated recording but does not call it the first, and I did not find 1940s cast-related records, so an earlier one is possible.',
    },
    facts: [
      'Vivienne Segal introduced it on Broadway and sang it again as a reprise in Pal Joey.',
      'The song only became a hit in 1950, when Mel Tormé and Gordon Jenkins both charted with it.',
      'Cartoonist Walt Kelly named three bat characters in his Pogo strip Bewitched, Bothered and Bemildred.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/bewitched.htm' },
      wiki('Bewitched,_Bothered_and_Bewildered'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 336. The Lady Is a Tramp ─────────────────────────────
  {
    id: 'the-lady-is-a-tramp',
    rank: 336,
    title: 'The Lady Is a Tramp',
    year: 1937,
    music: ['Richard Rodgers'],
    lyrics: ['Lorenz Hart'],
    origin: 'Broadway musical Babes in Arms (1937), introduced by Mitzi Green.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/theladyisatramp.htm',
    firstRecording: {
      performer: 'Tommy Dorsey and His Clambake Seven (Edythe Wright, vocal)',
      recorded: '1937-09-11',
      certainty: 'earliest-known',
      note: 'DAHR lists Victor matrix BS-013522 with this date. Midge Williams, Sophie Tucker and Bernie Cummins also recorded it in 1937, but I found no session dates for them, so one of them could be earlier.',
    },
    facts: [
      'The lyric is sarcasm: “tramp” does not literally mean what it sounds like but mocks the pretensions of New York high society.',
      'Frank Sinatra sang it in the 1957 film Pal Joey (the song is not in the stage show) and made it a signature number.',
      'Buddy Greco updated the lyrics with 1950s references.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/theladyisatramp.htm' },
      wiki('The_Lady_Is_a_Tramp'),
      { label: 'UCSB DAHR: recordings made 1937-09-11', url: 'https://adp.library.ucsb.edu/index.php/date/browse/1937-09-11' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 337. Isn’t It Romantic ─────────────────────────────
  {
    id: 'isnt-it-romantic',
    rank: 337,
    title: 'Isn’t It Romantic',
    year: 1932,
    music: ['Richard Rodgers'],
    lyrics: ['Lorenz Hart'],
    origin: 'Paramount film Love Me Tonight (1932), sung by Maurice Chevalier and Jeanette MacDonald.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/isntitromantic.htm',
    firstRecording: {
      performer: 'Jeanette MacDonald',
      recorded: '1932-07-05',
      certainty: 'earliest-known',
      note: 'Victor 24067 (English version), per Wikipedia. Harold Stern’s Columbia version is also from 1932 but undated, so it is not ruled out.',
    },
    facts: [
      'In the film the tune passes from Chevalier’s tailor to a customer, a cabby, a composer, soldiers and gypsies before reaching the princess.',
      'Alec Wilder called it “a perfect song”.',
      'The film’s version ranks No. 73 on AFI’s 100 Years…100 Songs.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/isntitromantic.htm' },
      wiki('Isn%27t_It_Romantic%3F'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 338. Deed I Do ─────────────────────────────
  {
    id: 'deed-i-do',
    rank: 338,
    title: '‘Deed I Do',
    year: 1926,
    music: ['Fred Rose'],
    lyrics: ['Walter Hirsch'],
    origin: 'Popular song of 1926, introduced by vaudeville performer S. L. Stambaugh.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/deedido.htm',
    firstRecording: {
      performer: 'Ben Pollack and His Californians',
      recorded: '1926-12-09',
      certainty: 'earliest-known',
      note: 'DAHR gives 1926-12-09 for Victor matrix BVE-37219, while a discography gives 12-17 in Chicago; Wikipedia says December 1926. One source alone mentions an Al Lentz Dance Orchestra recording of 1926-11-03, which I could not confirm.',
    },
    facts: [
      'Ben Pollack’s December 1926 session was the debut recording of a young Benny Goodman.',
      'Ben Bernie’s record helped popularise the song, and Ruth Etting’s and Johnny Marvin’s versions were top-ten hits in 1927.',
      'Lena Horne revived it in 1948, reaching No. 26 on the US charts.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/deedido.htm' },
      wiki('%27Deed_I_Do'),
      { label: 'UCSB DAHR: matrix BVE-37219', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800011472' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 339. Can’t Help Lovin’ Dat Man ─────────────────────────────
  {
    id: 'cant-help-lovin-dat-man',
    rank: 339,
    title: 'Can’t Help Lovin’ Dat Man',
    year: 1927,
    music: ['Jerome Kern'],
    lyrics: ['Oscar Hammerstein II'],
    origin: 'Broadway musical Show Boat (1927), associated with Helen Morgan as Julie. Also known as “Can’t Help Lovin’ That Man” and “Can’t Help Lovin’ Dat Gal”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/canthelplovindatman.htm',
    firstRecording: {
      performer: 'Helen Morgan',
      recorded: '1928',
      certainty: 'earliest-known',
      note: 'Victor matrix BVE-42442, issued on Victor 21238. DAHR gives 1928-02-14 but another source gives April 23, 1928, so only the year is used. A 1927 chart listing mentions a Ben Bernie version I could not date, so this may not be the earliest.',
    },
    facts: [
      'The song is written in a blues style and belongs to Julie, a biracial character in Show Boat.',
      'In the 1951 film the song becomes a straight love song and the verse about its African-American folk origins is cut.',
      'The words and music entered the public domain in the United States on January 1, 2023.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/canthelplovindatman.htm' },
      wiki('Can%27t_Help_Lovin%27_Dat_Man'),
      { label: 'UCSB DAHR: matrix BVE-42442', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800016679' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 340. In the Wee Small Hours of the Morning ─────────────────────────────
  {
    id: 'in-the-wee-small-hours-of-the-morning',
    rank: 340,
    title: 'In the Wee Small Hours of the Morning',
    year: 1955,
    music: ['David A. Mann'],
    lyrics: ['Bob Hilliard'],
    origin: 'Written by David Mann and Bob Hilliard; introduced on record as the title track of Frank Sinatra’s 1955 album In the Wee Small Hours. Also known as “Wee Small Hours”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/intheweesmallhoursofthemorning.htm',
    firstRecording: {
      performer: 'Frank Sinatra',
      recorded: '1955-02-17',
      certainty: 'earliest-known',
      note: 'KHJ Studios, Hollywood, per Wikipedia, which lists it as the earliest dated recording but does not call it the first.',
    },
    facts: [
      'Mann and Hilliard reportedly wrote it in a late-night session at Hilliard’s New Jersey home, when Hilliard talked Mann into staying instead of heading to New York.',
      'Sinatra introduced it as the title track of his 1955 concept album.',
      'It reached a new audience when Carly Simon’s version appeared in Sleepless in Seattle, and Barbra Streisand has recorded it twice.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/intheweesmallhoursofthemorning.htm' },
      wiki('In_the_Wee_Small_Hours_of_the_Morning'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },
];
