// Swingster catalog, tunes #271–#280 of https://www.jazzstandards.com/ (compositions-2 pages)
//
// How this data was put together:
// - Song background ("facts") is paraphrased from each tune's JazzStandards.com page.
// - Recording dates are ORIGINAL session dates, never reissue dates, taken from Wikipedia song/album
//   articles, jazzdisco.org and UCSB DAHR (mostly read through search results). ClassicJazzStandards.com
//   has no page for any tune in this batch.
// - No Spotify matching has been done (the account is banned), so every song's recordings list is empty.
//   The researched candidate versions are listed under "Pending Spotify match" in
//   research/first-recordings-271-280.md.

import type { Song } from '../catalog.ts';
import { wiki } from './helpers.ts';

export const songs: Song[] = [
  // ───────────────────────────── 271. Scrapple from the Apple ─────────────────────────────
  {
    id: 'scrapple-from-the-apple',
    rank: 271,
    title: 'Scrapple from the Apple',
    year: 1947,
    music: ['Charlie Parker'],
    lyrics: [],
    origin: 'Bebop instrumental by Charlie Parker, recorded for Dial in New York in 1947.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/scrapplefromtheapple.htm',
    firstRecording: {
      performer: 'Charlie Parker Quintet (Miles Davis, trumpet)',
      recorded: '1947-11-04',
      certainty: 'earliest-known',
      note: 'JazzStandards.com and Wikipedia date the Dial session to November 4, 1947, with Miles Davis, Duke Jordan, Tommy Potter and Max Roach. No source calls it the first recording in so many words, and no earlier one was found.',
    },
    facts: [
      'The A sections borrow the chord progression of Fats Waller’s “Honeysuckle Rose”, while the bridge follows Gershwin’s “I Got Rhythm”.',
      'Parker was under contract to Savoy but recorded it for Dial, so the 1947 side ended up on both labels’ catalogues.',
      'The line-up on that first record was a young Miles Davis, Duke Jordan, Tommy Potter and Max Roach.',
      'Duke Ellington’s band slipped the tune behind Jimmy Hamilton’s clarinet solo on “Honeysuckle Rose” in 1955, and Dexter Gordon made a celebrated version on Our Man in Paris (1963).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/scrapplefromtheapple.htm' },
      wiki('Scrapple_from_the_Apple'),
      wiki('Charlie_Parker%27s_Savoy_and_Dial_sessions'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 272. I’ll Be Around ─────────────────────────────
  {
    id: 'ill-be-around',
    rank: 272,
    title: 'I’ll Be Around',
    year: 1942,
    music: ['Alec Wilder'],
    lyrics: ['Alec Wilder'],
    origin: 'Popular song by Alec Wilder (words and music); first recorded by Cab Calloway in 1942.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/illbearound.htm',
    firstRecording: {
      performer: 'Cab Calloway and His Orchestra (vocal chorus by Calloway and the Cabaliers)',
      recorded: '1942-02-02',
      certainty: 'documented',
      note: 'Wikipedia says the song was first recorded by Cab Calloway’s orchestra in 1942; the jazzdisco.org Calloway discography dates the Chicago session (matrix C-4181-1) to February 2, 1942. Issued on Columbia 36611 and reissued on Okeh 6717 in 1944. The Mills Brothers recorded it on February 18, 1942.',
    },
    facts: [
      'Wilder said the title popped into his head in a taxi; he wrote it on an envelope and found it days later, then wrote the tune in about twenty minutes.',
      'The only record that earned Wilder real money was the Mills Brothers’ version, the flip side of their giant hit “Paper Doll”, which he disliked because they altered the melody and chords.',
      'Marian McPartland recorded it in 1954 and the admiration it sparked led to a lasting friendship, with Wilder writing several songs for her.',
      'Frank Sinatra’s reading is the one Wilder himself called definitive.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/illbearound.htm' },
      wiki('I%27ll_Be_Around_(1942_song)'),
      { label: 'jazzdisco.org: Cab Calloway discography', url: 'https://www.jazzdisco.org/cab-calloway/discography/' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 273. The Night Has a Thousand Eyes ─────────────────────────────
  {
    id: 'the-night-has-a-thousand-eyes',
    rank: 273,
    title: 'The Night Has a Thousand Eyes',
    year: 1948,
    music: ['Jerry Brainin'],
    lyrics: ['Buddy Bernier'],
    origin: 'Title song of the 1948 film noir Night Has a Thousand Eyes (Edward G. Robinson, Gail Russell, John Lund).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/thenighthasathousandeyes.htm',
    firstRecording: {
      performer: 'Guy Lombardo and His Royal Canadians',
      recorded: '1947-12-03',
      certainty: 'earliest-known',
      note: 'Sweep: Decca matrix 74197, New York, December 3, 1947 (DAHR; issued on Decca 24487 and Brunswick UK 04013), cut ahead of the 1948 film’s release. The DAHR excerpt does not show composer credits, but an unrelated 1940 song of the same title (Mizzy–Taylor, Russ Morgan) is far older, so this late-1947 side is taken to be the Brainin–Bernier film song. The Heywood Trio’s Victor D7VB-2611 (December 8, 1947), credited to Brainin and Bernier, follows five days later. No source calls either the first recording.',
    },
    facts: [
      'The film, based on a Cornell Woolrich novel, has Edward G. Robinson as a nightclub fortune teller who finds he really can foresee the future.',
      'Brainin was a pianist-arranger who wrote for Broadway; Bernier also co-wrote “Poinciana”.',
      'It is not the same song as the pop tune of the same name made popular by Bobby Vee.',
      'Written after the big-band era, it was mostly recorded by small groups, usually as an instrumental because the soaring melody is hard to sing; JazzStandards.com calls Horace Silver’s 1956 version essentially the first jazz recording.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/thenighthasathousandeyes.htm' },
      wiki('The_Night_Has_a_Thousand_Eyes_(jazz_standard)'),
      { label: 'DAHR: Decca matrix 74197 (Guy Lombardo)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000302414' },
      { label: 'DAHR: Victor matrix D7VB-2611 (Heywood Trio)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/300010357' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 274. September in the Rain ─────────────────────────────
  {
    id: 'september-in-the-rain',
    rank: 274,
    title: 'September in the Rain',
    year: 1937,
    music: ['Harry Warren'],
    lyrics: ['Al Dubin'],
    origin: 'Film song introduced by James Melton in Melody for Two (1937); written earlier for the 1935 film Stars Over Broadway, where it was apparently cut.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/septemberintherain.htm',
    firstRecording: {
      performer: 'Shep Fields and His Rippling Rhythm Orchestra (Bobby Goday, vocal)',
      recorded: '1937-02-01',
      certainty: 'earliest-known',
      note: 'Songbook and a DAHR listing of Bobby Goday’s sessions date this Bluebird side to February 1, 1937, a day before Guy Lombardo’s Victor session (February 2). No source calls it the first recording; James Melton, who introduced the song on film, recorded it on April 20, 1937 (one source).',
    },
    facts: [
      'Warren and Dubin wrote it for a 1935 Melton film, but it was dropped, and it only became known after Melton sang it in Melody for Two two years later.',
      'Guy Lombardo’s record spent 16 weeks on the chart in 1937, four of them at number one.',
      'George Shearing’s 1949 debut for MGM took the song as its title; the single only reached number 25, but the album introduced the “Shearing sound” and sold a million.',
      'A 1937 cartoon named after the song had a caricature of Al Jolson singing it, and Nelson Riddle’s biography is titled September in the Rain.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/septemberintherain.htm' },
      wiki('September_in_the_Rain'),
      { label: 'Songbook: September in the Rain', url: 'https://songbook1.wordpress.com/fx/1937-2/september-in-the-rain/' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 275. Jingle Bells ─────────────────────────────
  {
    id: 'jingle-bells',
    rank: 275,
    title: 'Jingle Bells',
    year: 1859,
    music: ['James Lord Pierpont'],
    lyrics: ['James Lord Pierpont'],
    origin: 'Parlour song copyrighted in 1857 as “One Horse Open Sleigh” and reissued in 1859 as “Jingle Bells or the One Horse Open Sleigh”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/jinglebells.htm',
    firstRecording: {
      performer: 'Edison Male Quartette',
      recorded: '1898',
      certainty: 'earliest-known',
      note: 'JazzStandards.com names the Edison Male Quartette’s 1898 Edison cylinder as the first recording, with the Hayden Quartet’s 1902 disc second. Wikipedia instead says a first recording was made in 1889 on an Edison cylinder, but that one is lost and the 1898 one survives. Exact 1898 session date not found.',
    },
    facts: [
      'It was not written as a Christmas song; the lyric is a lively sleigh ride with no mention of the holiday.',
      'Where it was written is disputed: Medford, Massachusetts, or Savannah, Georgia, where Pierpont was organist. It was long misattributed to his father, the poet John Pierpont.',
      'Bing Crosby and the Andrews Sisters’ 1943 record sold over a million copies and made it a seasonal fixture.',
      'Gemini 6 astronauts played it in orbit on December 16, 1965, in what is often called the first song broadcast from space.',
      'Benny Goodman’s 1935 Spud Murphy arrangement, with Bunny Berigan on trumpet, charted at number 18.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/jinglebells.htm' },
      wiki('Jingle_Bells'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 276. The Shadow of Your Smile ─────────────────────────────
  {
    id: 'the-shadow-of-your-smile',
    rank: 276,
    title: 'The Shadow of Your Smile',
    year: 1965,
    music: ['Johnny Mandel'],
    lyrics: ['Paul Francis Webster'],
    origin: 'Love Theme from The Sandpiper (1965), starring Elizabeth Taylor and Richard Burton; Oscar winner for Best Original Song.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/theshadowofyoursmile.htm',
    firstRecording: {
      performer: 'Johnny Mandel (film soundtrack, Robert Armbruster conducting)',
      recorded: '1965-04',
      certainty: 'earliest-known',
      note: 'Sweep: the Sandpiper soundtrack was recorded at MGM Studios, Hollywood, between April 6 and 29, 1965 (AllMusic), with the theme played over the credits and sung by a chorus at the end. That is earlier than Wes Montgomery’s Verve session of May 18, 1965 (jazzdisco.org, master 65VK335) and Tony Bennett’s of September 26, 1965. No source calls any of them the first recording.',
    },
    facts: [
      'Mandel’s whole score for The Sandpiper was built on this theme, and he and Webster won the Academy Award for Best Original Song.',
      'Johnny Mercer was first asked for a lyric, but the producer rejected it and hired Webster.',
      'In the film it is heard as an instrumental (jazz trumpeter Jack Sheldon plays the melody over the opening credits) and sung by a chorus over the closing credits.',
      'Its easy fit with the bossa nova craze made it one of the most recorded film songs of the 1960s; Wes Montgomery’s 1965 version was among the first jazz takes.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/theshadowofyoursmile.htm' },
      wiki('The_Shadow_of_Your_Smile'),
      { label: 'jazzdisco.org: Wes Montgomery discography', url: 'https://www.jazzdisco.org/wes-montgomery/discography/' },
      { label: 'AllMusic: The Sandpiper soundtrack', url: 'https://www.allmusic.com/album/the-sandpiper-mw0000182639' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 277. Good Bait ─────────────────────────────
  {
    id: 'good-bait',
    rank: 277,
    title: 'Good Bait',
    year: 1944,
    music: ['Tadd Dameron', 'Count Basie'],
    lyrics: [],
    origin: 'Bop-era instrumental by Tadd Dameron, with Count Basie credited as co-composer; written for the Basie band.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/goodbait.htm',
    firstRecording: {
      performer: 'Dizzy Gillespie (sextet with Don Byas, Trummy Young, Clyde Hart, Oscar Pettiford)',
      recorded: '1945-01-09',
      certainty: 'earliest-known',
      note: 'JazzStandards.com says Gillespie is credited with introducing it on record in 1945 (Manor label); Columbia’s JDisc database dates his first Manor session to January 9, 1945, with “Good Bait” among the tunes. Sources disagree on the drummer (Irv Kluger or Shelly Manne). No source calls it the first recording outright.',
    },
    facts: [
      'Trummy Young claimed Dameron wrote it in the 1930s in Ohio; it was copyrighted in 1944, and Basie got a co-composer credit.',
      'Young had known Dameron’s work from the Lunceford band and urged Gillespie to record it.',
      'Gillespie’s December 1947 big-band version added Latin rhythms to Dameron’s four-square beat, while the Basie band’s treatment stayed in a 1930s style.',
      'John Coltrane’s 1958 Prestige recording on Soultrane is one of the most important versions.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/goodbait.htm' },
      wiki('Good_Bait'),
      { label: 'Columbia JDisc: Dizzy Gillespie, January 9, 1945', url: 'https://jdisc.columbia.edu/session/dizzy-gillespie-january-9-1945' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 278. Thou Swell ─────────────────────────────
  {
    id: 'thou-swell',
    rank: 278,
    title: 'Thou Swell',
    year: 1927,
    music: ['Richard Rodgers'],
    lyrics: ['Lorenz Hart'],
    origin: 'Broadway musical A Connecticut Yankee (1927), introduced by William Gaxton and Constance Carpenter.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/thouswell.htm',
    firstRecording: {
      performer: 'Ben Selvin’s Broadway Nitelites (Franklyn Baur, vocal)',
      recorded: '1927-11-07',
      certainty: 'earliest-known',
      note: 'DAHR (Columbia matrix W144961) and the Syncopated Times dates give November 7, 1927, days after the show opened on November 3. Wikipedia lists it only as Columbia 1928 (the release). No source calls it the first recording.',
    },
    facts: [
      'The show was based on Mark Twain’s A Connecticut Yankee in King Arthur’s Court, and the song was shaky in the Philadelphia tryout; Rodgers agreed to cut it only if it could be tested once in New York, where audiences loved it.',
      'Hart mixed mock-archaic English (“Wouldst kiss me pretty?”) with modern slang.',
      'It reached number 10 in 1928 with the Ben Selvin Orchestra.',
      'Bix Beiderbecke’s April 1928 small-group record, made while he was with Paul Whiteman, is one of his best.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/thouswell.htm' },
      wiki('Thou_Swell'),
      { label: 'UCSB DAHR: Okeh matrix W400617 (Bix Beiderbecke)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000209391' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 279. It’s All Right with Me ─────────────────────────────
  {
    id: 'its-all-right-with-me',
    rank: 279,
    title: 'It’s All Right with Me',
    year: 1953,
    music: ['Cole Porter'],
    lyrics: ['Cole Porter'],
    origin: 'Broadway musical Can-Can (opened May 1953); introduced by Peter Cookson as the judge, Aristide Forestier.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/itsallrightwithme.htm',
    firstRecording: {
      performer: 'Original Broadway cast of Can-Can (Peter Cookson, vocal; Milton Rosenstock, conductor)',
      recorded: '1953-05-17',
      certainty: 'earliest-known',
      note: 'The Sondheim Guide dates the Capitol cast album (S-452) to May 17, 1953 and lists the song, sung by Cookson. A stage premiere does not count as a recording; no source calls this the first recording.',
    },
    facts: [
      'Can-Can ran 892 performances, Porter’s second-longest run after Kiss Me, Kate, and made a star of Gwen Verdon.',
      'Critics found the score minor Porter, yet this torch song’s melody shifts from major to minor over an insistent rhythm.',
      'Its lyric is a “list” song of dismissive negations, ending with an arm’s-length invitation.',
      'Frank Sinatra sang it in the 1960 film of Can-Can, and Tom Waits recorded it for the Red Hot + Blue AIDS benefit album.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/itsallrightwithme.htm' },
      wiki('It%27s_All_Right_with_Me'),
      { label: 'The Sondheim Guide: Can-Can recordings', url: 'https://www.sondheimguide.com/porter/cancanrec.html' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 280. Oleo ─────────────────────────────
  {
    id: 'oleo',
    rank: 280,
    title: 'Oleo',
    year: 1954,
    music: ['Sonny Rollins'],
    lyrics: [],
    origin: 'Hard bop “rhythm changes” theme by Sonny Rollins, introduced at Miles Davis’s Prestige session of June 1954.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/oleo.htm',
    firstRecording: {
      performer: 'Miles Davis with Sonny Rollins (Horace Silver, Percy Heath, Kenny Clarke)',
      recorded: '1954-06-29',
      certainty: 'documented',
      note: 'Wikipedia says the first version of “Oleo” was recorded by Miles Davis and Sonny Rollins in 1954; the album article dates the Van Gelder session to June 29, 1954. JazzStandards.com dates the same session to June 1954.',
    },
    facts: [
      'Rollins brought three unfinished tunes (“Oleo”, “Airegin”, “Doxy”) to a session where he was only a sideman, and all three became standards.',
      'Davis recalled that Rollins rewrote them in the studio, and that the title came from oleomargarine, the cheap butter substitute.',
      'It is a rhythm-changes tune, with the theme in the A sections played only by trumpet, sax and bass.',
      'On this record Davis took his first extended recorded solo with a Harmon mute.',
      'Rollins’s own live version at the Village Gate in July 1962 runs about 25 minutes.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/oleo.htm' },
      wiki('Oleo_(composition)'),
      wiki('Miles_Davis_with_Sonny_Rollins'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },
];
