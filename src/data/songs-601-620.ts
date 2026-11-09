// Swingster catalog, tunes #601–#620 of https://www.jazzstandards.com/compositions/index.htm (LIGHT tier)
//
// How this data was put together:
// - Credits (music / lyrics) come from each tune's JazzStandards.com stub page, checked against Wikipedia
//   where an article exists.
// - Facts are paraphrased from Wikipedia song/album articles; where nothing reliable was found the list is short.
// - Recording dates are ORIGINAL session dates, never reissue dates, from Wikipedia, UCSB DAHR and
//   discography listings. When a source gave only a year, only the year is stored.
// - Spotify is off limits for this batch, so every song's recordings list is empty. The researched
//   candidate versions are listed under "Pending Spotify match" in research/first-recordings-601-620.md.

import type { Song } from '../catalog.ts';
import { wiki } from './helpers.ts';

const JSU = (page: string) => ({
  label: 'JazzStandards.com',
  url: `https://www.jazzstandards.com/compositions-6/${page}.htm`,
});

export const songs: Song[] = [
  // ───────────────────────────── 601. Shaw ’Nuff ─────────────────────────────
  {
    id: 'shaw-nuff',
    rank: 601,
    title: 'Shaw Nuff',
    year: 1945,
    music: ['Dizzy Gillespie', 'Charlie Parker'],
    lyrics: [],
    origin: 'Bebop instrumental by Dizzy Gillespie and Charlie Parker, recorded for the Guild/Musicraft labels in 1945.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/shawnuff.htm',
    firstRecording: {
      performer: 'Dizzy Gillespie All Star Quintet (Dizzy Gillespie, Charlie Parker)',
      recorded: '1945-05-11',
      certainty: 'earliest-known',
      note: 'Date from discography listings (Guild 1002 / Musicraft 354), found through search snippets; not cross-checked against a second full discography. Not stated to be the first recording.',
    },
    facts: [
      'The 1945 studio version teamed Gillespie with Charlie Parker, Al Haig, Curly Russell and Sid Catlett, one of the best-known early bebop small-group sessions.',
      'The 78 rpm release is listed as Guild 1002 and Musicraft 354.',
    ],
    sources: [
      JSU('shawnuff'),
      { label: 'Bird and Diz 1945 discography (Pete Gooch)', url: 'https://petegooch.blogspot.com/2015/08/bird-and-diz-1945-part-ii.html' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 602. Blueberry Hill ─────────────────────────────
  {
    id: 'blueberry-hill',
    rank: 602,
    title: 'Blueberry Hill',
    year: 1940,
    music: ['Vincent Rose'],
    lyrics: ['Al Lewis', 'Larry Stock'],
    origin: 'Pop song published in 1940; not written for a film, though Gene Autry sang it in The Singing Hill (1941).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/blueberryhill.htm',
    firstRecording: {
      performer: 'Sammy Kaye and His Orchestra (Tommy Ryan, vocal)',
      recorded: '1940-05-31',
      certainty: 'earliest-known',
      note: 'Wikipedia dates Kaye’s RCA Victor recording to May 31, 1940, thirteen days before Glenn Miller’s. It is the earliest dated recording found; no source is read as saying it was the first.',
    },
    facts: [
      'Another publisher turned the song down before Chappell bought it, and it was recorded more than ten times in 1940.',
      'Glenn Miller’s version (recorded June 13, 1940, with Ray Eberle) reached No. 2 and was the biggest hit of the year.',
      'Louis Armstrong’s 1949 recording inspired Fats Domino’s 1956 hit, which ranks 82nd on Rolling Stone’s list of the 500 greatest songs.',
    ],
    sources: [JSU('blueberryhill'), wiki('Blueberry_Hill_(song)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 603. Birk’s Works ─────────────────────────────
  {
    id: 'birks-works',
    rank: 603,
    title: 'Birk’s Works',
    year: 1957,
    music: ['Dizzy Gillespie'],
    lyrics: [],
    origin: 'Blues by Dizzy Gillespie; title track of his 1957 Verve big-band album.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/birksworks.htm',
    firstRecording: {
      performer: 'Dizzy Gillespie Sextet (John Coltrane, Milt Jackson, Kenny Burrell, Percy Heath, Kansas Fields)',
      recorded: '1951-03-01',
      certainty: 'earliest-known',
      note: 'Sweep: Recorded in Detroit on March 1, 1951 for Gillespie’s Dee Gee label (Radio Swiss Jazz database; the University of Wisconsin catalogue of Dee Gee Days lists a Detroit March 1, 1951 session). Wikipedia says these Dee Gee sides were the first commercially released versions; issued on Dee Gee MG 1000 (bsnpubs). It predates JazzStandards.com’s 1957 year, which comes from the Verve big-band album; Wikipedia calls it a 1951 composition. Replaces the 1957 big-band version.',
    },
    facts: [
      'The 1957 Verve album named after it featured a big band with Lee Morgan, Benny Golson, Wynton Kelly and Charlie Persip.',
      'A 1995 two-CD reissue, Birks Works: The Verve Big-Band Sessions, added alternate takes and material from Gillespie’s 1956 Dizzy in Greece and World Statesman sessions.',
    ],
    sources: [JSU('birksworks'), wiki('Birks%27_Works'), { label: 'Radio Swiss Jazz: Birk’s Works (Gillespie, 1951)', url: 'https://radioswissjazz.ch/en/music-database/title/6577c4ce1e511cdb09c5b400e17a46c11723' }, { label: 'Wikipedia: Dee Gee Records', url: 'https://en.wikipedia.org/wiki/Dee_Gee_Records' }, { label: 'Both Sides Now: Dee Gee discography (PDF)', url: 'https://mail.bsnpubs.com/new/deegee.pdf' }],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 604. Love Dance ─────────────────────────────
  {
    id: 'love-dance',
    rank: 604,
    title: 'Love Dance',
    year: 1980,
    music: ['Ivan Lins', 'Victor Martins'],
    lyrics: ['Paul Williams'],
    origin: 'Brazilian song by Ivan Lins with English lyrics by Paul Williams.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/lovedance.htm',
    firstRecording: {
      performer: 'George Benson',
      recorded: '1980',
      certainty: 'earliest-known',
      note: 'Sweep: Year only. Benson’s Quincy Jones-produced album Give Me the Night (recorded 1980 at Cherokee and Kendun studios, released August 9, 1980, per Wikipedia) includes “Love Dance” with Paul Williams’s English lyric. That is clearly earlier than Sarah Vaughan’s 1982 sessions. Ivan Lins’s own Portuguese original was not dated in sources read.',
    },
    facts: [
      'Sarah Vaughan recorded it for her 1982 Pablo album Crazy and Mixed Up (sessions March 1–2, 1982) and it became a favorite with jazz singers.',
    ],
    sources: [JSU('lovedance'), wiki('Crazy_and_Mixed_Up'), { label: 'Wikipedia: Give Me the Night (album)', url: 'https://en.wikipedia.org/wiki/Give_Me_the_Night_(album)' }],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 605. The Peacocks ─────────────────────────────
  {
    id: 'the-peacocks',
    rank: 605,
    title: 'The Peacocks',
    year: 1975,
    music: ['Jimmy Rowles'],
    lyrics: [],
    origin: 'Ballad by pianist Jimmy Rowles, title piece of his 1975 duo album with Stan Getz.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/thepeacocks.htm',
    firstRecording: {
      performer: 'Stan Getz Presents Jimmy Rowles',
      recorded: '1975-07',
      certainty: 'earliest-known',
      note: 'The Peacocks album was recorded in July 1975 in New York and issued in 1977 (Wikipedia album article). No source calls it the first recording.',
    },
    facts: [
      'The album was recorded in July 1975 but not released until 1977 on Columbia; Stan Getz produced it and plays tenor on most tracks.',
      'Bill Evans also recorded it, on the album You Must Believe in Spring.',
    ],
    sources: [JSU('thepeacocks'), wiki('The_Peacocks_(album)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 606. Sunny ─────────────────────────────
  {
    id: 'sunny',
    rank: 606,
    title: 'Sunny',
    year: 1966,
    music: ['Bobby Hebb'],
    lyrics: ['Bobby Hebb'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/sunny.htm',
    firstRecording: {
      performer: 'Bobby Hebb',
      recorded: '1966-02-21',
      certainty: 'earliest-known',
      note: 'Hebb’s own recording at Bell Sound, New York (Wikipedia). Wikipedia also notes that Mieko Hirota recorded it with the Billy Taylor Trio on Miko in New York, released January 1966, so that session may be earlier; its date was not found.',
    },
    facts: [
      'Hebb wrote it in 1963 after his brother was killed outside a Nashville nightclub, turning toward a sunnier outlook.',
      'His single peaked at No. 2 on the Billboard Hot 100 in late August 1966, behind the Lovin’ Spoonful’s “Summer in the City.”',
      'Its chord progression has been cited as an influence on later songs such as Freddie Hubbard’s “Red Clay.”',
    ],
    sources: [JSU('sunny'), wiki('Sunny_(Bobby_Hebb_song)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 607. Who ─────────────────────────────
  {
    id: 'who',
    rank: 607,
    title: 'Who',
    year: 1925,
    music: ['Jerome Kern'],
    lyrics: ['Oscar Hammerstein II'],
    origin: 'Broadway musical Sunny (1925), also heard in the 1930 film version with Marilyn Miller.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/who.htm',
    firstRecording: {
      performer: 'Eddie Elkins’ Orchestra',
      recorded: '1925-10-30',
      certainty: 'earliest-known',
      note: 'Columbia matrix W141116 per a UCSB DAHR listing seen in search results. George Olsen’s Victor recording (BVE-33856, Nov 6, 1925) was the big hit. Not stated to be the first.',
    },
    facts: [
      'Wikipedia credits Otto Harbach as co-lyricist with Hammerstein; JazzStandards.com lists only Hammerstein.',
      'George Olsen’s 1925 recording was a major hit.',
      'Tommy Dorsey’s late-1930s arrangement was modeled on his 1937 recording of “Marie.”',
    ],
    sources: [
      JSU('who'),
      wiki('Who%3F_(song)'),
      { label: 'UCSB DAHR: Victor matrix BVE-33856', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800008130' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 608. The Summer Knows ─────────────────────────────
  {
    id: 'the-summer-knows',
    rank: 608,
    title: 'The Summer Knows',
    year: 1971,
    music: ['Michel Legrand'],
    lyrics: ['Alan Bergman', 'Marilyn Bergman'],
    origin: 'Theme of the film Summer of ’42 (1971).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/thesummerknows.htm',
    firstRecording: {
      performer: 'Tony Bennett',
      recorded: '1971-11-15',
      certainty: 'earliest-known',
      note: 'Earliest dated recording found (a Tony Bennett discography; arranged by Torrie Zito). The film soundtrack and Peter Nero’s hit instrumental, both 1971, are undated here and may be earlier.',
    },
    facts: [
      'The Legrand score for Summer of ’42 won the 1971 Academy Award for Best Original Dramatic Score.',
      'Peter Nero’s orchestral version reached No. 21 on the charts in 1971.',
    ],
    sources: [
      JSU('thesummerknows'),
      { label: 'Tony Bennett discography: Theme from Summer of ’42', url: 'https://discography.bloggingtonybennett.com/song/theme-from-summer-of-42/' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 609. Watermelon Man ─────────────────────────────
  {
    id: 'watermelon-man',
    rank: 609,
    title: 'Watermelon Man',
    year: 1963,
    music: ['Herbie Hancock'],
    lyrics: [],
    origin: 'Opening track of Herbie Hancock’s debut album Takin’ Off (Blue Note).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/watermelonman.htm',
    firstRecording: {
      performer: 'Herbie Hancock',
      recorded: '1962-05-28',
      certainty: 'earliest-known',
      note: 'Takin’ Off (Blue Note), recorded May 28, 1962 at Van Gelder Studio per several album listings; Wikipedia’s composition article says only “late 1961” for the recording, so the date is not fully agreed. Written by Hancock himself, so this is also the original.',
    },
    facts: [
      'Hancock wrote it as a tune with commercial appeal to help sell his first album; Mongo Santamaría’s version reached No. 10 on the Billboard Hot 100 in 1963.',
      'Santamaría’s recording (December 17, 1962) is often credited with launching the boogaloo style and entered the Grammy Hall of Fame in 1998.',
      'Hancock re-recorded it as a funk piece on Head Hunters (1973), where Bill Summers blows across beer bottles.',
    ],
    sources: [JSU('watermelonman'), wiki('Watermelon_Man_(composition)'), wiki('Takin%27_Off')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 610. Goodbye Pork Pie Hat ─────────────────────────────
  {
    id: 'goodbye-pork-pie-hat',
    rank: 610,
    title: 'Goodbye Pork Pie Hat',
    year: 1959,
    music: ['Charles Mingus'],
    lyrics: [],
    origin: 'Elegy for Lester Young on Mingus Ah Um (Columbia); also known as “Theme for Lester Young.”',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/goodbyeporkpiehat.htm',
    firstRecording: {
      performer: 'Charles Mingus',
      recorded: '1959-05-12',
      certainty: 'earliest-known',
      note: 'Columbia 30th Street Studio, New York (Wikipedia, Mingus Ah Um). Composed by Mingus, so this is the original.',
    },
    facts: [
      'Mingus wrote it as a memorial to Lester Young, who died two months before the session.',
      'It was widely covered by rock and fusion musicians, including Jeff Beck, John McLaughlin, Pentangle and Joni Mitchell (on Mingus, 1979).',
      'The original LP edit runs 4:48; reissues run 5:44.',
    ],
    sources: [JSU('goodbyeporkpiehat'), wiki('Goodbye_Pork_Pie_Hat'), wiki('Mingus_Ah_Um')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 611. Girl Talk ─────────────────────────────
  {
    id: 'girl-talk',
    rank: 611,
    title: 'Girl Talk',
    year: 1965,
    music: ['Neal Hefti'],
    lyrics: ['Bobby Troup'],
    origin: 'Written for the film Harlow (1965, the Carroll Baker version).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/girltalk.htm',
    firstRecording: {
      performer: 'Tony Bennett',
      recorded: '1965-12-14',
      certainty: 'earliest-known',
      note: 'Earliest exactly dated recording found (Bennett’s The Movie Song Album, arranged by Hefti). Wikipedia lists Julie London’s Feeling Good (1965) first, but its session date was not found, so it may be earlier.',
    },
    facts: [
      'Julie London, who recorded an early version, was the wife of lyricist Bobby Troup.',
      'Michael Feinstein has described it as the last great male-chauvinist song of the 1960s.',
    ],
    sources: [
      JSU('girltalk'),
      wiki('Girl_Talk_(Neal_Hefti_song)'),
      { label: 'Tony Bennett discography: Girl Talk', url: 'https://discography.bloggingtonybennett.com/?p=1725' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 612. Cherry ─────────────────────────────
  {
    id: 'cherry',
    rank: 612,
    title: 'Cherry',
    year: 1928,
    music: ['Don Redman'],
    lyrics: ['Ray Gilbert', 'Don Redman'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/cherry.htm',
    firstRecording: {
      performer: 'McKinney’s Cotton Pickers',
      recorded: '1928-07-12',
      certainty: 'earliest-known',
      note: 'Victor matrix BVE-46098, Chicago (UCSB DAHR via search results); Redman played on the date. Not stated to be the first recording.',
    },
    facts: [
      'Harry James’s 1942 recording was released in 1943 and peaked at No. 4 on the US chart.',
      'Phil Schaap has argued that Redman himself arranged the McKinney’s Cotton Pickers record, which a 1940s reissue had credited to John Nesbitt.',
    ],
    sources: [
      JSU('cherry'),
      wiki('Cherry_(jazz_standard)'),
      { label: 'UCSB DAHR: Victor matrix BVE-46098', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800020156' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 613. Weary Blues ─────────────────────────────
  {
    id: 'weary-blues',
    rank: 613,
    title: 'Weary Blues',
    year: 1915,
    music: ['Artie Matthews'],
    lyrics: ['Mort Greene', 'George Cates'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/wearyblues.htm',
    firstRecording: {
      performer: 'Yellow Nunez with the Louisiana Five',
      recorded: '1919',
      certainty: 'earliest-known',
      note: 'Wikipedia gives the year only. Not confirmed against a discography.',
    },
    facts: [
      'Despite the title it is a multi-strain ragtime piece rather than a conventional blues.',
      'New Orleans bands often call it “Shake It and Break It.”',
    ],
    sources: [JSU('wearyblues'), wiki('Weary_Blues')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 614. Tin Roof Blues ─────────────────────────────
  {
    id: 'tin-roof-blues',
    rank: 614,
    title: 'Tin Roof Blues',
    year: 1923,
    music: ['Paul Mares', 'Ben Pollack', 'Mel Stitzel', 'George Brunies', 'Leon Roppolo'],
    lyrics: ['Walter Melrose'],
    origin: 'Written by members of the New Orleans Rhythm Kings.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/tinroofblues.htm',
    firstRecording: {
      performer: 'New Orleans Rhythm Kings',
      recorded: '1923-03',
      certainty: 'earliest-known',
      note: 'Gennett, Richmond, Indiana. Wikipedia gives March 13 in the text and March 23 in the infobox, so only the month is stored.',
    },
    facts: [
      'Three takes survive from the original session; trombonist George Brunies kept playing his solo from the best-known take for the rest of his career.',
      'It is one of the most recorded New Orleans jazz compositions, and 1923 recordings entered the US public domain in 2024.',
    ],
    sources: [JSU('tinroofblues'), wiki('Tin_Roof_Blues')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 615. Tico Tico ─────────────────────────────
  {
    id: 'tico-tico',
    rank: 615,
    title: 'Tico Tico (Tico No Fuba)',
    year: 1943,
    music: ['Zequinha de Abreu'],
    lyrics: ['Aloysio Oliveira', 'Ervin Drake'],
    origin: 'Brazilian choro written in 1917; the English-language version was popularized in 1940s Hollywood films.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/ticotico.htm',
    firstRecording: {
      performer: 'Orquestra Colbaz',
      recorded: '1931',
      certainty: 'earliest-known',
      note: 'Columbia 22029, year only (Wikipedia). Originally titled “Tico-Tico no farelo”; renamed in 1931 to avoid a clash with a guitar piece of the same name. JazzStandards.com dates the tune 1943.',
    },
    facts: [
      'The original title meant “sparrow in the bran,” and it was changed in 1931 to “Tico-Tico no fubá.”',
      'Ethel Smith’s Hammond-organ version from the film Bathing Beauty (1944) reached No. 14 on the US charts; the Andrews Sisters recorded the English lyrics on March 7, 1944.',
    ],
    sources: [JSU('ticotico'), wiki('Tico-Tico_no_Fub%C3%A1')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 616. Let’s Face the Music and Dance ─────────────────────────────
  {
    id: 'lets-face-the-music-and-dance',
    rank: 616,
    title: 'Let’s Face the Music and Dance',
    year: 1935,
    music: ['Irving Berlin'],
    lyrics: ['Irving Berlin'],
    origin: 'Film Follow the Fleet (1936), introduced by Fred Astaire in a dance duet with Ginger Rogers.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/letsfacethemusicanddance.htm',
    firstRecording: {
      performer: 'Vincent Lopez and His Orchestra',
      recorded: '1936-01-21',
      certainty: 'earliest-known',
      note: 'Date from Wikipedia’s list of recordings; Al Bowlly with Ray Noble followed on Jan 23, 1936. JazzStandards.com files the tune under 1935.',
    },
    facts: [
      'Berlin’s RKO contract gave him creative control over his original songs.',
      'Steve Martin lip-syncs Astaire’s vocal in Pennies from Heaven (1981), and Tony Bennett and Lady Gaga’s version won a Grammy.',
    ],
    sources: [JSU('letsfacethemusicanddance'), wiki('Let%27s_Face_the_Music_and_Dance')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 617. Nagasaki ─────────────────────────────
  {
    id: 'nagasaki',
    rank: 617,
    title: 'Nagasaki',
    year: 1928,
    music: ['Harry Warren'],
    lyrics: ['Mort Dixon'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/nagasaki.htm',
    firstRecording: {
      performer: 'Nathaniel Shilkret and the Victor Orchestra',
      recorded: '1928-07-12',
      certainty: 'earliest-known',
      note: 'Victor matrix BVE-45873 (UCSB DAHR listing seen in search results). A fan site dates a Sam Lanin / Ipana Troubadours version to June 29, 1928, which I could not verify; DAHR does not say which was first.',
    },
    facts: [
      'It is a Charleston-era novelty song whose lyrics have only a vague connection to the Japanese city.',
      'The Benny Goodman Quartet’s 1952 version is the song’s best-known jazz cover.',
    ],
    sources: [
      JSU('nagasaki'),
      wiki('Nagasaki_(song)'),
      { label: 'UCSB DAHR: Victor matrix BVE-45873', url: 'https://adp.library.ucsb.edu/index.php/matrix/detail/800019931/BVE-45873-Nagasaki' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 618. Footprints ─────────────────────────────
  {
    id: 'footprints',
    rank: 618,
    title: 'Footprints',
    year: 1966,
    music: ['Wayne Shorter'],
    lyrics: [],
    origin: 'Wayne Shorter composition on Adam’s Apple (Blue Note), also recorded by the Miles Davis Quintet on Miles Smiles.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/footprints.htm',
    firstRecording: {
      performer: 'Wayne Shorter',
      recorded: '1966-02-24',
      certainty: 'earliest-known',
      note: 'Adam’s Apple, Van Gelder Studio, February 24, 1966 (Wikipedia album article, which says it contains the tune’s first recording). Miles Davis’s version, cut in October 1966, was released first.',
    },
    facts: [
      'It is a 12-bar C minor blues, but the triple meter and an unusual turnaround disguise the form.',
      'Miles Davis’s quintet recorded it in October 1966 for Miles Smiles, and that record reached listeners before Shorter’s own.',
    ],
    sources: [JSU('footprints'), wiki('Footprints_(composition)'), wiki('Adam%27s_Apple_(album)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 619. Yesterday ─────────────────────────────
  {
    id: 'yesterday',
    rank: 619,
    title: 'Yesterday',
    year: 1965,
    music: ['John Lennon', 'Paul McCartney'],
    lyrics: ['John Lennon', 'Paul McCartney'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/yesterday.htm',
    firstRecording: {
      performer: 'The Beatles (Paul McCartney)',
      recorded: '1965-06-14',
      certainty: 'earliest-known',
      note: 'Abbey Road; strings overdubbed June 17 (Wikipedia). Credited to Lennon–McCartney but written by McCartney.',
    },
    facts: [
      'Only McCartney plays on the Beatles recording, with a string quartet arranged by George Martin.',
      'Matt Monro made the first cover version, and by 1986 Guinness counted about 1,600 covers.',
    ],
    sources: [JSU('yesterday'), wiki('Yesterday_(Beatles_song)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 620. Too Late Now ─────────────────────────────
  {
    id: 'too-late-now',
    rank: 620,
    title: 'Too Late Now',
    year: 1950,
    music: ['Burton Lane'],
    lyrics: ['Alan Jay Lerner'],
    origin: 'Film Royal Wedding (1951), sung by Jane Powell; nominated for an Academy Award for Best Original Song.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/toolatenow.htm',
    firstRecording: {
      performer: 'Jane Powell (Royal Wedding soundtrack)',
      recorded: '1951',
      certainty: 'earliest-known',
      note: 'Sweep: Year only. Powell introduced it in the 1951 MGM film Royal Wedding, and MGM Records issued the soundtrack (LP E-543) in 1951, cited to Billboard of February 17, 1951 (Wikipedia). No session date was found; the vocal was probably prerecorded during the 1950 shoot, so 1951 is the release year.',
    },
    facts: [
      'It lost the 1951 Oscar for Best Original Song to “In the Cool, Cool, Cool of the Evening.”',
    ],
    sources: [JSU('toolatenow'), wiki('Royal_Wedding'), { label: 'Wikipedia: Royal Wedding (soundtrack)', url: 'https://en.wikipedia.org/wiki/Royal_Wedding_(soundtrack)' }],
    // TODO pending Spotify match
    recordings: [],
  },
];
