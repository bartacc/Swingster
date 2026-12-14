// Swingster catalog, tunes #1209–#1216: swing-dance tunes added from outside JazzStandards.com's top 1000
// (no jazzStandardsUrl). Eight jump blues and early rock and roll numbers that dancers use for Lindy hop and blues:
// two Wynonie Harris numbers (Bloodshot Eyes; All She Wants to Do Is Rock), three Big Joe Turner numbers (Shake, Rattle
// and Roll; Flip, Flop and Fly; Honey Hush), two Amos Milburn numbers (Chicken Shack Boogie; Bad, Bad Whiskey) and Joe
// Liggins' The Honeydripper.
//
// How this data was put together:
// - Web research only (December 2026). Credits, first recordings and facts come from DAHR (adp.library.ucsb.edu;
//   its pages refused direct fetching, so every DAHR date is from a search snippet), jazzdisco.org's Atlantic
//   discography pages, Wikipedia song and artist articles, SecondHandSongs (search snippets only; its pages return 403),
//   45worlds listings (search snippets only; the host did not resolve from the session), originals.be and
//   MusicBrainz (crowd-edited). See research/first-recordings-1209-1216.md for every candidate and its source.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where only a year or a release year is known,
//   the research note says so. MusicBrainz and SecondHandSongs are crowd-edited; dates resting on either alone are
//   flagged in the note.
// - Rank 1209: the proposed first recording is NOT Harris's: Hank Penny wrote and recorded it for King (King 828,
//   issued December 1949); Harris's King 4461 is from 1951. Rank 1210: Harris's session was 13 April 1949. Rank 1211:
//   Turner's session was 15 February 1954; Bill Haley's was 7 June 1954. Rank 1212: Turner's session was 28 January
//   1955. Rank 1213: the jazzdisco Atlantic discography and DAHR put Turner's session in New York on 12 May 1953,
//   while Wikipedia says New Orleans. Rank 1214: Milburn's session was 19 November 1947, issued in 1948. Rank 1215:
//   Milburn's session was 21 September 1950; a Maxwell Davis instrumental, "Bristol Drive", is dated June 1950 by
//   SecondHandSongs alone. Rank 1216: the proposed 1945 Exclusive 207 is a re-recording; SecondHandSongs (crowd-edited)
//   says Liggins first cut it for Bronze in October 1944, and Wikipedia's discography lists Bronze 125 (1944).
// - Spotify matched 2026-12-08: 13 recordings; see the research note's "Spotify matching" section.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 1209. Bloodshot Eyes ─────────────────────────────
  {
    id: 'bloodshot-eyes',
    rank: 1209,
    title: 'Bloodshot Eyes',
    year: 1949,
    music: ['Hank Penny', 'Ruth Hall'],
    lyrics: [],
    origin: 'A country novelty written by Hank Penny and Ruth Hall. Hank Penny recorded it first, for King, and it was issued in December 1949 on King 828 (a 45worlds listing, search snippet); it reached number 4 on the country jukebox chart in February 1950. Wynonie Harris covered it in 1951 for King (King 4461, July 1951 per 45worlds) and had the R&B hit. Dancers use Harris\'s version for Lindy hop and blues dancing.',
    firstRecording: {
      performer: 'Hank Penny',
      recorded: '1949-12',
      certainty: 'earliest-known',
      note: 'No session date was found for Penny\'s King recording (Bear Family and Wikipedia give none). A 45worlds listing (search snippet) dates King 828 to December 1949, and Billboard reviewed it in January 1950; Wikipedia says 1949 in its infobox and 1950 in its header. The proposed Wynonie Harris record (King 4461) is from 1951, so it is not the first. No earlier record of the melody under another title was found.',
    },
    facts: [
      'Wikipedia says Harris recorded it in 1951; the 45worlds listing for King 4461 dates the issue July 1951, and no session date was found.',
      'Hank Penny recorded the song again for Decca in New York; DAHR dates matrix L 7892 14 September 1954 (search snippet).',
      'Wikipedia lists the London pub-rock band Bees Make Honey on the 1973 album Music Every Night, and Jamaican mento versions by Denzil Laing\'s Wrigglers and the Montego Beach Hotel Calypsonians (no years).',
    ],
    sources: [
      { label: 'Wikipedia: Bloodshot Eyes (song)', url: 'https://en.wikipedia.org/wiki/Bloodshot_Eyes_(song)' },
      { label: '45worlds: King 828, Hank Penny (search snippet)', url: 'https://www.45worlds.com/78rpm/record/828us' },
      { label: '45worlds: King 4461, Wynonie Harris (search snippet)', url: 'https://www.45worlds.com/78rpm/record/4461' },
      { label: 'DAHR: Decca matrix L 7892, Hank Penny (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000274315' },
    ],
    recordings: [
      {
        id: 'bloodshot-eyes--wynonie-harris-1951',
        spotifyId: '46GRyn7HVW9CfqybFtYchu',
        performer: 'Wynonie Harris',
        recorded: '1951',
        dateIsRelease: true,
        originalRelease: 'King 4461 (78, coupled with "Confessin’ the Blues"), 1951',
        genre: 'Rhythm and blues',
        style: 'Jump blues',
        note: 'Spotify title gives the session as 02-27-51, which is consistent with the 1951 release. From Complete Jazz Series 1950 - 1952; 2:42.',
        sources: ['https://en.wikipedia.org/wiki/Bloodshot_Eyes_(song)', 'https://www.45worlds.com/78rpm/record/4461'],
      },
    ],
  },
  // ───────────────────────────── 1210. All She Wants to Do Is Rock ─────────────────────────────
  {
    id: 'all-she-wants-to-do-is-rock',
    rank: 1210,
    title: 'All She Wants to Do Is Rock',
    year: 1949,
    music: ['Wynonie Harris', 'Teddy McRae'],
    lyrics: [],
    origin: 'A jump blues written by Wynonie Harris and the saxophonist Teddy McRae. Harris recorded it with Joe Morris and His Orchestra in Linden, New Jersey, on 13 April 1949, produced by Henry Glover, and King issued it in August 1949 as King 4304, backed with "I Want My Fanny Brown". It was number one on the R&B juke box chart in September 1949. Dancers use it for Lindy hop and blues dancing.',
    firstRecording: {
      performer: 'Wynonie Harris with Joe Morris and His Orchestra',
      recorded: '1949-04-13',
      certainty: 'earliest-known',
      note: 'Wikipedia (citing Tony Collins\'s Harris biography and Ruppli\'s King discography; not checked directly) gives the session as 13 April 1949 in Linden, New Jersey, and the issue as King 4304, August 1949. No earlier record of the song or melody was found.',
    },
    facts: [
      'Wikipedia lists the session personnel as Joe Morris trumpet, Matthew Gee trombone, Johnny Griffin and Fred Douglas tenor saxophones, William McLemore baritone saxophone, Elmo Hope piano (billed as Elmo Sylvester), Gene Ramey bass and Kelly Martin drums; length 2:32.',
      'It stayed on the charts for 18 weeks, Harris\'s longest chart run, and was his second and last R&B number one after "Good Rockin\' Tonight".',
    ],
    sources: [
      { label: 'Wikipedia: All She Wants to Do Is Rock', url: 'https://en.wikipedia.org/wiki/All_She_Wants_to_Do_Is_Rock' },
      { label: '45worlds: King 4304 (search snippet)', url: 'https://www.45worlds.com/78rpm/record/4304' },
    ],
    recordings: [], // no Spotify match (2026-12-08); see research note
  },
  // ───────────────────────────── 1211. Shake, Rattle and Roll ─────────────────────────────
  {
    id: 'shake-rattle-and-roll',
    rank: 1211,
    title: 'Shake, Rattle and Roll',
    year: 1954,
    music: ['Jesse Stone'],
    lyrics: [],
    origin: 'Written by Jesse Stone, who used the name Charles E. Calhoun on his BMI songs. Big Joe Turner recorded it for Atlantic in New York on 15 February 1954 (jazzdisco.org; matrix 1209) and Atlantic issued it in April 1954 on Atlantic 1026, coupled with "You Know I Love You"; it was number one on the R&B chart. Bill Haley and His Comets covered it for Decca on 7 June 1954 with cleaned-up lyrics, and Elvis Presley recorded it for RCA in 1956. Dancers use Turner\'s record for Lindy hop and blues dancing.',
    firstRecording: {
      performer: 'Big Joe Turner',
      recorded: '1954-02-15',
      certainty: 'earliest-known',
      note: 'jazzdisco.org\'s Atlantic discography lists Atlantic matrix 1209, "Shake, Rattle And Roll", at a New York session on 15 February 1954 with Jesse Stone on piano, issued on Atlantic 1026; Wikipedia agrees on the date and gives an April 1954 release. The phrase "shake, rattle and roll" is older (Al Bernard recorded a "You Got to Shake, Rattle and Roll" in 1919 per Wikipedia) but that is not this song or melody.',
    },
    facts: [
      'Bill Haley and His Comets recorded it on 7 June 1954 and Decca issued it in August 1954; it reached number 7 on the Billboard pop chart (Wikipedia).',
      'Elvis Presley made a January 1955 demo at KDAV in Lubbock (unreleased until the 1990s, so not a first recording) and an RCA Victor single in 1956 coupled with "Lawdy Miss Clawdy" (Wikipedia).',
      'originals.be also lists covers by John Lee Hooker (as "Shake, Holler and Run", 1954), Billy "The Kid" Emerson (1954), Buddy Holly (1956) and Count Basie with Joe Williams (1959), none dated to a session.',
    ],
    sources: [
      { label: 'Wikipedia: Shake, Rattle and Roll', url: 'https://en.wikipedia.org/wiki/Shake,_Rattle_and_Roll' },
      { label: 'jazzdisco.org: Atlantic Records discography 1954', url: 'https://www.jazzdisco.org/atlantic-records/discography-1954/' },
      { label: 'originals.be: Shake, Rattle and Roll', url: 'https://www.originals.be/en/originals/5435' },
    ],
    recordings: [
      {
        id: 'shake-rattle-and-roll--big-joe-turner-1954',
        spotifyId: '7aLoa1F3EoM8AeC6Ao1RKz',
        performer: 'Big Joe Turner',
        personnel: 'Jesse Stone piano; Mickey Baker guitar; Sam Taylor tenor saxophone; Connie Kay drums',
        recorded: '1954-02-15',
        originalRelease: 'Atlantic 1026 (78, coupled with "You Know I Love You"), April 1954',
        genre: 'Rhythm and blues',
        style: 'Jump blues and early rock and roll',
        isFirstRecording: true,
        note: 'From Shake Rattle & Rock; 2:59.',
        sources: ['https://www.jazzdisco.org/atlantic-records/discography-1954/', 'https://en.wikipedia.org/wiki/Shake,_Rattle_and_Roll'],
      },
      {
        id: 'shake-rattle-and-roll--bill-haley-and-his-comets-1954',
        spotifyId: '5z2Gef9D3UgRquZXe7UUW4',
        performer: 'Bill Haley and His Comets',
        recorded: '1954-06-07',
        originalRelease: 'Decca single (coupled with "A.B.C. Boogie"), August 1954',
        genre: 'Other',
        style: 'Rock and roll',
        note: 'From Rock Around The Clock; 2:29.',
        sources: ['https://en.wikipedia.org/wiki/Shake,_Rattle_and_Roll'],
      },
      {
        id: 'shake-rattle-and-roll--elvis-presley-1956',
        spotifyId: '6zVZlrgpppqMNSThmROWEe',
        performer: 'Elvis Presley',
        recorded: '1956',
        dateIsRelease: true,
        originalRelease: 'RCA Victor single, 1956',
        genre: 'Other',
        style: 'Rock and roll',
        note: 'No session date found; original release 1956. From For LP Fans Only; 2:29.',
        sources: ['https://en.wikipedia.org/wiki/Shake,_Rattle_and_Roll'],
      },
    ],
  },
  // ───────────────────────────── 1212. Flip, Flop and Fly ─────────────────────────────
  {
    id: 'flip-flop-and-fly',
    rank: 1212,
    title: 'Flip, Flop and Fly',
    year: 1955,
    music: ['Jesse Stone', 'Lou Willie Turner'],
    lyrics: [],
    origin: 'Credited to Charles E. Calhoun (Jesse Stone) and Lou Willie Turner, Big Joe Turner\'s wife. Turner recorded it with Jesse Stone\'s Orchestra in New York on 28 January 1955 (jazzdisco.org; matrix 1427) and Atlantic issued it in February 1955 on Atlantic 1053, coupled with "Ti-Ri-Lee"; it reached number 2 on the R&B chart. Dancers use it for Lindy hop and rock and roll jive.',
    firstRecording: {
      performer: 'Big Joe Turner with Jesse Stone\'s Orchestra',
      recorded: '1955-01-28',
      certainty: 'earliest-known',
      note: 'jazzdisco.org\'s Atlantic 1955 discography lists matrix 1427 "Flip, Flop And Fly" at the New York session of 28 January 1955, issued on Atlantic 1053; Wikipedia agrees on the date and the February 1955 release. No earlier record of the song was found. Turner reused the melody on "The Chicken and the Hawk (Up, Up and Away)" (3 November 1955), which is later.',
    },
    facts: [
      'The same January 1955 session produced "Morning, Noon and Night" and "Hide and Seek".',
      'Elvis Presley sang it in a medley with "Shake, Rattle and Roll" on the Dorsey Brothers Stage Show on 28 January 1956 (Wikipedia).',
      'Wikipedia lists the Downchild Blues Band (number 35 on the RPM singles chart in 1973; album Straight Up, 1974), the Blues Brothers (Briefcase Full of Blues, 1978) and Ellis Hall (Chicken Run soundtrack, 2000).',
    ],
    sources: [
      { label: 'Wikipedia: Flip, Flop and Fly', url: 'https://en.wikipedia.org/wiki/Flip,_Flop_and_Fly' },
      { label: 'jazzdisco.org: Atlantic Records discography 1955', url: 'https://www.jazzdisco.org/atlantic-records/discography-1955/' },
      { label: 'originals.be: Flip, Flop & Fly', url: 'https://www.originals.be/en/originals/1853' },
    ],
    recordings: [
      {
        id: 'flip-flop-and-fly--jerry-lee-lewis-live-1970',
        spotifyId: '5zBOjHmlSCRVIEXaq3drLd',
        performer: 'Jerry Lee Lewis',
        recorded: '1970-05-23',
        location: 'show 2, International Hotel, Las Vegas, NV, USA',
        originalRelease: 'Live at The International, Las Vegas (1970)',
        genre: 'Other',
        style: 'Other (live)',
        live: true,
        note: 'Concert date from MusicBrainz (crowd-edited); Spotify: Live At The International, Las Vegas, 123.',
        sources: ['https://musicbrainz.org/recording/3102fecb-52ef-4ed3-883d-63706f3f93c2'],
      },
    ],
  },
  // ───────────────────────────── 1213. Honey Hush ─────────────────────────────
  {
    id: 'honey-hush',
    rank: 1213,
    title: 'Honey Hush',
    year: 1953,
    music: ['Lou Willie Turner'],
    lyrics: [],
    origin: 'Credited to Lou Willie Turner, Big Joe Turner\'s wife; Wikipedia says Turner wrote it himself and assigned the copyright to her. Turner recorded it with Pluma Davis\'s band on 12 May 1953 (DAHR search snippet, Atlantic matrix 1073; jazzdisco.org agrees, New York) and Atlantic issued it in August 1953 on Atlantic 1001, coupled with "Crawdad Hole"; it was number one on the R&B chart. Wikipedia and originals.be place the session in New Orleans, which the two discographies contradict. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Big Joe Turner with Pluma Davis and His Orchestra',
      recorded: '1953-05-12',
      certainty: 'earliest-known',
      note: 'jazzdisco.org\'s Atlantic 1953 discography lists matrix 1073 "Honey Hush" at a New York session on 12 May 1953 (Lee Allen tenor saxophone, Fats Domino piano), issued on Atlantic 1001; a DAHR search snippet also gives 5/12/1953. Wikipedia says May 1953 in New Orleans at WDSU studio; the place is unresolved (follow-up research 2026-12-09; Wikipedia’s personnel also differ from jazzdisco’s), while the date is the same in both. No earlier record of the song was found.',
    },
    facts: [
      'Wikipedia says it spent eight weeks at number one on the R&B chart after an August 1953 release.',
      'Wikipedia lists covers by Johnny Burnette\'s Rock and Roll Trio (1956), Jerry Lee Lewis, Elvis Costello (Almost Blue, 1981) and Paul McCartney (Run Devil Run, 1999).',
      'Turner remade it for Atlantic in 1959 (Wikipedia; SecondHandSongs dates it November 1959).',
    ],
    sources: [
      { label: 'Wikipedia: Honey Hush', url: 'https://en.wikipedia.org/wiki/Honey_Hush' },
      { label: 'jazzdisco.org: Atlantic Records discography 1953', url: 'https://www.jazzdisco.org/atlantic-records/discography-1953/' },
      { label: 'DAHR: Atlantic matrix 1073, Joe Turner (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000495220' },
      { label: 'originals.be: Honey Hush', url: 'https://www.originals.be/en/originals/2503' },
    ],
    recordings: [
      {
        id: 'honey-hush--johnny-burnette-s-rock-and-1956',
        spotifyId: '2AM4jDl9tWQeEFqmbRchtA',
        performer: 'Johnny Burnette’s Rock and Roll Trio',
        recorded: '1956',
        dateIsRelease: true,
        originalRelease: 'Coral single, 1956',
        genre: 'Other',
        style: 'Rockabilly',
        note: 'No session date found; original release 1956. From Johnny Burnette And The Rock ’N Roll Trio; 2:05.',
        sources: ['https://en.wikipedia.org/wiki/Honey_Hush', 'https://www.originals.be/en/originals/2503'],
      },
      {
        id: 'honey-hush--elvis-costello-and-the-attractions-1981',
        spotifyId: '5jJVp0W1IeKM0l4blOlLov',
        performer: 'Elvis Costello and The Attractions',
        recorded: '1981',
        dateIsRelease: true,
        originalRelease: 'Almost Blue, 1981',
        genre: 'Other',
        style: 'Country covers album',
        note: 'No session date found; original release 1981. From Almost Blue; 2:13.',
        sources: ['https://en.wikipedia.org/wiki/Honey_Hush'],
      },
      {
        id: 'honey-hush--paul-mccartney-1999',
        spotifyId: '0zqddX37cn2S2Y2Ci3CEht',
        performer: 'Paul McCartney',
        recorded: '1999-03-03',
        originalRelease: 'Run Devil Run, 1999',
        genre: 'Other',
        style: 'Rock and roll revival',
        note: 'From Run Devil Run; 2:35.',
        sources: ['https://beatlesbible.com/people/paul-mccartney/songs/honey-hush', 'https://en.wikipedia.org/wiki/Honey_Hush'],
      },
    ],
  },
  // ───────────────────────────── 1214. Chicken Shack Boogie ─────────────────────────────
  {
    id: 'chicken-shack-boogie',
    rank: 1214,
    title: 'Chicken Shack Boogie',
    year: 1947,
    music: ['Amos Milburn', 'Lola Anne Cullum'],
    lyrics: [],
    origin: 'A boogie-woogie piano blues written by Amos Milburn and Lola Anne Cullum. Milburn recorded it for Aladdin at Universal studio in Los Angeles on 19 November 1947 (Wikipedia and a record-collectors page), and Aladdin issued it in 1948 on Aladdin 3014 as the B side of "It Took a Long, Long Time"; it was Milburn\'s first R&B number one. Dancers use it for Lindy hop and Balboa.',
    firstRecording: {
      performer: 'Amos Milburn',
      recorded: '1947-11-19',
      certainty: 'earliest-known',
      note: 'Wikipedia and alabamarecordcollectors.org give the session as 19 November 1947 in Los Angeles; Aladdin 3014 was issued in 1948 (Wikipedia September 1948; Tim\'s Blackcat October 1948; 45worlds snippet November 1948). No earlier record of the tune under another title was found.',
    },
    facts: [
      'Milburn recorded a faster remake, "Chicken Shack", in September 1956 (Tim\'s Blackcat); Wikipedia says it appeared on the 1957 album Let\'s Have a Party with Earl Palmer on drums.',
      'Wikipedia gives the length as 2:48 and lists no covers by other artists.',
    ],
    sources: [
      { label: 'Wikipedia: Chicken Shack Boogie', url: 'https://en.wikipedia.org/wiki/Chicken_Shack_Boogie' },
      { label: 'Alabama Record Collectors: Amos Milburn', url: 'https://alabamarecordcollectors.org/?p=2515' },
      { label: 'Tim\'s Blackcat: Amos Milburn', url: 'https://tims.blackcat.nl/messages/amos_milburn.htm' },
    ],
    recordings: [
      {
        id: 'chicken-shack-boogie--amos-milburn-1947',
        spotifyId: '757W13ufg2eOYRGK9UUN7k',
        performer: 'Amos Milburn',
        personnel: 'Milburn piano and vocal',
        recorded: '1947-11-19',
        originalRelease: 'Aladdin 3014 (78, B side to "It Took a Long, Long Time"), 1948 (September per Wikipedia, October per Tim’s Blackcat)',
        genre: 'Rhythm and blues',
        style: 'Boogie-woogie blues',
        isFirstRecording: true,
        note: '2:50, matching the 1947 Aladdin side rather than the 1956 remake (2:30).',
        sources: ['https://en.wikipedia.org/wiki/Chicken_Shack_Boogie', 'https://alabamarecordcollectors.org/?p=2515', 'https://tims.blackcat.nl/messages/amos_milburn.htm'],
      },
      {
        id: 'chicken-shack-boogie--amos-milburn-1956',
        spotifyId: '6BGk4SqtQCa2jYosE0AKZc',
        performer: 'Amos Milburn',
        personnel: 'Remake "Chicken Shack"; Earl Palmer drums',
        recorded: '1956-09',
        originalRelease: 'Let’s Have a Party, 1957',
        genre: 'Rhythm and blues',
        style: 'Rock and roll remake',
        note: 'From Let’s Have A Party! (The Aladdin Recordings); 2:29.',
        sources: ['https://tims.blackcat.nl/messages/amos_milburn.htm', 'https://en.wikipedia.org/wiki/Chicken_Shack_Boogie'],
      },
    ],
  },
  // ───────────────────────────── 1215. Bad, Bad Whiskey ─────────────────────────────
  {
    id: 'bad-bad-whiskey',
    rank: 1215,
    title: 'Bad, Bad Whiskey',
    year: 1950,
    music: ['Maxwell Davis'],
    lyrics: [],
    origin: 'Credited to Maxwell Davis (SecondHandSongs, crowd-edited, adds Amos Milburn and Jules Taub); Wikipedia says it began as an instrumental, "Bristol Drive", to which Milburn added lyrics. Milburn recorded it for Aladdin in Los Angeles on 21 September 1950 (a discography listing, matrix RR1579) and it was issued in October 1950 on Aladdin 3068, coupled with "I\'m Going to Tell My Mama"; it was Milburn\'s last R&B number one. Dancers use it for blues and slow Lindy hop.',
    firstRecording: {
      performer: 'Amos Milburn and His Aladdin Chickenshackers',
      recorded: '1950-09-21',
      certainty: 'earliest-known',
      note: 'A discography listing (search snippet) gives Aladdin 3068 as recorded 21 September 1950 in Los Angeles, matrix RR1579. SecondHandSongs (crowd-edited; sole source; page not readable) dates Maxwell Davis\'s instrumental "Bristol Drive" to June 1950 but says its first release was March 1951, after Milburn\'s October 1950 issue; follow-up research (2026-12-09) places it on Modern 20-805 (Sonichits snippet), whose catalogue number falls in early 1951 by Modern’s numbering, so Milburn is kept as the first issued record.',
    },
    facts: [
      'Wikipedia names Colin James\'s October 2016 recording on Blue Highways as a cover.',
      'Bob Dylan played it on Theme Time Radio Hour in April 2007 (Wikipedia).',
    ],
    sources: [
      { label: 'Wikipedia: Bad, Bad Whiskey', url: 'https://en.wikipedia.org/wiki/Bad,_Bad_Whiskey' },
      { label: 'SecondHandSongs: Bristol Drive / Bad Bad Whiskey (search snippet; pages return 403)', url: 'https://secondhandsongs.com/work/91168/all' },
      { label: 'Honkingduck: Amos Milburn discography', url: 'https://honkingduck.com/discography/artist/amos_milburn' },
    ],
    recordings: [
      {
        id: 'bad-bad-whiskey--amos-milburn-and-his-aladdin-1950',
        spotifyId: '2VY5cUdZP57jvZBaxm9IdZ',
        performer: 'Amos Milburn and His Aladdin Chickenshackers',
        personnel: 'Milburn vocal and piano',
        recorded: '1950-09-21',
        originalRelease: 'Aladdin 3068 (78, coupled with "I’m Going to Tell My Mama"), October 1950',
        genre: 'Rhythm and blues',
        style: 'Rhythm and blues',
        isFirstRecording: true,
        note: 'From 1950-1951; 2:58.',
        sources: ['https://en.wikipedia.org/wiki/Bad,_Bad_Whiskey'],
      },
      {
        id: 'bad-bad-whiskey--colin-james-2016',
        spotifyId: '0LRWLBIqpUWQA3ixLdTUti',
        performer: 'Colin James',
        recorded: '2016',
        dateIsRelease: true,
        originalRelease: 'Blue Highways, 2016',
        genre: 'Other',
        style: 'Blues',
        note: 'No session date found; original release 2016. From Blue Highways; 3:59.',
        sources: ['https://en.wikipedia.org/wiki/Bad,_Bad_Whiskey'],
      },
      {
        id: 'bad-bad-whiskey--the-three-sounds-live-1967',
        spotifyId: '3n8Nfq4PZ2FViogq4THhiM',
        performer: 'The Three Sounds',
        recorded: '1967-06-09',
        location: 'The Lighthouse Cafe, Hermosa Beach',
        originalRelease: 'Live at the Lighthouse (2000)',
        genre: 'Soul jazz',
        style: 'Soul jazz (live)',
        live: true,
        note: 'Concert date from MusicBrainz (crowd-edited); Spotify: Live At The Lighthouse, 122.',
        sources: ['https://musicbrainz.org/recording/fb2ca4d0-d571-4872-8b93-ab00b6c46002'],
      },
    ],
  },
  // ───────────────────────────── 1216. The Honeydripper ─────────────────────────────
  {
    id: 'the-honeydripper',
    rank: 1216,
    title: 'The Honeydripper',
    year: 1944,
    music: ['Joe Liggins'],
    lyrics: [],
    origin: 'A jump blues by the pianist Joe Liggins, who told interviewers he wrote it around 1942 on the traditional "Shortnin\' Bread" (Wikipedia). SecondHandSongs (crowd-edited) says Liggins and His Honeydrippers first recorded it in October 1944 for Leroy Hurte\'s Bronze label; Wikipedia\'s discography lists Bronze 125 (1944), but a 45worlds commenter could not confirm it. The hit was the re-recording for Exclusive, made on 20 April 1945 and issued as Exclusive 207 (two parts); it was number one on the R&B chart for 18 weeks. Jimmie Lunceford (Decca 23451, 9 August 1945) and Cab Calloway covered it. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Joe Liggins and His Honeydrippers',
      recorded: '1945-04-20',
      certainty: 'earliest-known',
      note: 'Exclusive 207 (Parts 1 and 2), session 20 April 1945 (Wikipedia). A 1944 Bronze issue (Bronze 125, October 1944) rests only on SecondHandSongs (crowd-edited) and a Wikipedia discography line; a 45worlds commenter found the number only in company lists and Tim\'s Blackcat does not mention it, so it is not counted (follow-up research 2026-12-09).',
    },

    facts: [
      'Wikipedia says Red Callender replaced Liggins\'s regular bassist on the 20 April 1945 session and Earl Carter was added on drums; Exclusive 207 is dated April 1945 by Discogs and July 1945 by 45worlds.',
      'Jimmie Lunceford and His Orchestra with the Delta Rhythm Boys recorded it on 9 August 1945 (DAHR and Vocal Group Harmony) for Decca 23451, issued September 1945; Roosevelt Sykes (1945) and Cab Calloway (1945–46) also covered it.',
      'Roosevelt Sykes\'s own 1936 "Honeydripper" is a different song; Liggins remade the tune for Specialty (Specialty 338) and the Mercury LP Honeydripper (1962) re-recorded hits.',
    ],
    sources: [
      { label: 'Wikipedia: The Honeydripper', url: 'https://en.wikipedia.org/wiki/The_Honeydripper' },
      { label: 'Wikipedia: Joe Liggins', url: 'https://en.wikipedia.org/wiki/Joe_Liggins' },
      { label: 'DAHR: Exclusive 207 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/661278' },
      { label: 'SecondHandSongs: The Honeydripper Pt.1, Joe Liggins (search snippet; pages return 403)', url: 'https://secondhandsongs.com/performance/90170' },
      { label: 'Vocal Group Harmony: Lunceford, Decca 23451', url: 'https://www.vocalgroupharmony.com/HoneyDr.htm' },
    ],
    recordings: [
      {
        id: 'the-honeydripper--joe-liggins-and-his-honeydrippers-1945',
        spotifyId: '0GFFXzJz9QFaXTFaVwRLoO',
        performer: 'Joe Liggins and His Honeydrippers',
        personnel: 'Red Callender bass; Earl Carter drums',
        recorded: '1945-04-20',
        isFirstRecording: true,
        originalRelease: 'Exclusive 207 (78, Parts 1 and 2), April 1945 (45worlds July 1945)',
        genre: 'Rhythm and blues',
        style: 'Jump blues',
        note: 'Part 1 of Exclusive 207. From Jukebox Hits 1945-1951; 3:03.',
        sources: ['https://en.wikipedia.org/wiki/The_Honeydripper', 'https://adp.library.ucsb.edu/index.php/objects/refer/661278'],
      },
      {
        id: 'the-honeydripper--cab-calloway-and-his-orchestra-1945',
        spotifyId: '0MyFF9uP2GDXC0c1RtVSgW',
        performer: 'Cab Calloway and His Orchestra',
        recorded: '1945-11-13',
        originalRelease: 'Columbia 36894 (78), 1945 or 1946',
        genre: 'Swing',
        style: 'Big-band swing',
        note: 'From This is Cab Calloway; 2:55.',
        sources: ['https://www.dennismspragg.com/wp-content/uploads/2025/03/V-Discs.pdf', 'https://en.wikipedia.org/wiki/The_Honeydripper'],
      },
    ],
  },
];
