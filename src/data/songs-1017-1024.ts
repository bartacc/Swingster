// Swingster catalog, tunes #1017–#1024: swing-dance tunes added from outside JazzStandards.com's top 1000
// (no jazzStandardsUrl).
//
// How this data was put together:
// - Web research only (December 2026). Credits, first recordings and facts come from Wikipedia song/album
//   articles, jazzdisco.org, the Jazzomat and Radio Swiss Jazz databases, Bandcamp pages, the Colorado Glenn Miller
//   Archive's Tommy Dorsey session lists, and search-result snippets of the UCSB Discography of American Historical
//   Recordings (DAHR; direct fetches answer 405). Many modern-era dates are MusicBrainz first-release dates
//   (crowd-edited), gathered from its web-service search.
//   See research/first-recordings-1017-1024.md for every candidate version and its source.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where a date rests on a snippet or one
//   database only, the firstRecording note says so.
// - Spotify matching is pending: every tune below has `recordings: []` until the matching step runs on the
//   query lines in .matching/extras/1017-1024/queries.txt.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 1017. Castle Rock ─────────────────────────────
  {
    id: 'castle-rock',
    rank: 1017,
    title: 'Castle Rock',
    year: 1951,
    music: ['Al Sears'],
    lyrics: ['Ervin Drake', 'Jimmy Shirl'],
    origin: 'Instrumental by tenor saxophonist Al Sears, recorded in New York in March 1951 under Johnny Hodges\' name for Mercury; lyrics for the vocal versions that followed in summer 1951 are credited to Ervin Drake and Jimmy Shirl.',
    firstRecording: {
      performer: 'Johnny Hodges and His Orchestra',
      recorded: '1951-03-03',
      certainty: 'earliest-known',
      note: 'jazzdisco.org\'s Verve 1951 page lists it as the first title of the 3 March 1951 New York session (Emmett Berry, Lawrence Brown, Hodges, Al Sears, Leroy Lovett, Lloyd Trotman, Sonny Greer), issued on Mercury 8944 (backed with "Jeep\'s Blues", recorded 28 February). A SecondHandSongs search summary also calls the Hodges record the original. The vocal and Sy Oliver versions all date from July 1951 or later; no earlier recording found.',
    },
    facts: [
      'Sears played with Hodges in 1951-52 and cut the tune with him; it became a hit but was issued under Hodges\' name.',
      'Mercury 8944 paired it with "Jeep\'s Blues"; both come from Hodges\' New York sessions of 28 February and 3 March 1951, and the tune later gave its name to the 1955 Norgran LP Castle Rock.',
      'Sears copyrighted the instrumental in March 1951; the lyrics used on the vocal records came from Erv Drake and Jimmy Shirl after a July 1951 deal with publisher George Weiner (SecondHandSongs search summary).',
      'Frank Sinatra with Harry James\' orchestra (Columbia 39527), Sy Oliver (Decca) and the Four Deep Tones (Decca) all recorded it in 1951.',
    ],
    sources: [
      { label: 'Wikipedia: Al Sears', url: 'https://en.wikipedia.org/wiki/Al_Sears' },
      { label: 'Wikipedia: Castle Rock (album)', url: 'https://en.wikipedia.org/wiki/Castle_Rock_(album)' },
      { label: 'jazzdisco.org: Verve Records discography 1951', url: 'https://jazzdisco.org/verve-records/discography-1951' },
      { label: 'SecondHandSongs: Castle Rock (seen through search results)', url: 'https://secondhandsongs.com/work/149391' },
      { label: 'honkingduck.com: Sinatra with Harry James sessions', url: 'https://www.honkingduck.com/discography/artist/frank_sinatra_with_harry_james_and_his_orch' },
      { label: 'DAHR: Decca matrix 81281, Sy Oliver (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000309498' },
    ],
    recordings: [], // TODO pending Spotify match
  },

  // ───────────────────────────── 1018. Sandu ─────────────────────────────
  {
    id: 'sandu',
    rank: 1018,
    title: 'Sandu',
    year: 1955,
    music: ['Clifford Brown'],
    lyrics: [],
    origin: 'Medium-tempo blues in E-flat by trumpeter Clifford Brown, recorded for EmArcy in New York in February 1955 and first issued on the album Study in Brown.',
    firstRecording: {
      performer: 'Clifford Brown and Max Roach',
      recorded: '1955-02-25',
      certainty: 'earliest-known',
      note: 'Jazzomat and the Radio Swiss Jazz database both date the track to 25 February 1955 (New York; Brown, Harold Land, Richie Powell, George Morrow, Max Roach); Wikipedia gives 23-25 February 1955 for the Study in Brown sessions at Capitol Studios, with no per-track dates. No earlier version found.',
    },
    facts: [
      'Study in Brown (EmArcy MG 36037) was recorded 23-25 February 1955; "Sandu" is track 6 at 4:57 and Wikipedia names it with "Lands End" as one of the album\'s tunes that became standards.',
      'Jazzomat\'s transcription page describes the take as hard bop at a medium tempo (about 140 bpm), in E-flat major with a swing feel and blues tonality.',
      'Wes Montgomery recorded it on Movin\' Along (Riverside, 12 October 1960) and Keith Jarrett\'s Standards Trio played it live in Paris on 5 July 1999.',
      'Arturo Sandoval included it on his 1992 Brown tribute I Remember Clifford.',
    ],
    sources: [
      { label: 'Wikipedia: Study in Brown', url: 'https://en.wikipedia.org/wiki/Study_in_Brown' },
      { label: 'Jazzomat: Clifford Brown "Sandu"', url: 'https://jazzomat.hfm-weimar.de/dbformat/synopsis/solo94.html' },
      { label: 'Radio Swiss Jazz music database', url: 'https://www.radioswissjazz.ch/en/music-database/title/82047fd325928101e79420c3cca79229c82' },
      { label: 'Wikipedia: Movin\' Along', url: 'https://en.wikipedia.org/wiki/Movin%27_Along' },
      { label: 'Wikipedia: Whisper Not (Keith Jarrett album)', url: 'https://en.wikipedia.org/wiki/Whisper_Not_(Keith_Jarrett_album)' },
    ],
    recordings: [], // TODO pending Spotify match
  },

  // ───────────────────────────── 1019. Dream a Little Dream of Me ─────────────────────────────
  {
    id: 'dream-a-little-dream-of-me',
    rank: 1019,
    title: 'Dream a Little Dream of Me',
    year: 1930,
    music: ['Fabian Andre', 'Wilbur Schwandt'],
    lyrics: ['Gus Kahn'],
    origin: 'Popular song from 1930-31 (earliest copyright 29 December 1930), first recorded in February 1931 by Ozzie Nelson\'s dance orchestra; it became a standard through many covers, from Louis Armstrong and Ella Fitzgerald in 1950 to the Mamas and the Papas in 1968.',
    firstRecording: {
      performer: 'Ozzie Nelson and His Orchestra',
      recorded: '1931-02-16',
      certainty: 'documented',
      note: 'Wikipedia calls it the first recording; DAHR (via search results) has Brunswick matrix E36082 recorded in New York on 16 February 1931 with Nelson as vocalist, issued as Brunswick 6060. Wayne King\'s Victor version (BVE-67508, Victor 22643) followed on 18 February 1931.',
    },
    facts: [
      'Wikipedia gives 1930 as the year of the song: the earliest copyright is dated 29 December 1930 and a manuscript in the hand of Milton Adolphus is dated 6 January 1930; he reportedly sold the song for $12.50 and got no credit.',
      'Wayne King and His Orchestra (vocal Ernie Birchill) recorded it two days after Nelson, on 18 February 1931 for Victor.',
      'Several versions appeared in summer 1950, among them Louis Armstrong and Ella Fitzgerald with Sy Oliver (Decca, 25 August 1950), Jack Owens, Georgia Gibbs and Frankie Laine.',
      'Cass Elliot with the Mamas and the Papas took it to number 12 on the Billboard Hot 100 in 1968.',
      'Wikipedia counts more than 400 versions; the song entered the public domain in the US on 1 January 2026.',
    ],
    sources: [
      { label: 'Wikipedia: Dream a Little Dream of Me', url: 'https://en.wikipedia.org/wiki/Dream_a_Little_Dream_of_Me' },
      { label: 'DAHR: Brunswick matrix E36082 (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000233237' },
      { label: 'DAHR: Victor 22643, Wayne King (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/20200' },
      { label: 'DAHR: recordings made 25 August 1950 (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/date/browse/1950-08-25' },
    ],
    recordings: [], // TODO pending Spotify match
  },

  // ───────────────────────────── 1020. Goody Goody ─────────────────────────────
  {
    id: 'goody-goody',
    rank: 1020,
    title: 'Goody Goody',
    year: 1936,
    music: ['Matty Malneck'],
    lyrics: ['Johnny Mercer'],
    origin: '1936 popular song by Matty Malneck and Johnny Mercer about a woman delighted to see the man who treated her badly get dumped; it was an immediate hit for Benny Goodman with Helen Ward.',
    firstRecording: {
      performer: 'Ted Wallace and His Swing Kings',
      recorded: '1936-01-17',
      certainty: 'documented',
      note: 'Wikipedia names Ted Wallace and His Swing Kings (Bluebird B-6252) as the first recording; DAHR (via search results) gives Victor matrix BS-98655, New York, 17 January 1936. Wallace is a pseudonym of Ed Kirkeby. Benny Goodman\'s Victor 25245 (Chicago, BS-96569) followed a week later on 24 January 1936.',
    },
    facts: [
      'Goodman with Helen Ward recorded it in Chicago on 24 January 1936 (Victor 25245); Bob Crosby\'s Decca 727 followed on 27 February 1936.',
      'Wikipedia notes that "goody goody" meant a scoundrel in 1936, not the playful sense the phrase has since taken on.',
      'Frankie Lymon\'s solo version on Gee (July 1957) reached number 20 in the US and 24 in the UK.',
      'Ella Fitzgerald recorded it on 24 July 1957 for Get Happy!, and Frank Sinatra opened Sinatra and Swingin\' Brass (April 1962) with it.',
    ],
    sources: [
      { label: 'Wikipedia: Goody Goody', url: 'https://en.wikipedia.org/wiki/Goody_Goody' },
      { label: 'DAHR: Victor matrix BS-98655, Swing Kings (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200022783' },
      { label: 'DAHR: Victor matrix BS-96569, Benny Goodman (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200022346' },
      { label: 'DAHR: Decca matrix 60584, Bob Crosby (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000288697' },
    ],
    recordings: [], // TODO pending Spotify match
  },

  // ───────────────────────────── 1021. Minor Swing ─────────────────────────────
  {
    id: 'minor-swing',
    rank: 1021,
    title: 'Minor Swing',
    year: 1937,
    music: ['Django Reinhardt', 'Stéphane Grappelli'],
    lyrics: [],
    origin: 'Gypsy-jazz instrumental by Django Reinhardt and Stéphane Grappelli, recorded in Paris on 25 November 1937 by the Quintette du Hot Club de France; it is among the best-known tunes of the style.',
    firstRecording: {
      performer: 'Quintette du Hot Club de France',
      recorded: '1937-11-25',
      certainty: 'documented',
      note: 'Wikipedia dates the Swing 23 single (producer Charles Delaunay) to 25 November 1937 in Paris with Reinhardt, Grappelli, Joseph Reinhardt, Eugène Vées and Louis Vola; DAHR (via search results) lists it as "Minor\'s swing", Gramophone matrix 0LA1990, on SG-367.',
    },
    facts: [
      'Personnel on the 1937 record: Django Reinhardt (guitar), Stéphane Grappelli (violin), Joseph Reinhardt and Eugène Vées (rhythm guitars), Louis Vola (double bass); length 3:20.',
      'DAHR files it under the title "Minor\'s swing" and couples the Gramophone issue SG-367 with "Viper\'s dream" (matrix 0LA1991).',
      'Wikipedia calls it one of Reinhardt\'s signature compositions; Hot Club of Cowtown, Gary Potter, the Rosenberg Trio and many modern Gypsy-jazz groups have recorded it.',
      'Not the same as the Big John Patton album and tune of the same name.',
    ],
    sources: [
      { label: 'Wikipedia: Minor Swing (composition)', url: 'https://en.wikipedia.org/wiki/Minor_Swing_(composition)' },
      { label: 'DAHR: Gramophone matrix 0LA1990 (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000251157' },
    ],
    recordings: [], // TODO pending Spotify match
  },

  // ───────────────────────────── 1022. Swingin’ on Nothin’ ─────────────────────────────
  {
    id: 'swingin-on-nothin',
    rank: 1022,
    title: 'Swingin’ on Nothin’',
    year: 1941,
    music: ['Sy Oliver', 'William Moore'],
    lyrics: [],
    origin: 'Swing novelty credited to Sy Oliver and William (Billy) Moore Jr., recorded in summer 1941 by Tommy Dorsey (where Oliver was arranger) and by Charlie Barnet.',
    firstRecording: {
      performer: 'Tommy Dorsey and His Orchestra',
      recorded: '1941-07-15',
      certainty: 'earliest-known',
      note: 'The Colorado Glenn Miller Archive\'s Dorsey 1941 session list has BS 066924-1 "Swingin\' on Nothin\'" (William Moore-Sy Oliver; vocal Jo Stafford and Sy Oliver) at the Victor session of 15 July 1941 in New York, issued as Victor 27578 backed with "On the Alamo". Charlie Barnet\'s version (Hollywood, 14 August 1941) is a month later. A pre-July 1941 recording was not found.',
    },
    facts: [
      'Dorsey\'s record has the vocal refrain by Jo Stafford and Sy Oliver; on broadcasts Chuck Peterson sang Oliver\'s part (Colorado archive footnote).',
      'Barnet recorded it in Hollywood on 14 August 1941 with Ford Leary as vocalist (DAHR matrix PBS-061532); it came out on Bluebird B-11281 with "Harlem Speaks" (a 78 listing gives a 5 September 1941 release).',
      'Sy Oliver wrote or arranged much of Dorsey\'s book from 1939, and Dorsey\'s 1941 session list shows several of his arrangements.',
      'Modern swing-dance bands such as the Midnight Serenaders and Jonathan Stout\'s Campus Five have recorded it.',
    ],
    sources: [
      { label: 'Colorado Glenn Miller Archive: Tommy Dorsey 1941 session list (PDF)', url: 'https://www.colorado.edu/amrc/dorsey1941' },
      { label: 'DAHR: Victor matrix BS-066924, Dorsey (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200051611' },
      { label: 'DAHR: Victor matrix PBS-061532, Barnet (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200049208' },
      { label: '45worlds: Bluebird B-11281 (seen through search results)', url: 'https://mail.45worlds.com/78rpm/record/b11281' },
    ],
    recordings: [], // TODO pending Spotify match
  },

  // ───────────────────────────── 1023. Sermonette ─────────────────────────────
  {
    id: 'sermonette',
    rank: 1023,
    title: 'Sermonette',
    year: 1956,
    music: ['Cannonball Adderley'],
    lyrics: [],
    origin: 'Gospel-flavoured hard-bop riff credited to alto saxophonist Julian "Cannonball" Adderley (Wikipedia\'s Quincy Jones album page adds Jon Hendricks; some sources credit his brother Nat), first recorded by Quincy Jones\'s orchestra in New York in September 1956.',
    firstRecording: {
      performer: 'Quincy Jones and His Orchestra',
      recorded: '1956-09-14',
      certainty: 'earliest-known',
      note: 'Wikipedia\'s article on This Is How I Feel About Jazz gives 14 September 1956 for tracks 3-4, including "Sermonette" (5:58), with Art Farmer, Jimmy Cleveland, Herbie Mann, Gene Quill, Lucky Thompson, Jack Nimitz, Milt Jackson, Hank Jones, Charles Mingus and Charlie Persip. Milt Jackson\'s version followed on 5 January 1957; no earlier recording found. Cannonball\'s own quintet version was only recorded at Newport on 5 July 1957.',
    },
    facts: [
      'The Quincy Jones LP was his first as leader (ABC-Paramount, 1957); the track credit there is "Julian Adderley, Jon Hendricks".',
      'Milt Jackson recorded it on 5 January 1957 for Plenty, Plenty Soul (Atlantic, 5:23; Cannonball is listed on other tracks of that album but not this one).',
      'Cannonball\'s quintet with Nat Adderley, Junior Mance, Sam Jones and Jimmy Cobb played it at Newport on 5 July 1957 (released 2002-03 on Fantasy).',
      'Bennie Green and Gene Ammons recorded it for Vee-Jay in New York on 12 November 1958 (The Swingin\'est); Nat Adderley\'s Autobiography (1965) opens with it.',
    ],
    sources: [
      { label: 'Wikipedia: This Is How I Feel About Jazz', url: 'https://en.wikipedia.org/wiki/This_Is_How_I_Feel_About_Jazz' },
      { label: 'Wikipedia: Plenty, Plenty Soul', url: 'https://en.wikipedia.org/wiki/Plenty,_Plenty_Soul' },
      { label: 'Wikipedia: The Swingin\'est', url: 'https://en.wikipedia.org/wiki/The_Swingin%27est' },
      { label: 'All About Jazz: Quintets at Newport review (seen through search results)', url: 'https://www.allaboutjazz.com/quintets-at-newport-julian-cannonball-adderley-fantasy-jazz-review-by-david-rickert' },
    ],
    recordings: [], // TODO pending Spotify match
  },

  // ───────────────────────────── 1024. Puttin’ on the Ritz ─────────────────────────────
  {
    id: 'puttin-on-the-ritz',
    rank: 1024,
    title: 'Puttin’ on the Ritz',
    year: 1929,
    music: ['Irving Berlin'],
    lyrics: ['Irving Berlin'],
    origin: 'Irving Berlin song written in 1927 and published on 2 December 1929; Harry Richman sang it in the 1930 film Puttin\' on the Ritz and his record was the best seller of the year.',
    firstRecording: {
      performer: 'Harry Richman with Earl Burtnett and His Los Angeles Biltmore Hotel Orchestra',
      recorded: '1929-12-11',
      certainty: 'earliest-known',
      note: 'DAHR (via search results) has Brunswick matrix LAE672, Los Angeles, 11 December 1929, issued as Brunswick 4677. A Brunswick "exploitation record" for the song (matrix XE32024) also appeared in DAHR results with no date seen. Leo Reisman (Victor, 20 January 1930), Fred Astaire (Columbia, 26 March 1930) and Paul Estabrook (April 1930) followed. Wikipedia names no first recording.',
    },
    facts: [
      'Wikipedia says Berlin wrote it in May 1927; it was registered as unpublished in 1927 and 1928 and published on 2 December 1929.',
      'The title comes from the slang phrase for dressing fashionably, after the Ritz hotels; Richman introduced it in the 1930 film and his Brunswick disc was the biggest seller in America.',
      'Fred Astaire recorded it on 26 March 1930 (Columbia, backed with "Crazy Feet") and sang a revised version in Blue Skies (1946).',
      'Clark Gable sang it in Idiot\'s Delight (1939) and Gene Wilder and Peter Boyle in Young Frankenstein (1974); Taco\'s 1982 synth-pop version reached number 4 on the Hot 100.',
    ],
    sources: [
      { label: 'Wikipedia: Puttin\' on the Ritz', url: 'https://en.wikipedia.org/wiki/Puttin%27_on_the_Ritz' },
      { label: 'DAHR: Brunswick matrix LAE672, Harry Richman (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000244821' },
      { label: 'DAHR: Victor matrix BVE-58608, Leo Reisman (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800029331' },
    ],
    recordings: [], // TODO pending Spotify match
  },

];
