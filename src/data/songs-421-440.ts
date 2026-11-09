// Swingster catalog, tunes #421–#440 of https://www.jazzstandards.com/compositions/index.htm (LIGHT tier)
//
// How this data was put together:
// - JazzStandards.com has only a stub page for these tunes (credits and audio samples); song background
//   ("facts") is paraphrased from Wikipedia and, for Shiny Stockings, the Frank Foster interview on the stub page.
// - Recording dates are ORIGINAL session dates, never reissue dates, taken from Wikipedia, DAHR and discography
//   listings. None of these tunes has a ClassicJazzStandards.com page.
// - Spotify is not being queried (API access banned), so every song's recordings list is empty. The candidate
//   versions are listed under "Pending Spotify match" in research/first-recordings-421-440.md.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 421. Shiny Stockings ─────────────────────────────
  {
    id: 'shiny-stockings',
    rank: 421,
    title: 'Shiny Stockings',
    year: 1955,
    music: ['Frank Foster'],
    lyrics: ['Ella Fitzgerald'],
    origin: 'Instrumental written by Count Basie tenor saxophonist Frank Foster in 1955; Ella Fitzgerald later added a lyric.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/shinystockings.htm',
    firstRecording: {
      performer: 'Count Basie and His Orchestra',
      recorded: '1956-01-04',
      certainty: 'earliest-known',
      note: 'Sweep: master 2621-2, New York, January 4, 1956 (jazzdisco.org Verve discography), on the April in Paris sessions; it was issued as a single on Verve 89191. JazzStandards.com says earlier recordings may exist but names none. No source calls it the first recording.',
    },
    facts: [
      'Frank Foster wrote it in 1955, and by his own account the first rehearsal, at a Philadelphia bar, sounded like a jumble of notes before Basie’s playing pulled it together.',
      'Foster said the chart suited Basie’s taste: it starts quietly, builds to an explosive finish and leaves room for the rhythm section; Thad Jones takes the trumpet solo on the classic record.',
      'Two lyrics exist: Jon Hendricks’s (recorded in January 1963) and Ella Fitzgerald’s (recorded in July 1963 with Basie).',
      'For years Foster collected no royalties on the tune because he had given away his publishing rights; a provision of US copyright law later let him reclaim them.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/shinystockings.htm' },
      { label: 'jazzdisco.org: Verve Records 1956', url: 'https://www.jazzdisco.org/verve-records/discography-1956/' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 422. Baubles, Bangles and Beads ─────────────────────────────
  {
    id: 'baubles-bangles-and-beads',
    rank: 422,
    title: 'Baubles, Bangles and Beads',
    year: 1953,
    music: ['Robert Wright', 'Chet Forrest', 'Alexander Borodin'],
    lyrics: ['Robert Wright', 'Chet Forrest'],
    origin: 'Broadway musical Kismet (1953), with a score adapted from themes by Alexander Borodin.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/baublesbanglesandbeads.htm',
    firstRecording: {
      performer: 'Peggy Lee',
      recorded: '1953-09-16',
      certainty: 'earliest-known',
      note: 'Earliest dated recording found: Wikipedia gives Peggy Lee’s session as September 16, 1953 (Lu Ann Simms and Georgia Gibbs also recorded it in 1953, dates not found). One site lists the original cast album as first, but no dated cast recording was found, so this is not marked documented.',
    },
    facts: [
      'The melody is adapted from the second theme of the second movement of Borodin’s String Quartet No. 2 in D.',
      'In the show it is a 3/4 waltz; most pop and jazz versions use a moderate four-beat feel instead.',
      'Jazz players have been drawn to its melody and harmony: Gerry Mulligan (1956), Wes Montgomery (1957) and Oscar Peterson (1962) all recorded it.',
      'Frank Sinatra recorded it for Come Dance with Me! and the Kirby Stone Four’s 1958 version reached No. 25 on Billboard.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/baublesbanglesandbeads.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Baubles,_Bangles,_%26_Beads' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 423. Cry Me a River ─────────────────────────────
  {
    id: 'cry-me-a-river',
    rank: 423,
    title: 'Cry Me a River',
    year: 1953,
    music: ['Arthur Hamilton'],
    lyrics: ['Arthur Hamilton'],
    origin: 'Written by Arthur Hamilton in 1953 for Ella Fitzgerald to sing in the film Pete Kelly’s Blues, but cut from the picture.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/crymeariver.htm',
    firstRecording: {
      performer: 'Julie London',
      recorded: '1955',
      certainty: 'earliest-known',
      note: 'Julie London’s Liberty single (with Barney Kessel on guitar and Ray Leatherwood on bass) is the earliest recording found; the session date was not found. Ella Fitzgerald, for whom it was written, did not release hers until 1961.',
    },
    facts: [
      'Hamilton wrote it for Ella Fitzgerald in Pete Kelly’s Blues, but it was dropped from the film.',
      'Columbia’s Mitch Miller reportedly objected to the word “plebeian” in the lyric when Peggy King was offered the song.',
      'London’s 1955 record became a hit after she sang it in the 1956 film The Girl Can’t Help It, and the Library of Congress added it to the National Recording Registry in 2016.',
      'Joe Cocker’s live version from Mad Dogs & Englishmen (recorded March 27–28, 1970) reached No. 11.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/crymeariver.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Cry_Me_a_River_(Arthur_Hamilton_song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 424. Stablemates ─────────────────────────────
  {
    id: 'stablemates',
    rank: 424,
    title: 'Stablemates',
    year: 1955,
    music: ['Benny Golson'],
    lyrics: [],
    origin: 'Hard-bop instrumental by Benny Golson, written in 1955 while he toured with Earl Bostic.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/stablemates.htm',
    firstRecording: {
      performer: 'Miles Davis Quintet (with John Coltrane)',
      recorded: '1955',
      certainty: 'earliest-known',
      note: 'Wikipedia and other sources name the Miles Davis Quintet as first to record it, on the album Miles (The New Miles Davis Quintet), issued 1956. One source gives the session as November 16, 1955; others say only 1955, so only the year is used.',
    },
    facts: [
      'Golson wrote it in 1955 on the road with Earl Bostic’s band in Wilmington, Delaware, composing the first 14 bars on the bandstand and at first thought the tune “demented.”',
      'It is in D-flat major, in ABA form with two 14-bar A sections and an 8-bar bridge, 36 bars in all.',
      'John Coltrane reportedly brought Golson’s lead sheet to the Miles Davis session.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/stablemates.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Stablemates_(jazz_composition)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 425. Travelin’ Light ─────────────────────────────
  {
    id: 'travelin-light',
    rank: 425,
    title: 'Travelin’ Light',
    year: 1943,
    music: ['James R. Mundy'],
    lyrics: ['Johnny Mercer'],
    origin: 'Written for a Capitol Records session by trombonist Trummy Young and arranger Jimmy Mundy, with words added by Capitol co-founder Johnny Mercer.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/travelinlight.htm',
    firstRecording: {
      performer: 'Paul Whiteman and His Orchestra (Billie Holiday, vocal)',
      recorded: '1942-06-12',
      certainty: 'earliest-known',
      note: 'Recorded in Los Angeles for Capitol, issued under the name “Lady Day” because Holiday was contracted to Columbia. Wikipedia lists this as the first recording; JazzStandards.com dates the song 1943 (the hit year).',
    },
    facts: [
      'Trummy Young brought the tune to the session and Mercer wrote the lyric and title so that Billie Holiday could record it.',
      'Holiday was under contract to another label, so Capitol credited her as “Lady Day.”',
      'The record topped the Harlem Hit Parade for three non-consecutive weeks and reached No. 23 on the pop chart.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/travelinlight.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Trav%27lin%27_Light_(song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 426. Blue in Green ─────────────────────────────
  {
    id: 'blue-in-green',
    rank: 426,
    title: 'Blue in Green',
    year: 1959,
    music: ['Miles Davis', 'Bill Evans'],
    lyrics: [],
    origin: 'Recorded on Miles Davis’s landmark album Kind of Blue (1959); credited to Davis, though Bill Evans claimed authorship.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/blueingreen.htm',
    firstRecording: {
      performer: 'Miles Davis (Kind of Blue)',
      recorded: '1959-03-02',
      certainty: 'earliest-known',
      note: 'Kind of Blue session of March 2, 1959 (Wikipedia). No earlier recording was found; Bill Evans’s trio version on Portrait in Jazz followed on December 28, 1959.',
    },
    facts: [
      'The LP credits only Miles Davis, but Bill Evans said in 1979 that he wrote the music; his own trio version is credited Davis–Evans.',
      'It is the only track on Kind of Blue without Cannonball Adderley, and the solo order is a mirror: Davis, Evans, Coltrane, Evans, Davis.',
      'Its ten-bar form is unusual in jazz, and the ending returns to the start just when a listener expects extra bars.',
      'Four takes broke down before the one complete original take (take 5) was used.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/blueingreen.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Blue_in_Green' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 427. A Fine Romance ─────────────────────────────
  {
    id: 'a-fine-romance',
    rank: 427,
    title: 'A Fine Romance',
    year: 1936,
    music: ['Jerome Kern'],
    lyrics: ['Dorothy Fields'],
    origin: 'Film Swing Time (1936), introduced by Fred Astaire and Ginger Rogers.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/afineromance.htm',
    firstRecording: {
      performer: 'Fred Astaire',
      recorded: '1936-07-28',
      certainty: 'earliest-known',
      note: 'Wikipedia lists Astaire’s Brunswick record (7716) as recorded July 28, 1936 in Los Angeles; the orchestra credit differs between sources. Earliest dated version found; no source calls it the first.',
    },
    facts: [
      'Kern and Fields wrote it for Swing Time, and Astaire and Rogers co-introduced it in a comic, sparring duet.',
      'Astaire’s solo record reportedly topped the charts for five weeks.',
      'Judi Dench’s version became the theme of the British TV series A Fine Romance.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/afineromance.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/A_Fine_Romance_(song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 428. I’ll Never Smile Again ─────────────────────────────
  {
    id: 'ill-never-smile-again',
    rank: 428,
    title: 'I’ll Never Smile Again',
    year: 1939,
    music: ['Ruth Lowe'],
    lyrics: ['Ruth Lowe'],
    origin: 'Song by Canadian pianist Ruth Lowe, published November 1939 and taken to Tommy Dorsey.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/illneversmileagain.htm',
    firstRecording: {
      performer: 'Glenn Miller and His Orchestra (Ray Eberle, vocal)',
      recorded: '1940-02-19',
      certainty: 'earliest-known',
      note: 'Wikipedia lists this Bluebird session as the first recording (issued April 12, 1940). Tommy Dorsey’s version with Frank Sinatra followed on May 23, 1940 and was the hit. Percy Faith gave the first radio performance.',
    },
    facts: [
      'Ruth Lowe presented the song to Tommy Dorsey in person.',
      'Dorsey’s record with Frank Sinatra and the Pied Pipers hit No. 1 on Billboard’s first national best-sellers list in July 1940 and stayed there 12 weeks.',
      'The song was inducted into the Grammy Hall of Fame in 1982.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/illneversmileagain.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/I%27ll_Never_Smile_Again' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 429. Blue Room ─────────────────────────────
  {
    id: 'blue-room',
    rank: 429,
    title: 'Blue Room',
    year: 1926,
    music: ['Richard Rodgers'],
    lyrics: ['Lorenz Hart'],
    origin: 'Broadway musical The Girl Friend (opened March 17, 1926), introduced by Eva Puck and Sammy White.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/blueroom.htm',
    firstRecording: {
      performer: 'The Revelers',
      recorded: '1926-06-08',
      certainty: 'earliest-known',
      note: 'Victor 20082; the earliest recording listed in Wikipedia and in the DAHR Lorenz Hart listing. No source calls it the first.',
    },
    facts: [
      'The song comes from the Rodgers and Hart show The Girl Friend, where Eva Puck and Sammy White introduced it.',
      'Perry Como sang it in the 1948 Rodgers and Hart film Words and Music, and his single reached No. 18.',
      'Early dance-band versions include the Dorsey Brothers (1933), Isham Jones (1934) and a Benny Goodman live performance at Carnegie Hall (January 16, 1938).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/blueroom.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Blue_Room_(1926_song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 430. Dear Old Stockholm ─────────────────────────────
  {
    id: 'dear-old-stockholm',
    rank: 430,
    title: 'Dear Old Stockholm',
    year: null,
    music: ['Traditional'],
    lyrics: [],
    origin: 'Jazz adaptation of the Swedish folk song “Ack Värmeland, du sköna.”',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/dearoldstockholm.htm',
    firstRecording: {
      performer: 'Stan Getz (with Swedish musicians)',
      recorded: '1951-03-23',
      certainty: 'earliest-known',
      note: 'Earliest jazz recording found: Stan Getz’s 1951 Stockholm session (Wikipedia gives 1951; the March 23 date comes from a Roost discography article via search). The folk melody itself is much older, so this is only the first jazz version.',
    },
    facts: [
      'The tune is the Swedish folk song “Ack Värmeland, du sköna” (“Värmlandsvisan”); Anders Fryxell’s lyric was written for his 1822 play Vermlands-Flickan and expanded by Fredrik August Dahlgren for Värmlänningarna in 1846.',
      'Stan Getz took it up in 1951 while in Sweden; Miles Davis recorded it for Blue Note on May 9, 1952 and again in 1956.',
      'John Coltrane recorded it in 1963.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/dearoldstockholm.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Dear_Old_Stockholm' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 431. Why Do I Love You? ─────────────────────────────
  {
    id: 'why-do-i-love-you',
    rank: 431,
    title: 'Why Do I Love You?',
    year: 1927,
    music: ['Jerome Kern'],
    lyrics: ['Oscar Hammerstein II'],
    origin: 'Kern and Hammerstein’s Broadway musical Show Boat (1927).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/whydoiloveyou.htm',
    firstRecording: {
      performer: 'Nat Shilkret and the Victor Orchestra',
      recorded: '1927-12-13',
      certainty: 'earliest-known',
      note: 'Sweep: Victor matrix BVE-41170-2, December 13, 1927 (DAHR), issued on Victor 21215 with “Can’t Help Lovin’ Dat Man”, two weeks before Show Boat opened. The Kenn Sisson Orchestra’s Brunswick E25775 followed on December 27, 1927 (DAHR). No source calls either the first recording.',
    },
    facts: [
      'Nat Shilkret’s Victor dance-band version was recorded two weeks before the Broadway opening and issued backed with “Can’t Help Lovin’ Dat Man”.',
      'The Kenn Sisson Orchestra recorded it for Brunswick on December 27, 1927, the day Show Boat opened on Broadway.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/whydoiloveyou.htm' },
      { label: 'DAHR: Victor matrix BVE-41170 (Shilkret)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800015401' },
      { label: 'DAHR: Victor 21215', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/18736' },
      { label: 'DAHR: Brunswick matrix E25775 (Kenn Sisson)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000225423' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 432. Black and Blue ─────────────────────────────
  {
    id: 'black-and-blue',
    rank: 432,
    title: 'Black and Blue',
    year: 1929,
    music: ['Fats Waller'],
    lyrics: ['Harry Brooks', 'Andy Razaf'],
    origin: 'Revue Hot Chocolates (Broadway, 1929), introduced by Edith Wilson; full title “(What Did I Do to Be So) Black and Blue.”',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/blackandblue.htm',
    firstRecording: {
      performer: 'Louis Armstrong and His Orchestra',
      recorded: '1929-07-22',
      certainty: 'earliest-known',
      note: 'OKeh matrix W402535, 7/22/1929 in New York (DAHR). Wikipedia calls Armstrong’s 1929 record the first recording but gives no day; DAHR gives the session date.',
    },
    facts: [
      'Edith Wilson sang it in Hot Chocolates, originally from a bed with white sheets, a staging dropped after the first show as too suggestive.',
      'Andy Razaf is said to have been pushed by the gangster Dutch Schultz to supply a comic number, but wrote a serious song about racial prejudice.',
      'The song appears in the prologue of Ralph Ellison’s novel Invisible Man (1952).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/blackandblue.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/(What_Did_I_Do_to_Be_So)_Black_and_Blue' },
      { label: 'UCSB DAHR: OKeh matrix W402535', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000211364' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 433. 52nd Street Theme ─────────────────────────────
  {
    id: '52nd-street-theme',
    rank: 433,
    title: '52nd Street Theme',
    year: 1944,
    music: ['Thelonious Monk'],
    lyrics: [],
    origin: 'Instrumental composed by Thelonious Monk and taken up by bebop bands as a closing theme.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/52ndstreettheme.htm',
    firstRecording: {
      performer: 'Dizzy Gillespie Sextet',
      recorded: '1946-02-22',
      certainty: 'documented',
      note: 'Wikipedia’s list of Monk compositions states the tune was first recorded by Gillespie’s sextet on February 22, 1946, under this title (a discography lists Al Haig, Don Byas and Milt Jackson at that date). One site lists a live Parker–Gillespie Town Hall performance of June 22, 1945, issued in 2006, which is unconfirmed.',
    },
    facts: [
      'Wikipedia’s list of Monk’s compositions says Dizzy Gillespie’s sextet recorded it first, in February 1946.',
      'Monk’s own recording on Blue Note came with his 1947 sessions (per a search result; not verified).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/52ndstreettheme.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/List_of_compositions_by_Thelonious_Monk' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 434. Out of This World ─────────────────────────────
  {
    id: 'out-of-this-world',
    rank: 434,
    title: 'Out of This World',
    year: 1944,
    music: ['Harold Arlen'],
    lyrics: ['Johnny Mercer'],
    origin: 'Film Out of This World (1945), in which Bing Crosby dubbed the singing voice of Eddie Bracken’s character.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/outofthisworld.htm',
    firstRecording: {
      performer: 'Jo Stafford with Paul Weston and His Orchestra',
      recorded: '1944-09',
      certainty: 'earliest-known',
      note: 'Wikipedia lists Stafford’s September 1944 session (issued 1945, peak No. 9) first among recordings; Bing Crosby followed December 4, 1944. No source says first outright; the exact day was not found.',
    },
    facts: [
      'Arlen and Mercer wrote it for the 1945 film, where Bing Crosby dubbed the voice of Eddie Bracken’s character.',
      'Alec Wilder heard in the melody a modal feeling in E-flat Dorian that gives an “unearthly” effect.',
      'John Coltrane recorded it in 1962 and Cal Tjader (Clare Fischer arrangement) in 1960.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/outofthisworld.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Out_of_This_World_(Johnny_Mercer_song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 435. So What ─────────────────────────────
  {
    id: 'so-what',
    rank: 435,
    title: 'So What',
    year: 1959,
    music: ['Miles Davis'],
    lyrics: [],
    origin: 'Opening track of Miles Davis’s album Kind of Blue (1959).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/sowhat.htm',
    firstRecording: {
      performer: 'Miles Davis (Kind of Blue)',
      recorded: '1959-03-02',
      certainty: 'earliest-known',
      note: 'Kind of Blue session of March 2, 1959 (Wikipedia). No earlier recording was found.',
    },
    facts: [
      'It is a modal piece of 16 bars of D Dorian, 8 of E-flat Dorian and 8 more of D Dorian, an AABA form that fits the 32-bar pop-song frame.',
      'Gil Evans wrote the piano-and-bass introduction for Bill Evans and Paul Chambers.',
      'Bill Evans’s stacked-fourths voicing is known as the “So What chord”; John Coltrane reused its structure in “Impressions.”',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/sowhat.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/So_What_(Miles_Davis_composition)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 436. Jumpin’ At the Woodside ─────────────────────────────
  {
    id: 'jumpin-at-the-woodside',
    rank: 436,
    title: 'Jumpin’ At the Woodside',
    year: 1938,
    music: ['Count Basie'],
    lyrics: [],
    origin: 'Count Basie big-band head arrangement, named for the Woodside Hotel in Harlem.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/jumpinatthewoodside.htm',
    firstRecording: {
      performer: 'Count Basie and His Orchestra (live from the Famous Door)',
      recorded: '1938-07-23',
      certainty: 'earliest-known',
      note: 'Earliest dated recording found: a July 23, 1938 broadcast from the Famous Door in New York, issued later on Count Basie Live 1938 at the Famous Door (date from the JazzStandards.com sample title). Wikipedia dates the studio version to August 22, 1938 (Decca).',
    },
    facts: [
      'It is named for the Woodside Hotel in Harlem, where Basie’s band stayed and rehearsed; during segregation jazz musicians and Negro-league ball teams lodged there.',
      'Eddie Durham is often credited alongside Basie, and the piece was a collaborative head arrangement.',
      'The Decca record reached No. 11 on Billboard and stayed four weeks.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/jumpinatthewoodside.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Jumpin%27_at_the_Woodside' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 437. Rockin’ Chair ─────────────────────────────
  {
    id: 'rockin-chair',
    rank: 437,
    title: 'Rockin’ Chair',
    year: 1929,
    music: ['Hoagy Carmichael'],
    lyrics: ['Hoagy Carmichael'],
    origin: 'Song by Hoagy Carmichael, first taken into the studio in 1929 and made a hit by Mildred Bailey.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/rockinchair.htm',
    firstRecording: {
      performer: 'Hoagy Carmichael',
      recorded: '1929-02-19',
      certainty: 'earliest-known',
      note: 'Carmichael cut it as an unissued test for Victor on February 19, 1929 (Wikipedia). The first issued version was Louis Armstrong’s of December 13, 1929 (Okeh, with Carmichael singing).',
    },
    facts: [
      'The form is A-B-C-A1, unusual in departing from the usual return to the opening strain after the bridge.',
      'Mildred Bailey made it her theme and was known as “the Rockin’ Chair Lady”; she recorded it on August 18, 1932 (Bluebird) and had a 1937 hit with it.',
      'Armstrong’s December 1929 session, with Carmichael on vocals, came after the stock market crash and helped Carmichael’s finances.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/rockinchair.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Rockin%27_Chair_(1929_song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 438. Frenesi ─────────────────────────────
  {
    id: 'frenesi',
    rank: 438,
    title: 'Frenesi',
    year: 1939,
    music: ['Alberto Domínguez'],
    lyrics: ['Alberto Domínguez', 'Ray Charles', 'Bob Russell'],
    origin: 'Mexican bolero-style song by Alberto Domínguez, originally conceived for marimba; English lyric added later.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/frenesi.htm',
    firstRecording: {
      performer: 'Lupita Palomera',
      recorded: '1939',
      certainty: 'earliest-known',
      note: 'Wikipedia lists two 1939 recordings, Lupita Palomera (Victor 76161) and Ramón Armengod (Decca 21035), year only; their order is not known.',
    },
    facts: [
      'Domínguez composed it in 1939 first for marimba, and the sheet music was published on December 28, 1939.',
      'Artie Shaw recorded it March 3, 1940 in Hollywood; it reached No. 1 on Billboard on December 21, 1940 and stayed 13 weeks, and was inducted into the Grammy Hall of Fame in 1982.',
      'The 1941 ASCAP boycott led publisher Southern Music to commission a new lyric from Bob Russell and Ray Charles (the choral conductor), replacing Leonard Whitcup’s.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/frenesi.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Frenesi' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 439. Something to Live For ─────────────────────────────
  {
    id: 'something-to-live-for',
    rank: 439,
    title: 'Something to Live For',
    year: 1939,
    music: ['Duke Ellington', 'Billy Strayhorn'],
    lyrics: ['Billy Strayhorn', 'Duke Ellington'],
    origin: 'Billy Strayhorn’s first collaboration with Duke Ellington, based on a poem he wrote as a teenager.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/somethingtolivefor.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Famous Orchestra',
      recorded: '1939-03-21',
      certainty: 'earliest-known',
      note: 'Wikipedia: recorded March 21, 1939 and issued May 4, 1939 on Brunswick, backed with “Portrait of the Lion.” Earliest dated recording found; no source calls it the first.',
    },
    facts: [
      'It was the first Strayhorn composition Ellington’s orchestra recorded.',
      'Strayhorn’s earliest work on it dates from about 1933, when he was 18.',
      'Ella Fitzgerald called it her favorite song.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/somethingtolivefor.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Something_to_Live_For_(song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 440. Be-Bop ─────────────────────────────
  {
    id: 'be-bop',
    rank: 440,
    title: 'Be-Bop',
    year: 1944,
    music: ['Dizzy Gillespie'],
    lyrics: [],
    origin: 'Dizzy Gillespie’s bebop theme.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/bebop.htm',
    firstRecording: {
      performer: 'Dizzy Gillespie All Stars',
      recorded: '1945-01-09',
      certainty: 'earliest-known',
      note: 'Discography listings date the first recording of “Be-Bop” (also issued as “Dizzy’s Fingers”) to January 9, 1945 in New York; sources disagree on the group name (sextet vs. all-stars). JazzStandards.com files the tune under 1944. A Wikipedia article was not found.',
    },
    facts: [],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/bebop.htm' },
      { label: 'Discography listing (MusicFactsDB)', url: 'https://musicfactsdb.com/Recording/Index/11569400' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

];
