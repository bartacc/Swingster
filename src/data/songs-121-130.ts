// Swingster catalog, tunes #121–#130 of https://www.jazzstandards.com/compositions/index.htm
//
// How this data was put together:
// - Song background ("facts") is paraphrased from each tune's JazzStandards.com page.
// - Recording dates are ORIGINAL session dates, never reissue dates. They come mainly from the dated
//   recording lists on ClassicJazzStandards.com (CJS), cross-checked against Wikipedia song/album articles
//   and the UCSB Discography of American Historical Recordings (DAHR).
// - Spotify can't be used (the account's API access is banned), so every song's recordings list is still
//   empty. The researched candidate versions, with session dates, sources, likely Spotify albums and
//   expected track lengths, are listed under "Pending Spotify match" in research/first-recordings-121-130.md.

import type { Song } from '../catalog.ts';
import { cjs, wiki } from './helpers.ts';

export const songs: Song[] = [
  // ───────────────────────────── 121. Autumn in New York ─────────────────────────────
  {
    id: 'autumn-in-new-york',
    rank: 121,
    title: 'Autumn in New York',
    year: 1934,
    music: ['Vernon Duke'],
    lyrics: ['Vernon Duke'],
    origin: 'Finale of the Broadway revue Thumbs Up! (opened December 27, 1934); introduced by J. Harold Murray.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/autumninnewyork.htm',
    firstRecording: {
      performer: 'Richard Himber and His Ritz-Carlton Hotel Orchestra (Joey Nash, vocal)',
      recorded: '1934-12-05',
      certainty: 'earliest-known',
      note: 'Victor matrix BS-86088, recorded three weeks before Thumbs Up! opened (DAHR). One web article says the very first recording came out in December 1934 but does not name the performer, so this stays “earliest-known”. CJS lists nothing before Jo Stafford (October 31, 1947).',
    },
    facts: [
      'Vernon Duke wrote three numbers for Thumbs Up!, but only this one, the show’s finale, survived to opening night; the revue itself ran about five months.',
      'Duke wrote both words and music while on holiday in Westport, Connecticut, and recalled that guests drifted off to the bar when he first played its long verse.',
      'Alec Wilder singled out the verse as perhaps the most ambitious he had ever seen, hearing in it Duke’s other life as the classical composer Vladimir Dukelsky.',
      'The song took more than a decade to catch on: only after Jo Stafford and Frank Sinatra recorded it in 1947 did it make any real impression, and Sinatra’s version reached No. 27.',
      'Charlie Parker’s 1952 recording with strings is widely held up as the definitive instrumental version.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/autumninnewyork.htm' },
      cjs('autumn-in-new-york'),
      wiki('Autumn_in_New_York_(song)'),
      { label: 'UCSB DAHR: Vernon Duke (lists Victor BS-86088, Richard Himber, 12/5/1934)', url: 'https://adp.library.ucsb.edu/names/102913' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 122. Easy to Love ─────────────────────────────
  {
    id: 'easy-to-love',
    rank: 122,
    title: 'Easy to Love',
    year: 1936,
    music: ['Cole Porter'],
    lyrics: ['Cole Porter'],
    origin: 'MGM film Born to Dance (released November 1936), where James Stewart sang it to Eleanor Powell; first written for, and cut from, Anything Goes (1934).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/easytolove.htm',
    firstRecording: {
      performer: 'Frances Langford with Jimmy Dorsey and His Orchestra',
      recorded: '1936-08-03',
      certainty: 'earliest-known',
      note: 'The earliest dated recording in our sources (CJS chart list), cut by one of the film’s singers months before Born to Dance opened. No source calls it the first recording. Shep Fields followed on September 1 and Ray Noble (Al Bowlly) on September 25, 1936.',
    },
    facts: [
      'Porter first wrote it for Anything Goes, but its range was too wide for star William Gaxton, and “All Through the Night” took its place.',
      'In Born to Dance it was sung by a young James Stewart, his only singing role on screen; Porter had backed him for the part while privately admitting he sang far from well.',
      'Three recordings charted in 1936, the best being Ray Noble’s with Al Bowlly at No. 7.',
      'Alec Wilder wrote that not a single note or chord of the song should ever be changed.',
      'It was finally put back into Anything Goes for the show’s late-1980s Broadway revival, sung by Howard McGillin.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/easytolove.htm' },
      cjs('easy-to-love'),
      wiki('You%27d_Be_So_Easy_to_Love'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 123. This Can't Be Love ─────────────────────────────
  {
    id: 'this-cant-be-love',
    rank: 123,
    title: 'This Can’t Be Love',
    year: 1938,
    music: ['Richard Rodgers'],
    lyrics: ['Lorenz Hart'],
    origin: 'Broadway musical The Boys from Syracuse (opened November 23, 1938); introduced by Marcy Wescott and Eddie Albert.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/thiscantbelove.htm',
    firstRecording: {
      performer: 'Benny Goodman and His Orchestra (Martha Tilton, vocal)',
      recorded: '1938-10-13',
      certainty: 'earliest-known',
      note: 'Victor matrix BS-025901, recorded in Chicago six weeks before the show opened (CJS and DAHR agree), issued on Victor 26099. No source calls it the first; it is the earliest dated recording we found. Les Brown followed on October 28 and Horace Heidt on November 2, 1938.',
    },
    facts: [
      'The Boys from Syracuse, based on The Comedy of Errors, was the first American musical adapted from Shakespeare; using Shakespeare was Rodgers’ idea.',
      'The joke of Hart’s lyric is that the singer feels perfectly well, so it surely can’t be love, unlike the many Hart songs that treat love as an illness.',
      'Benny Goodman’s record with Martha Tilton spent 13 weeks on the charts, and the song appeared ten times on Your Hit Parade.',
      'Cyd Charisse danced to it in Words and Music (1948), the fictionalised Rodgers and Hart film, and Doris Day sang it in Jumbo (1962).',
      'JazzStandards.com’s musicologist calls it an ideal tune for beginners: the A sections are entirely diatonic and the bridge simply moves to the relative minor.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/thiscantbelove.htm' },
      cjs('this-can-t-be-love'),
      wiki('This_Can%27t_Be_Love_(song)'),
      { label: 'UCSB DAHR: Victor matrix BS-025901 (Benny Goodman)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200033284' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 124. Little Girl Blue ─────────────────────────────
  {
    id: 'little-girl-blue',
    rank: 124,
    title: 'Little Girl Blue',
    year: 1935,
    music: ['Richard Rodgers'],
    lyrics: ['Lorenz Hart'],
    origin: 'Broadway musical Jumbo (opened November 16, 1935, at the Hippodrome); introduced by Gloria Grafton.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/littlegirlblue.htm',
    firstRecording: {
      performer: 'Paul Whiteman and His Orchestra (Gloria Grafton, vocal)',
      recorded: '1936-03-10',
      certainty: 'earliest-known',
      note: 'Victor matrix BS-99445 (DAHR), the B side of Victor 25269, whose A side is “My Romance” from the same session with the show’s stars. No source calls it the first recording, and no 1935 recording was found. CJS has no page for this song.',
    },
    facts: [
      'Jumbo was Billy Rose’s giant circus musical at the Hippodrome, the most expensive Broadway production up to then; Paul Whiteman made his entrance riding an elephant.',
      'Rose reportedly would not let the songs be played outside the theatre, which may explain why the song had no hit at first; Margaret Whiting’s charted only in 1947, for a single week.',
      'Alec Wilder noted its unusual shape: 12-bar A sections, an 8-bar final section, and an added trio in waltz time.',
      'Nina Simone made it a signature song with her debut album Little Girl Blue, recorded in late 1957.',
      'Doris Day sang it in the 1962 film version of Jumbo.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/littlegirlblue.htm' },
      wiki('Little_Girl_Blue_(song)'),
      { label: 'UCSB DAHR: Victor matrix BS-99445 (Paul Whiteman, Gloria Grafton)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200023218' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 125. East of the Sun (and West of the Moon) ─────────────────────────────
  {
    id: 'east-of-the-sun-and-west-of-the-moon',
    rank: 125,
    title: 'East of the Sun (and West of the Moon)',
    year: 1934,
    music: ['Brooks Bowman'],
    lyrics: ['Brooks Bowman'],
    origin: 'Princeton University Triangle Club show Stags at Bay (1934–35 season), written by student Brooks Bowman.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/eastofthesun.htm',
    firstRecording: {
      performer: 'Glen Gray and the Casa Loma Orchestra',
      recorded: '1935-02-20',
      certainty: 'earliest-known',
      note: 'Decca matrix 39376, New York, issued on Decca 387 (DAHR). DAHR titles the side “Love and a dime ; East of the sun”, so it seems to pair two Bowman songs from the show. Wikipedia says Hal Kemp recorded it first for Brunswick on December 1, 1934, but JazzStandards.com found only Kemp’s other two Bowman titles in his Brunswick listings, and we could not confirm a Kemp recording. Tom Coakley’s No. 1 hit followed on May 28, 1935 (CJS).',
    },
    facts: [
      'Brooks Bowman wrote it as a Princeton student for the Triangle Club’s 1934–35 show, which toured and ended with two sold-out New York performances.',
      'The title probably comes from the Norwegian fairy tale “East of the Sun and West of the Moon”.',
      'Tom Coakley’s San Francisco dance band took it to No. 1 in 1935.',
      'The best-known pre-war version is Tommy Dorsey’s from April 1940, with a new young singer, Frank Sinatra, trading lines with the band and a Bunny Berigan trumpet solo.',
      'Bowman died in a car accident in 1937, days before his 24th birthday.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/eastofthesun.htm' },
      cjs('east-of-the-sun-and-west-of-the-moon'),
      wiki('East_of_the_Sun_(and_West_of_the_Moon)'),
      { label: 'UCSB DAHR: Decca matrix 39376 (Casa Loma Orchestra)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000287489' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 126. Bye Bye Blackbird ─────────────────────────────
  {
    id: 'bye-bye-blackbird',
    rank: 126,
    title: 'Bye Bye Blackbird',
    year: 1926,
    music: ['Ray Henderson'],
    lyrics: ['Mort Dixon'],
    origin: 'Tin Pan Alley song published in 1926 by Jerome H. Remick; not written for a show.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/byebyeblackbird.htm',
    firstRecording: {
      performer: 'Sam Lanin’s Dance Orchestra (Arthur Hall, vocal)',
      recorded: '1926-03',
      certainty: 'documented',
      note: 'Wikipedia states the song was first recorded by Sam Lanin’s Dance Orchestra in March 1926; DAHR dates Plaza matrix 6512 to about March 1926 (issued on Banner, Oriole, Regal and others). CJS instead names Bennie Krueger’s orchestra (April 21), Nick Lucas (April 23) and Gene Austin (April 29, 1926) as the first, but the Lanin session is earlier.',
    },
    facts: [
      'It was the biggest hit of the short Henderson–Dixon partnership (1923–27); Gene Austin’s record went to No. 1.',
      'Jazz players mostly ignored it for decades: JazzStandards.com counts only a handful of jazz recordings between 1926 and 1950.',
      'Its comeback started with the 1955 film Pete Kelly’s Blues, set in the 1920s, where Peggy Lee sang it with a Matty Matlock band.',
      'Within a year Miles Davis recorded it for ’Round About Midnight, and it became a staple of modern jazz.',
      'Its rarely sung verses have prompted guesses about what the “blackbirds” stand for, from unhappy city life to New York itself.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/byebyeblackbird.htm' },
      cjs('bye-bye-blackbird'),
      wiki('Bye_Bye_Blackbird'),
      { label: 'UCSB DAHR: Plaza matrix 6512 (Sam Lanin, Arthur Hall)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000489575' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 127. If You Could See Me Now ─────────────────────────────
  {
    id: 'if-you-could-see-me-now',
    rank: 127,
    title: 'If You Could See Me Now',
    year: 1946,
    music: ['Tadd Dameron'],
    lyrics: ['Carl Sigman'],
    origin: 'Written by Tadd Dameron for Sarah Vaughan, who introduced it on record in 1946.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/ifyoucouldseemenow.htm',
    firstRecording: {
      performer: 'Sarah Vaughan with Tadd Dameron and His Orchestra',
      recorded: '1946-05-07',
      certainty: 'documented',
      note: 'JazzStandards.com and Wikipedia both call Vaughan’s 1946 Musicraft record the original recording. The session date (New York, May 7, 1946; Musicraft 380, issued July 1946) comes from a 78-rpm discography listing and is consistent with Wikipedia’s statement that Vaughan began recording as a leader for Musicraft in May 1946.',
    },
    facts: [
      'Dameron, a leading bebop composer-arranger, wrote it for Sarah Vaughan, for whom he had arranged; it became one of her signature songs.',
      'Vaughan’s original recording entered the Grammy Hall of Fame in 1998; trumpeter Freddie Webster, an early influence on Miles Davis, plays on it.',
      'It never charted, and lyricist Carl Sigman, better known for pop hits such as “Ebb Tide”, is seldom credited with it.',
      'Bill Evans recorded it more than a dozen times, starting with Moon Beams (1962).',
      'Dameron finally recorded it under his own name in 1962, on The Magic Touch, with singer Barbara Winfield.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/ifyoucouldseemenow.htm' },
      wiki('If_You_Could_See_Me_Now_(1946_song)'),
      wiki('Sarah_Vaughan', 'Wikipedia: Sarah Vaughan'),
      { label: '45worlds: Musicraft 380 (session date)', url: 'https://mail.45worlds.com/78rpm/record/380us' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 128. Moonglow ─────────────────────────────
  {
    id: 'moonglow',
    rank: 128,
    title: 'Moonglow',
    year: 1934,
    music: ['Will Hudson', 'Irving Mills'],
    lyrics: ['Eddie DeLange'],
    origin: 'Written by Will Hudson as a theme for his Detroit band; first recorded by Joe Venuti in 1933 and added to the revue Blackbirds of 1934.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/moonglow.htm',
    firstRecording: {
      performer: 'Joe Venuti and His Orchestra',
      recorded: '1933-09-25',
      certainty: 'documented',
      note: 'Wikipedia: “first recorded by Joe Venuti in 1933”; JazzStandards.com says Venuti introduced it on an ARC (Banner) date in September 1933. The day comes from Wikipedia’s Joe Venuti discography (Melotone M-12831 / Banner 32883). Venuti recorded it again for Victor on October 13, 1933 (DAHR matrix BS-78189).',
    },
    facts: [
      'Will Hudson wrote it as a theme song for his band at Detroit’s Graystone Ballroom; when the band folded he went to New York and joined Irving Mills as an arranger.',
      'Venuti’s two 1933 records went nowhere, so Hudson trimmed the verse, rearranged the tune and took it to Cab Calloway and then Benny Goodman.',
      'Goodman’s 1934 record with Jack Teagarden became his first big hit, reaching No. 1; its shuffle rhythm guitar may be one of the earliest on record.',
      'The 1936 Benny Goodman Quartet recording introduced Lionel Hampton, who became more closely tied to the tune than any other player.',
      'In the 1955 film Picnic it was paired with a counter-melody by George Duning, and the “Moonglow and Theme from Picnic” medley became a No. 1 hit.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/moonglow.htm' },
      cjs('moonglow'),
      wiki('Moonglow_(song)'),
      wiki('Joe_Venuti_discography', 'Wikipedia: Joe Venuti discography'),
      { label: 'UCSB DAHR: Victor matrix BS-78189 (Joe Venuti)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800043008' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 129. Blue Skies ─────────────────────────────
  {
    id: 'blue-skies',
    rank: 129,
    title: 'Blue Skies',
    year: 1927,
    music: ['Irving Berlin'],
    lyrics: ['Irving Berlin'],
    origin: 'Interpolated into the Rodgers and Hart musical Betsy (opened December 28, 1926), where Belle Baker introduced it; then sung by Al Jolson in The Jazz Singer (1927).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/blueskies.htm',
    firstRecording: {
      performer: 'Arthur Fields with the Imperial Dance Orchestra (Plaza/ARC house band)',
      recorded: '1926-12',
      certainty: 'documented',
      note: 'The Listeners’ Club names Arthur Fields’ recording of December 10, 1926 as the first; DAHR gives the same date for Plaza matrix 6988 but marks it approximate, so only the month is used. The earliest date in CJS is Vaughn De Leath (January 1927); Ben Selvin’s No. 1 hit followed on January 15, 1927.',
    },
    facts: [
      'Belle Baker, unhappy with her Rodgers and Hart number in Betsy, asked her friend Irving Berlin for a song; he gave her one he had just finished as a gift for his newborn daughter.',
      'Rodgers and Hart were not consulted about the insertion, but it was the hit of the show: Baker took 24 encores on opening night, even though Betsy closed within about a month.',
      'Al Jolson sang it in The Jazz Singer (1927), the first feature-length film with synchronised sound.',
      'Bing Crosby sang it in the 1946 film Blue Skies, and again with Danny Kaye in White Christmas (1954).',
      'Fletcher Henderson’s arrangement for Benny Goodman was a highlight of the band’s 1938 Carnegie Hall concert.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/blueskies.htm' },
      cjs('blue-skies'),
      wiki('Blue_Skies_(Irving_Berlin_song)'),
      { label: 'UCSB DAHR: Plaza matrix 6988 (Arthur Fields)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000490051' },
      { label: 'The Listeners’ Club: Irving Berlin’s “Blue Skies”', url: 'https://thelistenersclub.com/2020/04/03/irving-berlins-blue-skies-fritz-kreislers-1927-recording/' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 130. April in Paris ─────────────────────────────
  {
    id: 'april-in-paris',
    rank: 130,
    title: 'April in Paris',
    year: 1932,
    music: ['Vernon Duke'],
    lyrics: ['Yip Harburg'],
    origin: 'Broadway revue Walk a Little Faster (opened December 7, 1932, at the St. James Theatre); introduced by Evelyn Hoey.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/aprilinparis.htm',
    firstRecording: {
      performer: 'Henry King and His Hotel Pierre Orchestra (Joe Sudy, vocal)',
      recorded: '1933-11-29',
      certainty: 'earliest-known',
      note: 'Victor matrix BVE-78820, New York, issued on Victor 24478 (DAHR). CJS dates both this and Freddy Martin’s version (Elmer Feldkamp, vocal) to December 1, 1933; DAHR’s Victor date for King is earlier. One discography site mentions an earlier Marian Chase recording but gives no date or label, so it is not counted.',
    },
    facts: [
      'It was added to Walk a Little Faster during the Boston tryout, after someone (reportedly Dorothy Parker) said she longed to be in Paris in April; Duke wrote the tune on the spot and Harburg the words.',
      'It flopped on the New York opening night, partly because Evelyn Hoey had laryngitis, and was rescued by cabaret singer Marian Chase, who kept it in her act.',
      'Freddy Martin and Henry King both charted with it in the winter of 1933–34.',
      'Count Basie’s 1955 recording, arranged by Wild Bill Davis, was the band’s biggest hit; it entered the Grammy Hall of Fame and made its “one more time” ending famous.',
      'Thelonious Monk recorded it on his first trio date for Blue Note in 1947, which may have helped bring it to modern jazz players.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/aprilinparis.htm' },
      cjs('april-in-paris'),
      wiki('April_in_Paris_(song)'),
      { label: 'UCSB DAHR: Victor matrix BVE-78820 (Henry King)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800043478' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },
];
