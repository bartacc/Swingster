// Swingster catalog, tunes #741–#760 of https://www.jazzstandards.com/compositions/index.htm (LIGHT tier)
//
// How this data was put together:
// - JazzStandards.com has only stub pages for these tunes (credits plus audio samples); song background
//   ("facts") is paraphrased from Wikipedia articles and the JazzStandards.com page text where it has any.
//   ClassicJazzStandards.com has no page for any tune in this batch.
// - Recording dates are ORIGINAL session dates, never reissue dates, taken from Wikipedia and from UCSB DAHR /
//   SecondHandSongs entries surfaced by web search. Where a date could not be pinned down the precision is
//   reduced and the note says so.
// - Spotify matching has not been done (account banned), so every song's recordings list is empty. The
//   candidate versions are listed under "Pending Spotify match" in research/first-recordings-741-760.md.

import type { Song } from '../catalog.ts';
import { wiki } from './helpers.ts';

const jsPage = (slug: string) => ({
  label: 'JazzStandards.com',
  url: `https://www.jazzstandards.com/compositions-7/${slug}.htm`,
});

export const songs: Song[] = [
  // ───────────────────────────── 741. Four or Five Times ─────────────────────────────
  {
    id: 'four-or-five-times',
    rank: 741,
    title: 'Four or Five Times',
    year: 1927,
    music: ['Byron Gay'],
    lyrics: ['Byron Gay'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/fourorfivetimes.htm',
    firstRecording: {
      performer: 'Western Wanderers (Bob Haring)',
      recorded: '1927-05',
      certainty: 'earliest-known',
      note: 'SecondHandSongs lists a May 1927 record by the Western Wanderers under Bob Haring as the earliest version found (read only as a search-result summary; the exact day and matrix were not seen). No source calls it the first recording. The tune is credited to Byron Gay (JazzStandards.com); other sources add Marco Hellman as co-writer.',
    },
    facts: [
      'The tune was a favourite of 1920s and 1930s dance bands, with versions by Jimmie Noone’s Apex Club Orchestra in 1928, the Chocolate Dandies in October 1928 and Jimmie Lunceford’s orchestra in the mid-1930s.',
      'A blog on jazz scat history describes the McKinney’s Cotton Pickers version as an early example of the nonsense word “bebop” being sung, though it gives no date for that record.',
    ],
    sources: [
      jsPage('fourorfivetimes'),
      wiki('Byron_Gay', 'Wikipedia: Byron Gay'),
      { label: 'SecondHandSongs: earliest performance', url: 'https://secondhandsongs.com/performance/1088118/all' },
      { label: 'UCSB DAHR: OKeh matrix W401221 (Chocolate Dandies)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000210054' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 742. Dolphin Dance ─────────────────────────────
  {
    id: 'dolphin-dance',
    rank: 742,
    title: 'Dolphin Dance',
    year: 1966,
    music: ['Herbie Hancock'],
    lyrics: [],
    origin: 'Closing track of Herbie Hancock’s Blue Note album Maiden Voyage.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/dolphindance.htm',
    firstRecording: {
      performer: 'Herbie Hancock (Freddie Hubbard, George Coleman, Ron Carter, Tony Williams)',
      recorded: '1965-03-17',
      certainty: 'earliest-known',
      note: 'The Maiden Voyage session at Van Gelder Studio, Englewood Cliffs. Wikipedia mentions an earlier attempt about six days before, with different drummer, but those takes were rejected and are lost. JazzStandards.com lists the tune under 1966, the album’s release year.',
    },
    facts: [
      'Hancock has said he first wrote the Maiden Voyage title theme for a TV commercial, and he counts “Dolphin Dance” among his favourites of his own pieces.',
      'He names Count Basie’s “Shiny Stockings” as the main inspiration for the tune.',
      'Hancock was only about 24 when he made Maiden Voyage; the Penguin Guide called the album a colossal achievement.',
    ],
    sources: [jsPage('dolphindance'), wiki('Dolphin_Dance'), wiki('Maiden_Voyage_(album)', 'Wikipedia: Maiden Voyage')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 743. Goodnight My Love ─────────────────────────────
  {
    id: 'goodnight-my-love',
    rank: 743,
    title: 'Goodnight My Love',
    year: 1936,
    music: ['Harry Revel'],
    lyrics: ['Mack Gordon'],
    origin: 'Film Stowaway (1936); sung first by Shirley Temple and later by Alice Faye.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/goodnightmylove.htm',
    firstRecording: {
      performer: 'Mal Hallett and His Orchestra',
      recorded: '1936-10-23',
      certainty: 'earliest-known',
      note: 'SecondHandSongs (seen only via a search summary) gives October 23, 1936, though one database lists 1937. Benny Goodman with Ella Fitzgerald (Victor BS-02463) is dated November 5 or November 18, 1936 depending on source. Film performances do not count as recordings.',
    },
    facts: [
      'In Stowaway the song is introduced by Shirley Temple and reprised by Alice Faye; Temple sings part of it again in a medley in Rebecca of Sunnybrook Farm (1938).',
      'Benny Goodman’s record with Ella Fitzgerald was a hit; Shep Fields and Hal Kemp also recorded it soon after.',
      'It later became a ballad staple, recorded by Sarah Vaughan on Sarah Vaughan in Hi-Fi (1955) and Johnny Mathis and Dean Martin around 1960.',
    ],
    sources: [
      jsPage('goodnightmylove'),
      wiki('Goodnight_My_Love_(1936_song)'),
      { label: 'SecondHandSongs: versions', url: 'https://secondhandsongs.com/work/134985/versions' },
      { label: 'UCSB DAHR: Victor matrix BS-02463 (Goodman/Fitzgerald)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200025132' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 744. Blue Turning Grey Over You ─────────────────────────────
  {
    id: 'blue-turning-grey-over-you',
    rank: 744,
    title: 'Blue Turning Grey Over You',
    year: 1929,
    music: ['Fats Waller'],
    lyrics: ['Andy Razaf'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/blueturninggreyoveryou.htm',
    firstRecording: {
      performer: 'Louis Armstrong',
      recorded: '1930-02-01',
      certainty: 'earliest-known',
      note: 'Armstrong’s OKeh record, dated February 1, 1930 by Wikipedia. Lee Morse also recorded it for Columbia in 1930 (no exact date given). Not called the first recording by any source.',
    },
    facts: [
      'Waller wrote the music in 1929 with lyrics by Andy Razaf, but did not record his own tune until 1937, for Victor on June 9.',
      'Armstrong returned to it for his 1955 Fats Waller tribute album Satch Plays Fats.',
      'Ringo Starr sang it on his 1970 debut solo album Sentimental Journey.',
    ],
    sources: [jsPage('blueturninggreyoveryou'), wiki('Blue_Turning_Grey_over_You')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 745. Green Eyes (Aquellos Ojos Verdes) ─────────────────────────────
  {
    id: 'green-eyes',
    rank: 745,
    title: 'Green Eyes (Aquellos Ojos Verdes)',
    year: 1929,
    music: ['Nilo Menéndez'],
    lyrics: ['Adolfo Utrera', 'L. Wolfe Gilbert'],
    origin: 'Cuban bolero “Aquellos ojos verdes” (1929); English words added in 1931.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/greeneyes.htm',
    firstRecording: {
      performer: 'Adolfo Utrera (with Nilo Menéndez and Ernesto Lecuona, piano)',
      recorded: '1930-06-03',
      certainty: 'earliest-known',
      note: 'Sweep: Columbia matrix W703304, June 3, 1930, sung by the lyricist with the composer at the piano (UCSB DAHR, seen in search results). Juan Arvizu’s Victor BVE-62738 followed on June 19, 1930. Wikipedia says the song was recorded in Cuba in 1929, but names no performer or date. Jimmy Dorsey’s English-language hit came in 1941.',
    },
    facts: [
      'It began as a Spanish bolero by Cuban pianist Nilo Menéndez with words by tenor Adolfo Utrera; the English version dates from 1931 (credited to Eddie Rivera and Eddie Woods on Wikipedia, L. Wolfe Gilbert on JazzStandards.com).',
      'The English song was little known for about ten years, until Jimmy Dorsey’s 1941 record reached No. 1 on Billboard and stayed on the chart 21 weeks.',
    ],
    sources: [
      jsPage('greeneyes'),
      wiki('Green_Eyes_(Aquellos_Ojos_Verdes)'),
      { label: 'UCSB DAHR: Adolfo Utrera', url: 'https://adp.library.ucsb.edu/names/210407' },
      { label: 'UCSB DAHR: Victor matrix BVE-62738', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800032252' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 746. My Silent Love ─────────────────────────────
  {
    id: 'my-silent-love',
    rank: 746,
    title: 'My Silent Love',
    year: 1932,
    music: ['Dana Suesse'],
    lyrics: ['Edward Heyman'],
    origin: 'Lyric version of Suesse’s instrumental “Jazz Nocturne” (1932).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/mysilentlove.htm',
    firstRecording: {
      performer: 'Gordon Graham with Ruby Newman Orchestra',
      recorded: '1932-06-06',
      certainty: 'earliest-known',
      note: 'Earliest dated record of the sung version found, a Victor matrix dated June 6, 1932 in UCSB DAHR (seen via search summary). The instrumental “Jazz Nocturne” was recorded earlier in 1932 by Nathaniel Shilkret (no date found), so this is not the first recording of the melody.',
    },
    facts: [
      'The song grew out of Dana Suesse’s instrumental “Jazz Nocturne”, which was republished with lyrics by Edward Heyman as “My Silent Love”.',
      'A 1932 Nathaniel Shilkret recording of the instrumental caught the ear of bandleader Paul Whiteman.',
    ],
    sources: [
      jsPage('mysilentlove'),
      wiki('Dana_Suesse', 'Wikipedia: Dana Suesse'),
      { label: 'UCSB DAHR: Victor matrix BVE-72693 (Eddie Miles; Washboard Rhythm Kings)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800038434' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 747. You Brought a New Kind of Love to Me ─────────────────────────────
  {
    id: 'you-brought-a-new-kind-of-love-to-me',
    rank: 747,
    title: 'You Brought a New Kind of Love to Me',
    year: 1930,
    music: ['Sammy Fain'],
    lyrics: ['Irving Kahal', 'Pierre Norman'],
    origin: 'Film The Big Pond (1930); introduced by Maurice Chevalier.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/youbroughtanewkindoflovetome.htm',
    firstRecording: {
      performer: 'Paul Whiteman and His Orchestra (Bing Crosby, vocal)',
      recorded: '1930-03-23',
      certainty: 'earliest-known',
      note: 'The only exactly dated 1930 recording on Wikipedia. Maurice Chevalier’s film-soundtrack recording is listed first but has no date. JazzStandards.com’s credits (Kahal, Norman, Saisse) differ from Wikipedia (Fain, Kahal, Norman); Wikipedia’s are used here.',
    },
    facts: [
      'Maurice Chevalier introduced it in the film The Big Pond (1930).',
      'In Monkey Business (1931), the Marx Brothers sing it while each pretends to be Chevalier to get past customs.',
      'Frank Sinatra’s swinging 1956 version on Songs for Swingin’ Lovers! made it a jazz-vocal favourite.',
    ],
    sources: [jsPage('youbroughtanewkindoflovetome'), wiki('You_Brought_a_New_Kind_of_Love_to_Me')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 748. Relaxin’ At Camarillo ─────────────────────────────
  {
    id: 'relaxin-at-camarillo',
    rank: 748,
    title: 'Relaxin’ At Camarillo',
    year: 1947,
    music: ['Charlie Parker'],
    lyrics: [],
    origin: 'Charlie Parker blues named for the Camarillo State Hospital, where he was treated after his 1946 breakdown.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/relaxinatcamarillo.htm',
    firstRecording: {
      performer: 'Charlie Parker’s New Stars (Howard McGhee, Wardell Gray, Dodo Marmarosa)',
      recorded: '1947-02-26',
      certainty: 'earliest-known',
      note: 'Dial session in Hollywood, February 26, 1947 (Wikipedia’s Savoy and Dial sessions article and a discography entry). Parker’s own composition, so almost certainly the first, but no source says so explicitly.',
    },
    facts: [
      'The title refers to Parker’s stay at Camarillo State Hospital, where he was sent to recover from alcohol and drug addiction.',
      'Parker reportedly wanted to call it “Past Due”; the title came from Dial’s Ross Russell.',
      'It is a blues in C that became a jazz standard; Joe Henderson named a 1979 album after it.',
    ],
    sources: [
      jsPage('relaxinatcamarillo'),
      wiki('Relaxin%27_at_Camarillo'),
      wiki('Charlie_Parker%27s_Savoy_and_Dial_sessions', 'Wikipedia: Charlie Parker’s Savoy and Dial sessions'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 749. Together ─────────────────────────────
  {
    id: 'together',
    rank: 749,
    title: 'Together',
    year: 1928,
    music: ['Ray Henderson'],
    lyrics: ['Lew Brown', 'B.G. DeSylva'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/together.htm',
    firstRecording: {
      performer: 'Paul Whiteman and His Orchestra (Bix Beiderbecke, cornet)',
      recorded: '1928',
      certainty: 'earliest-known',
      note: 'The best-known 1928 recording (No. 1 for two weeks). A blog gives January 21, 1928 and Victor matrix CVE-41635 exists, but no authoritative day was read, so only the year is given. Bob Haring’s Regent Club Orchestra also recorded it in 1928; I did not check which came first.',
    },
    facts: [
      'The Whiteman record, with Bix Beiderbecke on cornet, was the biggest 1928 version.',
      'The film Since You Went Away (1944) sparked a revival and a No. 3 hit for Dick Haymes and Helen Forrest.',
      'Connie Francis’s 1961 version (recorded June 3, 1961) reached No. 6 on the Hot 100 and No. 1 on the Easy Listening chart.',
    ],
    sources: [
      jsPage('together'),
      wiki('Together_(1928_song)'),
      { label: 'UCSB DAHR: Victor matrix CVE-41635 (Whiteman)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800015869' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 750. (I Would Do) Anything for You ─────────────────────────────
  {
    id: 'i-would-do-anything-for-you',
    rank: 750,
    title: '(I Would Do) Anything for You',
    year: 1932,
    music: ['Alex Hill', 'Claude Hopkins'],
    lyrics: ['Alex Hill', 'Claude Hopkins'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/anythingforyou.htm',
    firstRecording: {
      performer: 'Claude Hopkins and His Orchestra (Ovie Alston, vocal)',
      recorded: '1932-05',
      certainty: 'documented',
      note: 'Wikipedia states the first recording was by Hopkins’s orchestra for Columbia (2665-D) and dates it May 24, 1932; a MusicBrainz entry has May 25, so only the month is given. Wikipedia also credits Bob Williams as a writer.',
    },
    facts: [
      'Ovie Alston sang the lead vocal on the first record by Claude Hopkins’s orchestra.',
      'It has been recorded mostly as an instrumental, by Art Tatum (1934) and Benny Goodman (1936), among others.',
      'Una Mae Carlisle sang it at her first-ever recording session in London on May 20, 1938.',
    ],
    sources: [jsPage('anythingforyou'), wiki('(I_Would_Do)_Anything_for_You'),
      { label: 'UCSB DAHR: Columbia matrix W152199 (Claude Hopkins)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000041695' }],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 751. What’ll I Do ─────────────────────────────
  {
    id: 'whatll-i-do',
    rank: 751,
    title: 'What’ll I Do',
    year: 1924,
    music: ['Irving Berlin'],
    lyrics: ['Irving Berlin'],
    origin: 'Music Box Revue (1923–24); introduced by Grace Moore and John Steel.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/whatllido.htm',
    firstRecording: {
      performer: 'Paul Whiteman and His Orchestra',
      recorded: '1924-03-18',
      certainty: 'earliest-known',
      note: 'Victor 19299, recorded March 18, 1924 (take 8) and released May 1924; the earliest recording listed on Wikipedia. No source calls it the first recording, and I did not look for other 1923–24 labels.',
    },
    facts: [
      'Grace Moore and John Steel introduced it late in the run of Berlin’s third Music Box Revue.',
      'Nelson Riddle used it as a general theme in the 1974 film The Great Gatsby.',
      'It was the theme tune of the British sitcom Birds of a Feather, and an instrumental version closed the fifth-season Cheers finale in 1987.',
    ],
    sources: [jsPage('whatllido'), wiki('What%27ll_I_Do')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 752. A Sunday Kind of Love ─────────────────────────────
  {
    id: 'a-sunday-kind-of-love',
    rank: 752,
    title: 'A Sunday Kind of Love',
    year: 1946,
    music: ['Louis Prima', 'Barbara Belle', 'Anita Leonard', 'Stan Rhodes'],
    lyrics: ['Louis Prima', 'Barbara Belle', 'Anita Leonard', 'Stan Rhodes'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/asundaykindoflove.htm',
    firstRecording: {
      performer: 'Claude Thornhill and His Orchestra (Fran Warren, vocal)',
      recorded: '1946-11-11',
      certainty: 'earliest-known',
      note: 'Columbia 37219, recorded November 11, 1946 in New York; the earliest recording on Wikipedia’s list. No source says outright it was the first.',
    },
    facts: [
      'Thornhill’s record became vocalist Fran Warren’s signature song.',
      'Louis Prima’s own version followed in February 1947, and Ella Fitzgerald recorded it on March 19, 1947.',
      'Despite its fame it never reached the Billboard Top 40; the Del-Vikings’ 1957 up-tempo version and Etta James’s At Last! (1960) kept it in circulation.',
    ],
    sources: [jsPage('asundaykindoflove'), wiki('A_Sunday_Kind_of_Love')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 753. I Guess I’ll Have to Change My Plan ─────────────────────────────
  {
    id: 'i-guess-ill-have-to-change-my-plan',
    rank: 753,
    title: 'I Guess I’ll Have to Change My Plan',
    year: 1929,
    music: ['Arthur Schwartz'],
    lyrics: ['Howard Dietz'],
    origin: 'Broadway revue The Little Show (1929); introduced by Clifton Webb.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/iguessillhavetochangemyplan.htm',
    firstRecording: {
      performer: 'Rudy Vallée and His Connecticut Yankees',
      recorded: '1932-08-11',
      certainty: 'earliest-known',
      note: 'Sweep: Columbia matrix W152257, New York, August 11, 1932, issued on Columbia 2700-D (UCSB DAHR, seen in search results), six days before Guy Lombardo’s Brunswick (1932-08-17). Originals.be lists a 1929 Columbia record by Clifton Webb, who introduced the song in The Little Show, but gives no date or number and nothing else confirms it.',
    },
    facts: [
      'The tune began as a camp song, “I Love to Lie Awake in Bed”, with Lorenz Hart words, before Howard Dietz wrote new lyrics for The Little Show.',
      'Its subtitle, “The Blue Pajama Song”, comes from a line in the second refrain.',
      'Fred Astaire and Jack Buchanan performed it as rival suitors in the film The Band Wagon (1953).',
    ],
    sources: [
      jsPage('iguessillhavetochangemyplan'), wiki('I_Guess_I%27ll_Have_to_Change_My_Plan'),
      { label: 'UCSB DAHR: Columbia matrix W152257', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000041753' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 754. Anything Goes ─────────────────────────────
  {
    id: 'anything-goes',
    rank: 754,
    title: 'Anything Goes',
    year: 1934,
    music: ['Cole Porter'],
    lyrics: ['Cole Porter'],
    origin: 'Title song of the Cole Porter Broadway musical Anything Goes (1934).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/anythinggoes.htm',
    firstRecording: {
      performer: 'Paul Whiteman and His Orchestra (vocal Ramona)',
      recorded: '1934-10-26',
      certainty: 'earliest-known',
      note: 'Sweep: Victor matrix BS-84774, October 26, 1934, the same session at which Whiteman recorded a selection from the show (UCSB DAHR, seen in search results). This predates Cole Porter’s own Victor record (1934-11-27) and the Broadway opening on November 21, 1934.',
    },
    facts: [
      'Porter made a Victor record of the song himself, issued on a 78 in 1935.',
      'Ella Fitzgerald recorded it for her 1956 Cole Porter Songbook, and again in 1972 on Ella Loves Cole.',
      'Dave Brubeck’s quartet cut an instrumental version between December 1965 and February 1966.',
    ],
    sources: [
      jsPage('anythinggoes'), wiki('Anything_Goes_(Cole_Porter_song)'),
      { label: 'UCSB DAHR: Victor matrix BS-84774', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200018001' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 755. Spring Can Really Hang You Up the Most ─────────────────────────────
  {
    id: 'spring-can-really-hang-you-up-the-most',
    rank: 755,
    title: 'Spring Can Really Hang You Up the Most',
    year: 1955,
    music: ['Tommy Wolf'],
    lyrics: ['Fran Landesman'],
    origin: 'Written in St. Louis; later used in the 1959 Broadway musical The Nervous Set.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/springcanreallyhangyouupthemost.htm',
    firstRecording: {
      performer: 'Jerri Winters',
      recorded: '1955-07',
      certainty: 'documented',
      note: 'Wikipedia calls Jerri Winters’s record, from the album Winter’s Here (Fraternity), the original recording, made July 1955 and released November 1955. Jackie Cain and Roy Kral also recorded it in 1955 (no month given).',
    },
    facts: [
      'Its title plays on the opening line of T. S. Eliot’s The Waste Land, “April is the cruellest month.”',
      'Tommy Wolf and Fran Landesman met at the Crystal Palace, a St. Louis nightclub run by her husband Jay Landesman and his brother; Wolf began setting her lyrics in 1952.',
      'It appeared in The Nervous Set (1959) but not on that show’s cast album.',
    ],
    sources: [jsPage('springcanreallyhangyouupthemost'), wiki('Spring_Can_Really_Hang_You_Up_the_Most')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 756. You’re a Sweetheart ─────────────────────────────
  {
    id: 'youre-a-sweetheart',
    rank: 756,
    title: 'You’re a Sweetheart',
    year: 1937,
    music: ['Jimmy McHugh'],
    lyrics: ['Harold Adamson'],
    origin: 'Universal film You’re a Sweetheart (1937) starring Alice Faye.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/youreasweetheart.htm',
    firstRecording: {
      performer: 'Tommy Dorsey and His Clambake Seven (Edythe Wright, vocal)',
      recorded: '1937-10',
      certainty: 'earliest-known',
      note: 'SecondHandSongs (via search summary) is ambiguous between October 14 and October 27, 1937 for the Dorsey record, so only the month is given. Woody Herman recorded it on October 25, 1937 and Gene Kardos on December 21, 1937; a Kate Smith Victor record exists but its date was not read. The film opened December 26, 1937.',
    },
    facts: [
      'The song came from a Universal film that borrowed Alice Faye from 20th Century Fox; it opened in limited release on December 26, 1937.',
      'Dance-band records were made weeks before the film’s release, which was typical of song-plugging then.',
    ],
    sources: [
      jsPage('youreasweetheart'),
      wiki('You%27re_a_Sweetheart', 'Wikipedia: You’re a Sweetheart (film)'),
      { label: 'SecondHandSongs: performance', url: 'https://secondhandsongs.com/performance/510211' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 757. Davenport Blues ─────────────────────────────
  {
    id: 'davenport-blues',
    rank: 757,
    title: 'Davenport Blues',
    year: 1927,
    music: ['Bix Beiderbecke'],
    lyrics: [],
    origin: 'Beiderbecke composition named for his hometown, Davenport, Iowa.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/davenportblues.htm',
    firstRecording: {
      performer: 'Bix Beiderbecke and His Rhythm Jugglers',
      recorded: '1925-01-26',
      certainty: 'earliest-known',
      note: 'Gennett 5654, recorded in Richmond, Indiana on January 26, 1925 (Wikipedia); The tune is dated 1927 on JazzStandards.com, but the recording is from 1925, two years earlier; the year is kept as listed. Composer’s own session, but no source says explicitly it was the first.',
    },
    facts: [
      'The title refers to Beiderbecke’s hometown, Davenport, Iowa.',
      'Hoagy Carmichael was present at the 1925 session at the Gennett studio.',
      'Miff Mole (1927), Adrian Rollini (1934), Bunny Berigan (1938) and Gil Evans (1959) are among those who revisited it.',
    ],
    sources: [jsPage('davenportblues'), wiki('Davenport_Blues')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 758. Hello Dolly ─────────────────────────────
  {
    id: 'hello-dolly',
    rank: 758,
    title: 'Hello Dolly',
    year: 1964,
    music: ['Jerry Herman'],
    lyrics: ['Jerry Herman'],
    origin: 'Title song of the Broadway musical Hello, Dolly! (opened January 16, 1964), introduced by Carol Channing.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/hellodolly.htm',
    firstRecording: {
      performer: 'Louis Armstrong and His All Stars',
      recorded: '1963-12-03',
      certainty: 'earliest-known',
      note: 'Armstrong cut a demo at his manager’s request in December 1963 (Wikipedia gives only the month; other sources give December 3). Kapp issued it as a single in January 1964. The original-cast album was recorded January 19, 1964, later.',
    },
    facts: [
      'Armstrong’s record began as a demo for the publisher, to help promote the show.',
      'Issued as a Kapp single in January 1964, the month the show opened in New York.',
      'Carol Channing later sang a “Hello, Lyndon!” version at the 1964 Democratic National Convention.',
    ],
    sources: [jsPage('hellodolly'), wiki('Hello,_Dolly!_(song)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 759. Guilty ─────────────────────────────
  {
    id: 'guilty',
    rank: 759,
    title: 'Guilty',
    year: 1931,
    music: ['Harry Akst', 'Richard A. Whiting'],
    lyrics: ['Gus Kahn'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/guilty.htm',
    firstRecording: {
      performer: 'Ruth Etting',
      recorded: '1931-09-01',
      certainty: 'earliest-known',
      note: 'Columbia 2529-D, September 1, 1931; the earliest dated recording on Wikipedia (it reached No. 4). No source states outright it was the first.',
    },
    facts: [
      'Margaret Whiting, daughter of co-composer Richard Whiting, revived it in 1946 with a No. 4 hit.',
      'Al Bowlly’s December 1931 recording with Roy Fox was used in the 2001 film Amélie.',
      'Mel Tormé and the Mel-Tones (September 1946) and Billie Holiday (December 1946) recorded it during the 1946 revival.',
    ],
    sources: [jsPage('guilty'), wiki('Guilty_(1931_song)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 760. The Thrill Is Gone ─────────────────────────────
  {
    id: 'the-thrill-is-gone',
    rank: 760,
    title: 'The Thrill Is Gone',
    year: 1931,
    music: ['Ray Henderson'],
    lyrics: ['Lew Brown'],
    origin: 'Broadway revue George White’s Scandals (1931); sung by Everett Marshall.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/thethrillisgone.htm',
    firstRecording: {
      performer: 'Rudy Vallee and His Connecticut Yankees',
      recorded: '1931',
      certainty: 'earliest-known',
      note: 'Victor record that charted at No. 10 from September 12, 1931; no session date found. A 12-inch Brunswick medley, Gems from George White’s Scandals (Victor Young; Bing Crosby, Boswell Sisters), is also from 1931, with no date either. This is not the B. B. King song of the same name.',
    },
    facts: [
      'It was one of three hits from George White’s Scandals of 1931 to chart on September 12, 1931, before the show opened on September 14; the others were “Life Is Just a Bowl of Cherries” and “My Song”.',
      'Brunswick’s Gems from George White’s Scandals is described as an early attempt to record a show’s score as a set.',
      'Chet Baker’s cover inspired Elvis Costello to write “Almost Blue”.',
    ],
    sources: [jsPage('thethrillisgone'), wiki('The_Thrill_Is_Gone_(1931_song)')],
    // TODO pending Spotify match
    recordings: [],
  },
];
