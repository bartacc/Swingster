// Swingster catalog, tunes #1233–#1240 (#1237 is not in this file; see below): swing-dance tunes added from outside
// JazzStandards.com's top 1000 (no jazzStandardsUrl). Seven early R&B and 1920s dance-band numbers that dancers use for
// Lindy hop, Charleston and blues: the Dominoes' Sixty Minute Man, Rocket 88, Yes Sir, That's My Baby, Five Foot Two,
// Eyes of Blue (Has Anybody Seen My Girl?), Black Bottom, Doctor Jazz and Hindustan.
//
// Missing number: #1237 "Running Wild" is already in the catalog as #482 ("Runnin’ Wild", songs-481-500.ts), so it is
// left out of this file.
//
// How this data was put together:
// - Web research only (December 2026). Credits, first recordings and facts come from DAHR (adp.library.ucsb.edu;
//   its pages refused direct fetching, so every DAHR date is from a search snippet), Wikipedia song and artist
//   articles, originals.be, songswithearlierhistories.com, the jazzdisco.org Firehouse Five Plus Two discography,
//   45worlds (search snippets only), SecondHandSongs (search snippets only; its pages return 403) and MusicBrainz
//   (crowd-edited). See research/first-recordings-1233-1240.md for every candidate and its source.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where only a year or a release year is known,
//   the research note says so. MusicBrainz and SecondHandSongs are crowd-edited; dates resting on either alone are
//   flagged in the note.
// - Rank 1233: the Dominoes' session is 30 December 1950 (Wikipedia and other sources); Federal 12022 came out in
//   March to May 1951. Rank 1234: the earliest issued record of the melody may be Jimmy Liggins's "Cadillac Boogie"
//   (Specialty 521, recorded 1947 per originals.be, issued 1948 per Wikipedia); sources call "Rocket 88" an update of
//   it, but the melodies were not compared note for note. Brenston's own session is 3 or 5 March 1951. Rank 1235:
//   Gene Austin's Victor record (DAHR, search snippet, 24 April 1925) is the earliest DAHR session found; others
//   followed within weeks, and DAHR may hold an earlier one not found. Rank 1236: Lanin's Red Heads with Art Gillham
//   (Columbia matrix W141156, 19 October 1925; DAHR search snippet and Wikipedia) is the earliest record found; some
//   sources credit a 1914 Percy Wenrich song of the same title, which was not checked. Gene Austin's DAHR dates
//   conflict (11 December per the release listing, 30 November per his artist page). Rank 1238: Joe Candullo's Plaza
//   record is dated only "approximately 22 June 1926" in DAHR (search snippet), a week before the Johnny Hamp and Frank
//   Harris sessions, so the month alone is used. Rank 1239: Jelly Roll Morton's Red Hot Peppers session (16 December
//   1926, DAHR) predates King Oliver's own two 1927 sessions (22 April and 15 July 1927), though Oliver wrote the tune.
//   Rank 1240: Joseph C. Smith's Orchestra (Victor 18507, 29 July 1918) is the earliest record found.
// - Spotify matched 2026-12-09: 18 recordings; see the research note's "Spotify matching" section.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 1233. Sixty Minute Man ─────────────────────────────
  {
    id: 'sixty-minute-man',
    rank: 1233,
    title: 'Sixty Minute Man',
    year: 1950,
    music: ['Billy Ward', 'Rose Marks'],
    lyrics: [],
    origin: 'A boastful rhythm and blues number written by Billy Ward and Rose Marks. Billy Ward\'s Dominoes recorded it in New York on 30 December 1950 (Wikipedia and other sources) and Federal issued it as Federal 12022 in the spring of 1951; it spent 14 weeks at number one on the R&B chart. Dancers use it for Lindy hop and blues dancing.',
    firstRecording: {
      performer: 'The Dominoes',
      recorded: '1950-12-30',
      certainty: 'documented',
      note: 'Wikipedia gives 30 December 1950 for the session and May 1951 for the release of Federal 12022 (2:31); a blog and a discography listing give the same session date and say New York (National Studios) and March 1951 for the release. No earlier record of the tune was found.',
    },
    facts: [
      'Wikipedia: the tune was covered in 1951 by Hardrock Gunter with Roberta Lee and by the York Brothers.',
      'Wikipedia: Jerry Lee Lewis recorded it in 1957 and again in 1973; Clarence Carter made an album called Sixty Minutes With Clarence Carter (1973).',
    ],
    sources: [
      { label: 'Wikipedia: Sixty Minute Man', url: 'https://en.wikipedia.org/wiki/Sixty_Minute_Man' },
      { label: '45worlds: Federal 12022 (search snippet)', url: 'https://mail.45worlds.com/78rpm/record/12022' },
      { label: 'SecondHandSongs: Sixty Minute Man versions (search snippet)', url: 'https://secondhandsongs.com/work/61984/versions' },
    ],
    recordings: [
      {
        id: 'sixty-minute-man--the-dominoes-1950',
        spotifyId: '6O2ptWddF1zImt8CMwsdiF',
        performer: 'The Dominoes',
        personnel: 'Billy Ward’s vocal group',
        recorded: '1950-12-30',
        originalRelease: 'Federal 12022 (78), March to May 1951 (Wikipedia says May 1951; one listing says March)',
        genre: 'Rhythm and blues',
        style: 'Rhythm and blues vocal group',
        danceable: true,
        isFirstRecording: true,
        note: 'From Sixty Minute Man; 2:33.',
        sources: ['https://en.wikipedia.org/wiki/Sixty_Minute_Man'],
      },
      {
        id: 'sixty-minute-man--hardrock-gunter-and-roberta-lee-1951',
        spotifyId: '7sq1JsmPyhBeDLNxVWgLoY',
        performer: 'Hardrock Gunter and Roberta Lee',
        recorded: '1951',
        dateIsRelease: true,
        originalRelease: 'Single, 1951; label not found',
        genre: 'Other',
        style: 'Country and rockabilly duet',
        danceable: true,
        note: 'No session date found; original release 1951. From At the Jamboree Saturday Night; 2:17.',
        sources: ['https://en.wikipedia.org/wiki/Sixty_Minute_Man'],
      },
      {
        id: 'sixty-minute-man--jerry-lee-lewis-1957',
        spotifyId: '6z8oKbd6WgHw71VczOhII0',
        performer: 'Jerry Lee Lewis',
        recorded: '1957',
        originalRelease: 'Sun session; issue not found',
        genre: 'Other',
        style: 'Rock and roll',
        danceable: true,
        note: 'From The Complete Jerry Lee Lewis On Sun; 1:49.',
        sources: ['https://en.wikipedia.org/wiki/Sixty_Minute_Man'],
      },
      {
        id: 'sixty-minute-man--the-persuasions-1977',
        spotifyId: '2V72lNLaGQbaR3MDUcn418',
        performer: 'The Persuasions',
        recorded: '1977',
        dateIsRelease: true,
        originalRelease: 'Chirpin’, 1977',
        genre: 'Other',
        style: 'A cappella soul',
        danceable: false,
        note: 'No session date found; original release 1977. From Chirpin’; 2:00.',
        sources: ['https://en.wikipedia.org/wiki/Sixty_Minute_Man'],
      },
    ],
  },
  // ───────────────────────────── 1234. Rocket 88 ─────────────────────────────
  {
    id: 'rocket-88',
    rank: 1234,
    title: 'Rocket 88',
    year: 1951,
    music: ['Jackie Brenston'],
    lyrics: [],
    origin: 'Jackie Brenston\'s car song about the Oldsmobile Rocket 88, cut in Sam Phillips\'s Memphis studio on 3 or 5 March 1951 by Ike Turner\'s Kings of Rhythm, credited as Jackie Brenston and His Delta Cats (Chess 1458; Wikipedia). Brenston said he modeled it on Jimmy Liggins\'s "Cadillac Boogie", recorded in 1947 and issued on Specialty 521 in 1948, which is treated here as the earliest record of the tune. Bill Haley and the Saddlemen covered it later in 1951. Dancers use it for Lindy hop and jump blues.',
    firstRecording: {
      performer: 'Jimmy Liggins and His Drops of Joy',
      recorded: '1947',
      certainty: 'earliest-known',
      note: 'As "Cadillac Boogie" (Specialty 521, coupled with "Tear Drop Blues"; originals.be gives 1947, Wikipedia lists it as 1948; follow-up research 2026-12-09: the San Diego Reader and Ace Records also give 1947 as the session year, and a Spontaneous Lunacy listing gives the release as January 1948). originals.be and songswithearlierhistories.com say Brenston modeled "Rocket 88" on it; Wikipedia calls it a direct forerunner. The melodies were not compared note for note and no exact session date was found. Under the title "Rocket 88" the first record is Brenston\'s of 3 or 5 March 1951 (Chess 1458, 2:48).',
    },
    facts: [
      'Wikipedia: Brenston\'s record was Chess 1458, coupled with "Come Back Where You Belong"; the band was Ike Turner\'s Kings of Rhythm and the session was 3 or 5 March 1951 at the Memphis Recording Service.',
      'Bill Haley and His Saddlemen covered it on Holiday in June 1951 (Holiday Records article; Wikipedia says July 1951).',
    ],
    sources: [
      { label: 'Wikipedia: Rocket 88', url: 'https://en.wikipedia.org/wiki/Rocket_88' },
      { label: 'originals.be: Cadillac Boogie and its covers', url: 'http://www.originals.be/en/originals/807' },
      { label: 'Wikipedia: Jimmy Liggins', url: 'https://en.wikipedia.org/wiki/Jimmy_Liggins' },
      { label: 'Songs with Earlier Histories: Rocket 88 / Cadillac Boogie', url: 'https://www.songswithearlierhistories.com/?p=5565' },
    ],
    recordings: [
      {
        id: 'rocket-88--jimmy-liggins-and-his-drops-1947',
        spotifyId: '2no8H1vRrtriqbO7DjLdOc',
        performer: 'Jimmy Liggins and His Drops of Joy',
        recorded: '1947',
        originalRelease: 'Specialty 521 (coupled with "Tear Drop Blues"), 1948',
        genre: 'Jump blues',
        style: 'Jump blues',
        danceable: true,
        isFirstRecording: true,
        note: '"Cadillac Boogie", the record Brenston modeled "Rocket 88" on; 1947 per originals.be, 1948 per Wikipedia. From The Specialty Story; 2:38.',
        sources: ['http://www.originals.be/en/originals/807', 'https://en.wikipedia.org/wiki/Jimmy_Liggins'],
      },
      {
        id: 'rocket-88--jackie-brenston-and-his-delta-1951',
        spotifyId: '0FSqDHl7pLDbvXFHeUbLs5',
        performer: 'Jackie Brenston and His Delta Cats',
        personnel: 'Ike Turner’s Kings of Rhythm; Brenston vocal; Raymond Hill tenor sax; Willie Kizart guitar',
        recorded: '1951-03',
        originalRelease: 'Chess 1458 (coupled with "Come Back Where You Belong"), March 1951',
        genre: 'Rhythm and blues',
        style: 'Rhythm and blues',
        danceable: true,
        note: 'Session 3 or 5 March 1951; only the month is given. From The Chess Story 1947-1956; 2:49.',
        sources: ['https://en.wikipedia.org/wiki/Rocket_88'],
      },
    ],
  },
  // ───────────────────────────── 1235. Yes Sir, That's My Baby ─────────────────────────────
  {
    id: 'yes-sir-thats-my-baby',
    rank: 1235,
    title: 'Yes Sir, That\'s My Baby',
    year: 1925,
    music: ['Walter Donaldson'],
    lyrics: ['Gus Kahn'],
    origin: 'A 1925 hit by the songwriters Walter Donaldson and Gus Kahn. Gene Austin with Billy "Uke" Carpenter cut it for Victor on 24 April 1925 (DAHR, search snippet; Victor 19656), the earliest session found; Ace Brigode, Coon-Sanders, Margaret Young and many other bands recorded it the same year. A staple of Charleston and Lindy hop dancing.',
    firstRecording: {
      performer: 'Gene Austin',
      recorded: '1925-04-24',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet): Victor matrix B-32469, 24 April 1925, New York, with Billy "Uke" Carpenter on ukulele, issued as Victor 19656. Other 1925 DAHR sessions found: Gennett 9491 (Andy Razaf, 28 April), Columbia W140569 (Ace Brigode, 30 April and 2 June), Plaza 6001 (5 May). A Greek music database calls the Austin record one of the earliest; no source says first, so DAHR may hold an earlier session not found.',
    },
    facts: [
      'DAHR (search snippet): Ace Brigode and his 14 Virginians recorded it for Columbia on 2 June 1925 (issued as Columbia 398-D); the Coon-Sanders Original Nighthawk Orchestra on 28 July 1925 (Victor 19745).',
      'Count Basie and Oscar Peterson recorded it on 21 February 1978 for the album Yessir, That\'s My Baby (Pablo, 5:35).',
    ],
    sources: [
      { label: 'DAHR: Victor matrix B-32469, Gene Austin (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800006724' },
      { label: 'Wikipedia: Yes Sir, That\'s My Baby (song)', url: 'https://en.wikipedia.org/wiki/Yes_Sir,_That%27s_My_Baby_(song)' },
      { label: 'Wikipedia: Yessir, That\'s My Baby (album)', url: 'https://en.wikipedia.org/wiki/Yessir,_That%27s_My_Baby_(album)' },
    ],
    recordings: [
      {
        id: 'yes-sir-thats-my-baby--ace-brigode-and-his-14-1925',
        spotifyId: '0E6zxnSP5bgBd0tA0GHuQH',
        performer: 'Ace Brigode and His 14 Virginians',
        recorded: '1925-06-02',
        originalRelease: 'Columbia 398-D (78)',
        genre: 'Early jazz',
        style: 'Dance band',
        danceable: true,
        note: 'From Dance Music of 1925; 3:03.',
        sources: ['https://adp.library.ucsb.edu/index.php/matrix/refer/2000030334'],
      },
      {
        id: 'yes-sir-thats-my-baby--coon-sanders-original-nighthawk-orchestra-1925',
        spotifyId: '7fgWHBATJcGNo4Gyx92qR4',
        performer: 'Coon-Sanders Original Nighthawk Orchestra',
        personnel: 'Carleton Coon vocal (Wikipedia)',
        recorded: '1925-07-28',
        originalRelease: 'Victor 19745 (78)',
        genre: 'Early jazz',
        style: 'Dance band',
        danceable: true,
        note: 'From Collection 1921-32; 3:11.',
        sources: ['https://adp.library.ucsb.edu/index.php/matrix/refer/800007468'],
      },
      {
        id: 'yes-sir-thats-my-baby--etta-jones-1960',
        spotifyId: '48BTr8i7jJsYsbi06y8Lbx',
        performer: 'Etta Jones',
        recorded: '1960-06-21',
        originalRelease: 'Don’t Go to Strangers, Prestige, 1960',
        genre: 'Vocal jazz',
        style: 'Vocal jazz',
        danceable: true,
        note: 'From Don’t Go To Strangers; 4:21.',
        sources: ['https://en.wikipedia.org/wiki/Don%27t_Go_to_Strangers'],
      },
      {
        id: 'yes-sir-thats-my-baby--frank-sinatra-1966',
        spotifyId: '0J32j9kzsBjghY5kGxarSc',
        performer: 'Frank Sinatra',
        recorded: '1966',
        dateIsRelease: true,
        originalRelease: 'Strangers in the Night, Reprise, 1966',
        genre: 'Vocal jazz',
        style: 'Pop vocal',
        danceable: true,
        note: 'No session date found; original release 1966. From Strangers In The Night (Expanded Edition); 2:08.',
        sources: ['https://en.wikipedia.org/wiki/Yes_Sir,_That%27s_My_Baby_(song)'],
      },
      {
        id: 'yes-sir-thats-my-baby--count-basie-and-oscar-peterson-1978',
        spotifyId: '71fRgmdvz234sUjHuefBpJ',
        performer: 'Count Basie and Oscar Peterson',
        personnel: 'Basie and Peterson pianos',
        recorded: '1978-02-21',
        originalRelease: 'Yessir, That’s My Baby, Pablo, 1978',
        genre: 'Mainstream jazz',
        style: 'Mainstream jazz',
        danceable: true,
        note: 'From Yessir, That’s My Baby; 5:34.',
        sources: ['https://en.wikipedia.org/wiki/Yessir,_That%27s_My_Baby_(album)'],
      },
    ],
  },
  // ───────────────────────────── 1236. Five Foot Two, Eyes of Blue (Has Anybody Seen My Girl?) ─────────────────────────────
  {
    id: 'five-foot-two-eyes-of-blue',
    rank: 1236,
    title: 'Five Foot Two, Eyes of Blue (Has Anybody Seen My Girl?)',
    year: 1925,
    music: ['Ray Henderson'],
    lyrics: ['Sam M. Lewis', 'Joe Young'],
    origin: 'Ray Henderson\'s 1925 song with words by Sam M. Lewis and Joe Young. Wikipedia and DAHR (search snippet) date the earliest record found, Art Gillham with Lanin\'s Red Heads for Columbia, to 19 October 1925. Art Landry (Victor), the California Ramblers as the Golden Gate Orchestra (Edison) and Gene Austin (Victor 19899) followed within weeks; Austin\'s was the hit. A Charleston-era favorite of dancers.',
    firstRecording: {
      performer: 'Lanin\'s Red Heads with Art Gillham',
      recorded: '1925-10-19',
      certainty: 'earliest-known',
      note: 'Wikipedia gives 19 October 1925 and DAHR (search snippet) lists Columbia matrix W141156 for the same date; the issue number was not read. Gene Austin\'s Victor 19899 session is 11 December 1925 per the DAHR release listing (his artist page says 30 November). Wikipedia notes that some sources credit a 1914 song of the same title by Percy Wenrich and Jack Mahoney; it was not checked.',
    },
    facts: [
      'DAHR (search snippet): the California Ramblers recorded it as the Golden Gate Orchestra for Edison on 24 November 1925 (Edison 51661, vocal by Arthur Hall and John Ryan).',
      'Allan Sherman parodied it as "Eight Foot Two, Solid Blue" on My Son the Nut (1963; Wikipedia).',
    ],
    sources: [
      { label: 'Wikipedia: Five Foot Two, Eyes of Blue', url: 'https://en.wikipedia.org/wiki/Five_Foot_Two,_Eyes_of_Blue' },
      { label: 'DAHR: Columbia matrix W141156, Art Gillham and Lanin\'s Red Heads (search snippet)', url: 'https://adpprod2.library.ucsb.edu/index.php/matrix/refer/2000030920' },
      { label: 'DAHR: Victor matrix BVE-34103, Gene Austin (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800008356' },
    ],
    recordings: [
      {
        id: 'five-foot-two-eyes-of-blue--lanin-s-red-heads-1925',
        spotifyId: '09LdlC9Vdy4PjsQBsJfFms',
        performer: 'Lanin’s Red Heads',
        personnel: 'Art Gillham vocal',
        recorded: '1925-10-19',
        originalRelease: 'Columbia (78); issue number not read',
        genre: 'Early jazz',
        style: 'Dance band',
        danceable: true,
        isFirstRecording: true,
        note: 'From The Red Heads 1925-1927; 3:11.',
        sources: ['https://en.wikipedia.org/wiki/Five_Foot_Two,_Eyes_of_Blue', 'https://adpprod2.library.ucsb.edu/index.php/matrix/refer/2000030920'],
      },
      {
        id: 'five-foot-two-eyes-of-blue--art-landry-and-his-orchestra-1925',
        spotifyId: '0fm9Jf8PbCZzjqRAyXzzqV',
        performer: 'Art Landry and His Orchestra',
        recorded: '1925-11-17',
        originalRelease: 'Victor 19850 (78)',
        genre: 'Early jazz',
        style: 'Dance band',
        danceable: true,
        note: 'From Art Landry and His Orchestra (1920’s Dance Jazz Band) [Recorded 1925 - 1927]; 3:30.',
        sources: ['https://adp.library.ucsb.edu/index.php/matrix/refer/800007893'],
      },
      {
        id: 'five-foot-two-eyes-of-blue--firehouse-five-plus-two-1951',
        spotifyId: '3SxmVHPWcgqj5M054MyTIk',
        performer: 'Firehouse Five Plus Two',
        recorded: '1951',
        dateIsRelease: true,
        originalRelease: 'Good Time Jazz 52 (78), 1951',
        genre: 'Early jazz',
        style: 'Trad jazz revival',
        danceable: true,
        note: 'No session date found; original release 1951. From Firehouse Five Plus Two Story; 2:57.',
        sources: ['https://www.jazzdisco.org/firehouse-five-plus-two/discography/'],
      },
    ],
  },
  // ───────────────────────────── 1238. Black Bottom ─────────────────────────────
  {
    id: 'black-bottom',
    rank: 1238,
    title: 'Black Bottom',
    year: 1926,
    music: ['Ray Henderson'],
    lyrics: ['B. G. DeSylva', 'Lew Brown'],
    origin: 'The dance number from George White\'s Scandals of 1926 (opened 14 June 1926), by Ray Henderson, B. G. DeSylva and Lew Brown, introduced by Ann Pennington and others. Joe Candullo\'s Everglades Orchestra (Plaza, about 22 June 1926, DAHR search snippet) is the earliest record found; Johnny Hamp\'s Kentucky Serenaders (Victor 20101, 28 June 1926) had the hit and helped start the dance craze. Dancers use it for Charleston and early swing.',
    firstRecording: {
      performer: 'Joe Candullo and His Everglades Orchestra',
      recorded: '1926-06',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet): Plaza matrix 6679, dated "approximately 6/22/1926", New York; the issue number was not read, so the month alone is used. Johnny Hamp\'s Kentucky Serenaders recorded Victor matrix BVE-35724 on 28 June 1926 (Victor 20101) and Frank Harris (Irving Kaufman) with Howard Lanin\'s Orchestra Columbia W142354 on 29 June 1926 (Columbia 689-D). Perry Bradford\'s "Original Black Bottom Dance" and Jelly Roll Morton\'s "Black Bottom Stomp" are different tunes.',
    },
    facts: [
      'The tune is from George White\'s Scandals of 1926; castalbums.org credits Ann Pennington, the McCarthy Sisters, Frances Williams and Tom Patricola with introducing it.',
      'DAHR also lists 1926 records by the Astorites (Fred Rich\'s Hotel Astor Orchestra, Columbia 142598) and Harold Stern\'s Hotel Belleclaire Orchestra (Edison 11162); their dates were not read.',
    ],
    sources: [
      { label: 'DAHR: Plaza matrix 6679, Joe Candullo (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000489742' },
      { label: 'DAHR: Victor matrix BVE-35724, Johnny Hamp (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800009964' },
      { label: 'DAHR: Columbia matrix W142354, Frank Harris and Howard Lanin (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000032115' },
      { label: 'castalbums.org: Black Bottom', url: 'https://castalbums.org/songs/Black-Bottom/16202/' },
    ],
    recordings: [
      {
        id: 'black-bottom--johnny-hamp-s-kentucky-serenaders-1926',
        spotifyId: '645fqAGu2cS6QmH1QOg13T',
        performer: 'Johnny Hamp’s Kentucky Serenaders',
        recorded: '1926-06-28',
        originalRelease: 'Victor 20101 (78, coupled with "Lucky Day" by George Olsen), released 13 August 1926 per SecondHandSongs (search snippet)',
        genre: 'Early jazz',
        style: 'Hot dance band',
        danceable: true,
        note: 'From Nipper’s Greatest Hits: The 20’s; 3:10.',
        sources: ['https://adp.library.ucsb.edu/index.php/matrix/refer/800009964'],
      },
    ],
  },
  // ───────────────────────────── 1239. Doctor Jazz ─────────────────────────────
  {
    id: 'doctor-jazz',
    rank: 1239,
    title: 'Doctor Jazz',
    year: 1926,
    music: ['Joe "King" Oliver', 'Walter Melrose'],
    lyrics: [],
    origin: 'Joe "King" Oliver\'s tune (publisher Walter Melrose is also credited), first recorded by Jelly Roll Morton and his Red Hot Peppers at the Webster Hotel in Chicago on 16 December 1926 (DAHR, search snippet; matrix BVE-37257, titled "Doctor Jazz stomp"). Oliver\'s own Dixie Syncopators recorded it in April and July 1927. Dancers use it for Lindy hop and trad jazz.',
    firstRecording: {
      performer: 'Jelly Roll Morton and His Red Hot Peppers',
      recorded: '1926-12-16',
      certainty: 'documented',
      note: 'DAHR (search snippet): Victor matrix BVE-37257, take 3, 16 December 1926, Chicago; a secondary discography lists the issue as Victor 20415 (not confirmed on DAHR). The BnF catalogue gives 3:24. King Oliver\'s Dixie Syncopators recorded it on 22 April 1927 (Brunswick matrix C800-C802, Chicago) and again on 15 July 1927 (Brunswick matrix E6212-E6214, marked "Remake"); the Vocalion 1113 listing for the April session is marked "Not issued" on DAHR.',
    },
    facts: [
      'Louis Armstrong recorded it as "Dr. Jazz" (2:38) for Satchmo Plays King Oliver, Audio Fidelity AFSD 5930, in a session at Radio Recorders, Hollywood, at the end of September and early October 1959; the album came out in 1960.',
      'Wikipedia names Chris Barber, Harry Connick Jr. and the Dutch Swing College Band among later performers; no dates were found for them.',
    ],
    sources: [
      { label: 'DAHR: Victor matrix BVE-37257, Jelly Roll Morton (search snippet)', url: 'https://adpprod2.library.ucsb.edu/index.php/matrix/refer/800011510' },
      { label: 'DAHR: Brunswick matrix C800-C802, King Oliver (search snippet)', url: 'https://adpprod1.library.ucsb.edu/index.php/matrix/refer/2000235465' },
      { label: 'DAHR: Brunswick matrix E6212-E6214, King Oliver (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000224455' },
      { label: 'Wikipedia: Doctor Jazz', url: 'https://en.wikipedia.org/wiki/Doctor_Jazz' },
    ],
    recordings: [
      {
        id: 'doctor-jazz--jelly-roll-morton-and-his-1926',
        spotifyId: '2SthJmNrYNOS7PM9BhFapp',
        performer: 'Jelly Roll Morton and His Red Hot Peppers',
        personnel: 'Webster Hotel; Chicago',
        recorded: '1926-12-16',
        originalRelease: 'Victor 20415 per a secondary discography (not confirmed on DAHR); later Bluebird B-10255 (reissue, 1939)',
        genre: 'Early jazz',
        style: 'New Orleans jazz',
        danceable: true,
        isFirstRecording: true,
        note: 'From Dr Jazz (The Complete Victor Recordings 1926-1927); 3:24.',
        sources: ['https://adpprod2.library.ucsb.edu/index.php/matrix/refer/800011510'],
      },
      {
        id: 'doctor-jazz--king-oliver-and-his-dixie-1927',
        spotifyId: '67pNCkWOVUxsj6VFRVDNEA',
        performer: 'King Oliver and His Dixie Syncopators',
        personnel: 'Remake',
        recorded: '1927-07-15',
        originalRelease: 'Brunswick; issue number not read',
        genre: 'Early jazz',
        style: 'New Orleans jazz',
        danceable: true,
        note: 'The issued July 1927 remake; the April 1927 take was not issued. From Sugar Foot Stomp - Vocalion & Brunswick Recordings, Vol. 1; 3:00.',
        sources: ['https://adp.library.ucsb.edu/index.php/matrix/refer/2000224455'],
      },
    ],
  },
  // ───────────────────────────── 1240. Hindustan ─────────────────────────────
  {
    id: 'hindustan',
    rank: 1240,
    title: 'Hindustan',
    year: 1918,
    music: ['Harold Weeks'],
    lyrics: ['Oliver G. Wallace'],
    origin: 'A 1918 fox-trot with music by Harold Weeks and words by Oliver G. Wallace. Joseph C. Smith\'s Orchestra recorded it for Victor on 29 July 1918 (DAHR, search snippet; Victor 18507), and Columbia, Edison and OKeh versions followed that year. It became a standard of traditional jazz and was recorded by swing bands such as Alvino Rey and Artie Shaw. Dancers use it for Charleston and early swing.',
    firstRecording: {
      performer: 'Joseph C. Smith\'s Orchestra',
      recorded: '1918-07-29',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet): Victor matrix B-22080, 29 July 1918, New York, take 2 issued as Victor 18507 (coupled with "\'N\' Everything"); SecondHandSongs (search snippet, crowd-edited) gives the same date. The Jockers Brothers recorded it for Columbia on 20 August 1918 and Henry Burr and Albert Campbell on 21 August 1918 (Columbia A2661).',
    },
    facts: [
      'DAHR (search snippet): Artie Shaw\'s orchestra recorded it on 20 January 1942 (Victor 27798, Fredda Gibson vocal); Alvino Rey recorded it for Bluebird on 14 April 1941.',
      'SecondHandSongs (search snippet) lists later revival versions by Jack Delaney (1954), Billy Maxted (1955) and the Preservation Hall Jazz Band (1983), not checked against albums.',
    ],
    sources: [
      { label: 'DAHR: Victor matrix B-22080, Joseph C. Smith\'s Orchestra (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/700007204' },
      { label: 'DAHR: Columbia matrix 78015, Henry Burr and Albert Campbell (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000025796' },
      { label: 'SecondHandSongs: Hindustan versions (search snippet)', url: 'https://secondhandsongs.com/performance/234507/versions' },
    ],
    recordings: [
      {
        id: 'hindustan--artie-shaw-and-his-orchestra-1942',
        spotifyId: '7nCUJkdMe8IxHafcsdyBjZ',
        performer: 'Artie Shaw and His Orchestra',
        personnel: 'Fredda Gibson vocal',
        recorded: '1942-01-20',
        originalRelease: 'Victor 27798 (78, coupled with "Somebody Nobody Loves"), released 20 February 1942',
        genre: 'Swing',
        style: 'Swing band',
        danceable: true,
        note: 'From Big Band- The World’s Greatest Jazz Collection, Vol. 82; 3:19.',
        sources: ['https://adp.library.ucsb.edu/index.php/objects/refer/25824'],
      },
    ],
  },
];
