// Swingster catalog, tunes #211–#220 of https://www.jazzstandards.com/compositions/index.htm
//
// How this data was put together:
// - Song background ("facts") is paraphrased from each tune's JazzStandards.com page.
// - Recording dates are ORIGINAL session dates, never reissue dates. They come from the dated recording
//   list on ClassicJazzStandards.com (CJS; it has a page only for Ev’ry Time We Say Goodbye), Wikipedia
//   song/album articles and the UCSB Discography of American Historical Recordings (DAHR, read through
//   search-result snippets).
// - Spotify access is banned for this account, so no track has been matched yet and every song's
//   recordings list is empty. The researched candidate versions, with session dates, sources, likely
//   Spotify albums and expected track lengths, are listed under "Pending Spotify match" in
//   research/first-recordings-211-220.md.

import type { Song } from '../catalog.ts';
import { cjs, wiki } from './helpers.ts';

const JSC = (slug: string) => ({ label: 'JazzStandards.com', url: `https://www.jazzstandards.com/compositions-2/${slug}.htm` });

export const songs: Song[] = [
  // ───────────────────────────── 211. Django ─────────────────────────────
  {
    id: 'django',
    rank: 211,
    title: 'Django',
    year: 1954,
    music: ['John Lewis'],
    lyrics: [],
    origin: 'Instrumental composition for the Modern Jazz Quartet, written as a tribute to the guitarist Django Reinhardt, who died in 1953.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/django.htm',
    firstRecording: {
      performer: 'Modern Jazz Quartet',
      recorded: '1954-12-23',
      certainty: 'documented',
      note: 'Wikipedia states the piece was first recorded by the MJQ on December 23, 1954 (Prestige). It came out on the 10-inch LP The Modern Jazz Quartet, Vol. 2 (1955) and then on the 12-inch LP Django (1956). JazzStandards.com confirms it comes from the 1954 session (the Django LP combines sessions from 1953, 1954 and 1956).',
    },
    facts: [
      'John Lewis, the MJQ’s pianist and musical director, wrote it as a memorial to Django Reinhardt, the Belgian-born gypsy guitarist.',
      'The Django LP was issued in 1956 but assembled from three sessions (1953, 1954, 1956); the title tune is from the 1954 one.',
      'Its form is unusual: a slow, mournful opening theme, then improvisation over changes derived from the tune, in sections of irregular length.',
      'It is on National Public Radio’s list of the 100 most important American musical recordings of the 20th century.',
      'Percy Heath said the MJQ risked a rowdy reaction if they left it out of a concert; late in life he played the melody himself on his album The Love Song (2004).',
    ],
    sources: [
      JSC('django'),
      wiki('Django_(composition)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 212. Tangerine ─────────────────────────────
  {
    id: 'tangerine',
    rank: 212,
    title: 'Tangerine',
    year: 1942,
    music: ['Victor Schertzinger'],
    lyrics: ['Johnny Mercer'],
    origin: 'Paramount film musical The Fleet’s In (1942); featured by the Jimmy Dorsey Orchestra with vocalists Helen O’Connell and Bob Eberly.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/tangerine.htm',
    firstRecording: {
      performer: 'Jimmy Dorsey and His Orchestra (Helen O’Connell and Bob Eberly, vocals)',
      recorded: '1941-12-10',
      certainty: 'earliest-known',
      note: 'Decca 4123 (matrix 70028), recorded in New York on December 10, 1941 per DAHR and Wikipedia and issued in January 1942 before the film came out. No earlier dated recording was found and no source calls it the first.',
    },
    facts: [
      'Victor Schertzinger directed The Fleet’s In and also wrote its other hit, “I Remember You”; Johnny Mercer supplied the lyrics to both.',
      'Mercer said he could not say why he chose the title, only that the melody had a Latin flavor; with South America outside the war, Latin themes offered wartime escapism.',
      'The lyric describes a celebrated Argentine beauty who dazzles everyone but belongs to one man.',
      'The Jimmy Dorsey record spent six weeks at number one; Herb Alpert’s Tijuana Brass (1965) and the Salsoul Orchestra’s disco version (1976) also charted.',
      'JazzStandards.com singles out a 1952 Al Cohn–Zoot Sims session as one of the first jazz performances of the tune.',
    ],
    sources: [
      JSC('tangerine'),
      wiki('Tangerine_(1941_song)'),
      { label: 'UCSB DAHR: Decca matrix 70028 (Jimmy Dorsey)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000298141' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 213. How Long Has This Been Going On? ─────────────────────────────
  {
    id: 'how-long-has-this-been-going-on',
    rank: 213,
    title: 'How Long Has This Been Going On?',
    year: 1927,
    music: ['George Gershwin'],
    lyrics: ['Ira Gershwin'],
    origin: 'Written for the show Smarty (the tryout version of Funny Face, 1927) but cut on the road; reused in Rosalie (opened January 10, 1928), where Bobbe Arnst sang it.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/howlonghasthisbeengoingon.htm',
    firstRecording: {
      performer: 'Bobbe Arnst',
      recorded: '1928',
      certainty: 'earliest-known',
      note: 'The only 1928 recording found is a single OKeh listing for Rosalie’s Bobbe Arnst (The Originals, originals.be), with no matrix or session date; DAHR searches (sweep) found no matrix for it, so it is still unverified; originals.be credits the Gershwins, but a different same-title song by Davis and Wendling was also recorded at the time. The next dated versions are Lee Wiley’s Gershwin set (November 1939, one blog) and Peggy Lee with Benny Goodman (1941-11-13). No source calls any of them the first recording.',
    },
    facts: [
      'It began as a duet for Adele Astaire and Jack Buchanan, marking their first kiss in the Funny Face tryout then called Smarty.',
      'Ira Gershwin said it was dropped about two weeks into the tryout; Philip Furia says it did not suit the range of the new leading man.',
      'Florenz Ziegfeld liked it and had it rewritten as a solo for the 1928 show Rosalie, a show Gershwin was brought in to co-score with Sigmund Romberg.',
      'Allen Forte singles out its bluesy thirds, exotic chords and pentatonic touches, and finds the lyric’s bridge daring for its time.',
      'Audrey Hepburn sings it in the 1957 film of Funny Face, though the song was not in the original Broadway run.',
    ],
    sources: [
      JSC('howlonghasthisbeengoingon'),
      wiki('How_Long_Has_This_Been_Going_On%3F'),
      { label: 'The Originals: Bobbe Arnst', url: 'https://originals.be/en/originals/2571' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 214. Taking a Chance on Love ─────────────────────────────
  {
    id: 'taking-a-chance-on-love',
    rank: 214,
    title: 'Taking a Chance on Love',
    year: 1940,
    music: ['Vernon Duke'],
    lyrics: ['John Latouche', 'Ted Fetter'],
    origin: 'Broadway musical Cabin in the Sky (opened October 25, 1940, Martin Beck Theater); introduced by Ethel Waters as Petunia.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/takingachanceonlove.htm',
    firstRecording: {
      performer: 'Sammy Kaye and His Orchestra (Kaydets, vocal)',
      recorded: '1940-11-12',
      certainty: 'earliest-known',
      note: 'Victor matrix BS-057387, recorded in New York on November 12, 1940 per DAHR (issued on Victor 27239). Benny Goodman with Helen Forrest followed on Columbia on 1940-11-29. A 1940 cast-recording set with Ethel Waters exists (Wikipedia) but its session date was not found, so it could be earlier. No source calls any recording the first.',
    },
    facts: [
      'Duke had written the tune years earlier with Ted Fetter as “Fooling Around with Love”; John Latouche wrote the new lyric, and the number was added just three days before the New York opening.',
      'It became the hit of Cabin in the Sky, a Faust-style fable with an all-black cast, choreographed by George Balanchine, that ran 156 performances.',
      'Though the Goodman–Helen Forrest record dates from 1940, it hit the charts (three weeks at number one) only in 1943 when the film version appeared.',
      'In the 1943 MGM film Ethel Waters repeats her role, Lena Horne and Eddie “Rochester” Anderson star, Louis Armstrong appears and Duke Ellington’s orchestra plays on camera.',
      'Jane Monheit’s 2004 album Taking a Chance on Love reached number one on Billboard’s jazz chart.',
    ],
    sources: [
      JSC('takingachanceonlove'),
      wiki('Taking_a_Chance_on_Love'),
      { label: 'UCSB DAHR: Victor matrix BS-057387 (Sammy Kaye)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200047385' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 215. I Want to Be Happy ─────────────────────────────
  {
    id: 'i-want-to-be-happy',
    rank: 215,
    title: 'I Want to Be Happy',
    year: 1924,
    music: ['Vincent Youmans'],
    lyrics: ['Irving Caesar'],
    origin: 'Musical No, No, Nanette (London opening March 11, 1925; Broadway September 16, 1925); sung on Broadway by Louise Groody and Jack Barker.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/iwanttobehappy.htm',
    firstRecording: {
      performer: 'Carl Fenton’s Orchestra',
      recorded: '1924-06-26',
      certainty: 'earliest-known',
      note: 'Brunswick 2640 (matrix 13410), recorded in New York on June 26, 1924 per DAHR; it reached No. 5 on the charts with a vocal quartet. Earliest dated version found; no source calls it the first recording, and the show had not yet reached Broadway.',
    },
    facts: [
      'No, No, Nanette took about two and a half years to reach Broadway, with a Detroit tryout, a Chicago run and a London opening along the way.',
      'Andrew Lamb called the show a model of the 1920s song-and-dance musical, with simple phrasing and a narrow vocal range that set off Caesar’s understated lyrics.',
      'The song charted six times between 1924 and 1937, including versions by Carl Fenton, Vincent Lopez, Jan Garber, the Shannon Four, Red Nichols and Benny Goodman.',
      'It is sung by different characters in each stage and film version; the 1971 Broadway revival brought Ruby Keeler out of retirement to tap-dance to it.',
      'Doris Day and Gordon MacRae sing it in the film Tea for Two (1950).',
    ],
    sources: [
      JSC('iwanttobehappy'),
      wiki('I_Want_to_Be_Happy'),
      { label: 'UCSB DAHR: Brunswick matrix 13410 (Carl Fenton)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000218576' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 216. Wave ─────────────────────────────
  {
    id: 'wave',
    rank: 216,
    title: 'Wave',
    year: 1967,
    music: ['Antonio Carlos Jobim'],
    lyrics: ['Antonio Carlos Jobim'],
    origin: 'Title song of Jobim’s 1967 album Wave (A&M/CTI, arranged by Claus Ogerman), recorded at Rudy Van Gelder’s studio in Englewood Cliffs, New Jersey.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/wave.htm',
    firstRecording: {
      performer: 'Antonio Carlos Jobim',
      recorded: '1967',
      certainty: 'earliest-known',
      note: 'The Wave album was recorded in sessions on May 22–24 and June 15, 1967 (Wikipedia and other album listings); which day produced the title track was not found, so only the year is given. Wikipedia describes the album track as an instrumental, with the English lyric written later in 1967. No earlier recording found; no source calls it the first.',
    },
    facts: [
      'Jobim became known to American jazz players through the Black Orpheus soundtrack (1959) and then through Getz/Gilberto (1963), which launched the bossa nova craze.',
      'Wave is the title tune of his 1967 album, with arrangements by Claus Ogerman and trombone by Urbie Green; the song and “Triste” were its hits.',
      'Jobim wrote Portuguese and English lyrics, in which the loneliness “goes whenever two can dream a dream together.”',
      'Jazz players took it up in the late 1960s: Stanley Turrentine (1969, Blue Note) and Oscar Peterson (1969, with a German ensemble) were among the first.',
      'Ella Fitzgerald recorded it on her 1981 Jobim tribute, and the 1996 Jobim songbook Wave features Peterson, Toots Thielemans, Pat Metheny and Sarah Vaughan.',
    ],
    sources: [
      JSC('wave'),
      wiki('Wave_(Ant%C3%B4nio_Carlos_Jobim_song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 217. When Your Lover Has Gone ─────────────────────────────
  {
    id: 'when-your-lover-has-gone',
    rank: 217,
    title: 'When Your Lover Has Gone',
    year: 1931,
    music: ['Einar Aaron Swan'],
    lyrics: ['Einar Aaron Swan'],
    origin: 'Featured in the 1931 film Blonde Crazy (James Cagney, Joan Blondell).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/whenyourloverhasgone.htm',
    firstRecording: {
      performer: 'Louis Armstrong and His Orchestra',
      recorded: '1931-04',
      certainty: 'earliest-known',
      note: 'OKeh 41498 (Chicago); DAHR (matrix W404873) gives April 29, 1931, while Wikipedia says April 28, so only the month is given. JazzStandards.com says Armstrong was the first jazz artist to record the song, but Ethel Waters and Her Ebony 4 and Benny Goodman also recorded it in 1931 with no session dates found, so this is not documented as the first.',
    },
    facts: [
      'Einar Aaron Swan wrote both words and music; a Swedish researcher, Sven Bjerstedt, traced his story: a saxophonist and arranger for Vincent Lopez, he died of a stroke in 1940 at 37.',
      'The song was heard in the Cagney comedy Blonde Crazy and was quickly recorded by Ethel Waters, Benny Goodman and Louis Armstrong.',
      'Gene Austin’s version with Leonard Joy’s orchestra took it into the charts, reaching number ten.',
      'Its chromatic melody climbs hopefully and then falls on the title phrase, the emotional low point of each stanza; most singers skip the opening verse.',
      'Frank Sinatra included it on In the Wee Small Hours (1955), and Sarah Vaughan sang it up-tempo with Count Basie in 1962.',
    ],
    sources: [
      JSC('whenyourloverhasgone'),
      wiki('When_Your_Lover_Has_Gone'),
      { label: 'UCSB DAHR: OKeh matrix W404873 (Louis Armstrong)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000213948' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 218. Confirmation ─────────────────────────────
  {
    id: 'confirmation',
    rank: 218,
    title: 'Confirmation',
    year: 1953,
    music: ['Charlie Parker'],
    lyrics: [],
    origin: 'Bebop instrumental; Parker was playing it by 1945 at Billy Berg’s in Los Angeles.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/confirmation.htm',
    firstRecording: {
      performer: 'Dizzy Gillespie’s small group (Dial session; Parker absent)',
      recorded: '1946-02',
      certainty: 'documented',
      note: 'The rank list’s 1953 is Parker’s studio-recording year; the tune dates from about 1945 (Wikipedia). Wikipedia says the first recording was made by Dizzy Gillespie at a Ross Russell small-group session for Dial in February 1946, which Parker missed. Discographies disagree on the day (February 5, 6 and 7 all appear), so only the month is given. JazzStandards.com instead calls a 1947 Carnegie Hall broadcast “the first released version”, and Parker’s only studio version is from 1953 (August 4 per JazzStandards.com; July 1953 per Wikipedia).',
    },
    facts: [
      'Parker may have written it as early as his Kansas City days with Jay McShann, around 1940.',
      'Dizzy Gillespie is sometimes credited as co-writer; Parker said in a 1949 article that Gillespie’s managers had added his name to tunes such as this.',
      'The first released version came from a 1947 Carnegie Hall broadcast; Parker’s only studio recording followed in 1953 with Al Haig, Percy Heath and Max Roach.',
      'The Wikipedia article calls it a partial contrafact of the 1944 song “Twilight Time”, using that tune’s changes in the A sections.',
      'Sheila Jordan sings it with a lyric by Skeeter Spight and Leroy Mitchell, the Detroit singers who taught her to scat in the mid-1940s.',
    ],
    sources: [
      JSC('confirmation'),
      wiki('Confirmation_(composition)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 219. Lester Leaps In ─────────────────────────────
  {
    id: 'lester-leaps-in',
    rank: 219,
    title: 'Lester Leaps In',
    year: 1940,
    music: ['Lester Young'],
    lyrics: [],
    origin: 'Jazz instrumental on the “I Got Rhythm” changes, written while Young was with Count Basie’s band; first recorded by the Kansas City Seven.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/lesterleapsin.htm',
    firstRecording: {
      performer: 'Count Basie’s Kansas City Seven (Lester Young, tenor saxophone)',
      recorded: '1939-09-05',
      certainty: 'documented',
      note: 'Wikipedia says the tune was originally recorded by Basie’s Kansas City Seven in 1939; JazzStandards.com dates the septet session September 5, 1939 (Vocalion). The 1940 year in the rank list is the composition date.',
    },
    facts: [
      'Young built it on the chord changes of Gershwin’s “I Got Rhythm”, with some simplified, diatonic harmony.',
      'It started as a head arrangement and stayed in the Basie band book for years.',
      'Alyn Shipton argues that Young’s solo on the original shows him simplifying harmony, with varied rhythmic placement of repeated phrases.',
      'Eddie Jefferson, a pioneer of vocalese, wrote a lyric called “I Got the Blues” to James Moody’s solo.',
      'Charlie Parker played it with Young on a 1949 Jazz at the Philharmonic concert, one of few recorded meetings of the two.',
    ],
    sources: [
      JSC('lesterleapsin'),
      wiki('Lester_Leaps_In'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 220. Ev'ry Time We Say Goodbye ─────────────────────────────
  {
    id: 'evry-time-we-say-goodbye',
    rank: 220,
    title: 'Ev’ry Time We Say Goodbye',
    year: 1944,
    music: ['Cole Porter'],
    lyrics: ['Cole Porter'],
    origin: 'Billy Rose’s Broadway revue Seven Lively Arts (opened December 7, 1944, Ziegfeld Theatre); introduced by Nan Wynn and Jere McMahon.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/evrytimewesaygoodbye.htm',
    firstRecording: {
      performer: 'Benny Goodman Quintet (Peggy Mann, vocal)',
      recorded: '1944-11-16',
      certainty: 'earliest-known',
      note: 'Columbia session on November 16, 1944 (CJS), three weeks before the show opened; with Red Norvo, Teddy Wilson, Sid Weiss and Morey Feld. It reached No. 12 on the charts. Recordings by Dorothy Kirsten and Fred Waring are mentioned by JazzStandards.com without dates; no source calls any recording the first.',
    },
    facts: [
      'It was the only song to survive Seven Lively Arts, an extravagant revue with Stravinsky ballet music, Salvador Dalí sets and Benny Goodman and Teddy Wilson in the pit band; it ran only 183 performances.',
      'Porter marks the lyric’s “from major to minor” with a move from an A-flat major chord to A-flat minor.',
      'The melody opens by repeating one note eight times, so the harmony does the moving.',
      'Alec Wilder and Thomas Hischak both call it atypical of Porter: simple and heartfelt rather than clever.',
      'John Coltrane’s soprano saxophone version (1960) became a staple of his repertoire; Natalie Cole sings it in the 2004 Porter film De-Lovely.',
    ],
    sources: [
      JSC('evrytimewesaygoodbye'),
      cjs('ev-ry-time-we-say-goodbye'),
      wiki('Ev%27ry_Time_We_Say_Goodbye'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },
];
