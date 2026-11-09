// Swingster catalog, tunes #961–#980 of https://www.jazzstandards.com/compositions/index.htm (LIGHT tier)
//
// How this data was put together:
// - JazzStandards.com has only a stub for each of these tunes (credits and audio samples), so the facts are
//   paraphrased from Wikipedia articles and, where noted, DAHR or discographies. ClassicJazzStandards.com has
//   no page for any tune in this batch.
// - Recording dates are ORIGINAL session dates, never reissue dates; where only a year was found it is a year.
// - Spotify was off limits for this batch, so every song's recordings list is empty. The researched candidates
//   are listed under "Pending Spotify match" in research/first-recordings-961-980.md.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 961. Smooth Sailing ─────────────────────────────
  {
    id: 'smooth-sailing',
    rank: 961,
    title: 'Smooth Sailing',
    year: 1959,
    music: ['Arnett Cobb'],
    lyrics: [],
    origin: 'Instrumental by tenor saxophonist Arnett Cobb; first recorded by Cobb for Columbia in 1950.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/smoothsailing.htm',
    firstRecording: {
      performer: 'Arnett Cobb and His Orchestra',
      recorded: '1950-09-12',
      certainty: 'earliest-known',
      note: 'Jazzdisco lists a New York session on 1950-09-12 (matrix CO44335, Columbia 39040, coupled with “Your Wonderful Love”). No source calls it the first recording. JazzStandards.com files the tune under 1959, the year of Cobb’s Prestige album of the same name; Wikipedia dates the composition to 1951.',
    },
    facts: [
      'Cobb’s own record for Columbia, cut in September 1950, predates the better-known 1959 Prestige album Smooth Sailing, which was recorded at Van Gelder Studio on February 27, 1959.',
      'Ella Fitzgerald sang a vocal version for Decca that appears on her 1956 album Lullabies of Birdland.',
      'The title has been borrowed by many unrelated country, rock and soul songs, which are not this tune.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/smoothsailing.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Smooth_Sailing_(song)' },
      { label: 'Jazzdisco.org: Arnett Cobb catalog', url: 'https://jazzdisco.org/arnett-cobb/catalog' },
      { label: 'AllMusic: Smooth Sailing (Arnett Cobb)', url: 'https://www.allmusic.com/album/smooth-sailing-mw0000263462' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 962. It’s Been a Long, Long Time ─────────────────────────────
  {
    id: 'its-been-a-long-long-time',
    rank: 962,
    title: 'It’s Been a Long, Long Time',
    year: 1945,
    music: ['Jule Styne'],
    lyrics: ['Sammy Cahn'],
    origin: '1945 Tin Pan Alley song by Styne and Cahn, written for the homecoming of servicemen at the end of World War II.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/itsbeenalonglongtime.htm',
    firstRecording: {
      performer: 'Bing Crosby with Les Paul and His Trio',
      recorded: '1945-07-12',
      certainty: 'earliest-known',
      note: 'Wikipedia dates Crosby’s Decca session to July 12, 1945 in Los Angeles. Harry James and Kitty Kallen followed on 1945-07-24 (DAHR matrix CO35081). No source says which was first; no earlier version was found.',
    },
    facts: [
      'Harry James’s recording with Kitty Kallen was his ninth and last US number-one hit, reaching the top in late 1945.',
      'Bing Crosby’s version took over the number-one spot in December 1945, and the two records traded the position for several weeks.',
      'James’s record is used heavily in the Marvel Cinematic Universe, including the Steve Rogers and Peggy Carter dance in Avengers: Endgame.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/itsbeenalonglongtime.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/It%27s_Been_a_Long,_Long_Time' },
      { label: 'UCSB DAHR: Columbia matrix CO35081', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000599746' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 963. I Believe in You ─────────────────────────────
  {
    id: 'i-believe-in-you',
    rank: 963,
    title: 'I Believe in You',
    year: 1961,
    music: ['Frank Loesser'],
    lyrics: ['Frank Loesser'],
    origin: 'Broadway musical How to Succeed in Business Without Really Trying (opened October 14, 1961, 46th Street Theatre).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/ibelieveinyou.htm',
    firstRecording: {
      performer: 'Original Broadway cast of How to Succeed in Business Without Really Trying',
      recorded: '1961',
      certainty: 'earliest-known',
      note: 'The 1961 original cast album is the earliest recording found; session date not found. It won the Grammy for Best Musical Theatre Album.',
    },
    facts: [
      'The musical is based on Shepherd Mead’s 1952 satirical bestseller and was developed by Abe Burrows and Frank Loesser.',
      'The 1961 production won the Tony Award, the New York Drama Critics’ Circle Award and the Pulitzer Prize.',
      'Bob Fosse was brought in to replace the credited choreographer Hugh Lambert, receiving a “musical staging” credit.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/ibelieveinyou.htm' },
      { label: 'Wikipedia (the musical article)', url: 'https://en.wikipedia.org/wiki/I_Believe_in_You_(Frank_Loesser_song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 964. I’m Just Wild About Harry ─────────────────────────────
  {
    id: 'im-just-wild-about-harry',
    rank: 964,
    title: 'I’m Just Wild About Harry',
    year: 1921,
    music: ['Eubie Blake'],
    lyrics: ['Noble Sissle'],
    origin: 'Broadway musical Shuffle Along (opened May 23, 1921).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/imjustwildaboutharry.htm',
    firstRecording: {
      performer: 'Vincent Lopez and His Orchestra',
      recorded: '1922-05-17',
      certainty: 'earliest-known',
      note: 'Wikipedia lists this instrumental as predating Marion Harris with the Isham Jones Orchestra (Brunswick 2309, July 1922). Cast recordings from 1921 were not found, so an earlier version could exist.',
    },
    facts: [
      'Blake first wrote it as a waltz; Lottie Gee asked for a faster version, and the song was nearly cut in rehearsal before an understudy’s improvised routine saved it.',
      'It broke a taboo against showing romantic love between Black characters on the stage.',
      'Harry Truman adopted it as his 1948 campaign song, and its use in Jolson Sings Again (1949) helped make it a standard.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/imjustwildaboutharry.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/I%27m_Just_Wild_About_Harry' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 965. Pinetop’s Boogie Woogie ─────────────────────────────
  {
    id: 'pinetops-boogie-woogie',
    rank: 965,
    title: 'Pinetop’s Boogie Woogie',
    year: 1929,
    music: ['Clarence “Pinetop” Smith'],
    lyrics: [],
    origin: 'Piano blues instrumental with spoken instructions to dancers, recorded by its composer in Chicago.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/pinetopsboogiewoogie.htm',
    firstRecording: {
      performer: 'Clarence “Pinetop” Smith',
      recorded: '1928-12-29',
      certainty: 'earliest-known',
      note: 'Wikipedia: recorded in Chicago on 1928-12-29, issued on Vocalion on March 1, 1929, the first known record with “Boogie” in the title. It does not say outright that no earlier version exists.',
    },
    facts: [
      'It is the first known recording with “Boogie” in its title.',
      'Pinetop’s record closely resembles Meade Lux Lewis’s “Honky Tonk Train Blues”; the two men reportedly lived in the same boarding house.',
      'Joe Perkins, whose 1953 version was widely known, took the nickname “Pinetop Perkins” from it.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/pinetopsboogiewoogie.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Pine_Top%27s_Boogie_Woogie' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 966. An Affair to Remember ─────────────────────────────
  {
    id: 'an-affair-to-remember',
    rank: 966,
    title: 'An Affair to Remember',
    year: 1957,
    music: ['Harry Warren'],
    lyrics: ['Harold Adamson', 'Leo McCarey'],
    origin: 'Title song of the 1957 film An Affair to Remember (Cary Grant, Deborah Kerr); nominated for the Academy Award for Best Original Song.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/anaffairtoremember.htm',
    firstRecording: {
      performer: 'Vic Damone',
      recorded: '1957',
      certainty: 'earliest-known',
      note: 'Damone’s Columbia single (released June 3, 1957, per Wikipedia) is the earliest recording found; session date not found.',
    },
    facts: [
      'The song was nominated for the 1957 Oscar for Best Original Song but lost to “All the Way.”',
      'Vic Damone sings it over the film’s main titles and on a Columbia single produced by Percy Faith.',
      'Its title in the film is often given with the subtitle “Our Love Affair.”',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/anaffairtoremember.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/An_Affair_to_Remember_(Our_Love_Affair)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 967. Bei Mir Bist Du Schoen ─────────────────────────────
  {
    id: 'bei-mir-bist-du-schoen',
    rank: 967,
    title: 'Bei Mir Bist Du Schoen',
    year: 1937,
    music: ['Sholom Secunda'],
    lyrics: ['Jacob Jacobs', 'Sammy Cahn', 'Saul Chaplin'],
    origin: 'Written for the 1932 Yiddish musical I Would If I Could (as “Bei Mir Bistu Shein”); English lyrics by Cahn and Chaplin in 1937.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/beimirbistduschoen.htm',
    firstRecording: {
      performer: 'The Andrews Sisters',
      recorded: '1937-11-24',
      certainty: 'earliest-known',
      note: 'Earliest dated record found. The song was sung in the 1932 Yiddish stage show by Aaron Lebedeff and Lucy Levin, but no earlier record was found; a Yiddish record before 1937 may exist.',
    },
    facts: [
      'The Andrews Sisters cut it for a flat fee of $50; about 250,000 copies sold within a month.',
      'Secunda sold his rights in 1937 for $30, which he split with lyricist Jacobs.',
      'In Nazi Germany it was a hit under a Germanized title until its Jewish origin became known, after which it was banned.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/beimirbistduschoen.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Bei_Mir_Bist_Du_Sch%C3%B6n' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 968. Stranger in Paradise ─────────────────────────────
  {
    id: 'stranger-in-paradise',
    rank: 968,
    title: 'Stranger in Paradise',
    year: 1954,
    music: ['Chet Forrest', 'Robert Craig Wright'],
    lyrics: ['Chet Forrest', 'Robert Craig Wright'],
    origin: 'Broadway musical Kismet (1953), with a melody adapted from Borodin’s “Gliding Dance of the Maidens” in Prince Igor.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/strangerinparadise.htm',
    firstRecording: {
      performer: 'Tony Bennett',
      recorded: '1953-10-13',
      certainty: 'earliest-known',
      note: 'Wikipedia dates Bennett’s Columbia session (CBS 30th Street Studio) to 1953-10-13. The same Borodin melody was recorded as “My Fantasy” by Artie Shaw with Pauline Byrne in 1940, with different lyrics. The Kismet cast recording is also 1953 and was not dated.',
    },
    facts: [
      'The tune is adapted from a Borodin theme; Wright and Forrest built the musical on Borodin’s music.',
      'Tony Bennett’s version reached number one in the UK in May 1955; six versions charted there that year.',
      'Many later versions were edited into male solo songs, whereas in Kismet it is a love duet.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/strangerinparadise.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Stranger_in_Paradise_(song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 969. Echoes of Harlem ─────────────────────────────
  {
    id: 'echoes-of-harlem',
    rank: 969,
    title: 'Echoes of Harlem',
    year: 1936,
    music: ['Duke Ellington'],
    lyrics: [],
    origin: 'Ellington composition of 1936, also known as “Cootie’s Concerto”, written as a feature for trumpeter Cootie Williams.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/echoesofharlem.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Famous Orchestra (Cootie Williams, trumpet)',
      recorded: '1936-02-27',
      certainty: 'earliest-known',
      note: 'A University of Wisconsin text and a MacEwan University catalogue give 1936-02-27 for the Brunswick session; I could not verify an issue number. Cootie Williams and His Rug Cutters recorded it on 1938-01-19 (DAHR matrix M729, OKeh 3960). It is not the same piece as “Concerto for Cootie” (1940).',
    },
    facts: [
      'It is a minor-key blues in F over an ostinato piano pattern and is regarded as one of Ellington’s “mood” pieces.',
      'Cootie Williams’s muted, somber trumpet is the voice of the piece.',
      'It is a different composition from “Concerto for Cootie” (1940).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/echoesofharlem.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Echoes_of_Harlem' },
      { label: 'UCSB DAHR: Master matrix M729, Cootie Williams', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000668249' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 970. Now It Can Be Told ─────────────────────────────
  {
    id: 'now-it-can-be-told',
    rank: 970,
    title: 'Now It Can Be Told',
    year: 1938,
    music: ['Irving Berlin'],
    lyrics: ['Irving Berlin'],
    origin: 'Film Alexander’s Ragtime Band (1938), introduced by Alice Faye and Don Ameche; nominated for the Academy Award for Best Original Song.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/nowitcanbetold.htm',
    firstRecording: {
      performer: 'Bing Crosby',
      recorded: '1938-05-23',
      certainty: 'earliest-known',
      note: 'Earliest exactly dated recording found (Wikipedia). Mildred Bailey, Teddy Wilson, Shep Fields, Tommy Dorsey and Tony Martin all recorded it in 1938, but their session dates were not found, so any of them may be earlier.',
    },
    facts: [
      'It lost the 1938 Oscar to “Thanks for the Memory.”',
      'Tommy Dorsey’s version with Jack Leonard was the biggest hit of 1938, reaching No. 2.',
      'Sarah Vaughan and Billy Eckstine (1957) and Ella Fitzgerald’s Irving Berlin Songbook (1958) recorded it later.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/nowitcanbetold.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Now_It_Can_Be_Told' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 971. I Left My Heart in San Francisco ─────────────────────────────
  {
    id: 'i-left-my-heart-in-san-francisco',
    rank: 971,
    title: 'I Left My Heart in San Francisco',
    year: 1954,
    music: ['George C. Cory Jr.'],
    lyrics: ['Douglass Cross'],
    origin: 'Written in Brooklyn in late 1953 by Cory and Cross, intended for singer Claramae Turner.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/ileftmyheartinsanfrancisco.htm',
    firstRecording: {
      performer: 'Tony Bennett',
      recorded: '1962-01-23',
      certainty: 'earliest-known',
      note: 'Wikipedia: Bennett recorded it at CBS 30th Street Studio on 1962-01-23; released February 2, 1962, as the B-side of “Once Upon a Time.” Claramae Turner never recorded it commercially, though a live broadcast exists (undated).',
    },
    facts: [
      'It began as a B-side; disc jockeys flipped the record and played it instead.',
      'It won the Grammy Awards for Record of the Year and Best Male Solo Vocal Performance.',
      'In 2018 the Library of Congress added it to the National Recording Registry.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/ileftmyheartinsanfrancisco.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/I_Left_My_Heart_in_San_Francisco' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 972. Too Young to Go Steady ─────────────────────────────
  {
    id: 'too-young-to-go-steady',
    rank: 972,
    title: 'Too Young to Go Steady',
    year: 1955,
    music: ['Jimmy McHugh'],
    lyrics: ['Harold Adamson'],
    origin: 'Jimmy McHugh and Harold Adamson, 1955.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/tooyoungtogosteady.htm',
    firstRecording: {
      performer: 'Nat King Cole (Nelson Riddle, arranger and conductor)',
      recorded: '1955-12-20',
      certainty: 'earliest-known',
      note: 'Sweep: Wikipedia’s This Is Nat King Cole track listing puts it in the session of December 20, 1955 at Capitol Studios, Hollywood. The song was written for the musical Strip for Action, which closed out of town in 1956, and Cole’s Capitol single was released in 1956. No earlier recording was found.',
    },
    facts: [
      'Nat King Cole recorded it with Nelson Riddle’s orchestra in December 1955, and the record was a hit in 1956.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/tooyoungtogosteady.htm' },
      { label: 'Jazz Journal on Nat King Cole', url: 'https://jazzjournal.co.uk/?p=10685' },
      { label: 'Wikipedia: This Is Nat King Cole', url: 'https://en.wikipedia.org/wiki/This_Is_Nat_King_Cole' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 973. When Day Is Done ─────────────────────────────
  {
    id: 'when-day-is-done',
    rank: 973,
    title: 'When Day Is Done',
    year: 1924,
    music: ['Robert Katscher'],
    lyrics: ['B. G. DeSylva'],
    origin: 'Viennese composer Robert Katscher’s 1924 song, with English lyrics by B. G. DeSylva.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/whendayisdone.htm',
    firstRecording: {
      performer: 'Engelbert Milde, with orchestra (as “Madonna, du bist schöner als der Sonnenschein”)',
      recorded: '1925-09-10',
      certainty: 'earliest-known',
      note: 'Sweep: the German original from the 1924 Vienna revue Küsse um Mitternacht, on Homocord B.1780 (matrix M 17 688), recording date 10 September 1925 per German Wikipedia’s Katscher discography. A Bernard Etté Vox record (01947) is undated. Paul Whiteman’s Victor recording of the English version is 1926-09-09 (DAHR).',
    },
    facts: [
      'Katscher was a Viennese composer who left Vienna for the US in 1938.',
      'Paul Whiteman recorded it more than once, including a 1927 Concert Orchestra version.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/whendayisdone.htm' },
      { label: 'UCSB DAHR: Victor matrix BVE-36302', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800010547' },
      { label: 'UCSB DAHR: Robert Katscher', url: 'https://adp.library.ucsb.edu/index.php/talent/refer/64816' },
      { label: 'Wikipedia (German): Robert Katscher', url: 'https://de.wikipedia.org/wiki/Robert_Katscher' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 974. What Are You Doing New Year’s Eve? ─────────────────────────────
  {
    id: 'what-are-you-doing-new-years-eve',
    rank: 974,
    title: 'What Are You Doing New Year’s Eve?',
    year: 1947,
    music: ['Frank Loesser'],
    lyrics: ['Frank Loesser'],
    origin: 'Independent song written in 1947, not for any show or film.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/whatareyoudoingnewyearseve.htm',
    firstRecording: {
      performer: 'Margaret Whiting (Frank De Vol Orchestra)',
      recorded: '1947-05-22',
      certainty: 'documented',
      note: 'Wikipedia lists Whiting as the first recording and her discography gives session #612, Los Angeles, 1947-05-22 (Capitol). The Orioles’ 1949 version was the first to chart.',
    },
    facts: [
      'Loesser’s daughter Susan says her father did not intend a holiday song, and it always annoyed him when it was treated as one.',
      'The Orioles’ version peaked at No. 9 on the R&B chart in December 1949.',
      'Ella Fitzgerald (1960) and Ramsey Lewis (1961) recorded early jazz versions.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/whatareyoudoingnewyearseve.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/What_Are_You_Doing_New_Year%27s_Eve%3F' },
      { label: 'Margaret Whiting discography', url: 'https://margaretwhiting.com/discography.htm' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 975. Bill Bailey, Won’t You Please Come Home ─────────────────────────────
  {
    id: 'bill-bailey-wont-you-please-come-home',
    rank: 975,
    title: 'Bill Bailey, Won’t You Please Come Home',
    year: 1902,
    music: ['Hughie Cannon'],
    lyrics: ['Hughie Cannon'],
    origin: 'Vaudeville-era song by Hughie Cannon, 1902.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/billbaileywontyoupleasecomehome.htm',
    firstRecording: {
      performer: 'Arthur Collins',
      recorded: '1902',
      certainty: 'earliest-known',
      note: 'Wikipedia calls Collins’ Columbia 872 “the first recording”, and it was a hit by mid-1902, but DAHR dates his Columbia matrix only to 1902–1904. Dan W. Quinn’s Victor 1411 is dated 1902-05-23 in DAHR (marked unconfirmed; the composer page says 1902-01-31). The sweep could not settle which came first, so this stays earliest-known.',
    },
    facts: [
      'Collins’s record was a hit in mid-1902.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/billbaileywontyoupleasecomehome.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/(Won%27t_You_Come_Home)_Bill_Bailey' },
      { label: 'UCSB DAHR: Columbia matrix 872', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000136907' },
      { label: 'UCSB DAHR: Victor 1411 (Dan W. Quinn)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000000903' },
      { label: 'UCSB DAHR: Victor matrix pre-matrix A-1411 (Dan W. Quinn)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/100001442' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 976. Every Day I Have the Blues ─────────────────────────────
  {
    id: 'every-day-i-have-the-blues',
    rank: 976,
    title: 'Every Day I Have the Blues',
    year: 1950,
    music: ['Memphis Slim'],
    lyrics: ['Memphis Slim'],
    origin: 'Twelve-bar blues first recorded in 1935 by Pinetop Sparks; Memphis Slim’s 1949 reworking is the basis of most later versions.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/everydayihavetheblues.htm',
    firstRecording: {
      performer: 'Pinetop Sparks (Henry Townsend, guitar)',
      recorded: '1935-07-28',
      certainty: 'documented',
      note: 'Wikipedia: first recorded by Aaron “Pinetop” Sparks on 1935-07-28 in Chicago, issued on Bluebird. Credit for the original goes to Sparks and his brother Milton; later credits go to Memphis Slim. JazzStandards.com’s year 1950 reflects Memphis Slim’s reworking, not the first record.',
    },
    facts: [
      'Count Basie’s 1955 record with Joe Williams reached No. 2 on the R&B chart and later received a Grammy Hall of Fame Award.',
      'B.B. King’s 1955 version also reached the R&B top ten and is in the Grammy Hall of Fame.',
      'Lowell Fulson’s 1950 record was a No. 3 R&B hit.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/everydayihavetheblues.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Every_Day_I_Have_the_Blues' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 977. O Little Town of Bethlehem ─────────────────────────────
  {
    id: 'o-little-town-of-bethlehem',
    rank: 977,
    title: 'O Little Town of Bethlehem',
    year: 1868,
    music: ['Lewis H. Redner'],
    lyrics: ['Phillips Brooks'],
    origin: 'Christmas carol; text written in 1868 by the Episcopal priest Phillips Brooks, tune “St. Louis” by his organist Lewis Redner.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/olittletownofbethlehem.htm',
    firstRecording: {
      performer: 'The Carol Singers (mixed chorus with orchestra)',
      recorded: '1915-09-22',
      certainty: 'earliest-known',
      note: 'Sweep: Edison matrix 4137, New York, issued on Edison Diamond Disc 50302 and Blue Amberol cylinder 2767 (DAHR). It is the earliest dated recording found; the Trinity Choir’s Victor version followed on 1916-10-06.',
    },
    facts: [
      'Brooks wrote the poem for his church three years after a visit to Bethlehem in 1865.',
      'In the UK and Ireland the carol is usually sung to “Forest Green”, adapted by Vaughan Williams from a folk ballad.',
      'The original text had five verses; the fourth is omitted in most books.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/olittletownofbethlehem.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/O_Little_Town_of_Bethlehem' },
      { label: 'UCSB DAHR: Edison matrix 4137', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000151651' },
      { label: 'UCSB DAHR: Edison 2767', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/246182' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 978. Red Cross ─────────────────────────────
  {
    id: 'red-cross',
    rank: 978,
    title: 'Red Cross',
    year: 1945,
    music: ['Charlie Parker'],
    lyrics: [],
    origin: 'Bebop line on “I Got Rhythm” changes recorded by Charlie Parker with Tiny Grimes in 1944.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/redcross.htm',
    firstRecording: {
      performer: 'Tiny Grimes Quintet (Charlie Parker, alto saxophone)',
      recorded: '1944-09-15',
      certainty: 'earliest-known',
      note: 'Jazzdisco and Plosin give 1944-09-15 at WOR Studios, New York, for Savoy (matrix S5713); Wikipedia’s Immortal Charlie Parker article gives the 14th in one place. Allsolos.com credits the tune to Grimes; JazzStandards.com credits Parker.',
    },
    facts: [
      'It is a contrafact on the chord changes of Gershwin’s “I Got Rhythm”.',
      'Personnel on the session were Tiny Grimes (guitar), Clyde Hart (piano), Jimmy Butts (bass) and Doc West (drums), with Parker on alto.',
      'One source says the title honors a friend and recordist, Bob Redcross.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/redcross.htm' },
      { label: 'Jazzdisco.org: Savoy 78 rpm catalog', url: 'https://www.jazzdisco.org/savoy-records/catalog-78-rpm-500-600-series/' },
      { label: 'Plosin: Parker session 1944-09-15', url: 'https://plosin.com/milesAhead/BirdSessions.aspx?s=440915' },
      { label: 'Allsolos.com: Red Cross', url: 'https://www.allsolos.com/tune/922/red-cross' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 979. Nobody Knows You When You’re Down and Out ─────────────────────────────
  {
    id: 'nobody-knows-you-when-youre-down-and-out',
    rank: 979,
    title: 'Nobody Knows You When You’re Down and Out',
    year: 1923,
    music: ['Jimmie Cox'],
    lyrics: ['Jimmie Cox'],
    origin: 'Blues-ballad written in 1923 by pianist Jimmie Cox in the aftermath of the 1920–21 depression.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/nobodyknowsyouwhenyouredownandout.htm',
    firstRecording: {
      performer: 'Bobby Leecan (as “Blind Bobby Baker and his guitar”)',
      recorded: '1927',
      certainty: 'documented',
      note: 'Wikipedia: first recorded around June 1927 in New York as “Nobody Needs You When You’re Down and Out”, with different lyrics; exact date not given. The Aunt Jemima Novelty Four recorded the familiar title on 1929-01-11, and Bessie Smith followed on 1929-05-15.',
    },
    facts: [
      'Bessie Smith’s 1929 record, one of her biggest hits, came out weeks before the Wall Street crash.',
      'Nina Simone’s 1960 version reached No. 23 on the R&B chart.',
      'Eric Clapton recorded it with Derek and the Dominos in 1970 and again for MTV Unplugged in 1992.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/nobodyknowsyouwhenyouredownandout.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Nobody_Knows_You_When_You%27re_Down_and_Out' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 980. Wham ─────────────────────────────
  {
    id: 'wham',
    rank: 980,
    title: 'Wham',
    year: 1939,
    music: ['Eddie Durham', 'Joseph “Taps” Miller'],
    lyrics: ['Eddie Durham', 'Joseph “Taps” Miller'],
    origin: 'Swing-era riff tune, subtitled “(Re-Bop-Boom-Bam)”, by Eddie Durham and Taps Miller.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/wham.htm',
    firstRecording: {
      performer: 'Glenn Miller and His Orchestra',
      recorded: '1939-08',
      certainty: 'earliest-known',
      note: 'Durham’s arrangements, including this, were scheduled for a Glenn Miller RCA Bluebird session on 1939-08-01 (I could not confirm the day it was taken). Jimmie Lunceford followed on 1939-12-14 and Andy Kirk on 1940-01-02 (Decca). Source for day-level dates is a 78 rpm listing, not an authoritative discography.',
    },
    facts: [
      'Durham and Miller are described as favorite musicians of the Count Basie Orchestra, yet the first recording found is a Glenn Miller one.',
      'Lyricist “Taps” Miller was Marion Joseph Miller.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/wham.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Eddie_Durham' },
      { label: 'Pointculture: Lunceford Special 1939-1940', url: 'https://pointculture.be/mediatheque/jazz/lunceford-special-1939-1940-ul8981' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

];
