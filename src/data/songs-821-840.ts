// Swingster catalog, tunes #821–#840 of https://www.jazzstandards.com/ (LIGHT tier: JazzStandards.com has only a stub page).
//
// How this data was put together:
// - Composer/lyricist credits come from the JazzStandards.com stub pages (title, year, writers, audio samples).
// - "facts" are paraphrased from Wikipedia and a few discography pages. None of these tunes has a page on
//   ClassicJazzStandards.com, so no CJS dates exist.
// - Recording dates are SESSION dates, never reissue dates, taken from Wikipedia and UCSB DAHR / discography
//   snippets. Where only a year is known, only the year is given.
// - Spotify has not been used for this batch (account banned), so every song's recordings list is empty. The researched
//   candidate versions are listed under "Pending Spotify match" in research/first-recordings-821-840.md.

import type { Song } from '../catalog.ts';
import { wiki } from './helpers.ts';

export const songs: Song[] = [
  // ───────────────────────────── 821 ─────────────────────────────
  {
    id: 'love-is-just-around-the-corner',
    rank: 821,
    title: 'Love Is Just Around the Corner',
    year: 1934,
    music: ['Lewis E. Gensler'],
    lyrics: ['Leo Robin'],
    origin: 'Film Here Is My Heart (released December 28, 1934), sung by Bing Crosby.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/loveisjustaroundthecorner.htm',
    firstRecording: {
      performer: 'Cliff Edwards (Ukulele Ike)',
      recorded: '1934-10-19',
      certainty: 'earliest-known',
      note: 'Wikipedia dates Edwards’s Perfect/Banner record to October 19, 1934, before the film opened; Crosby’s Decca version followed on November 9, 1934. No source calls either one the first; earlier versions were not ruled out.',
    },
    facts: [
      'The tune was written for the Bing Crosby film Here Is My Heart, but a ukulele-singing rival got it on record first.',
      'Crosby’s Decca record, made with Georgie Stoll’s orchestra, climbed to No. 8 in the US charts.',
      'Crosby came back to it in 1954 for his album Bing: A Musical Autobiography.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/loveisjustaroundthecorner.htm' },
      wiki('Love_Is_Just_Around_the_Corner'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 822 ─────────────────────────────
  {
    id: 'exodus',
    rank: 822,
    title: 'Exodus',
    year: 1960,
    music: ['Ernest Gold'],
    lyrics: ['Pat Boone'],
    origin: 'Main theme of Otto Preminger’s 1960 film Exodus (from Leon Uris’s 1958 novel).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/exodus.htm',
    firstRecording: {
      performer: 'Ernest Gold (soundtrack single, RCA Victor)',
      recorded: '1960',
      certainty: 'earliest-known',
      note: 'The theme’s composer issued it on an RCA Victor single in 1960; session date not found. Ferrante & Teicher’s hit single followed in October 1960. Also known as “Theme of Exodus” and, with Pat Boone’s words, “This Land Is Mine”.',
    },
    facts: [
      'Gold’s score won the 1961 Grammy for Song of the Year and for best soundtrack album.',
      'Ferrante & Teicher’s piano duo single topped the Cashbox chart and reached No. 2 on the Billboard Hot 100 in January 1961.',
      'Tenor saxophonist Eddie Harris turned it into a jazz hit with his 1961 Vee-Jay album Exodus to Jazz.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/exodus.htm' },
      wiki('Theme_of_Exodus'),
      wiki('Exodus_to_Jazz'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 823 ─────────────────────────────
  {
    id: 'fidgety-feet',
    rank: 823,
    title: 'Fidgety Feet',
    year: 1919,
    music: ['Nick LaRocca', 'Larry Shields'],
    lyrics: [],
    origin: 'Dixieland instrumental associated with the Original Dixieland Jass Band.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/fidgetyfeet.htm',
    firstRecording: {
      performer: 'Original Dixieland Jass Band',
      recorded: '1918-06-25',
      certainty: 'earliest-known',
      note: 'Wikipedia says the ODJB first recorded it in New York on June 25, 1918 (Victor 18564). No source states outright that this was the first recording of the tune, but nothing earlier turned up.',
    },
    facts: [
      'The tune starts in B-flat major and modulates to A-flat.',
      'The most admired early version is the Wolverines’ record with Bix Beiderbecke, made February 18, 1924, which was also a hit.',
      'Fletcher Henderson’s orchestra recorded it on March 19, 1927.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/fidgetyfeet.htm' },
      wiki('Fidgety_Feet'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 824 ─────────────────────────────
  {
    id: 'that-old-devil-called-love',
    rank: 824,
    title: 'That Old Devil Called Love',
    year: 1944,
    music: ['Allan Roberts'],
    lyrics: ['Doris Fisher'],
    origin: 'Popular song of 1944; Decca discographies spell the title “That Ole Devil Called Love”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/thatolddevilcalledlove.htm',
    firstRecording: {
      performer: 'Billie Holiday (Toots Camarata conducting)',
      recorded: '1944-11-08',
      certainty: 'earliest-known',
      note: 'Decca 23391, recorded November 8, 1944 and issued in 1945 as the B-side of “Lover Man”. Sources describe it as Holiday’s record being the first, but none read states so explicitly; no earlier version was found.',
    },
    facts: [
      'Holiday’s Decca recording was the flip side of her hit “Lover Man”.',
      'Decca’s own discography titles the song “That Ole Devil Called Love”, which is why both spellings circulate.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/thatolddevilcalledlove.htm' },
      wiki('The_Complete_Commodore_%26_Decca_Masters', 'Wikipedia: Billie Holiday, The Complete Commodore & Decca Masters'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 825 ─────────────────────────────
  {
    id: 'glad-to-be-unhappy',
    rank: 825,
    title: 'Glad to Be Unhappy',
    year: 1936,
    music: ['Richard Rodgers'],
    lyrics: ['Lorenz Hart'],
    origin: 'Broadway musical On Your Toes (1936), introduced by Doris Carson and David Morris.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/gladtobeunhappy.htm',
    firstRecording: {
      performer: 'Bea Wain',
      recorded: '1939',
      certainty: 'earliest-known',
      note: 'Wikipedia lists Bea Wain (1939) as the earliest dated recording; it also says one recording existed around the 1936 show but does not identify it. Session date and any 1936–38 record not found.',
    },
    facts: [
      'The song was not a hit when On Your Toes opened in 1936.',
      'The Mamas & the Papas took it to No. 26 on the Billboard Hot 100 in 1967, after recording it for an ABC Stage 67 Rodgers and Hart special.',
      'Sinatra’s version on In the Wee Small Hours was recorded on February 8, 1955.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/gladtobeunhappy.htm' },
      wiki('Glad_to_Be_Unhappy'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 826 ─────────────────────────────
  {
    id: 'shim-me-sha-wabble',
    rank: 826,
    title: 'Shim-Me-Sha-Wabble',
    year: 1917,
    music: ['Spencer Williams'],
    lyrics: ['Spencer Williams'],
    origin: 'Jos. W. Stern & Co. sheet music, 1917.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/shimmeshawabble.htm',
    firstRecording: {
      performer: 'Harold Veo’s Orchestra',
      recorded: '1917-08-02',
      certainty: 'earliest-known',
      note: 'UCSB DAHR lists a Victor session (B-20484) on August 2, 1917. It is the earliest record found; no source calls it the first.',
    },
    facts: [
      'Spencer Williams wrote both words and music, and the sheet music appeared the same year as the first record, 1917.',
      'Early jazz-era versions include McKinney’s Cotton Pickers (Victor) and Miff Mole’s Little Molers (OKeh), both 1928.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/shimmeshawabble.htm' },
      { label: 'UCSB DAHR: Spencer Williams', url: 'https://adp.library.ucsb.edu/names/102863' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 827 ─────────────────────────────
  {
    id: 'by-myself',
    rank: 827,
    title: 'By Myself',
    year: 1937,
    music: ['Arthur Schwartz'],
    lyrics: ['Howard Dietz'],
    origin: 'Broadway musical Between the Devil (1937), where Jack Buchanan introduced it.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/bymyself.htm',
    // Reviewed: no recording of this song could be confidently dated before 1953. Ruby Newman's Decca record
    // of a "By Myself" (1939-01-21) may be this song, but DAHR names no composer. See the research notes.
    firstRecording: null,
    facts: [
      'The song stayed little known until Fred Astaire sang it in the 1953 film The Band Wagon, when it reached No. 3 on Billboard.',
      'Its AABC form, with the last phrase not repeating the opening, is unusual for a popular song.',
      'The harmony shifts between G minor and F major.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/bymyself.htm' },
      wiki('By_Myself_(1937_song)'),
      { label: 'UCSB DAHR: Decca matrix 64926', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000293039' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 828 ─────────────────────────────
  {
    id: 'after-hours',
    rank: 828,
    title: 'After Hours',
    year: 1946,
    music: ['Avery Parrish'],
    lyrics: ['Robert Bruce', 'Buddy Feyne'],
    origin: 'Blues piano feature written by Avery Parrish and recorded with the Erskine Hawkins Orchestra (lyrics added later).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/afterhours.htm',
    firstRecording: {
      performer: 'Erskine Hawkins and His Orchestra (Avery Parrish, piano)',
      recorded: '1940-06-10',
      certainty: 'earliest-known',
      note: 'Victor Studio 2, New York, June 10, 1940 (DAHR matrix BS-051264), issued on Bluebird B-10879. JazzStandards.com dates the tune 1946, but the record is from 1940.',
    },
    facts: [
      'Parrish’s slow blues piano solo made the record an instant hit for the Hawkins band.',
      'It is normally played in G.',
      'Ray Bryant’s solo piano version from the 1972 Montreux festival has been the theme of Public Radio International’s Jazz After Hours since 1984.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/afterhours.htm' },
      wiki('After_Hours_(Avery_Parrish_song)'),
      { label: 'UCSB DAHR: Victor matrix BS-051264', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200044869' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 829 ─────────────────────────────
  {
    id: 'star-crossed-lovers',
    rank: 829,
    title: 'Star Crossed Lovers',
    year: 1944,
    music: ['Duke Ellington', 'Billy Strayhorn'],
    lyrics: [],
    origin: 'Movement of the Ellington–Strayhorn Shakespeare suite Such Sweet Thunder (1957), also known as “Pretty Girl”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/starcrossedlovers.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Orchestra',
      recorded: '1957',
      certainty: 'earliest-known',
      note: 'From the Columbia album Such Sweet Thunder (sessions August 7, 1956 to May 3, 1957; Wikipedia says the music was recorded in early 1957). The exact date for this piece is disputed: one crowd-sourced listing gives 1957-05-03, a lyrics site gives 1956-12-06. JazzStandards.com’s year 1944 was not confirmed by any source read.',
    },
    facts: [
      'On Such Sweet Thunder it is track 9, listed as “The Star-Crossed Lovers”, and is one of the suite’s Shakespeare portraits.',
      'An 8:54 outtake titled “Pretty Girl” also exists, which is an alternate name for the piece.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/starcrossedlovers.htm' },
      wiki('Such_Sweet_Thunder'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 830 ─────────────────────────────
  {
    id: 'youre-a-lucky-guy',
    rank: 830,
    title: 'You’re a Lucky Guy',
    year: 1939,
    music: ['Saul Chaplin'],
    lyrics: ['Sammy Cahn'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/yourealuckyguy.htm',
    firstRecording: {
      performer: 'Billie Holiday and Her Orchestra',
      recorded: '1939-12-13',
      certainty: 'earliest-known',
      note: 'A Holiday discography lists Vocalion 5302 on December 13, 1939; another listing says only 1939/40. Louis Armstrong and His Orchestra recorded it for Decca on December 18, 1939. Only snippets were read, so the Holiday date needs a second look.',
    },
    facts: [
      'Sammy Cahn and Saul Chaplin were a songwriting team in the late 1930s.',
      'Louis Armstrong recorded it for Decca on December 18, 1939, the same day as another Cahn–Chaplin tune, “You’re Just a No Account”.',
      'Clifford Brown’s quartet cut a version in Paris on October 15, 1953.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/yourealuckyguy.htm' },
      { label: 'Billie Holiday discography (billieholiday.be)', url: 'https://billieholiday.be/song/0319_you\'re_a_lucky_guy.html' },
      { label: 'Dippermouth blog: You’re a Lucky Guy (Armstrong)', url: 'https://dippermouth.blogspot.com/2010/04/you-lucky-guy-louis.html' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 831 ─────────────────────────────
  {
    id: 'sometime-ago',
    rank: 831,
    title: 'Sometime Ago',
    year: 1962,
    music: ['Sergio Mihanovich'],
    lyrics: [],
    origin: 'Tune by the Argentine pianist Sergio Mihanovich; also spelled “Some Time Ago”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/sometimeago.htm',
    firstRecording: {
      performer: 'Art Farmer (Jim Hall, guitar)',
      recorded: '1963',
      certainty: 'earliest-known',
      note: 'The earliest dated recording found is Farmer’s Interaction session for Atlantic, listed as August 1, 1963; a Farmer quartet performance is dated January 10, 1964, so the studio date needs a second look. The song’s composition year is itself disputed (1962 on JazzStandards.com, 1963 elsewhere).',
    },
    facts: [
      'One account says guitarist Jim Hall learned the tune while playing in Argentina with Gato Barbieri in 1960 and brought it back to Art Farmer, who popularised it.',
      'An Argentine newspaper claims it has been recorded more than eighty times.',
      'Bill Evans played it on You Must Believe in Spring; a Radio Swiss Jazz entry dates that to August 23, 1977.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/sometimeago.htm' },
      wiki('Sergio_Mihanovich'),
      { label: 'Jazz Leadsheets: Sergio Mihanovich', url: 'https://jazzleadsheets.com/composers/sergio-mihanovich.html' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 832 ─────────────────────────────
  {
    id: 'dont-go-to-strangers',
    rank: 832,
    title: 'Don’t Go to Strangers',
    year: 1954,
    music: ['Arthur Kent', 'David A. Mann'],
    lyrics: ['Redd Evans'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/dontgotostrangers.htm',
    firstRecording: {
      performer: 'Etta Jones',
      recorded: '1960-06-21',
      certainty: 'earliest-known',
      note: 'The earliest dated recording found: Etta Jones’s Prestige album, recorded in one session at Van Gelder Studio on June 21, 1960. Wikipedia’s album article does not say whether it was the song’s first recording, and 1954–59 versions were not checked.',
    },
    facts: [
      'Etta Jones’s title track went gold, reached the pop Top 40 and No. 5 on the R&B chart.',
      'The album was her first for Prestige and entered the Grammy Hall of Fame in 2008.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/dontgotostrangers.htm' },
      wiki('Don%27t_Go_to_Strangers', 'Wikipedia: Don’t Go to Strangers (Etta Jones album)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 833 ─────────────────────────────
  {
    id: 'the-duke',
    rank: 833,
    title: 'The Duke',
    year: 1955,
    music: ['Dave Brubeck'],
    lyrics: [],
    origin: 'Dave Brubeck’s tribute to Duke Ellington.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/theduke.htm',
    firstRecording: {
      performer: 'Dave Brubeck Quartet (live, Basin Street East)',
      recorded: '1954-10',
      certainty: 'earliest-known',
      note: 'JazzWax says Brubeck first recorded it at Basin Street East, New York, on October 13, 1954; Wikipedia’s album article gives October 12, 1954 for those sessions (the album also uses July and August 1955 dates). Released on Columbia’s Jazz: Red, Hot and Cool in 1955. No source quite calls it the first.',
    },
    facts: [
      'The studio version on Brubeck Plays Brubeck was recorded on April 18, 1956.',
      'Miles Davis and Gil Evans included it on Miles Ahead.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/theduke.htm' },
      wiki('Jazz:_Red_Hot_and_Cool'),
      wiki('Brubeck_Plays_Brubeck'),
      { label: 'JazzWax: Perfection, Dave Brubeck’s “The Duke”', url: 'https://www.jazzwax.com/p/perfection-dave-brubeck-the-dukehtml' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 834 ─────────────────────────────
  {
    id: 'johnny-come-lately',
    rank: 834,
    title: 'Johnny Come Lately',
    year: 1944,
    music: ['Billy Strayhorn'],
    lyrics: [],
    origin: 'Ellington-band instrumental by Billy Strayhorn.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/johnnycomelately.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Famous Orchestra',
      recorded: '1942-06-26',
      certainty: 'earliest-known',
      note: 'Victor session in Hollywood on June 26, 1942 (DAHR matrix PBS-072439), issued on Victor 20-1556 only in February 1944 because of the musicians’ recording ban. JazzStandards.com’s year 1944 is the release year.',
    },
    facts: [
      'The record sat on the shelf for about 20 months because of the 1942–44 recording strike.',
      'Strayhorn is credited on piano and arrangement on the 1942 session.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/johnnycomelately.htm' },
      { label: 'UCSB DAHR: Victor matrix PBS-072439', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200054425' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 835 ─────────────────────────────
  {
    id: 'taint-what-you-do',
    rank: 835,
    title: 'Tain’t What You Do',
    year: 1939,
    music: ['Trummy Young', 'Sy Oliver'],
    lyrics: ['Trummy Young', 'Sy Oliver'],
    origin: 'Jimmie Lunceford Orchestra number; Young sang the vocal, Oliver arranged and played trumpet.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/taintwhatyoudo.htm',
    firstRecording: {
      performer: 'Jimmie Lunceford and His Orchestra (Trummy Young, vocal)',
      recorded: '1939-01-03',
      certainty: 'earliest-known',
      note: 'A discography listing gives January 3, 1939 for the Lunceford record (Vocalion 4595, matrix 23905-1). Chick Webb with Ella Fitzgerald followed on February 17, 1939. Only snippets were read, so this date and its sole-source status deserve a second look.',
    },
    facts: [
      'The shim sham dance is often done to the Lunceford record.',
      'Several 1939 versions appeared almost at once: Chick Webb and Ella Fitzgerald, Fats Waller (April 5, 1939) and others.',
      'In 1982 Fun Boy Three and Bananarama’s pop remake reached No. 4 in the UK.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/taintwhatyoudo.htm' },
      wiki('%27Tain%27t_What_You_Do_(It%27s_the_Way_That_You_Do_It)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 836 ─────────────────────────────
  {
    id: 'deep-night',
    rank: 836,
    title: 'Deep Night',
    year: 1929,
    music: ['Charles E. Henderson'],
    lyrics: ['Rudy Vallee'],
    origin: 'Popular song published in 1929 by Ager, Yellen and Bornstein.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/deepnight.htm',
    firstRecording: {
      performer: 'Rudy Vallee and His Connecticut Yankees',
      recorded: '1929',
      certainty: 'earliest-known',
      note: 'Wikipedia says Vallee recorded it in 1929, on the B-side of “Weary River”, his first RCA Victor session. Month and day not found. Ruth Etting also had a popular 1929 record.',
    },
    facts: [
      'It is in a minor key.',
      'Leon Theremin made an instrumental theremin recording of it in 1930.',
      'Frank Sinatra sang it with Harry James in 1951 (Columbia).',
      'It was used in the films Bonnie and Clyde and My Own Private Idaho.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/deepnight.htm' },
      wiki('Deep_Night'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 837 ─────────────────────────────
  {
    id: 'black-and-tan-fantasy',
    rank: 837,
    title: 'Black and Tan Fantasy',
    year: 1927,
    music: ['Duke Ellington', 'Bubber Miley'],
    lyrics: [],
    origin: 'Ellington and trumpeter Bubber Miley, first titled “Hosanna”; filmed in the 1929 RKO short Black and Tan.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/blackandtanfantasy.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Cotton Club Orchestra (issued as the Washingtonians)',
      recorded: '1927-04-07',
      certainty: 'earliest-known',
      note: 'Wikipedia’s Ellington discography for the tune lists April 7, 1927 (Brunswick matrix E-22299) as the earliest session, then Victor on October 26 and Okeh on November 3, 1927. Whether Miley plays on the April date is disputed.',
    },
    facts: [
      'It opens with a twelve-bar blues introduction and closes with a quote from the funeral march of Chopin’s second piano sonata.',
      'The Victor take of October 26, 1927, with Miley’s growl trumpet and Tricky Sam Nanton’s plunger trombone, is the classic version and entered the Grammy Hall of Fame in 1981.',
      'Gunther Schuller credits Miley with the main creative push behind it.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/blackandtanfantasy.htm' },
      wiki('Black_and_Tan_Fantasy'),
      { label: 'UCSB DAHR: Victor matrix BVE-40155', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800014386' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 838 ─────────────────────────────
  {
    id: 'marie',
    rank: 838,
    title: 'Marie',
    year: 1928,
    music: ['Irving Berlin'],
    lyrics: ['Irving Berlin'],
    origin: 'Waltz written by Irving Berlin in 1928, theme of the Samuel Goldwyn film The Awakening.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/marie.htm',
    firstRecording: {
      performer: 'The Troubadours (Nathaniel Shilkret, vocal Lewis James)',
      recorded: '1928-10-18',
      certainty: 'earliest-known',
      note: 'Sweep: Victor matrix BVE-47766, New York, October 18, 1928, issued on Victor 21746 (UCSB DAHR, seen in search results). Glen Wick’s Brunswick E28486 followed on October 20, 1928. Berlin wrote it as the theme of the film The Awakening (1928); Rudy Vallée’s version dates from 1929.',
    },
    facts: [
      'Berlin first wrote it as a waltz; Tommy Dorsey’s 1937 swing treatment is the version jazz listeners know.',
      'Bunny Berigan’s full-chorus trumpet solo on Dorsey’s Victor record is one of the best-known of his career.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/marie.htm' },
      { label: 'Bunny Berigan blog: “Marie” (1937) with Tommy Dorsey', url: 'https://bunnyberiganmrtrumpet.com/2018/07/27/marie-1937-with-tommy-dorsey-evolution-of-a-masterpiece/' },
      { label: 'UCSB DAHR: Victor matrix BVE-47766', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800021610' },
      { label: 'UCSB DAHR: Brunswick matrix E28486', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000227720' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 839 ─────────────────────────────
  {
    id: 'summer-night',
    rank: 839,
    title: 'Summer Night',
    year: 1936,
    music: ['Harry Warren'],
    lyrics: ['Al Dubin'],
    origin: 'Film Sing Me a Love Song (1936), sung by James Melton.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/summernight.htm',
    firstRecording: {
      performer: 'James Melton',
      recorded: '1936-12',
      certainty: 'earliest-known',
      note: 'Only a library catalogue entry (NYPL, a 78 rpm disc from the WNEW collection) dates a recording to December 1936; read as a search snippet, not checked on the page, and it may not be the first.',
    },
    facts: [
      'In the film it plays as dance music at a lunch-room party and Melton sings it with an unseen chorus.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/summernight.htm' },
      { label: 'IMDb: Sing Me a Love Song soundtrack', url: 'https://imdb.com/title/tt0028254/soundtrack/' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 840 ─────────────────────────────
  {
    id: 'cottage-for-sale',
    rank: 840,
    title: 'Cottage for Sale',
    year: 1930,
    music: ['Willard Robison'],
    lyrics: ['Larry Conley'],
    origin: 'Popular song published in 1929 as “A Cottage for Sale”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/cottageforsale.htm',
    firstRecording: {
      performer: 'The Revelers',
      recorded: '1930-01-30',
      certainty: 'earliest-known',
      note: 'DAHR (via search snippet) dates The Revelers’ Victor session to January 30, 1930. Wikipedia says the first releases were by The Revelers (January 1930) and Bernie Cummins (March 1930), but does not call either one the first recording.',
    },
    facts: [
      'The song has been recorded over a hundred times.',
      'Its image of an empty cottage stands for a love affair that has ended.',
      'Billy Eckstine’s 1945 record reached No. 8 on the pop chart.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/cottageforsale.htm' },
      wiki('A_Cottage_for_Sale'),
      { label: 'UCSB DAHR: Willard Robison, Columbia matrix W150113', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000039659' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },
];
