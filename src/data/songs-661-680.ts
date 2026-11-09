// Swingster catalog, tunes #661–#680 of https://www.jazzstandards.com/compositions/index.htm (LIGHT tier)
//
// How this data was put together:
// - These are stub pages on JazzStandards.com (title, year, writers, audio samples), so "facts" are paraphrased
//   from Wikipedia and a few DAHR / discography pages. ClassicJazzStandards.com has no page for any of them.
// - Recording dates are ORIGINAL session dates, never reissue dates. Several come from search-result snippets
//   of UCSB DAHR and are flagged in each note.
// - Spotify is off limits for this batch, so every song's recordings list is empty. The candidate versions
//   are listed under "Pending Spotify match" in research/first-recordings-661-680.md.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────── 661. I Get Along Without You Very Well ─────────────
  {
    id: 'i-get-along-without-you-very-well',
    rank: 661,
    title: 'I Get Along Without You Very Well',
    year: 1939,
    music: ['Hoagy Carmichael'],
    lyrics: [],
    origin: 'Song by Hoagy Carmichael; the full title is “I Get Along Without You Very Well (Except Sometimes)”. Its words come from a poem sent to Carmichael anonymously.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/igetalongwithoutyouverywell.htm',
    firstRecording: {
      performer: 'Charlie Barnet and His Orchestra',
      recorded: '1939-01-20',
      certainty: 'earliest-known',
      note: 'Wikipedia lists Charlie Barnet (Bluebird 10119A) and Larry Clinton (Victor 26151A) as recording it on the same day, January 20, 1939; Red Norvo and Dick Todd followed on February 8, 1939. No source calls any of them the first, and I did not check further for earlier versions.',
    },
    facts: [
      'The lyric is adapted from a poem by Jane Brown Thompson that reached Carmichael anonymously at an Indiana University event, signed only “J.B.”; she was not positively identified until the mid-1950s.',
      'Thompson reportedly died the night before Dick Powell first sang the song on radio.',
      'Red Norvo’s 1939 record (vocal by Terry Allen) was the biggest seller of the early versions.',
      'Chet Baker (Chet Baker Sings, recorded 1954) and Frank Sinatra (In the Wee Small Hours, 1955) both put it on albums.',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/igetalongwithoutyouverywell.htm' }, { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/I_Get_Along_Without_You_Very_Well' }],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 662. Easter Parade ─────────────
  {
    id: 'easter-parade',
    rank: 662,
    title: 'Easter Parade',
    year: 1933,
    music: ['Irving Berlin'],
    lyrics: ['Irving Berlin'],
    origin: 'Revue As Thousands Cheer (1933), introduced by Marilyn Miller and Clifton Webb; the melody dates from Berlin’s 1917 song “Smile and Show Your Dimple”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/easterparade.htm',
    firstRecording: {
      performer: 'Sam Ash (as “Smile and Show Your Dimple”)',
      recorded: '1918',
      certainty: 'earliest-known',
      note: 'The melody was first issued as Berlin’s 1917 song “Smile and Show Your Dimple”, which Wikipedia says Sam Ash recorded in 1918 (session date not given). The Easter lyric version’s earliest dated record found is Leo Reisman with Clifton Webb, 1933 (date not given). Other early versions were not checked.',
    },
    facts: [
      'Berlin first wrote the tune in 1917 as “Smile and Show Your Dimple”, a cheer-up song for a woman whose sweetheart had gone off to World War I.',
      'He reworked it with Easter lyrics for the 1933 revue As Thousands Cheer, which was built around newspaper headlines.',
      'Bing Crosby’s 1942 version (from Holiday Inn) and Harry James’s were hits, and a 1948 MGM film took its title from the song.',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/easterparade.htm' }, { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Easter_Parade_(song)' }],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 663. Try a Little Tenderness ─────────────
  {
    id: 'try-a-little-tenderness',
    rank: 663,
    title: 'Try a Little Tenderness',
    year: 1932,
    music: ['Harry M. Woods'],
    lyrics: ['James Campbell', 'Reginald Connelly'],
    origin: 'British song published November 4, 1932 by Campbell, Connelly & Co.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/tryalittletenderness.htm',
    firstRecording: {
      performer: 'Ray Noble and His Orchestra (Val Rosing, vocal)',
      recorded: '1932-12-08',
      certainty: 'documented',
      note: 'Wikipedia states the Ray Noble Orchestra recording with Val Rosing on December 8, 1932 was the first recording of the song.',
    },
    facts: [
      'The song was published in November 1932, and Ray Noble’s record followed within weeks.',
      'Bing Crosby recorded it on January 9, 1933 and Ted Lewis and Ruth Etting had hits that year.',
      'Otis Redding’s 1966 Stax version, built on a slow-burning arrangement with a frantic finish, became the best-known reading.',
      'An instrumental version plays over the opening credits of Dr. Strangelove (1964).',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/tryalittletenderness.htm' }, { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Try_a_Little_Tenderness' }],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 664. Sonny Boy ─────────────
  {
    id: 'sonny-boy',
    rank: 664,
    title: 'Sonny Boy',
    year: 1928,
    music: ['Ray Henderson'],
    lyrics: ['Lew Brown', 'B. G. DeSylva', 'Al Jolson'],
    origin: 'Early talking picture The Singing Fool (1928), sung by Al Jolson.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/sonnyboy.htm',
    firstRecording: {
      performer: 'Al Jolson',
      recorded: '1928',
      certainty: 'earliest-known',
      note: 'Wikipedia says Jolson recorded it for The Singing Fool in 1928 and that record sold a million copies; no session date is given and I did not check for earlier recordings.',
    },
    facts: [
      'The trio of Henderson, DeSylva and Brown wrote it for Al Jolson’s film The Singing Fool.',
      'Jolson’s record reportedly spent 12 weeks at number one and sold a million copies.',
      'One account says it was written quickly as a joke in an Atlantic City hotel room; Jolson liked it anyway.',
      'Its words and music entered the US public domain in 2024.',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/sonnyboy.htm' }, { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Sonny_Boy_(song)' }],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 665. The Lady’s in Love with You ─────────────
  {
    id: 'the-ladys-in-love-with-you',
    rank: 665,
    title: 'The Lady’s in Love with You',
    year: 1939,
    music: ['Burton Lane'],
    lyrics: ['Frank Loesser'],
    origin: 'Film Some Like It Hot (1939), sung by Bob Hope and Shirley Ross.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/theladysinlovewithyou.htm',
    firstRecording: {
      performer: 'Gene Krupa and His Orchestra',
      recorded: '1939-02-26',
      certainty: 'earliest-known',
      note: 'Wikipedia lists Krupa (Brunswick 8340) first among the 1939 recordings, February 26, 1939, ahead of Benny Goodman (April 7) and Bob Hope and Shirley Ross (June 16). It does not call Krupa the first. The film premiere is not counted.',
    },
    facts: [
      'Burton Lane and Frank Loesser wrote it for the film Some Like It Hot.',
      'Glenn Miller’s hit record has a rare spoken interlude by Miller himself.',
      'Tony Bennett sang it at his final Radio City Music Hall concerts in 2021.',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/theladysinlovewithyou.htm' }, { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/The_Lady%27s_in_Love_with_You' }],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 666. Linger Awhile ─────────────
  {
    id: 'linger-awhile',
    rank: 666,
    title: 'Linger Awhile',
    year: 1923,
    music: ['Vincent Rose'],
    lyrics: ['Harry Owens'],
    origin: 'Popular song of 1923 by bandleader Vincent Rose and Harry Owens, once his trumpeter.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/lingerawhile.htm',
    firstRecording: {
      performer: 'Paul Whiteman and His Orchestra',
      recorded: '1923-11-22',
      certainty: 'earliest-known',
      note: 'UCSB DAHR lists Whiteman’s Victor session of November 22, 1923 (matrix B-28978, Victor 19211), seen through a search snippet only. One site (allsolos.com) says Bailey’s Lucky Seven recorded it first in 1924, which would be later. Not confirmed that no earlier version exists.',
    },
    facts: [
      'Rose and Owens published the song in 1923, and Paul Whiteman’s record popularized it that year.',
      'A 2022 Samara Joy album took its title from the song and won the Grammy for Best Jazz Vocal Album.',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/lingerawhile.htm' }, { label: 'UCSB DAHR: Victor matrix B-28978', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800003034' }, { label: 'Wikipedia (Samara Joy album)', url: 'https://en.wikipedia.org/wiki/Linger_Awhile' }],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 667. In a Little Spanish Town ─────────────
  {
    id: 'in-a-little-spanish-town',
    rank: 667,
    title: 'In a Little Spanish Town',
    year: 1926,
    music: ['Mabel Wayne'],
    lyrics: ['Sam M. Lewis', 'Joe Young'],
    origin: 'Popular song published in 1926 by Mabel Wayne, with words by Sam M. Lewis and Joe Young.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/inalittlespanishtown.htm',
    firstRecording: {
      performer: 'Paul Whiteman and His Orchestra (Jack Fulton, vocal)',
      recorded: '1927',
      certainty: 'earliest-known',
      note: 'Wikipedia names Whiteman’s 1927 record as a hit that topped the US charts for eight weeks; it gives no session date and does not name an earlier recording. Not checked further.',
    },
    facts: [
      'Paul Whiteman’s version, with Jack Fulton singing, topped the US charts for eight weeks.',
      'Its melody resembles that of “Why” (1959); British and US copyright claims against that song failed.',
      'Bing Crosby cut a cha-cha treatment in 1955 for his radio show, and Decca issued it as a single.',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/inalittlespanishtown.htm' }, { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/In_a_Little_Spanish_Town' }],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 668. Humoresque ─────────────
  {
    id: 'humoresque',
    rank: 668,
    title: 'Humoresque',
    year: 1894,
    music: ['Antonín Dvořák'],
    lyrics: [],
    origin: 'Humoresque No. 7 in G-flat major from Dvořák’s piano cycle Humoresques, Op. 101, written in 1894.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/humoresque.htm',
    firstRecording: {
      performer: 'Mischa Elman and Fritz Kreisler (separate Victor records)',
      recorded: '1910',
      certainty: 'earliest-known',
      note: 'Wikipedia says both violinists recorded their own violin-and-piano arrangements for Victor in 1910 (Victor 74163 and 74180). These are classical arrangements, not jazz, and I did not look for earlier recordings.',
    },
    facts: [
      'Dvořák wrote it in summer 1894 on holiday in Bohemia, using sketches from his years in New York, and the cycle was completed on August 27, 1894.',
      'Critic David Hurwitz calls it probably the most famous short piano work since Beethoven’s Für Elise.',
      'In America the tune picked up comic verses about train-toilet etiquette; Justice William O. Douglas claimed to have helped write them.',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/humoresque.htm' }, { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Humoresques_(Dvo%C5%99%C3%A1k)' }],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 669. Wolverine Blues ─────────────
  {
    id: 'wolverine-blues',
    rank: 669,
    title: 'Wolverine Blues',
    year: 1923,
    music: ['Jelly Roll Morton'],
    lyrics: ['Benjamin F. Spikes', 'John C. Spikes'],
    origin: 'Jelly Roll Morton composition of 1923 with words by the Spikes brothers.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/wolverineblues.htm',
    firstRecording: {
      performer: 'Jelly Roll Morton',
      recorded: '1923-07',
      certainty: 'earliest-known',
      note: 'Wikipedia dates Morton’s Gennett session in Richmond, Indiana to July 18, 1923; one blog places it the day after, so only the month is given. A search result mentions an earlier version by Gene Rodemich’s Orchestra that I could not confirm, so the earliest status is uncertain.',
    },
    facts: [
      'Morton recorded it at Gennett’s Richmond, Indiana studio in July 1923, along with “Kansas City Stomp” and “Grandpa’s Spells”.',
      'The lyrics are credited to brothers Reb and John Spikes.',
      'Wikipedia classes it as an early jazz standard.',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/wolverineblues.htm' }, { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Wolverine_Blues_(song)' }],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 670. Prisoner of Love ─────────────
  {
    id: 'prisoner-of-love',
    rank: 670,
    title: 'Prisoner of Love',
    year: 1931,
    music: ['Clarence Gaskill', 'Russ Columbo'],
    lyrics: ['Leo Robin'],
    origin: 'Popular song of 1931, made a hit by crooner Russ Columbo.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/prisoneroflove.htm',
    firstRecording: {
      performer: 'Russ Columbo',
      recorded: '1931-10-09',
      certainty: 'earliest-known',
      note: 'Wikipedia lists Russ Columbo (Victor, October 9, 1931) as the earliest recording. It does not call it the first; no earlier version was checked.',
    },
    facts: [
      'Publisher Con Conrad asked Leo Robin for words to a tune Columbo was demonstrating for Florenz Ziegfeld, who wanted a number for Helen Morgan.',
      'Perry Como’s 1945 record was the top song of 1946, and Billy Eckstine’s sold a million.',
      'James Brown revived it in 1963 and performed it in the concert film The T.A.M.I. Show.',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/prisoneroflove.htm' }, { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Prisoner_of_Love_(Russ_Columbo_song)' }],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 671. Dancing on the Ceiling ─────────────
  {
    id: 'dancing-on-the-ceiling',
    rank: 671,
    title: 'Dancing on the Ceiling',
    year: 1930,
    music: ['Richard Rodgers'],
    lyrics: ['Lorenz Hart'],
    origin: 'Written for the London musical Ever Green (1930), sung by Jessie Matthews; first intended for Simple Simon.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/dancingontheceiling.htm',
    firstRecording: {
      performer: 'Jack Hylton and His Orchestra (Pat O’Malley, vocal)',
      recorded: '1932',
      certainty: 'earliest-known',
      note: 'Wikipedia calls Hylton’s record an early popular US recording of 1932 (no session date). Jessie Matthews recorded it in 1934. No source calls either the first, and earlier versions were not checked.',
    },
    facts: [
      'It was cut from Simple Simon before that show opened and landed in Ever Green, where Jessie Matthews sang it.',
      'Matthews sang it again in the 1934 film Evergreen.',
      'Frank Sinatra and Ella Fitzgerald both recorded it in the mid-1950s.',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/dancingontheceiling.htm' }, { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Dancing_on_the_Ceiling_(1930_song)' }],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 672. I’ll Take Romance ─────────────
  {
    id: 'ill-take-romance',
    rank: 672,
    title: 'I’ll Take Romance',
    year: 1937,
    music: ['Ben Oakland'],
    lyrics: ['Oscar Hammerstein II'],
    origin: 'Written for the 1937 film I’ll Take Romance, starring Grace Moore.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/illtakeromance.htm',
    firstRecording: {
      performer: 'Rudy Vallée and His Connecticut Yankees',
      recorded: '1937-12-08',
      certainty: 'earliest-known',
      note: 'UCSB DAHR search snippet lists a Victor session of 12/8/1937 for this title by the Connecticut Yankees and Rudy Vallée. Grace Moore’s own recording date was not found, so an earlier version may exist.',
    },
    facts: [
      'Ben Oakland and Oscar Hammerstein II wrote it for Grace Moore’s 1937 film of the same name.',
      'Bud Shank cut a 1958 album with strings named after the song.',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/illtakeromance.htm' }, { label: 'Wikipedia (film)', url: 'https://en.wikipedia.org/wiki/I%27ll_Take_Romance_(film)' }, { label: 'Wikipedia (Bud Shank album)', url: 'https://en.wikipedia.org/wiki/I%27ll_Take_Romance' }],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 673. Look for the Silver Lining ─────────────
  {
    id: 'look-for-the-silver-lining',
    rank: 673,
    title: 'Look for the Silver Lining',
    year: 1920,
    music: ['Jerome Kern'],
    lyrics: ['B. G. DeSylva'],
    origin: 'Written in 1919 for the unsuccessful musical Zip, Goes a Million, then reused in Sally (1920), where Marilyn Miller popularized it.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/lookforthesilverlining.htm',
    firstRecording: {
      performer: 'Marion Harris',
      recorded: '1920-12-29',
      certainty: 'earliest-known',
      note: 'Wikipedia gives Marion Harris’s recording date as December 29, 1920 but says it does not identify the first recording. Other 1920 and 1921 versions were not checked.',
    },
    facts: [
      'Kern and DeSylva wrote it in 1919 for a show that flopped, then Marilyn Miller sang it in Sally.',
      'A 1949 film biography of Marilyn Miller took its title from the song.',
      'Chet Baker sang it on his 1954 album Chet Baker Sings.',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/lookforthesilverlining.htm' }, { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Look_for_the_Silver_Lining' }],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 674. Gloomy Sunday ─────────────
  {
    id: 'gloomy-sunday',
    rank: 674,
    title: 'Gloomy Sunday',
    year: 1936,
    music: ['Rezső Seress'],
    lyrics: ['László Jávor', 'Sam M. Lewis'],
    origin: 'Hungarian song “Szomorú vasárnap” (1933), with English words by Sam M. Lewis in 1936.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/gloomysunday.htm',
    firstRecording: {
      performer: 'Pál Kalmár',
      recorded: '1935',
      certainty: 'documented',
      note: 'Wikipedia states that pop singer Pál Kalmár was the first to record it, in Hungarian, in 1935 (no session date). The first English version was Hal Kemp’s in 1936. The title is the Hungarian original.',
    },
    facts: [
      'Seress composed it in Paris in 1932; his original words, about war and despair, were replaced by Jávor’s lyric about a breakup.',
      'Press reports in the 1930s linked it to dozens of suicides, but few can be verified, and the record label sold it as the “Hungarian Suicide Song”.',
      'The BBC reportedly banned Billie Holiday’s vocal in wartime but allowed instrumental versions.',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/gloomysunday.htm' }, { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Gloomy_Sunday' }, { label: 'UCSB DAHR: Columbia matrix 31005 (Billie Holiday)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000472189' }],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 675. When a Woman Loves a Man ─────────────
  {
    id: 'when-a-woman-loves-a-man',
    rank: 675,
    title: 'When a Woman Loves a Man',
    year: 1938,
    music: ['Bernie Hanighen', 'Gordon Jenkins'],
    lyrics: ['Johnny Mercer'],
    origin: 'Popular song of 1938; also known as “When a Man Loves a Woman”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/whenawomanlovesaman.htm',
    firstRecording: {
      performer: 'Billie Holiday and Her Orchestra',
      recorded: '1938-01',
      certainty: 'earliest-known',
      note: 'DAHR lists Vocalion matrix 22284 under Holiday; a Holiday discography gives January 12, 1938 (Vocalion 40292) and another listing January 27, 1938, so only the month is given. One catalogue shows June 15, 1937 for the matrix, which looks like an error. No earlier version found, but this was not checked in depth.',
    },
    facts: [
      'Bernie Hanighen and Gordon Jenkins wrote the music, and Johnny Mercer the words.',
      'JazzStandards.com lists an alternate title, “When a Man Loves a Woman”, which is unrelated to the 1966 soul hit of that name.',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/whenawomanlovesaman.htm' }, { label: 'UCSB DAHR: Vocalion matrix 22284 (Billie Holiday)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000472161' }, { label: 'Wikipedia (Gordon Jenkins)', url: 'https://en.wikipedia.org/wiki/Gordon_Jenkins' }],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 676. It’s a Blue World ─────────────
  {
    id: 'its-a-blue-world',
    rank: 676,
    title: 'It’s a Blue World',
    year: 1939,
    music: ['Chet Forrest'],
    lyrics: ['Robert Craig Wright'],
    origin: 'Written for the Columbia film Music in My Heart (1940); it was nominated for an Academy Award for Best Original Song.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/itsablueworld.htm',
    firstRecording: {
      performer: 'Glenn Miller and His Orchestra (Ray Eberle, vocal)',
      recorded: '1939-12-06',
      certainty: 'earliest-known',
      note: 'Sweep: Victor matrix BS-043975, recorded December 6, 1939 and issued on Bluebird B-10536 (DAHR, via search results); only the much later Victor 20-3498 reissue was “not issued”. Tony Martin (Decca 66989) followed on December 19, 1939 and Kenny Baker (Victor PBS-042313) on December 22, 1939. No earlier version found.',
    },
    facts: [
      'Chet Forrest and Bob Wright wrote it for the 1940 film Music in My Heart, which gave it an Oscar nomination.',
      'Tony Martin had the hit record in late 1939.',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/itsablueworld.htm' }, { label: 'Wikipedia (film)', url: 'https://en.wikipedia.org/wiki/Music_in_My_Heart' }, { label: 'CastAlbums: Tony Martin', url: 'https://castalbums.org/recordings/All-the-Things-You-AreIts-a-Blue-World-1939-Tony-Martin/43044' }, { label: 'UCSB DAHR: Bluebird B-10536', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/59169' }, { label: 'UCSB DAHR: Decca matrix 66989 (Tony Martin)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000295102' }],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 677. Ballin’ the Jack ─────────────
  {
    id: 'ballin-the-jack',
    rank: 677,
    title: 'Ballin’ the Jack',
    year: 1913,
    music: ['Chris Smith'],
    lyrics: ['James Henry Burris'],
    origin: 'Dance song of 1913 by Chris Smith and Jim Burris, popular in the Ziegfeld Follies of 1913.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/ballinthejack.htm',
    firstRecording: {
      performer: 'National Promenade Band',
      recorded: '1914',
      certainty: 'earliest-known',
      note: 'The only dated recording in Wikipedia is an Edison Blue Amberol cylinder (No. 2480) by the National Promenade Band, 1914 (session date not given). Earlier 1913 versions may exist; not checked.',
    },
    facts: [
      'The title is railroad slang for running at full speed; a “jack” was a locomotive.',
      'Perry Bradford said he saw the dance around 1909; it was standardized at the Savoy Ballroom and set to music in 1913.',
      'The tune became a ragtime, pop and traditional-jazz standard recorded hundreds of times.',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/ballinthejack.htm' }, { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Ballin%27_the_Jack' }],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 678. You Leave Me Breathless ─────────────
  {
    id: 'you-leave-me-breathless',
    rank: 678,
    title: 'You Leave Me Breathless',
    year: 1938,
    music: ['Frederick K. Hollander'],
    lyrics: ['Ralph Freed'],
    origin: 'Film Cocoanut Grove (1938), with Bob Eberly and Jimmy Dorsey’s orchestra.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/youleavemebreathless.htm',
    firstRecording: {
      performer: 'Tommy Dorsey and His Orchestra (Jack Leonard, vocal)',
      recorded: '1938-04-15',
      certainty: 'earliest-known',
      note: 'UCSB DAHR search snippet lists Tommy Dorsey (Victor) and Jimmie Grier (Decca) both on April 15, 1938. Jimmy Dorsey’s film recording was not dated, so an earlier version may exist. AFI credits Burton Lane for the music, while JazzStandards.com credits Hollander.',
    },
    facts: [
      'It comes from the 1938 film Cocoanut Grove, where Bob Eberly sang it with Jimmy Dorsey’s band.',
      'Lee Wiley recorded it in 1939 with Joe Bushkin.',
      'Credits differ: the American Film Institute lists Burton Lane as composer, though JazzStandards.com credits Friedrich Hollander.',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/youleavemebreathless.htm' }, { label: 'Wikipedia (film)', url: 'https://en.wikipedia.org/wiki/Cocoanut_Grove_(film)' }, { label: 'UCSB DAHR: recordings of April 15, 1938', url: 'https://adp.library.ucsb.edu/index.php/date/browse/1938-04-15' }],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 679. Tickle Toe ─────────────
  {
    id: 'tickle-toe',
    rank: 679,
    title: 'Tickle Toe',
    year: 1940,
    music: ['Lester Young'],
    lyrics: ['Jon Hendricks'],
    origin: 'Lester Young composition for Count Basie’s orchestra; vocal lyrics added later by Jon Hendricks.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/tickletoe.htm',
    firstRecording: {
      performer: 'Count Basie and His Orchestra',
      recorded: '1940-03-19',
      certainty: 'earliest-known',
      note: 'Discography listings give a New York session of March 19, 1940 (matrix 26656-1, Columbia 35521). One listing mixed up the personnel with a Benny Goodman octet, so the Basie attribution rests on the second listing. No earlier version found, though not checked in depth.',
    },
    facts: [
      'Young is credited as composer, and Basie’s orchestra recorded it in New York in March 1940.',
      'Basie’s record is heard in Woody Allen’s Stardust Memories (1980).',
      'Jon Hendricks later added words to the tune.',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/tickletoe.htm' }, { label: 'Wikipedia (Lester Young with Count Basie box set)', url: 'https://en.wikipedia.org/wiki/Classic_Columbia,_Okeh_and_Vocalion:_Lester_Young_with_Count_Basie_(1936%E2%80%931940)' }],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 680. Little White Lies ─────────────
  {
    id: 'little-white-lies',
    rank: 680,
    title: 'Little White Lies',
    year: 1930,
    music: ['Walter Donaldson'],
    lyrics: ['Walter Donaldson'],
    origin: 'Popular song published in 1930 by Walter Donaldson.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/littlewhitelies.htm',
    firstRecording: {
      performer: 'Fred Waring’s Pennsylvanians (Clare Hanlon and the Waring Girls, vocal)',
      recorded: '1930-07-25',
      certainty: 'earliest-known',
      note: 'Wikipedia calls the July 25, 1930 Victor session the earliest dated recording in its article, listing Ted Wallace, Earl Burtnett, Marion Harris and others the same year without dates. Not called the first by any source.',
    },
    facts: [
      'Several bands recorded it in 1930, among them Fred Waring, Earl Burtnett and Marion Harris.',
      'Ella Fitzgerald sang it with Chick Webb in 1939.',
      'Dick Haymes’s 1947 version sold over a million copies and reached number three.',
      'Paul McCartney has said it was a favorite of his and John Lennon’s growing up.',
    ],
    sources: [{ label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/littlewhitelies.htm' }, { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Little_White_Lies_(1930_song)' }],
    // TODO pending Spotify match
    recordings: [],
  },

];
