// Swingster catalog, tunes #201–#210 of https://www.jazzstandards.com/compositions/index.htm
//
// How this data was put together:
// - Song background ("facts") is paraphrased from each tune's JazzStandards.com page (plus Wikipedia and
//   CJS where noted).
// - Recording dates are ORIGINAL session dates, never reissue dates. CJS has a page only for “Blues in the
//   Night” in this batch, so the dates come mostly from Wikipedia song articles and from UCSB DAHR
//   (Discography of American Historical Recordings) matrix pages seen in search results.
// - Spotify access is banned for this account, so no track has been matched yet and every song's
//   recordings list is empty. The researched candidate versions, with session dates, sources, likely
//   Spotify albums and expected track lengths, are listed under "Pending Spotify match" in
//   research/first-recordings-201-210.md.

import type { Song } from '../catalog.ts';
import { cjs, wiki } from './helpers.ts';

const JSC = (slug: string) => ({ label: 'JazzStandards.com', url: `https://www.jazzstandards.com/compositions-2/${slug}.htm` });
const dahr = (label: string, id: string) => ({ label: `UCSB DAHR: ${label}`, url: `https://adp.library.ucsb.edu/index.php/matrix/refer/${id}` });

export const songs: Song[] = [
  // ───────────────────────────── 201. Love Walked In ─────────────────────────────
  {
    id: 'love-walked-in',
    rank: 201,
    title: 'Love Walked In',
    year: 1937,
    music: ['George Gershwin'],
    lyrics: ['Ira Gershwin'],
    origin: 'Film musical The Goldwyn Follies (1938), sung by Kenny Baker; the tune dates from about 1930, the lyric from 1937.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/lovewalkedin.htm',
    firstRecording: {
      performer: 'Gene Kardos and His Orchestra (Pat Henry, vocal)',
      recorded: '1938-01-13',
      certainty: 'earliest-known',
      note: 'Melotone 8-03-05, the earliest dated session in Wikipedia’s list of recorded versions (Jimmy Dorsey, Sammy Kaye, Kenny Baker and Louis Armstrong followed in March–May 1938). A search-result summary of a SecondHandSongs listing gave Jan Garber (Russ Brown, vocal) on January 11, 1938, but that site is behind a bot check and could not be read, so Kardos is kept. No source calls either the first recording.',
    },
    facts: [
      'Kenny Baker, a Jack Benny radio regular, sang it in The Goldwyn Follies; Ira Gershwin said George picked it from his notebook of reserve tunes because it suited Baker’s voice, and the script had no particular spot for it.',
      'It was a big hit in 1938: Sammy Kaye’s version spent 16 weeks on the Billboard chart, three of them at No. 1, and Jimmy Dorsey and Jan Garber both reached No. 7.',
      'Vernon Duke claimed to have notated the verse; Edward Jablonski doubts it, noting that Oscar Levant and Ira both remembered how George played it.',
      'The Flamingos took it back into the charts in 1959, and Dinah Washington’s version also became a hit.',
      'Dave Brubeck liked the tune: he recorded it with his octet in 1950 and played it with Paul Desmond at College of the Pacific in 1952.',
    ],
    sources: [
      JSC('lovewalkedin'),
      wiki('Love_Walked_In'),
      dahr('Decca matrix 63812 (Louis Armstrong)', '2000291925'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 202. Makin’ Whoopee ─────────────────────────────
  {
    id: 'makin-whoopee',
    rank: 202,
    title: 'Makin’ Whoopee',
    year: 1928,
    music: ['Walter Donaldson'],
    lyrics: ['Gus Kahn'],
    origin: 'Ziegfeld’s Broadway musical Whoopee! (1928), introduced by Eddie Cantor.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/makinwhoopee.htm',
    firstRecording: {
      performer: 'George Olsen and His Music (Fran Frey, vocal)',
      recorded: '1928-12-11',
      certainty: 'earliest-known',
      note: 'Victor 21816 (matrix BVE-49250), dated December 11, 1928 in DAHR, a week before Eddie Cantor’s own Victor session (December 18, 1928) and eleven days before Paul Whiteman’s with Bing Crosby. Olsen’s orchestra was the show’s featured band. Taken from a DAHR search snippet; no source calls it the first recording.',
    },
    facts: [
      'Donaldson and Kahn wrote it for Whoopee!, where Eddie Cantor introduced it; the show ran 379 performances before Ziegfeld ran out of money, and the 1930 film made Cantor a movie star.',
      'The lyric follows a marriage from wedding bells to babies to infidelity, and shifts the meaning of “whoopee” along the way; Philip Furia calls the cynicism “winking”.',
      'It charted three times in 1929, for Eddie Cantor (No. 2), Paul Whiteman with Bing Crosby (No. 8) and Ben Bernie (No. 16).',
      'In 1981 the song’s publishers sued over Yoko Ono’s “I’m Your Angel”, claiming it was largely copied from this tune.',
      'Michelle Pfeiffer’s slow, sultry version in The Fabulous Baker Boys (1989) gave it a new life; the original words and music entered the US public domain in 2024.',
    ],
    sources: [
      JSC('makinwhoopee'),
      wiki('Makin%27_Whoopee'),
      dahr('Victor matrix BVE-49250 (George Olsen)', '800023031'),
      dahr('Victor matrix BVE-49001 (Eddie Cantor)', '800022787'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 203. Rosetta ─────────────────────────────
  {
    id: 'rosetta',
    rank: 203,
    title: 'Rosetta',
    year: 1933,
    music: ['Earl Hines'],
    lyrics: ['Henri Woode'],
    origin: 'Written by Chicago bandleader and pianist Earl “Fatha” Hines, with a lyric by his band’s arranger Henri Woode; first recorded by the Hines orchestra.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/rosetta.htm',
    firstRecording: {
      performer: 'Earl Hines and His Orchestra',
      recorded: '1933-02-13',
      certainty: 'earliest-known',
      note: 'JazzStandards.com says Hines first recorded “Rosetta” with his orchestra on February 13, 1933 (and again in September 1934). That is the composer’s own first record; no source says no one else recorded it earlier, so it is marked earliest-known. The 1934 remake is dated September 12 in a DAHR Decca entry and September 24 on JazzStandards.com.',
    },
    facts: [
      'Earl Hines recorded his own tune with his orchestra in February 1933 and again in 1934; the lyric was added by band arranger Henri Woode.',
      'Bob Wills first recorded it in 1938, and the Western-swing leader named his daughter Rosetta, born in 1940, after it.',
      'Henry “Red” Allen made it a favourite from 1937 on; his performance on the 1957 CBS television special The Sound of Jazz, with Coleman Hawkins, Pee Wee Russell and Rex Stewart, is the best-known late version.',
      'Some have guessed that Charlie Parker’s “Yardbird Suite” grew out of “Rosetta”s chords; Brian Priestley rejects the idea, pointing to the notes the melody would then have to contain.',
      'The tune is popular with guitarists, including Django Reinhardt, Herb Ellis, Joe Pass and Charlie Byrd, and it was heard in the 1976 Broadway revue Bubbling Brown Sugar.',
    ],
    sources: [
      JSC('rosetta'),
      dahr('Decca matrix C 9465, Rosetta (Earl Hines, Sept. 1934)', '2000280816'),
      dahr('Victor matrix BS-040480 (Earl Hines, Oct. 1939)', '200038923'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 204. Royal Garden Blues ─────────────────────────────
  {
    id: 'royal-garden-blues',
    rank: 204,
    title: 'Royal Garden Blues',
    year: 1919,
    music: ['Clarence Williams', 'Spencer Williams'],
    lyrics: ['Clarence Williams', 'Spencer Williams'],
    origin: 'Published 1919 by the two (unrelated) New Orleans songwriters; named for Chicago’s Royal Garden dance hall, where King Oliver’s band played.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/royalgardenblues.htm',
    firstRecording: {
      performer: 'George Morrison Jazz Orchestra',
      recorded: '1920',
      certainty: 'documented',
      note: 'JazzStandards.com: first recorded in 1920 by this Denver band. A KUVO “Stories of Standards” page, seen in search results, gives April 2, 1920 and says the three takes were never issued; the exact day was not confirmed, so only the year is given. The first issued versions are Mary Stafford (Columbia, January 1921) and Mamie Smith’s Jazz Hounds (OKeh, January 1921).',
    },
    facts: [
      'It was written in 1919 but only caught on in 1921, when the Original Dixieland Jazz Band (with Al Bernard singing) reached No. 3 and Mamie Smith’s Jazz Hounds reached No. 13.',
      'Jasen and Jones call it perhaps the first popular song built on a riff: two 24-bar strains joined by a four-bar link that lets the tempo shift.',
      'Clarence Williams was a publisher first and a songwriter second; his name often appears beside a better writer’s, and it has been speculated that Spencer was the real composer.',
      'Bix Beiderbecke’s 1927 version is one of the best of the early jazz readings, and Benny Goodman’s 1940 sextet record, with Charlie Christian on electric guitar, became a Swing Era landmark.',
      'Strayhorn’s medium-tempo swing arrangement was recorded by Duke Ellington in the 1940s, and Jon Hendricks wrote a new lyric about the Chicago blues scene for the 1982 album Love.',
    ],
    sources: [
      JSC('royalgardenblues'),
      wiki('Royal_Garden_Blues'),
      dahr('Victor matrix B-25413 (Original Dixieland Jazz Band)', '700010665'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 205. Baby Won’t You Please Come Home ─────────────────────────────
  {
    id: 'baby-wont-you-please-come-home',
    rank: 205,
    title: 'Baby Won’t You Please Come Home',
    year: 1919,
    music: ['Charles Warfield', 'Clarence Williams'],
    lyrics: ['Charles Warfield', 'Clarence Williams'],
    origin: 'Blues published in 1919 by Charles Warfield and Clarence Williams; first recorded by Williams’s wife, singer Eva Taylor.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/babywontyoupleasecomehome.htm',
    firstRecording: {
      performer: 'Eva Taylor (Clarence Williams, piano)',
      recorded: '1922-11-25',
      certainty: 'earliest-known',
      note: 'OKeh 4740 (matrix S-71057), dated November 25, 1922 in DAHR (seen as a search snippet). JazzStandards.com and Wikipedia both say Taylor recorded the song in 1922, before Bessie Smith’s hit of 1923; none calls it the first recording, so it is marked earliest-known.',
    },
    facts: [
      'Authorship is disputed: Chicago pianist Charles Warfield said he wrote it and was shortchanged, and Clarence Williams, a publisher known for taking co-writer credit, shared the credit.',
      'Bessie Smith’s 1923 record was the first big hit, charting for four weeks and peaking at No. 6; Clarence Williams’s Blue Five (1928) and the Mills Brothers (1932) charted later.',
      'Singers keep rewriting the words: Bessie Smith closes asking for money, George Thomas with McKinney’s Cotton Pickers turned it into a man’s plea in 1930, and Cab Calloway adapted it in 1935.',
      'Williams published the sheet music in 1923 with a picture of his wife Eva Taylor, who had recorded it the year before, on the cover.',
      'Young Chicago musicians (Muggsy Spanier, Eddie Condon, Frank Teschemacher) recorded it in 1928, and Wild Bill Davison’s 1943 Commodore session with Condon and Edmond Hall is a Dixieland favourite.',
    ],
    sources: [
      JSC('babywontyoupleasecomehome'),
      wiki('Baby_Won%27t_You_Please_Come_Home'),
      dahr('OKeh matrix S-71057 (Eva Taylor)', '2000203199'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 206. Love Me or Leave Me ─────────────────────────────
  {
    id: 'love-me-or-leave-me',
    rank: 206,
    title: 'Love Me or Leave Me',
    year: 1928,
    music: ['Walter Donaldson'],
    lyrics: ['Gus Kahn'],
    origin: 'Ziegfeld’s Broadway musical Whoopee! (opened December 1928); introduced by Ruth Etting, who made it her signature song.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/lovemeorleaveme.htm',
    firstRecording: {
      performer: 'Ruth Etting',
      recorded: '1928-12-17',
      certainty: 'earliest-known',
      note: 'Columbia 1680-D, which Wikipedia calls the original version and dates to December 17, 1928, days after the show opened. The page does not say that no one recorded it earlier, so it is marked earliest-known.',
    },
    facts: [
      'Ruth Etting stopped the show with it in Whoopee!; her record reached No. 2 in 1929, and in 2005 it was added to the Grammy Hall of Fame.',
      'Benny Goodman’s band charted with it twice: in 1934, and again in 1936 in a new version that reached No. 4.',
      'The 1955 film Love Me or Leave Me, in which Doris Day played Etting, revived the song, and Day’s record was a hit.',
      'Nina Simone’s version on her debut album Little Girl Blue (released 1958–59) is the one most associated with the song, with a keyboard solo in the style of Bach.',
      'Max Morath notes the melody’s abrupt jump from a minor key to its relative major, and its blunt lyric about preferring loneliness to second best.',
    ],
    sources: [
      JSC('lovemeorleaveme'),
      wiki('Love_Me_or_Leave_Me_(Donaldson_and_Kahn_song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 207. Blues in the Night ─────────────────────────────
  {
    id: 'blues-in-the-night',
    rank: 207,
    title: 'Blues in the Night',
    year: 1941,
    music: ['Harold Arlen'],
    lyrics: ['Johnny Mercer'],
    origin: 'Warner Bros. film Blues in the Night (originally titled Hot Nocturne; released November 15, 1941); sung in the film by William Gillespie.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/bluesinthenight.htm',
    firstRecording: {
      performer: 'Artie Shaw and His Orchestra (Oran “Hot Lips” Page, vocal and trumpet)',
      recorded: '1941-09-02',
      certainty: 'documented',
      note: 'Wikipedia says Shaw recorded the first version on September 2, 1941 for RCA Victor (Victor 27609); CJS dates the same session 1941.09.02. Woody Herman and Cab Calloway followed on September 10.',
    },
    facts: [
      'The film began as Hot Nocturne; the script called for a jazz band in jail and a man in the next cell singing the blues, and Arlen set out to write a blues that sounded authentic.',
      'Arlen did a little research, found that a blues has three 12-bar stanzas, and then the tune poured out; Mercer’s forgotten scrap of lyric beginning “My momma done tol’ me” became the first twelve bars.',
      'When they finished it they played it that night for Margaret Whiting’s guests, including Judy Garland, Mickey Rooney and Mel Tormé, who made them play it seven times.',
      'It was nominated for the Best Song Oscar, but lost to “The Last Time I Saw Paris”.',
      'Six versions charted within four months; Woody Herman’s was No. 1 on the charts, and Daffy Duck sang it in the 1942 cartoon My Favorite Duck.',
    ],
    sources: [
      JSC('bluesinthenight'),
      cjs('blues-in-the-night'),
      wiki('Blues_in_the_Night'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 208. Where or When ─────────────────────────────
  {
    id: 'where-or-when',
    rank: 208,
    title: 'Where or When',
    year: 1937,
    music: ['Richard Rodgers'],
    lyrics: ['Lorenz Hart'],
    origin: 'Rodgers and Hart’s Broadway musical Babes in Arms (1937); introduced by Mitzi Green and Ray Heatherton.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/whereorwhen.htm',
    firstRecording: {
      performer: 'Henry King and His Orchestra',
      recorded: '1937-06-14',
      certainty: 'earliest-known',
      note: 'Decca matrix 62252, dated June 14, 1937 in DAHR (seen as a search snippet). Hal Kemp’s hit version for Victor was also made in 1937, but its session date was not found, so it may be earlier. No source names a first recording.',
    },
    facts: [
      'Babes in Arms ran 289 performances and also gave us “My Funny Valentine”, “The Lady Is a Tramp” and “Johnny One-Note”.',
      'Hal Kemp’s record with Skinnay Ennis spent 16 weeks on the chart in 1937 and reached No. 1 for a week; Johnny One-Note was on its flip side.',
      'The 1939 film with Mickey Rooney and Judy Garland dropped most of the score; this song survived, in a rehearsal scene.',
      'Hart’s lyric is about déjà vu, and Rodgers recalled letters from psychology professors who used the song to illustrate the phenomenon.',
      'Alec Wilder finds the closing climb of an octave and a fourth dramatic, though he found the many repeated notes monotonous.',
    ],
    sources: [
      JSC('whereorwhen'),
      wiki('Where_or_When'),
      dahr('Decca matrix 62252 (Henry King)', '2000290365'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 209. In the Still of the Night ─────────────────────────────
  {
    id: 'in-the-still-of-the-night',
    rank: 209,
    title: 'In the Still of the Night',
    year: 1937,
    music: ['Cole Porter'],
    lyrics: ['Cole Porter'],
    origin: 'MGM film Rosalie (1937), introduced by Nelson Eddy; Porter wrote a new score for the film and none of the 1928 stage show’s songs were used.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/inthestillofthenight.htm',
    firstRecording: {
      performer: 'Tommy Dorsey and His Orchestra (Jack Leonard, vocal)',
      recorded: '1937-09-08',
      certainty: 'earliest-known',
      note: 'Victor 25663 (matrix BS-013354), dated September 8, 1937 in DAHR, the earliest dated record found; it reached No. 3 in October 1937. Nelson Eddy’s film performance introduced the song; Leo Reisman’s Victor record also charted in 1937, but its session date was not read. No source names a first recording.',
    },
    facts: [
      'Nelson Eddy objected to the song’s unusual 72-measure refrain and asked Porter for a replacement; Porter played it for Louis B. Mayer, who was moved to tears, and it stayed.',
      'Tommy Dorsey’s record reached No. 3 in 1937 and Leo Reisman’s No. 9; Dion and the Belmonts took it to No. 38 in 1960 in a doo-wop version.',
      'Not to be confused with the Five Satins’ doo-wop classic or the Hoagy Carmichael song of the same name.',
      'Della Reese’s first record, in 1953, was this song and sold half a million copies.',
      'Charlie Parker recorded it in 1953 with arrangements by Gil Evans and a vocal group led by Dave Lambert; the Verve set preserves seven takes.',
    ],
    sources: [
      JSC('inthestillofthenight'),
      wiki('In_the_Still_of_the_Night_(Cole_Porter_song)'),
      dahr('Victor matrix BS-013354 (Tommy Dorsey)', '200029019'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 210. I’ll Never Be the Same ─────────────────────────────
  {
    id: 'ill-never-be-the-same',
    rank: 210,
    title: 'I’ll Never Be the Same',
    year: 1932,
    music: ['Matt Malneck', 'Frank Signorelli'],
    lyrics: ['Gus Kahn'],
    origin: 'Began as the instrumental “Little Buttercup” by two members of Paul Whiteman’s orchestra; Gus Kahn added the lyric and Mildred Bailey introduced it in 1932.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/illneverbethesame.htm',
    firstRecording: {
      performer: 'Joe Venuti’s Blue Four (as “Little Buttercup”)',
      recorded: '1931',
      certainty: 'earliest-known',
      note: 'Recorded under the title “Little Buttercup” (OKeh 41506, Venuti with Eddie Lang, Frank Signorelli and Jimmy Dorsey); a Venuti discography on Wikipedia gives June 10, 1931, but a chronology also lists a November 1930 Blue Four session, so only the year is given. The first vocal version, as “I’ll Never Be the Same”, is the Mildred Bailey record with Paul Whiteman of August 10, 1932. No source calls any of these the first recording.',
    },
    facts: [
      'Malneck and Signorelli wrote the instrumental “Little Buttercup” for the Whiteman band; Joe Venuti recorded it before Gus Kahn gave it words.',
      'In 1932 two versions charted: Guy Lombardo (No. 8) and Paul Whiteman with Mildred Bailey (No. 14); Ruth Etting also made it a staple.',
      'Malneck and Signorelli also wrote “Park Avenue Fantasy”, which became “Stairway to the Stars”, and Malneck was the music director on Some Like It Hot.',
      'Kahn’s lyric is heartbreakingly sad, but the Eb major melody, whose phrases start on a relative minor and resolve to the major, holds out some hope.',
      'On Billie Holiday’s 1937 record with Teddy Wilson, Lester Young plays no solo but weaves an obbligato around her vocal.',
    ],
    sources: [
      JSC('illneverbethesame'),
      wiki('I%27ll_Never_Be_the_Same'),
      dahr('OKeh matrix W404942, Little Buttercup (Joe Venuti’s Blue Four)', '2000214036'),
      dahr('Victor matrix BSHQ-73190 (Mildred Bailey, Paul Whiteman)', '800038852'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },
];
