// Swingster catalog, tunes #211–#220 of https://www.jazzstandards.com/compositions/index.htm
//
// How this data was put together:
// - Song background ("facts") is paraphrased from each tune's JazzStandards.com page.
// - Recording dates are ORIGINAL session dates, never reissue dates. They come from the dated recording
//   list on ClassicJazzStandards.com (CJS; it has a page only for Ev’ry Time We Say Goodbye), Wikipedia
//   song/album articles and the UCSB Discography of American Historical Recordings (DAHR, read through
//   search-result snippets).
// - Spotify matching was done on 2026-11-12 with one batch of searches through the throttled tools; each
//   spotifyId was matched to its session by album, credited artist and track length. Spotify release dates
//   are reissue dates and are never used as recordings dates. Candidates without a sourced session date or
//   a confident match were left out; see "Spotify matching" in research/first-recordings-211-220.md.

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
    recordings: [
      {
        id: 'django--modern-jazz-quartet-1954',
        spotifyId: '1HGaLjR3KojASFAD2lqAIP',
        performer: 'Modern Jazz Quartet',
        personnel: 'Milt Jackson, vibraphone; John Lewis, piano; Percy Heath, bass; Kenny Clarke, drums',
        recorded: '1954-12-23',
        location: 'Hackensack, NJ',
        originalRelease: 'Prestige PRLP 170 (10-inch LP)',
        genre: 'Cool jazz',
        style: 'Chamber jazz',
        isFirstRecording: true,
        note: 'Lewis’s memorial to Django Reinhardt, cut at the quartet’s second Prestige session.',
        sources: [
          'https://en.wikipedia.org/wiki/Django_(album)',
          'https://en.wikipedia.org/wiki/Django_(composition)',
        ],
      },
      {
        id: 'django--gil-evans-1959',
        spotifyId: '5cG6ccoNmWDXfteNImjaPF',
        performer: 'Gil Evans Orchestra',
        personnel: 'Gil Evans, piano, arranger, conductor; Steve Lacy, soprano saxophone; Johnny Coles, trumpet; Curtis Fuller, trombone',
        recorded: '1959',
        location: 'New York',
        originalRelease: 'World Pacific (Great Jazz Standards)',
        genre: 'Cool jazz',
        style: 'Arranged big band',
        note: 'Evans’s long, brooding arrangement fills 8 minutes; Wikipedia gives only “early 1959” for this track’s session.',
        sources: [
          'https://en.wikipedia.org/wiki/Great_Jazz_Standards',
        ],
      },
      {
        id: 'django--joe-pass-1964',
        spotifyId: '1LgoYJ5IYe74pDyayo3QHH',
        performer: 'Joe Pass',
        personnel: 'Joe Pass, guitar; John Pisano, guitar; Jim Hughart, bass; Colin Bailey, drums',
        recorded: '1964-10',
        location: 'Hollywood',
        originalRelease: 'Pacific Jazz (For Django)',
        genre: 'Mainstream jazz',
        style: 'Guitar quartet',
        note: 'Opening track of Pass’s tribute album to Django Reinhardt.',
        sources: [
          'https://en.wikipedia.org/wiki/For_Django',
        ],
      },
      {
        id: 'django--bill-evans-1975',
        spotifyId: '24Nrnd8EGre9wLwqgYV5Ol',
        performer: 'Bill Evans and Eddie Gómez',
        personnel: 'Bill Evans, piano; Eddie Gómez, bass',
        recorded: '1975-07-20',
        location: 'Montreux Jazz Festival, Switzerland',
        originalRelease: 'Fantasy (Montreux III)',
        genre: 'Modal & post-bop',
        style: 'Piano duo, live',
        note: 'Live duo reading of Lewis’s tune from the Montreux festival.',
        sources: [
          'https://en.wikipedia.org/wiki/Montreux_III',
        ],
      },
    ],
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
    recordings: [
      {
        id: 'tangerine--jimmy-dorsey-1941',
        spotifyId: '3slZPJNIslQBksal1hX1zk',
        performer: 'Jimmy Dorsey and His Orchestra',
        personnel: 'Helen O’Connell, vocal; Bob Eberly, vocal',
        recorded: '1941-12-10',
        location: 'New York',
        originalRelease: 'Decca 4123 (78)',
        genre: 'Swing',
        style: 'Big band (vocal duo)',
        isFirstRecording: true,
        note: 'The hit record that preceded the film, six weeks at number one; this is a compilation issue of the Decca side.',
        sources: [
          'https://adp.library.ucsb.edu/index.php/matrix/refer/2000298141',
          'https://en.wikipedia.org/wiki/Tangerine_(1941_song)',
        ],
      },
    ],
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
    // No Spotify match: no sourced, Spotify-verified candidate session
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
    // No Spotify match: no sourced, Spotify-verified candidate session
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
    recordings: [
      {
        id: 'i-want-to-be-happy--stan-getz-1957',
        spotifyId: '4sA7F6wOKndI7PQUzLR7FL',
        performer: 'Stan Getz and the Oscar Peterson Trio',
        personnel: 'Stan Getz, tenor saxophone; Oscar Peterson, piano; Herb Ellis, guitar; Ray Brown, bass',
        recorded: '1957-10-10',
        location: 'Hollywood',
        originalRelease: 'Verve MGV 8251',
        genre: 'Cool jazz',
        style: 'Cool / bop quartet',
        note: 'Opens the album, a 7-minute workout produced by Norman Granz.',
        sources: [
          'https://en.wikipedia.org/wiki/Stan_Getz_and_the_Oscar_Peterson_Trio',
        ],
      },
    ],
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
    recordings: [
      {
        id: 'wave--antonio-carlos-jobim-1967',
        spotifyId: '2hXBS8q9rGMovfG1S8FB4F',
        performer: 'Antônio Carlos Jobim',
        personnel: 'Antônio Carlos Jobim, piano, guitar; Claus Ogerman, arranger, conductor; Urbie Green, trombone; Ron Carter, double bass',
        recorded: '1967',
        location: 'Englewood Cliffs, NJ',
        originalRelease: 'A&M (Wave)',
        genre: 'Latin jazz',
        style: 'Bossa nova',
        isFirstRecording: true,
        note: 'Title track of the album; the Wikipedia album article gives the sessions as May 22–24 and June 15, 1967, without saying which produced this track.',
        sources: [
          'https://en.wikipedia.org/wiki/Wave_(Ant%C3%B4nio_Carlos_Jobim_album)',
        ],
      },
    ],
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
    recordings: [
      {
        id: 'when-your-lover-has-gone--louis-armstrong-1931',
        spotifyId: '5uPz55Xn5Bvs6h1CVcEWFs',
        performer: 'Louis Armstrong and His Orchestra',
        recorded: '1931-04',
        location: 'Chicago',
        originalRelease: 'OKeh 41498 (78)',
        genre: 'Swing',
        style: 'Hot jazz big band',
        isFirstRecording: true,
        note: 'DAHR gives April 29 and Wikipedia April 28, 1931; Spotify has it on the Classics chronological volume.',
        sources: [
          'https://adp.library.ucsb.edu/index.php/matrix/refer/2000213948',
          'https://en.wikipedia.org/wiki/When_Your_Lover_Has_Gone',
        ],
      },
    ],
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
    recordings: [
      {
        id: 'confirmation--charlie-parker-1953',
        spotifyId: '29erJjtgdbh1KbG7MuPJCj',
        performer: 'Charlie Parker',
        personnel: 'Charlie Parker; Al Haig, piano; Percy Heath, bass; Max Roach, drums',
        recorded: '1953',
        originalRelease: 'Verve (Now’s the Time)',
        genre: 'Bebop',
        style: 'Bebop quartet',
        note: 'Parker’s only studio recording of his own tune; sources disagree between July 30 and August 4, 1953.',
        sources: [
          'https://www.jazzstandards.com/compositions-2/confirmation.htm',
          'https://en.wikipedia.org/wiki/Confirmation_(composition)',
        ],
      },
    ],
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
    recordings: [
      {
        id: 'lester-leaps-in--count-basie-kansas-city-seven-1939',
        spotifyId: '1VlYzeEYNHCPFJPmVIKTNZ',
        performer: 'Count Basie’s Kansas City Seven',
        personnel: 'Count Basie, piano; Lester Young, tenor saxophone; Buck Clayton, trumpet; Dicky Wells, trombone; Freddie Green, guitar; Walter Page, bass; Jo Jones, drums',
        recorded: '1939-09-05',
        location: 'New York',
        originalRelease: 'Vocalion 5118 (78)',
        genre: 'Swing',
        style: 'Small-group swing',
        isFirstRecording: true,
        note: 'The original small-group recording, the issued 78-rpm master take.',
        sources: [
          'https://www.jazzstandards.com/compositions-2/lesterleapsin.htm',
          'https://en.wikipedia.org/wiki/Lester_Leaps_In',
        ],
      },
      {
        id: 'lester-leaps-in--gil-evans-1958',
        spotifyId: '2x753kTbDAZcgh8qZjEr4Q',
        performer: 'Gil Evans and His Orchestra',
        personnel: 'Gil Evans, piano, arranger, conductor; Cannonball Adderley, alto saxophone; Johnny Coles, trumpet; Julius Watkins, French horn; Paul Chambers, bass; Art Blakey, drums',
        recorded: '1958-04-09',
        location: 'New York',
        originalRelease: 'World Pacific (New Bottle, Old Wine)',
        genre: 'Mainstream jazz',
        style: 'Arranged big band',
        note: 'Evans’s big-band recasting with Cannonball Adderley as the featured soloist.',
        sources: [
          'https://en.wikipedia.org/wiki/New_Bottle,_Old_Wine',
        ],
      },
    ],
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
    recordings: [
      {
        id: 'evry-time-we-say-goodbye--benny-goodman-1944',
        spotifyId: '1Q0ODbX0O5dWO0s7ktfRr4',
        performer: 'Benny Goodman Quintet',
        personnel: 'Benny Goodman, clarinet; Red Norvo, vibraphone; Teddy Wilson, piano; Sid Weiss, bass; Morey Feld, drums; Peggy Mann, vocal',
        recorded: '1944-11-16',
        originalRelease: 'Columbia (78)',
        genre: 'Swing',
        style: 'Small-group swing (vocal)',
        isFirstRecording: true,
        note: 'Cut three weeks before Seven Lively Arts opened.',
        sources: [
          'https://www.classicjazzstandards.com/songs/ev-ry-time-we-say-goodbye/',
        ],
      },
      {
        id: 'evry-time-we-say-goodbye--ella-fitzgerald-1956',
        spotifyId: '7ysEyNjZTOWaH64tQE76sH',
        performer: 'Ella Fitzgerald',
        personnel: 'Ella Fitzgerald, vocal; Buddy Bregman, director',
        recorded: '1956-02-07',
        originalRelease: 'Verve (Cole Porter Song Book)',
        genre: 'Vocal jazz',
        style: 'Vocal jazz with strings',
        note: 'From the Cole Porter Song Book with Buddy Bregman’s orchestra.',
        sources: [
          'https://www.classicjazzstandards.com/songs/ev-ry-time-we-say-goodbye/',
        ],
      },
      {
        id: 'evry-time-we-say-goodbye--dinah-washington-1956',
        spotifyId: '6LrSOIL5rSYHaoKE6DbmKo',
        performer: 'Dinah Washington',
        personnel: 'Dinah Washington, vocal; Quincy Jones, director',
        recorded: '1956-12-05',
        originalRelease: 'EmArcy (The Swingin’ Miss “D”)',
        genre: 'Vocal jazz',
        style: 'Vocal jazz with big band',
        note: 'Ballad with Quincy Jones’s large studio orchestra.',
        sources: [
          'https://www.classicjazzstandards.com/songs/ev-ry-time-we-say-goodbye/',
        ],
      },
      {
        id: 'evry-time-we-say-goodbye--sonny-rollins-1957',
        spotifyId: '1yDo6fQWj0cDHoti6oKIlV',
        performer: 'Sonny Rollins Quartet',
        personnel: 'Sonny Rollins, tenor saxophone; Sonny Clark, piano; Percy Heath, bass; Roy Haynes, drums',
        recorded: '1957-06-11',
        originalRelease: 'Riverside (The Sound of Sonny)',
        genre: 'Hard bop',
        style: 'Hard bop ballad',
        note: 'Rollins’s tenor ballad version; the date is from CJS.',
        sources: [
          'https://www.classicjazzstandards.com/songs/ev-ry-time-we-say-goodbye/',
        ],
      },
      {
        id: 'evry-time-we-say-goodbye--june-christy-1955',
        spotifyId: '4BqEz2TUMauNV0TiCvwJgY',
        performer: 'June Christy and Stan Kenton',
        personnel: 'June Christy, vocal; Stan Kenton, piano',
        recorded: '1955-05-19',
        originalRelease: 'Capitol (Duet)',
        genre: 'Vocal jazz',
        style: 'Voice and piano duet',
        note: 'Voice-and-piano duet from the Duet album.',
        sources: [
          'https://www.classicjazzstandards.com/songs/ev-ry-time-we-say-goodbye/',
        ],
      },
      {
        id: 'evry-time-we-say-goodbye--shelly-manne-1961',
        spotifyId: '1SsFltXHNvgrr4gpVseB77',
        performer: 'Shelly Manne and His Men',
        personnel: 'Conte Candoli, trumpet; Richie Kamuca, tenor saxophone; Russ Freeman, piano; Chuck Berghofer, bass; Shelly Manne, drums',
        recorded: '1961-03-05',
        location: 'Los Angeles',
        originalRelease: 'Contemporary (At the Manne-Hole)',
        genre: 'Hard bop',
        style: 'West Coast hard bop, live',
        note: 'Live at Manne’s Hollywood club.',
        sources: [
          'https://www.classicjazzstandards.com/songs/ev-ry-time-we-say-goodbye/',
        ],
      },
      {
        id: 'evry-time-we-say-goodbye--sarah-vaughan-1961',
        spotifyId: '28aKT19nYEeUvfUK2o7TIW',
        performer: 'Sarah Vaughan',
        personnel: 'Sarah Vaughan, vocal; Mundell Lowe, guitar; George Duvivier, bass',
        recorded: '1961-07-18',
        originalRelease: 'Roulette (After Hours)',
        genre: 'Vocal jazz',
        style: 'Voice, guitar and bass',
        note: 'Spare trio accompaniment from the After Hours album.',
        sources: [
          'https://www.classicjazzstandards.com/songs/ev-ry-time-we-say-goodbye/',
        ],
      },
      {
        id: 'evry-time-we-say-goodbye--milt-jackson-1964',
        spotifyId: '2v5w849bM2Q5Hp8onihEwF',
        performer: 'Milt Jackson Quintet',
        personnel: 'Jimmy Heath, flute; Milt Jackson, vibraphone; McCoy Tyner, piano; Bob Cranshaw, bass; Connie Kay, drums',
        recorded: '1964-12-28',
        originalRelease: 'Limelight (In a New Setting)',
        genre: 'Hard bop',
        style: 'Vibraphone quintet ballad',
        note: 'Jackson’s vibraphone ballad with flute by Jimmy Heath.',
        sources: [
          'https://www.classicjazzstandards.com/songs/ev-ry-time-we-say-goodbye/',
        ],
      },
      {
        id: 'evry-time-we-say-goodbye--bill-evans-warne-marsh-1977',
        spotifyId: '6Xmv7sLGU7o1BQE0SNkeEj',
        performer: 'Bill Evans Trio with Warne Marsh',
        personnel: 'Warne Marsh, tenor saxophone; Bill Evans, piano; Eddie Gomez, bass; Eliot Zigmund, drums',
        recorded: '1977-03-28',
        originalRelease: 'Crosscurrents (Fantasy)',
        genre: 'Cool jazz',
        style: 'Cool-school quartet',
        note: 'One of Evans’s late reunions with Marsh from the Tristano school.',
        sources: [
          'https://www.classicjazzstandards.com/songs/ev-ry-time-we-say-goodbye/',
        ],
      },
    ],
  },
];
