// Swingster catalog, tunes #161–#170 of https://www.jazzstandards.com/compositions/index.htm
//
// How this data was put together:
// - Song background ("facts") is paraphrased from each tune's JazzStandards.com page.
// - Recording dates are ORIGINAL session dates, never reissue dates. They come mainly from the dated
//   recording lists on ClassicJazzStandards.com (CJS), cross-checked against Wikipedia song/album articles
//   and the UCSB Discography of American Historical Recordings (DAHR).
// - Spotify access is banned for this account, so no track has been matched and every song's recordings
//   list is still empty. The researched candidate versions, with session dates, sources, likely Spotify
//   albums and expected track lengths, are listed under "Pending Spotify match" in
//   research/first-recordings-161-170.md.

import type { Song } from '../catalog.ts';
import { cjs, wiki } from './helpers.ts';

export const songs: Song[] = [
  // ───────────────────────────── 161. Mood Indigo ─────────────────────────────
  {
    id: 'mood-indigo',
    rank: 161,
    title: 'Mood Indigo',
    year: 1930,
    music: ['Barney Bigard', 'Duke Ellington'],
    lyrics: ['Irving Mills'],
    origin: 'Written for the Duke Ellington Orchestra, which introduced it at the Cotton Club and on the radio in 1930; first recorded under the title “Dreamy Blues”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/moodindigo.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Orchestra (as “Dreamy Blues”)',
      recorded: '1930-10-17',
      certainty: 'documented',
      note: 'Wikipedia says Ellington’s arrangement was first recorded for Brunswick on October 17, 1930; DAHR lists Brunswick matrix E34928 from that day in New York (Brunswick 4952; some labels read “Dreamy Blues”). The band recorded it again for OKeh (as the Harlem Footwarmers) and for Victor later in 1930. JazzStandards.com credits words and music jointly to Bigard, Ellington and Mills; Wikipedia names Mills as the lyricist.',
    },
    facts: [
      'Barney Bigard brought the theme to Ellington, but he admitted it was partly borrowed from his old New Orleans clarinet teacher Lorenzo Tio Jr.; it was reportedly the theme of Armand Piron’s orchestra, in which Tio played.',
      'Early labels give it the title “Dreamy Blues”, and because Tio never copyrighted his tune, nobody can now say how much of it was Bigard’s.',
      'Ellington’s Brunswick record stayed on the charts for ten weeks in 1931, peaking at No. 3, and was inducted into the Grammy Hall of Fame in 1975.',
      'Ellington later folded it into a medley with “Black and Tan Fantasy” and “Creole Love Call” that he kept playing for decades.',
      'Its first vocal version by the Ellington band, sung by Ivie Anderson, came about ten years after the instrumental premiere.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/moodindigo.htm' },
      wiki('Mood_Indigo'),
      { label: 'UCSB DAHR: Brunswick matrix E34928 (Ellington)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000232472' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 162. I Can't Give You Anything but Love ─────────────────────────────
  {
    id: 'i-cant-give-you-anything-but-love',
    rank: 162,
    title: 'I Can’t Give You Anything but Love',
    year: 1928,
    music: ['Jimmy McHugh'],
    lyrics: ['Dorothy Fields'],
    origin: 'Broadway revue Blackbirds of 1928 (it opened as The Blackbird Revue at Les Ambassadeurs on January 4, 1928, and moved to the Liberty Theatre in May); sung by Aida Ward and Willard McLean.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/icantgiveyouanythingbutlove.htm',
    firstRecording: {
      performer: 'Meyer Davis’ Swanee Syncopators (Al Shayne, vocal)',
      recorded: '1928-05-10',
      certainty: 'earliest-known',
      note: 'Brunswick matrix E27528, recorded May 10, 1928 (DAHR). The earliest dated recording we found; CJS’s earliest is Johnny Hamp’s Kentucky Serenaders on May 17, 1928. No source we could read calls it the first.',
    },
    facts: [
      'It was the big hit of Blackbirds of 1928, an all-Black revue with Bill “Bojangles” Robinson and Adelaide Hall that ran for 518 performances.',
      'The melody first surfaced as a tribute to Charles Lindbergh for another revue, Harry Delmar’s Revels, before it was dropped and given new words.',
      'Its authorship has long been questioned: Fats Waller was known to sell tunes for small sums, and Andy Razaf, near the end of his life, named it as his favourite of all his lyrics.',
      'Cliff Edwards’s 1928 record went to No. 1, and Billie Holiday’s 1936 version with Teddy Wilson reached No. 5.',
      'Louis Armstrong’s 1929 recording, with its free treatment of the melody, became the model that Ethel Waters and others imitated.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/icantgiveyouanythingbutlove.htm' },
      cjs('i-can-t-give-you-anything-but-love'),
      { label: 'UCSB DAHR: Brunswick matrix E27528 (Meyer Davis)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000226594' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 163. Straight No Chaser ─────────────────────────────
  {
    id: 'straight-no-chaser',
    rank: 163,
    title: 'Straight No Chaser',
    year: 1951,
    music: ['Thelonious Monk'],
    lyrics: [],
    origin: 'Twelve-bar blues instrumental by Thelonious Monk, first recorded for Blue Note in 1951.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/straightnochaser.htm',
    firstRecording: {
      performer: 'Thelonious Monk Quintet (Sahib Shihab, Milt Jackson, Al McKibbon, Art Blakey)',
      recorded: '1951-07-23',
      certainty: 'documented',
      note: 'JazzStandards.com says Monk first recorded it on July 23, 1951, and calls this Blue Note session the original recording; Wikipedia (Genius of Modern Music: Volume 2) gives the same date and line-up.',
    },
    facts: [
      'The whole melody is built from one short motif that keeps returning at a different point in the bar and with a different ending, set over a plain blues.',
      'Miles Davis’s 1958 sextet version on Milestones, with Cannonball Adderley and John Coltrane, did much to make the tune widely known.',
      'Carmen McRae recorded it with a lyric by Sally Swisher as “Get It Straight”; publishers insisted on new titles for the vocal versions of Monk tunes.',
      'The title was used for the 1988 documentary Thelonious Monk: Straight, No Chaser, built around footage of Monk filmed in 1967–68.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/straightnochaser.htm' },
      wiki('Genius_of_Modern_Music:_Volume_2', 'Wikipedia: Genius of Modern Music: Volume 2'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 164. My Melancholy Baby ─────────────────────────────
  {
    id: 'my-melancholy-baby',
    rank: 164,
    title: 'My Melancholy Baby',
    year: 1911,
    music: ['Ernie Burnett'],
    lyrics: ['George A. Norton'],
    origin: 'Tin Pan Alley song, copyrighted in 1911 as “Melancholy” and published with George A. Norton’s lyric in 1912; probably introduced in vaudeville.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/mymelancholybaby.htm',
    firstRecording: {
      performer: 'Walter Van Brunt (as Walter Scanlan)',
      recorded: '1914-10',
      certainty: 'earliest-known',
      note: 'Edison matrix 3387, recorded in New York between October 20 and 29, 1914 (DAHR), issued on Edison disc 50923 and on Blue Amberol cylinder in 1915. This is the 1915 Van Brunt hit that JazzStandards.com and CJS mention; Songs with Earlier Histories calls it the first recording but gives only the 1915 release year, so we keep earliest-known.',
    },
    facts: [
      'Ernie Burnett’s tune was first set to words by his wife, Maybelle Watson; the publisher kept the melody but had George A. Norton write a new lyric.',
      'William Frawley, later Fred Mertz on I Love Lucy, claimed he was the first to sing it in public, at a Denver café in 1912.',
      'Cabaret singer Tommy Lyman is credited with coining the phrase “torch song” when he introduced his version of it.',
      'Gene Austin’s 1927 record brought it back as a No. 3 hit, and Ella Fitzgerald sang it on her first session as a guest with Teddy Wilson in 1936.',
      'It became the stock request of drunken bar patrons, a joke used in A Star Is Born (1954), yet musicians from Sidney Bechet to Sonny Rollins took it seriously.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/mymelancholybaby.htm' },
      cjs('my-melancholy-baby'),
      wiki('My_Melancholy_Baby'),
      { label: 'UCSB DAHR: Edison matrix 3387 (Walter Scanlan)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000151105' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 165. Sheik of Araby ─────────────────────────────
  {
    id: 'sheik-of-araby',
    rank: 165,
    title: 'Sheik of Araby',
    year: 1921,
    music: ['Ted Snyder'],
    lyrics: ['Harry B. Smith', 'Francis Wheeler'],
    origin: 'Tin Pan Alley novelty written to cash in on Rudolph Valentino’s 1921 film The Sheik; sung by Eddie Cantor in the Broadway revue Make It Snappy (1922).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/sheikofaraby.htm',
    firstRecording: {
      performer: 'Club Royal Orchestra (Clyde Doerr)',
      recorded: '1921-11-02',
      certainty: 'earliest-known',
      note: 'Victor matrix B-25747, recorded in New York on November 2, 1921, and issued on Victor 18831 in January 1922 (DAHR). JazzStandards.com says the song was introduced on this record, which we read as the earliest recording rather than an explicit “first recording”. Ray Miller’s Black and White Melody Boys followed for Columbia on November 17, 1921.',
    },
    facts: [
      'Valentino’s The Sheik, from E. M. Hull’s 1919 romance novel, made women swoon in cinemas, and Ted Snyder’s publishing firm rushed out a song to match.',
      'Snyder later said the song started as “The Rose of Araby” and was renamed after he saw the film’s posters.',
      'The Club Royal Orchestra’s record, its first for Victor, was a hit; Paul Whiteman, who had arranged the contract for his friend Clyde Doerr, resented its success.',
      'Jack Teagarden did much to make it a jazz standard, with Red Nichols in 1930 (singing that the old-fashioned vocal style was out of date) and with his own big band in 1939.',
      'Sidney Bechet’s 1941 version was an early overdubbing experiment, with Bechet playing six instruments himself.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/sheikofaraby.htm' },
      wiki('The_Sheik_of_Araby'),
      { label: 'UCSB DAHR: Victor matrix B-25747 (Club Royal Orchestra)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/700011009' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 166. I Can't Believe That You're in Love with Me ─────────────────────────────
  {
    id: 'i-cant-believe-that-youre-in-love-with-me',
    rank: 166,
    title: 'I Can’t Believe That You’re in Love with Me',
    year: 1926,
    music: ['Jimmy McHugh'],
    lyrics: ['Clarence Gaskill'],
    origin: 'Tin Pan Alley song published in 1926; introduced on record by Cliff Edwards (“Ukulele Ike”).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/icantbelievethatyoureinlovewithme.htm',
    firstRecording: {
      performer: 'Cliff Edwards (“Ukulele Ike”)',
      recorded: '1927-01',
      certainty: 'earliest-known',
      note: 'JazzStandards.com and CJS say Edwards introduced the song at a January 1927 session for the Perfect label; no day or matrix was found. Roger Wolfe Kahn’s charting version followed on March 2, 1927 (CJS). Wikipedia lists Kahn under 1926, which we could not confirm.',
    },
    facts: [
      'Edwards’s record did not chart, but Roger Wolfe Kahn’s orchestra reached No. 11 with it in 1927.',
      'It was the biggest hit for lyricist Clarence Gaskill, a small-output writer of oddities such as “No Squat, No Stoop, No Squint”, who also wrote the words of “Minnie the Moocher”.',
      'Gaskill and McHugh, both then working for Jack Mills’s publishing house, wrote only one other song together.',
      'Billie Holiday’s 1938 version with Lester Young and Teddy Wilson is one of the best-loved small-group swing records of it.',
      'Benny Carter’s all-star Chocolate Dandies cut a landmark instrumental in 1940 with Coleman Hawkins and Roy Eldridge.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/icantbelievethatyoureinlovewithme.htm' },
      cjs('i-can-t-believe-that-you-re-in-love-with-me'),
      wiki('I_Can%27t_Believe_That_You%27re_in_Love_with_Me'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 167. Stairway to the Stars ─────────────────────────────
  {
    id: 'stairway-to-the-stars',
    rank: 167,
    title: 'Stairway to the Stars (Park Avenue Fantasy)',
    year: 1935,
    music: ['Matt Malneck', 'Frank Signorelli'],
    lyrics: ['Mitchell Parish'],
    origin: 'The final theme of Malneck and Signorelli’s concert piece “Park Avenue Fantasy” (recorded by Paul Whiteman in 1934, published in 1935), turned into a song with Mitchell Parish’s lyric in 1939.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/stairwaytothestars.htm',
    firstRecording: {
      performer: 'Paul Whiteman’s Concert Orchestra (as “Park Avenue Fantasy”)',
      recorded: '1934-09-11',
      certainty: 'earliest-known',
      note: 'Victor matrix CS-84258, a 12-inch side recorded in New York on September 11, 1934 (JazzStandards.com and DAHR). It is the instrumental source piece, not the song. The earliest recording of the song with Parish’s lyric that we found is Glenn Miller’s with Ray Eberle, May 9, 1939 (Victor BS-036878, Bluebird B-10276).',
    },
    facts: [
      'Park Avenue Fantasy was an extended concert piece in the vein of the Gershwin works Whiteman championed; only its final theme became the song.',
      'The piece went nowhere until Malneck used it as the theme of his radio show in 1939, and Mitchell Parish, a specialist in putting words to instrumentals such as “Stardust”, wrote the lyric.',
      'Glenn Miller’s record with Ray Eberle, arranged by Bill Finegan, went to No. 1 and stayed on the charts for 13 weeks.',
      'Ray Eberle’s brother Bob Eberly also had a hit with it, singing with Jimmy Dorsey’s orchestra.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/stairwaytothestars.htm' },
      wiki('Stairway_to_the_Stars'),
      { label: 'UCSB DAHR: Victor matrix CS-84258 (Whiteman)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200017758' },
      { label: 'UCSB DAHR: Victor matrix BS-036878 (Glenn Miller)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200037357' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 168. Yardbird Suite ─────────────────────────────
  {
    id: 'yardbird-suite',
    rank: 168,
    title: 'Yardbird Suite',
    year: 1946,
    music: ['Charlie Parker'],
    lyrics: ['Charlie Parker'],
    origin: 'Bebop composition Parker wrote around 1940 while with Jay McShann’s band; first recorded for Ross Russell’s Dial label in Hollywood in 1946. Parker’s vocal version was called “What Price Love?”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/yardbirdsuite.htm',
    firstRecording: {
      performer: 'Charlie Parker Septet (Miles Davis, Lucky Thompson, Dodo Marmarosa, Arv Garrison, Vic McMillan, Roy Porter)',
      recorded: '1946-03-28',
      certainty: 'documented',
      note: 'Wikipedia dates the first recording to March 28, 1946, at Radio Recorders, Hollywood (Dial 1003, take 4). JazzStandards.com calls it the original recording but dates the session “November 28, 1946”, which does not match the Dial discography. McShann’s band played the tune in 1940 but did not record it then.',
    },
    facts: [
      'The title puns on Parker’s nickname and on Stravinsky’s Firebird Suite, which Parker admired.',
      'Jay McShann told how the nickname arose: Parker made him stop the car after they hit a chicken (a “yardbird”) and had it cooked for dinner.',
      'Unlike most Parker tunes, it is not a new melody over borrowed chords: both its melody and its harmony are original.',
      'Parker wrote a lyric for it called “What Price Love?”, first sung on record by Earl Coleman in 1948; Eddie Jefferson and Bob Dorough later wrote vocalese lyrics of their own.',
      'Parker’s tangled publishing affairs left his lyric uncopyrighted, which is why copyright and performance dates for his tunes often disagree.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/yardbirdsuite.htm' },
      wiki('Yardbird_Suite'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 169. Get Happy ─────────────────────────────
  {
    id: 'get-happy',
    rank: 169,
    title: 'Get Happy',
    year: 1929,
    music: ['Harold Arlen'],
    lyrics: ['Ted Koehler'],
    origin: 'Broadway show 9:15 Revue (opened February 11, 1930, at George M. Cohan’s Theatre, per CJS), where Ruth Etting introduced it.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/gethappy.htm',
    firstRecording: {
      performer: 'Ted Wallace and His Campus Boys (Smith Ballew, vocal)',
      recorded: '1930-02-19',
      certainty: 'earliest-known',
      note: 'CJS gives this Columbia session as the first recording it knows of, eight days after the revue opened. Ruth Etting, who introduced the song, never recorded it.',
    },
    facts: [
      'It was the first song Harold Arlen and Ted Koehler wrote together; Koehler heard the phrase “get happy” in a rhythmic figure of Arlen’s untitled tune.',
      'Koehler knew the phrase from Black gospel churches, where it describes being seized by the spirit, and he wrote the rest as a mock spiritual.',
      'The 9:15 Revue flopped after a handful of performances, but the song became a hit anyway.',
      'Judy Garland revived it in Summer Stock (1950), her last film for MGM.',
      'Its wide leaps made it more popular with instrumentalists than singers, and boppers such as Bud Powell took it at a blistering tempo.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/gethappy.htm' },
      cjs('get-happy'),
      wiki('Get_Happy_(song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 170. God Bless the Child ─────────────────────────────
  {
    id: 'god-bless-the-child',
    rank: 170,
    title: 'God Bless the Child',
    year: 1941,
    music: ['Arthur Herzog Jr.', 'Billie Holiday'],
    lyrics: ['Arthur Herzog Jr.', 'Billie Holiday'],
    origin: 'Written by Billie Holiday and Arthur Herzog Jr. for Holiday to record for Columbia (issued on OKeh) in 1941.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/godblessthechild.htm',
    firstRecording: {
      performer: 'Billie Holiday with Eddie Heywood and His Orchestra (Roy Eldridge, trumpet)',
      recorded: '1941-05-09',
      certainty: 'documented',
      note: 'JazzStandards.com gives the May 9, 1941, Columbia session and calls it the original version; Wikipedia lists it as the first recording, made at Columbia Studio A in New York and issued on OKeh in 1942. Wikipedia dates the writing to 1939, JazzStandards.com to May 1941.',
    },
    facts: [
      'The title came from a quarrel over money: when her mother asked Billie to fund an after-hours club, Holiday refused with the proverb that God blesses the child who has his own.',
      'Arthur Herzog liked the line, and he, Holiday and pianist Danny Mendelsohn finished the song in about 20 minutes, according to JazzStandards.com.',
      'Holiday’s original record reached No. 25 in 1941 and entered the Grammy Hall of Fame in 1976.',
      'She kept it in her repertoire for the rest of her life and re-recorded it, more slowly, for Verve in 1956.',
      'Blood, Sweat & Tears gave it a jazz-rock arrangement on their 1968 album, and Sonny Rollins recorded a famous instrumental version with Jim Hall in 1962.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/godblessthechild.htm' },
      wiki('God_Bless_the_Child_(Billie_Holiday_song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },
];
