// Swingster catalog, tunes #1114–#1121: swing-dance tunes added from outside JazzStandards.com's top 1000
// (no jazzStandardsUrl). R&B and blues hits of 1952-54 (Willie Mabon, the "5" Royales, Big Mama Thornton, B.B. King,
// Guitar Slim, Ruth Brown, Johnny Ace) that dancers use for Lindy hop, blues and slow dancing.
//
// How this data was put together:
// - Web research only (December 2026). Credits, first recordings and facts come from Wikipedia song, album and artist
//   articles, DAHR, 45worlds and search-result snippets of MusicFactsDB and SecondHandSongs (which refused direct
//   fetching). See research/first-recordings-1114-1121.md for every candidate and its source.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where only a year or a release year is known,
//   the research note says so.
// - Rank 1115 is the "5" Royales' 1952 song, not Marvin Gaye's 1964 Baby Don't You Do It. Rank 1116 Hound Dog is the
//   Leiber and Stoller song (Thornton first; Elvis 1956 is the famous cover).
// - Spotify matching is pending: every tune still has `recordings: []`.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 1114. I Don't Know ─────────────────────────────
  {
    id: 'i-dont-know',
    rank: 1114,
    title: 'I Don\'t Know',
    year: 1952,
    music: ['Willie Mabon'],
    lyrics: [],
    origin: 'Chicago R&B hit by the singer and pianist Willie Mabon, recorded with his combo at Universal Recording in October 1952 and issued first on Parrot, then on Chess after Chess took over the Parrot masters. It reached number one on the R&B chart in December 1952; the shuffle groove is a fixture of blues and Lindy hop dance floors.',
    firstRecording: {
      performer: 'Willie Mabon',
      recorded: '1952-10',
      certainty: 'documented',
      note: 'Wikipedia dates the session to October 1952 at Universal Recording Corporation, Chicago (Willie Mabon and His Combo); Parrot issued it in November 1952 with Worry Blues on the B-side. No exact session day was found and no earlier version is known.',
    },
    facts: [
      'Wikipedia: Mabon is credited as the writer, but the historian Gerard Herzhaft says the song was inspired by Cripple Clarence Lofton.',
      'Wikipedia: Parrot first issued it in November 1952; Chess reissued it soon after buying Parrot, and the Chess single hit number one on Billboard\'s R&B chart in December 1952 (length 3:07).',
      'It appears on the 1959 Chess compilation Oldies in Hi Fi with Mabon\'s follow-up hits I\'m Mad and Poison Ivy.',
      'The Blues Brothers played it on their live album Briefcase Full of Blues, recorded at the Universal Amphitheatre, Los Angeles, on 9 September 1978 (track length 4:14) and released on 28 November 1978.',
      'Not to be confused with other songs called I Don\'t Know; this is Mabon\'s 1952 blues.',
    ],
    sources: [
      { label: 'Wikipedia: I Don\'t Know (Willie Mabon song)', url: 'https://en.wikipedia.org/wiki/I_Don%27t_Know_(Willie_Mabon_song)' },
      { label: 'Wikipedia: Briefcase Full of Blues', url: 'https://en.wikipedia.org/wiki/Briefcase_Full_of_Blues' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1115. Baby Don't Do It ─────────────────────────────
  {
    id: 'baby-dont-do-it',
    rank: 1115,
    title: 'Baby Don\'t Do It',
    year: 1952,
    music: ['Lowman Pauling'],
    lyrics: [],
    origin: 'Gospel-flavoured R&B stomper written by the guitarist Lowman Pauling and recorded by the "5" Royales (with Charlie Ferguson\'s tenor and orchestra) for Apollo; it was issued as Apollo 443 in late 1952 and reached number one on the R&B chart for three weeks in early 1953. Its popularity brought several answer records and it remains a favourite of R&B and swing dancers.',
    firstRecording: {
      performer: 'The "5" Royales',
      recorded: '1952',
      certainty: 'documented',
      note: 'Wikipedia and 45worlds give the Apollo 443 release as late 1952 (December per Wikipedia\'s infobox and 45worlds, September per the group\'s article and a discography); no session date was found. It is the group\'s first hit, so no earlier version is known.',
    },
    facts: [
      'Wikipedia: the single, backed with Take All of Me, was a number one on the R&B National Best Sellers chart for three weeks, the first of the group\'s two chart-topping singles (length 2:40).',
      'Sources disagree on the date: the song article gives December 1952, Wikipedia\'s article on the group says September 1952, and Billboard chart listings show it at number one in February 1953.',
      'A 45worlds listing credits the record to the group with Charlie Ferguson, His Tenor and Orchestra.',
      'Steve Cropper produced the 2011 tribute album Dedicated: A Salute to the 5 Royales (429 Records, released 9 August 2011), which has the song with B.B. King and Shemekia Copeland.',
      'Not Marvin Gaye\'s 1964 Baby Don\'t You Do It, a different song.',
    ],
    sources: [
      { label: 'Wikipedia: Baby Don\'t Do It', url: 'https://en.wikipedia.org/wiki/Baby_Don%27t_Do_It' },
      { label: 'Wikipedia: The "5" Royales', url: 'https://en.wikipedia.org/wiki/The_%225%22_Royales' },
      { label: 'DAHR: Jaye P. Morgan, Decca matrix 87699 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/detail/2000315916/87699-Baby_dont_do_it' },
      { label: 'AllMusic: Dedicated, A Salute to the 5 Royales', url: 'https://www.allmusic.com/album/dedicated-a-salute-to-the-5-royales-mw0002139015' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1116. Hound Dog ─────────────────────────────
  {
    id: 'hound-dog',
    rank: 1116,
    title: 'Hound Dog',
    year: 1952,
    music: ['Jerry Leiber', 'Mike Stoller'],
    lyrics: [],
    origin: 'Twelve-bar blues written in August 1952 by the teenage songwriters Jerry Leiber and Mike Stoller for Willie Mae "Big Mama" Thornton, recorded on 13 August 1952 with Johnny Otis\'s band and issued on Peacock in February 1953, when it spent seven weeks at number one on the R&B chart. Freddie Bell and the Bellboys rewrote the words and Elvis Presley\'s 1956 version made it a rock and roll standard; dancers use Thornton\'s original and many blues and rock and roll covers.',
    firstRecording: {
      performer: 'Big Mama Thornton',
      recorded: '1952-08-13',
      certainty: 'documented',
      note: 'Wikipedia: recorded 13 August 1952 at Radio Recorders Annex, Los Angeles, with Johnny Otis on drums (credited as Kansas City Bill and Orchestra) and Pete Lewis on guitar; issued as Peacock 1612 in late February 1953.',
    },
    facts: [
      'Wikipedia: Leiber and Stoller, both 19, wrote the song in 12 to 15 minutes after Johnny Otis introduced them to Thornton.',
      'Thornton\'s record sold an estimated 500,000 to 750,000 copies, was added to the Grammy Hall of Fame in 2013 and the National Recording Registry in 2017.',
      'Wikipedia: Freddie Bell and the Bellboys recorded their rewritten version in Philadelphia in 1955 (Teen 101); Presley\'s version was modelled on it.',
      'Elvis Presley recorded it on 2 July 1956 in New York and RCA issued it on 13 July 1956 as the B-side of Don\'t Be Cruel; it spent 11 weeks at the top of the pop chart.',
      'Little Esther cut an answer-style cover on 11 March 1953 (Federal 12126), and Rufus Thomas\'s Bear Cat answer record (Sun) followed on 8 March 1953, according to Wikipedia\'s list.',
      'Thornton re-recorded it live in London on 20 October 1965 for Big Mama Thornton in Europe (Arhoolie), with Buddy Guy among the American Folk Blues Festival musicians.',
    ],
    sources: [
      { label: 'Wikipedia: Hound Dog (song)', url: 'https://en.wikipedia.org/wiki/Hound_Dog_(song)' },
      { label: 'Library catalogue record of Big Mama Thornton in Europe (recorded 20 Oct 1965, Wessex Studio, London)', url: 'https://librarycatalog.ecu.edu/catalog/1066111' },
      { label: 'Blue Harlem blog: Hallelujah! I Love Him So', url: 'https://powerpop.blog/2024/11/02/blue-harlem-hallelujah-i-love-him-so/' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1117. Please Love Me ─────────────────────────────
  {
    id: 'please-love-me',
    rank: 1117,
    title: 'Please Love Me',
    year: 1952,
    music: ['B.B. King', 'Jules Taub'],
    lyrics: [],
    origin: 'Medium-tempo blues credited to B.B. King and the producer Jules Taub, cut for RPM in Houston in December 1952 and issued in 1953 as the A-side of RPM 380 (with Highway Bound). It became one of King\'s early R&B chart hits and is a staple of blues-dance sets.',
    firstRecording: {
      performer: 'B.B. King',
      recorded: '1952-12',
      certainty: 'documented',
      note: 'A discography page lists the session as December 1952 at ACA Studio, Houston (Joe Bihari producing); the single was issued on RPM 380 in June 1953. One search listing placed ACA in Los Angeles, but ACA Studios were in Houston. Sources disagree on the personnel.',
    },
    facts: [
      'The credits go to B.B. King and Jules Taub.',
      'The RPM single was released in June 1953 and charted on Billboard\'s R&B charts; the B-side was Highway Bound.',
      'Albert King recorded it live at the Fillmore Auditorium, San Francisco, on 26 and 27 June 1968 for Live Wire/Blues Power (Stax, released November 1968).',
      'Ike & Tina Turner covered it on their Blue Thumb album Outta Season (1968-69).',
      'B.B. King\'s own Live at the Regal (recorded 21 November 1964 in Chicago) is the best-known later performance; the track list was not checked on a page read in this research.',
    ],
    sources: [
      { label: 'MusicFactsDB: Please Love Me by B.B. King (search snippet)', url: 'https://musicfactsdb.com/Recording/Index/675797' },
      { label: 'Wikipedia: Live Wire/Blues Power', url: 'https://en.wikipedia.org/wiki/Live_Wire/Blues_Power' },
      { label: 'Wikipedia: B.B. King discography', url: 'https://en.wikipedia.org/wiki/B._B._King_discography' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1118. The Things That I Used to Do ─────────────────────────────
  {
    id: 'the-things-that-i-used-to-do',
    rank: 1118,
    title: 'The Things That I Used to Do',
    year: 1953,
    music: ['Eddie Jones (Guitar Slim)'],
    lyrics: [],
    origin: 'Slow 12-bar blues written by Eddie \'Guitar Slim\' Jones and recorded in New Orleans at J&M Studio in October 1953 with the young Ray Charles arranging and playing piano. It came out on Specialty and was 1954\'s best-selling R&B record (six weeks at number one), a blues-dance standard whose loud, distorted guitar was unusual for its time.',
    firstRecording: {
      performer: 'Guitar Slim',
      recorded: '1953-10-27',
      certainty: 'documented',
      note: 'The Blues Hall of Fame entry (citing The Blues Discography 1943-1970) and a Ray Charles discography site give 27 October 1953 at J&M, New Orleans; other sources say 16 or 26 October. Released on Specialty in late 1953 (B-side Well, I Done Got Over It).',
    },
    facts: [
      'Wikipedia: Ray Charles arranged the session and played piano; Specialty\'s Art Rupe expected a rural Southern market but urban stations pushed it into a national hit.',
      'It spent 42 weeks on the R&B chart, six at number one, and sold over a million copies; it is in the Rock and Roll Hall of Fame\'s 500 Songs That Shaped Rock and Roll.',
      'James Brown cut it in 1964 (database date 24 March 1964, charting at number 99 on the Hot 100), and Jimi Hendrix and Johnny Winter jammed a slide-guitar version in 1969 released on Both Sides of the Sky (2018).',
      'Stevie Ray Vaughan and Double Trouble recorded it in January 1984 at the Power Station, New York (Jimmie Vaughan on rhythm guitar) for Couldn\'t Stand the Weather, released 15 May 1984.',
      'A SecondHandSongs snippet lists later versions by Ike & Tina Turner (1966), Buddy Guy (Nov 1968), Bobby Rush (Mar 1969), Freddie King (Jan 1970), Van Morrison with Joey DeFrancesco (2018) and Magic Slim and the Teardrops (2019).',
    ],
    sources: [
      { label: 'Wikipedia: The Things That I Used to Do', url: 'https://en.wikipedia.org/wiki/The_Things_That_I_Used_to_Do' },
      { label: 'Blues Hall of Fame', url: 'https://blues.org/?p=13907' },
      { label: 'Wikipedia: Couldn\'t Stand the Weather', url: 'https://en.wikipedia.org/wiki/Couldn%27t_Stand_the_Weather' },
      { label: 'SecondHandSongs: versions (search snippet; page refused direct fetch)', url: 'https://secondhandsongs.com/work/139813/versions' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1119. You Upset Me Baby ─────────────────────────────
  {
    id: 'you-upset-me-baby',
    rank: 1119,
    title: 'You Upset Me Baby',
    year: 1954,
    music: ['B.B. King', 'Jules Taub'],
    lyrics: [],
    origin: 'Up-tempo shuffle blues credited to B.B. King and Jules Taub, recorded for RPM at Modern\'s studio in Culver City, California, in 1954 and issued in October 1954; it became a number one R&B hit for King and a regular on dance and band stages.',
    firstRecording: {
      performer: 'B.B. King',
      recorded: '1954-08-18',
      certainty: 'documented',
      note: 'A discography listing gives 18-19 August 1954 at Modern Studios, Culver City (another listing says May 1954); RPM issued it in October 1954. Sources conflict on writer credits (King and Taub; other listings add Joe Josea and Maxwell Davis).',
    },
    facts: [
      'A MusicFactsDB-style listing credits B.B. King and Jules Taub as writers; other listings name Joe Josea and Maxwell Davis too.',
      'B.B. King played it live at the Regal Theater, Chicago, on 21 November 1964 (Live at the Regal; track list from catalog knowledge, not read on a source page).',
      'A SecondHandSongs snippet lists covers by Albert King (1977), Luther Allison (1979), Eddy Clearwater (1991), Magic Slim (1994), Gary Moore (2001), Joe Bonamassa (released 26 August 2003) and Sugaray (2010).',
      'Wikipedia\'s B.B. King discography notes that studio sessions for the Modern/RPM releases were cut before 1962.',
    ],
    sources: [
      { label: 'MusicFactsDB: You Upset Me Baby (search snippet)', url: 'https://musicfactsdb.com/Recording/Index/457375' },
      { label: 'SecondHandSongs: You Upset Me Baby versions (search snippet)', url: 'https://secondhandsongs.com/performance/145529/versions' },
      { label: 'Wikipedia: B.B. King discography', url: 'https://en.wikipedia.org/wiki/B._B._King_discography' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1120. Mambo Baby ─────────────────────────────
  {
    id: 'mambo-baby',
    rank: 1120,
    title: 'Mambo Baby',
    year: 1954,
    music: ['Charles Singleton', 'Rose Marie McCoy'],
    lyrics: [],
    origin: 'Latin-tinged R&B number written by Charles Singleton and Rose Marie McCoy and recorded by Ruth Brown and Her Rhythmakers for Atlantic in New York on 11 August 1954; it was Brown\'s last number one on the R&B chart and is a lively dance favourite.',
    firstRecording: {
      performer: 'Ruth Brown',
      recorded: '1954-08-11',
      certainty: 'documented',
      note: 'DAHR dates Atlantic matrix 1310 (issued on Atlantic 1044) to 11 August 1954 in New York, citing Ruppli\'s Atlantic discography; a fan site gives 20 December 1954 but DAHR is preferred.',
    },
    facts: [
      'Wikipedia: the 1954 Atlantic single, credited to Ruth Brown and Her Rhythmmakers, held number one on the R&B chart for one week and was her last chart-topper.',
      'Writers per Wikipedia: Charles Singleton and Rose Marie McCoy (a Discogs listing spells the second name Rosemary McCoy).',
      'It is on the Ruth Brown compilations The Best of Ruth Brown (Atlantic, 1962) and Miss Rhythm.',
      'No cover with a sourced date was found.',
    ],
    sources: [
      { label: 'Wikipedia: Mambo Baby', url: 'https://en.wikipedia.org/wiki/Mambo_Baby' },
      { label: 'DAHR: Atlantic matrix 1310, Mambo baby / Ruth Brown (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000495457' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1121. Pledging My Love ─────────────────────────────
  {
    id: 'pledging-my-love',
    rank: 1121,
    title: 'Pledging My Love',
    year: 1954,
    music: ['Don Robey', 'Ferdinand Washington'],
    lyrics: [],
    origin: 'Slow blues ballad by Ferdinand Washington and the Duke label owner Don Robey, recorded by Johnny Ace with Johnny Otis\'s band (credited as Johnny Board\'s Orchestra) in 1954 and issued as Duke 136 in December 1954, soon after Ace\'s fatal accidental shooting. It spent ten weeks at number one on the R&B chart and is a slow-dance classic.',
    firstRecording: {
      performer: 'Johnny Ace',
      recorded: '1954',
      certainty: 'documented',
      note: 'Wikipedia: Duke 136, December 1954, produced by Johnny Otis (vibraphone); sources place a 1954 Houston session in June or July but none gives a day for this song, so only the year is used.',
    },
    facts: [
      'Wikipedia: Duke reissued it in December 1958 with added background vocals.',
      'Teresa Brewer\'s version (Coral 61362) reached number 17 in 1955; DAHR listings date it to a session of 22 January 1955.',
      'Roy Hamilton\'s Epic 9294 charted at number 45 in 1958; Emmylou Harris took it to number 9 on the country chart in 1984 from White Shoes (October 1983).',
      'Elvis Presley cut it at Graceland on 29 October 1976, issued on Moody Blue (1977).',
      'Wikipedia lists covers by Percy Sledge (1967), Jay and the Americans (1969), LaVern Baker (1970), Kitty Wells (1971), Jerry Lee Lewis (1972), Diana Ross and Marvin Gaye (1973), Roy Orbison (1976), Aaron Neville (1986), Solomon Burke (1993) and Little Milton (1994).',
    ],
    sources: [
      { label: 'Wikipedia: Pledging My Love', url: 'https://en.wikipedia.org/wiki/Pledging_My_Love' },
      { label: 'DAHR: Decca matrix 87366, Teresa Brewer (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000315583' },
      { label: 'Wikipedia: White Shoes', url: 'https://en.wikipedia.org/wiki/White_Shoes' },
      { label: 'Keith Flynn: Elvis recording sessions, 29 Oct 1976', url: 'https://www.keithflynn.uk/recording-sessions/761029.html' },
    ],
    recordings: [], // TODO pending Spotify match
  },
];
