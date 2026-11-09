// Swingster catalog, tunes #881–#900 of https://www.jazzstandards.com/ (LIGHT tier: JazzStandards.com has only a stub page)
//
// How this data was put together:
// - Credits come from the JazzStandards.com stub pages; background ("facts") is paraphrased from Wikipedia
//   song/album articles and, where noted, DAHR / MusicBrainz / SecondHandSongs search snippets.
//   ClassicJazzStandards.com has no page for any tune in this batch.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where only a release year was found,
//   the year is given and the note says the session date was not found.
// - Spotify must not be called, so every song's recordings list is empty. The researched candidate versions
//   are listed under "Pending Spotify match" in research/first-recordings-881-900.md.

import type { Song } from '../catalog.ts';
import { wiki } from './helpers.ts';

const JSU = (slug: string) => `https://www.jazzstandards.com/compositions-8/${slug}.htm`;
const jsrc = (slug: string) => ({ label: 'JazzStandards.com', url: JSU(slug) });

export const songs: Song[] = [
  // ───────────────────────────── 881. Dizzy Atmosphere ─────────────────────────────
  {
    id: 'dizzy-atmosphere',
    rank: 881,
    title: 'Dizzy Atmosphere',
    year: 1944,
    music: ['Dizzy Gillespie'],
    lyrics: [],
    origin: 'Bebop instrumental by Dizzy Gillespie, built on the “I Got Rhythm” chord changes.',
    jazzStandardsUrl: JSU('dizzyatmosphere'),
    firstRecording: {
      performer: 'Dizzy Gillespie Sextet (with Charlie Parker)',
      recorded: '1945-02',
      certainty: 'earliest-known',
      note: 'Wikipedia says it was originally recorded in 1945 with Charlie Parker (Musicraft). Discographies seen in search results give either 1945-02-09 or 1945-02-28 for the session, so only the month is used. No earlier recording was found, but no source calls this the first.',
    },
    facts: [
      'The tune runs on the chord progression of Gershwin’s “I Got Rhythm”, the “rhythm changes” bebop players borrowed constantly.',
      'Gillespie’s original studio recording from 1945 featured Charlie Parker; a live Gillespie version with Parker at Carnegie Hall is also on record.',
    ],
    sources: [jsrc('dizzyatmosphere'), wiki('Dizzy_Atmosphere')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 882. Moonlight Serenade ─────────────────────────────
  {
    id: 'moonlight-serenade',
    rank: 882,
    title: 'Moonlight Serenade',
    year: 1939,
    music: ['Glenn Miller'],
    lyrics: ['Mitchell Parish'],
    origin: 'Glenn Miller’s signature theme, which began as an earlier Miller song with different lyrics.',
    jazzStandardsUrl: JSU('moonlightserenade'),
    firstRecording: {
      performer: 'Glenn Miller and His Orchestra',
      recorded: '1939-04-04',
      certainty: 'earliest-known',
      note: 'Wikipedia dates the Glenn Miller Bluebird recording (RCA Victor, New York) to April 4, 1939. No earlier recording was found, but no source calls it the first.',
    },
    facts: [
      'The melody started life in 1935 as a Miller song called “Now I Lay Me Down to Weep”, with lyrics by Edward Heyman; other lyrics followed before the final title stuck.',
      'Miller was already using it as his band’s theme in 1938, before it had its final name.',
      'The 1939 record was reissued as a V-Disc for US troops in 1943 and reached No. 12 on the UK chart when released there in 1954.',
    ],
    sources: [jsrc('moonlightserenade'), wiki('Moonlight_Serenade')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 883. Goin’ Out of My Head ─────────────────────────────
  {
    id: 'goin-out-of-my-head',
    rank: 883,
    title: 'Goin’ Out of My Head',
    year: 1964,
    music: ['Teddy Randazzo', 'Bobby Weinstein'],
    lyrics: ['Teddy Randazzo', 'Bobby Weinstein'],
    origin: 'Pop and R&B hit for Little Anthony and the Imperials (DCP Records, 1964).',
    jazzStandardsUrl: JSU('goinoutofmyhead'),
    firstRecording: {
      performer: 'Little Anthony and the Imperials',
      recorded: '1964',
      certainty: 'documented',
      note: 'Wikipedia says the song was first recorded by Little Anthony and the Imperials; the single came out October 13, 1964 on DCP. The session date was not found, so only the year is given.',
    },
    facts: [
      'Teddy Randazzo, a childhood friend of the group, wrote it for them after their earlier hit “I’m on the Outside (Looking In)”.',
      'The Imperials’ record reached No. 6 on the Billboard Hot 100 and No. 1 in Canada.',
      'Wes Montgomery gave it a jazz makeover with Oliver Nelson’s arrangement on his 1965–66 Verve album of the same name.',
    ],
    sources: [jsrc('goinoutofmyhead'), wiki('Goin%27_Out_of_My_Head'), wiki('Goin%27_Out_of_My_Head_(album)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 884. I’m Putting All My Eggs in One Basket ─────────────────────────────
  {
    id: 'im-putting-all-my-eggs-in-one-basket',
    rank: 884,
    title: 'I’m Putting All My Eggs in One Basket',
    year: 1936,
    music: ['Irving Berlin'],
    lyrics: ['Irving Berlin'],
    origin: 'Film Follow the Fleet (1936); introduced by Fred Astaire and Ginger Rogers.',
    jazzStandardsUrl: JSU('imputtingallmyeggsinonebasket'),
    firstRecording: {
      performer: 'Louis Armstrong and His Orchestra',
      recorded: '1936-02-04',
      certainty: 'earliest-known',
      note: 'Wikipedia lists Armstrong’s Decca session (Decca 698A) of February 4, 1936 as the earliest dated record, ahead of the Boswell Sisters (February 12). It does not say which came first, and Astaire’s own record date was not found.',
    },
    facts: [
      'Irving Berlin wrote it for the 1936 RKO film Follow the Fleet, where Astaire and Rogers performed it.',
      'Louis Armstrong and the Boswell Sisters both cut it for Decca within days of each other in February 1936.',
      'Ella Fitzgerald sang it on her Irving Berlin Song Book (1958) and with Armstrong on Ella and Louis Again (1957).',
    ],
    sources: [jsrc('imputtingallmyeggsinonebasket'), wiki('I%27m_Putting_All_My_Eggs_in_One_Basket')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 885. Perfidia ─────────────────────────────
  {
    id: 'perfidia',
    rank: 885,
    title: 'Perfidia',
    year: 1939,
    music: ['Alberto Dominguez'],
    lyrics: ['Milton Leeds'],
    origin: 'Mexican bolero by Alberto Domínguez (Spanish-language original); Milton Leeds wrote the English lyric.',
    jazzStandardsUrl: JSU('perfidia'),
    firstRecording: {
      performer: 'Orquesta Hermanos Domínguez',
      recorded: '1939',
      certainty: 'earliest-known',
      note: 'Sweep: the composer’s own family orchestra recorded it for Victor (matrix MBS-032026, issued on Victor 75939 with “Chiapas”), dated only “before 2/22/1939” in DAHR because the ledgers are lost. Lupita Palomera’s vocal version (MBS-032027) was passed on the same date; Juan Arvizu’s Victor version is 1939-04-17, and Xavier Cugat’s hit came in 1940.',
    },
    facts: [
      'The title is Spanish for “perfidy”, and the song is sung by a man whose lover has betrayed him.',
      'It plays in the Paris flashback ballroom scene of the film Casablanca (1942).',
      'The Ventures turned it into a Top 15 rock instrumental in 1960, and Nat King Cole and Mel Tormé (¡Olé Tormé!, 1959) both recorded it.',
    ],
    sources: [
      jsrc('perfidia'), wiki('Perfidia'),
      { label: 'UCSB DAHR: Victor 75939', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/48251' },
      { label: 'UCSB DAHR: Victor matrix MBS-032027 (Lupita Palomera)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200035718' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 886. Lotus Blossom ─────────────────────────────
  {
    id: 'lotus-blossom',
    rank: 886,
    title: 'Lotus Blossom',
    year: 1947,
    music: ['Billy Strayhorn'],
    lyrics: [],
    origin: 'Billy Strayhorn ballad, reportedly copyrighted in 1946 as “Charlotte Russe”.',
    jazzStandardsUrl: JSU('lotusblossom'),
    firstRecording: {
      performer: 'Duke Ellington and His Orchestra',
      recorded: '1947-11-11',
      certainty: 'earliest-known',
      note: 'A discography entry in search results lists Ellington’s orchestra recording it in New York on November 11, 1947. A Johnny Hodges version titled “Charlotte Russe” is catalogued as late 1947 (no exact date found). Not confirmed against a primary discography.',
    },
    facts: [
      'It was reportedly copyrighted in 1946 as “Charlotte Russe” and again in 1959 under the “Lotus Blossom” title.',
      'Duke Ellington’s famous solo version came by accident at the 1967 sessions for And His Mother Called Him Bill, when he sat down at the piano and played it with the tape still running.',
    ],
    sources: [jsrc('lotusblossom')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 887. Mas Que Nada ─────────────────────────────
  {
    id: 'mas-que-nada',
    rank: 887,
    title: 'Mas Que Nada',
    year: 1963,
    music: ['Jorge Ben'],
    lyrics: ['Jorge Ben'],
    origin: 'Brazilian samba by Jorge Ben, first heard on a 1962 album by Zé Maria before Ben’s own debut LP.',
    jazzStandardsUrl: JSU('masquenada'),
    firstRecording: {
      performer: 'Zé Maria (with Jorge Ben, vocals)',
      recorded: '1962',
      certainty: 'earliest-known',
      note: 'Wikipedia says Zé Maria recorded it in 1962 on Tudo Azul - Bossa E Balanço, with Jorge Ben singing lead. Ben’s own version, on his debut Samba Esquema Novo, was issued as a single on January 10, 1963. Session dates were not found.',
    },
    facts: [
      'Jorge Ben’s own recording came out on his 1963 debut album Samba Esquema Novo; Tamba Trio also covered it that year.',
      'Sérgio Mendes & Brasil ’66 made it a worldwide hit on their 1966 debut, and Mendes remade it with the Black Eyed Peas in 2006.',
      'Brazil’s Rolling Stone ranked it fifth among the greatest Brazilian songs, and it entered the Latin Grammy Hall of Fame in 2013.',
    ],
    sources: [jsrc('masquenada'), wiki('Mas_que_nada')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 888. I Ain’t Got Nothin’ but the Blues ─────────────────────────────
  {
    id: 'i-aint-got-nothin-but-the-blues',
    rank: 888,
    title: 'I Ain’t Got Nothin’ but the Blues',
    year: 1944,
    music: ['Duke Ellington'],
    lyrics: ['Don George'],
    origin: 'Duke Ellington song with lyrics by Don George, first recorded with singer Al Hibbler (also known as “Ain’t Got Nothin’ but the Blues”).',
    jazzStandardsUrl: JSU('iaintgotnothinbuttheblues'),
    firstRecording: {
      performer: 'Duke Ellington and His Famous Orchestra (Al Hibbler, vocal)',
      recorded: '1944-12-01',
      certainty: 'earliest-known',
      note: 'Wikipedia gives Ellington’s RCA Victor recording (20-1623B) of December 1, 1944 in New York with Al Hibbler. No earlier recording was found; no source calls it the first.',
    },
    facts: [
      'Ellington wrote it in 1944 with a lyric by Don George.',
      'Ella Fitzgerald sang it on her 1957 Duke Ellington Songbook, and Sarah Vaughan returned to it on The Duke Ellington Songbook, Vol. 2.',
    ],
    sources: [jsrc('iaintgotnothinbuttheblues'), wiki('I_Ain%27t_Got_Nothin%27_but_the_Blues')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 889. Maple Leaf Rag ─────────────────────────────
  {
    id: 'maple-leaf-rag',
    rank: 889,
    title: 'Maple Leaf Rag',
    year: 1899,
    music: ['Scott Joplin'],
    lyrics: ['Sydney Brown'],
    origin: 'Piano rag by Scott Joplin, published in 1899; lyrics by Sydney Brown were added in 1903.',
    jazzStandardsUrl: JSU('mapleleafrag'),
    firstRecording: {
      performer: 'United States Marine Band',
      recorded: '1906',
      certainty: 'earliest-known',
      note: 'Wikipedia calls the 1906 Marine Band record the earliest surviving recording. Bandleader Wilbur Sweatman reportedly cut a cylinder around 1900, but no copy survives. Exact 1906 session date not found.',
    },
    facts: [
      'Joplin never made an audio recording; his only surviving performances are piano rolls from 1916 (Maple Leaf Rag among them, June 1916).',
      'Stark Publishing commissioned Sydney Brown’s lyrics in 1903, and Jule Styne and Bob Russell wrote new lyrics for a revised edition in 1950.',
      'Jelly Roll Morton played it for the Library of Congress in 1938 in both a St. Louis style and a New Orleans style.',
    ],
    sources: [jsrc('mapleleafrag'), wiki('Maple_Leaf_Rag')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 890. Make Someone Happy ─────────────────────────────
  {
    id: 'make-someone-happy',
    rank: 890,
    title: 'Make Someone Happy',
    year: 1960,
    music: ['Jule Styne'],
    lyrics: ['Betty Comden', 'Adolph Green'],
    origin: 'Broadway musical Do Re Mi (opened December 26, 1960, St. James Theatre).',
    jazzStandardsUrl: JSU('makesomeonehappy'),
    firstRecording: {
      performer: 'John Reardon (Do Re Mi original Broadway cast)',
      recorded: '1961-01-08',
      certainty: 'earliest-known',
      note: 'Sweep: the Do Re Mi original cast album (RCA Victor LOC/LSO 1105) was recorded at Manhattan Center, New York, on January 8, 1961, per the Cast Album Database, AllMusic and library catalogue records; the show had opened on December 26, 1960. Reardon introduced the song. No earlier recording was found.',
    },
    facts: [
      'It comes from Do Re Mi, a Styne/Comden/Green musical that ran 400 performances on Broadway.',
      'The original cast album appeared on RCA Victor in January 1961, and June Christy and Bob Cooper made an album of the show’s songs the same year.',
      'Bill Evans recorded a solo version in December 1975 for Alone (Again).',
    ],
    sources: [
      jsrc('makesomeonehappy'), wiki('Make_Someone_Happy_(song)'),
      { label: 'Cast Album Database: Do Re Mi (Original Broadway Cast)', url: 'https://castalbums.org/releases/21506' },
      { label: 'AllMusic: Do Re Mi (Original Broadway Cast)', url: 'https://www.allmusic.com/album/do-re-mi-rca-original-broadway-cast-mw0000115107' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 891. Serenata ─────────────────────────────
  {
    id: 'serenata',
    rank: 891,
    title: 'Serenata',
    year: 1949,
    music: ['Leroy Anderson'],
    lyrics: ['Mitchell Parish'],
    origin: 'Orchestral piece by Leroy Anderson, premiered by the Boston Pops; later given a lyric by Mitchell Parish.',
    jazzStandardsUrl: JSU('serenata'),
    firstRecording: {
      performer: 'Leroy Anderson “Pops” Concert Orchestra',
      recorded: '1950-09-11',
      certainty: 'earliest-known',
      note: 'DAHR lists Decca matrix 76809, “Serenata”, recorded 9/11/1950. The piece was premiered on May 10, 1947 by the Boston Pops under Arthur Fiedler as an encore (a concert premiere, not a recording). No earlier recording was found.',
    },
    facts: [
      'Anderson’s “Serenata” had its first public performance as an encore by the Boston Pops under Arthur Fiedler on May 10, 1947.',
      'Anderson recorded it for Decca in 1950, and the tune later became a jazz vehicle for George Shearing, Nat King Cole and Cannonball Adderley.',
    ],
    sources: [
      jsrc('serenata'),
      { label: 'UCSB DAHR: Decca matrix 76809', url: 'https://adpprod2.library.ucsb.edu/index.php/matrix/refer/2000305026' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 892. Black Coffee ─────────────────────────────
  {
    id: 'black-coffee',
    rank: 892,
    title: 'Black Coffee',
    year: 1948,
    music: ['Sonny Burke'],
    lyrics: ['Paul Francis Webster'],
    origin: 'Torch song by Sonny Burke and Paul Francis Webster, published in 1948.',
    jazzStandardsUrl: JSU('blackcoffee'),
    firstRecording: {
      performer: 'Sarah Vaughan',
      recorded: '1949-01-20',
      certainty: 'earliest-known',
      note: 'MusicBrainz (seen in search results) dates Vaughan’s Columbia recording, arranged by Joe Lipman, to January 20, 1949; Wikipedia gives only 1949. Some pages say Vaughan was first to record it, but Wikipedia does not state this.',
    },
    facts: [
      'Sarah Vaughan’s 1949 Columbia version was the first to chart.',
      'Peggy Lee recorded it on May 4, 1953, and made it her own; it became the title song of her first LP.',
      'Mary Lou Williams felt the song’s opening bars copied her 1938 piece “What’s Your Story, Morning Glory” and reportedly considered legal action.',
    ],
    sources: [jsrc('blackcoffee'), wiki('Black_Coffee_(1948_song)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 893. A Taste of Honey ─────────────────────────────
  {
    id: 'a-taste-of-honey',
    rank: 893,
    title: 'A Taste of Honey',
    year: 1960,
    music: ['Bobby Scott'],
    lyrics: ['Ric Marlow'],
    origin: 'Instrumental theme for the 1960 Broadway production of Shelagh Delaney’s play A Taste of Honey.',
    jazzStandardsUrl: JSU('atasteofhoney'),
    firstRecording: {
      performer: 'Bobby Scott',
      recorded: '1960-10-25',
      certainty: 'earliest-known',
      note: 'SecondHandSongs (via search results) lists Bobby Scott’s version as first recorded October 25, 1960, issued 1961; Wikipedia places it on Scott’s 1960 album A Taste of Honey (Atlantic 1355). A single-source date; not checked against a primary discography.',
    },
    facts: [
      'Bobby Scott and Ric Marlow wrote it as an instrumental theme for the Broadway staging of the 1958 British play; it is in Dorian mode.',
      'The song won the Grammy for Best Instrumental Theme in 1963.',
      'Herb Alpert and the Tijuana Brass recorded it on March 10, 1965 and won four Grammys; The Beatles had cut it on February 11, 1963.',
    ],
    sources: [
      jsrc('atasteofhoney'),
      wiki('A_Taste_of_Honey_(song)'),
      { label: 'SecondHandSongs (first recording date)', url: 'https://secondhandsongs.com/work/108830/all' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 894. Half Nelson ─────────────────────────────
  {
    id: 'half-nelson',
    rank: 894,
    title: 'Half Nelson',
    year: 1948,
    music: ['Miles Davis'],
    lyrics: [],
    origin: 'Bebop line by Miles Davis, recorded in his first session as leader.',
    jazzStandardsUrl: JSU('halfnelson'),
    firstRecording: {
      performer: 'Miles Davis All Stars',
      recorded: '1947-08-14',
      certainty: 'earliest-known',
      note: 'Wikipedia’s Charlie Parker Savoy and Dial sessions article lists it on the August 14, 1947 Savoy session in New York (Davis, Parker on tenor, John Lewis, Nelson Boyd, Max Roach). No earlier version found; no source calls it the first.',
    },
    facts: [
      'Davis recorded it at his first session as leader, with Charlie Parker playing tenor saxophone instead of his usual alto.',
      'Davis re-recorded the tune on October 26, 1956 with his quintet (the session that supplied tracks for the Prestige albums).',
    ],
    sources: [jsrc('halfnelson'), wiki('Charlie_Parker%27s_Savoy_and_Dial_sessions')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 895. Cheryl ─────────────────────────────
  {
    id: 'cheryl',
    rank: 895,
    title: 'Cheryl',
    year: 1947,
    music: ['Charlie Parker'],
    lyrics: [],
    origin: 'Bebop blues by Charlie Parker, recorded for Savoy.',
    jazzStandardsUrl: JSU('cheryl'),
    firstRecording: {
      performer: 'Charlie Parker Quintet',
      recorded: '1947-05-08',
      certainty: 'earliest-known',
      note: 'Wikipedia’s Savoy and Dial sessions article lists “Cheryl” on Parker’s May 8, 1947 Savoy session (with Miles Davis, Bud Powell, Tommy Potter, Max Roach). Wikipedia’s Cheryl article adds a Kenny Clarke 1948 version titled “A la Colette”.',
    },
    facts: [
      'Parker cut it on May 8, 1947 alongside “Donna Lee”, “Chasin’ the Bird” and “Buzzy”.',
      'Kenny Clarke’s 52nd Street Boys recorded it in 1948 under the title “A la Colette”.',
    ],
    sources: [jsrc('cheryl'), wiki('Cheryl_(composition)'), wiki('Charlie_Parker%27s_Savoy_and_Dial_sessions')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 896. I’m an Old Cowhand (From the Rio Grande) ─────────────────────────────
  {
    id: 'im-an-old-cowhand',
    rank: 896,
    title: 'I’m an Old Cowhand (From the Rio Grande)',
    year: 1936,
    music: ['Johnny Mercer'],
    lyrics: ['Johnny Mercer'],
    origin: 'Film Rhythm on the Range (1936); introduced by Bing Crosby.',
    jazzStandardsUrl: JSU('imanoldcowhand'),
    firstRecording: {
      performer: 'Bing Crosby with Jimmy Dorsey and His Orchestra',
      recorded: '1936-07-17',
      certainty: 'earliest-known',
      note: 'Wikipedia gives Crosby’s Decca session (Decca 871, with Jimmy Dorsey’s orchestra) of July 17, 1936 as the first commercial recording; it reached No. 2. No other 1936 version was checked.',
    },
    facts: [
      'Johnny Mercer wrote both words and music for the Paramount film Rhythm on the Range, where Crosby sang it with the Sons of the Pioneers.',
      'Sonny Rollins opened his 1957 album Way Out West with a famous jazz treatment.',
      'It turns up in I Love Lucy (1954) and in M*A*S*H.',
    ],
    sources: [jsrc('imanoldcowhand'), wiki('I%27m_an_Old_Cowhand')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 897. The Glory of Love ─────────────────────────────
  {
    id: 'the-glory-of-love',
    rank: 897,
    title: 'The Glory of Love',
    year: 1936,
    music: ['William J Hill'],
    lyrics: ['William J Hill'],
    origin: 'Billy Hill song; a hit in 1936 for Benny Goodman with Helen Ward.',
    jazzStandardsUrl: JSU('thegloryoflove'),
    firstRecording: {
      performer: 'Willie Bryant and His Orchestra',
      recorded: '1936-04-09',
      certainty: 'earliest-known',
      note: 'SecondHandSongs (via search results) lists Willie Bryant’s version as first recorded April 9, 1936, two weeks before Benny Goodman’s Victor session of April 23, 1936 (DAHR matrix BS-100381). The Bryant date was not checked in a primary discography.',
    },
    facts: [
      'Benny Goodman’s 1936 record with Helen Ward went to No. 1; Victor issued it on May 6, 1936.',
      'The Five Keys had an R&B chart-topper with it in 1951, and Otis Redding recorded it in December 1967.',
      'It is the signature theme of the film Guess Who’s Coming to Dinner (1967).',
    ],
    sources: [
      jsrc('thegloryoflove'),
      wiki('The_Glory_of_Love_(Benny_Goodman_song)'),
      { label: 'UCSB DAHR: Victor matrix BS-100381', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200023520' },
      { label: 'SecondHandSongs (Willie Bryant)', url: 'https://secondhandsongs.com/performance/4217' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 898. Baby, It’s Cold Outside ─────────────────────────────
  {
    id: 'baby-its-cold-outside',
    rank: 898,
    title: 'Baby, It’s Cold Outside',
    year: 1948,
    music: ['Frank Loesser'],
    lyrics: ['Frank Loesser'],
    origin: 'Frank Loesser duet, used in the MGM film Neptune’s Daughter (1949).',
    jazzStandardsUrl: JSU('babyitscoldoutside'),
    firstRecording: {
      performer: 'Dinah Shore and Buddy Clark',
      recorded: '1949-03-17',
      certainty: 'earliest-known',
      note: 'Wikipedia lists Shore and Clark (Columbia, with Ted Dale’s orchestra), recorded March 17, 1949, as the earliest dated session; Johnny Mercer and Margaret Whiting recorded it the next day. A Mercury record by Loesser and his wife Lynn Garland is undated in the article, so an earlier version cannot be ruled out.',
    },
    facts: [
      'Loesser wrote it in 1944 to sing with his wife, Lynn Garland, at a housewarming party, where it signalled the evening was over.',
      'He sold it to MGM in 1948 for Neptune’s Daughter, and it won the Oscar for Best Original Song.',
      'Several recordings appeared in 1949, including Mercer and Whiting for Capitol, Ella Fitzgerald with Louis Jordan, and Hot Lips Page with Pearl Bailey.',
    ],
    sources: [jsrc('babyitscoldoutside'), wiki('Baby,_It%27s_Cold_Outside')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 899. Route 66 ─────────────────────────────
  {
    id: 'route-66',
    rank: 899,
    title: 'Route 66',
    year: 1946,
    music: ['Bobby Troup'],
    lyrics: ['Bobby Troup'],
    origin: 'Written by Bobby Troup in 1946; also known as “(Get Your Kicks on) Route 66”.',
    jazzStandardsUrl: JSU('route66'),
    firstRecording: {
      performer: 'King Cole Trio (Nat King Cole)',
      recorded: '1946-03-16',
      certainty: 'earliest-known',
      note: 'Wikipedia: Cole recorded it on March 16, 1946 at Radio Recorders in Los Angeles (Capitol, released April 22, 1946). No earlier recording was found; no source calls it the first in so many words.',
    },
    facts: [
      'Troup started the song on a cross-country drive from Pennsylvania to California and finished it in Los Angeles; his wife Cynthia suggested the title.',
      'The King Cole Trio single reached No. 3 on Billboard’s Race Records chart.',
      'Manhattan Transfer’s 1982 version won a Grammy, and the Rolling Stones covered it on their 1964 debut.',
    ],
    sources: [jsrc('route66'), wiki('(Get_Your_Kicks_on)_Route_66')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 900. Snowfall ─────────────────────────────
  {
    id: 'snowfall',
    rank: 900,
    title: 'Snowfall',
    year: 1941,
    music: ['Claude Thornhill'],
    lyrics: ['Ray Charles'],
    origin: 'Claude Thornhill’s signature piano feature, recorded by his orchestra for Columbia.',
    jazzStandardsUrl: JSU('snowfall'),
    firstRecording: {
      performer: 'Claude Thornhill and His Orchestra',
      recorded: '1941-05-26',
      certainty: 'earliest-known',
      note: 'A discography and SecondHandSongs (via search results) give May 26, 1941 for the Columbia 36268 session (matrix 30532), issued August 1941. Not checked against DAHR. JazzStandards.com credits the lyric to Ray Charles; another page says Thornhill’s wife Ruth wrote lyrics, left unresolved.',
    },
    facts: [
      'Thornhill’s 1941 piano composition came out on Columbia 36268 that August.',
      'Tony Bennett, Ahmad Jamal and Wes Montgomery all later recorded it.',
    ],
    sources: [
      jsrc('snowfall'),
      { label: 'SecondHandSongs (first recording date)', url: 'https://secondhandsongs.com/performance/260161' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },
];
