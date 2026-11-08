// Swingster catalog, tunes #21–#30 of https://www.jazzstandards.com/compositions/index.htm
//
// How this data was put together:
// - Song background ("facts") is paraphrased from each tune's JazzStandards.com page, with a few details
//   from ClassicJazzStandards.com (CJS) and Wikipedia where noted in the sources.
// - First-recording dates are ORIGINAL session dates, never reissue dates. They come mainly from the dated
//   recording lists on CJS, cross-checked against Wikipedia and the UCSB Discography of American Historical
//   Recordings (DAHR).
// - The Spotify search API was rate-limited (about 23 hours) while this batch was being researched, before
//   any track had been matched. No recording is listed yet: every candidate version, with its documented
//   session date and the Spotify album it most likely sits on, is in research/first-recordings-021-030.md
//   under "Pending Spotify match".

import type { Song } from '../catalog.ts';
import { JS, cjs, js, wiki } from './helpers.ts';

export const songs: Song[] = [
  // ───────────────────────────── 21. How High the Moon ─────────────────────────────
  {
    id: 'how-high-the-moon',
    rank: 21,
    title: 'How High the Moon',
    year: 1940,
    music: ['Morgan Lewis'],
    lyrics: ['Nancy Hamilton'],
    origin: 'Broadway revue Two for the Show (opened February 8, 1940), sung by Alfred Drake and Frances Comstock.',
    jazzStandardsUrl: JS('howhighthemoon'),
    firstRecording: {
      performer: 'Benny Goodman and His Orchestra (Helen Forrest, vocal)',
      recorded: '1940-02-07',
      certainty: 'earliest-known',
      note: 'Recorded the day before the revue opened and issued as Columbia 35391. Wikipedia calls it the earliest recorded hit version, but no source says it was the very first recording.',
    },
    facts: [
      'Morgan Lewis wrote it as a slow ballad; jazz musicians turned it into a fast bebop showpiece.',
      'Charlie Parker’s “Ornithology” and John Coltrane’s “Satellite” are both built on its chord changes.',
      'Les Paul and Mary Ford’s multi-tracked 1951 recording, made in their home studio, spent nine weeks at No. 1.',
      'For a while it was the tune jazz musicians had recorded most, until “Body and Soul” overtook it.',
      'In 1957 the National Academy of Popular Music gave it a “Towering Song” award.',
    ],
    sources: [js('howhighthemoon'), cjs('how-high-the-moon'), wiki('How_High_the_Moon')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 22. Oh, Lady Be Good! ─────────────────────────────
  {
    id: 'oh-lady-be-good',
    rank: 22,
    title: 'Oh, Lady Be Good!',
    year: 1924,
    music: ['George Gershwin'],
    lyrics: ['Ira Gershwin'],
    origin: 'Broadway musical Lady, Be Good! (opened December 1, 1924, Liberty Theatre), introduced by Walter Catlett.',
    jazzStandardsUrl: JS('ohladybegood'),
    firstRecording: {
      performer: 'Carl Fenton and His Orchestra',
      recorded: '1924-12-11',
      certainty: 'earliest-known',
      note: 'An instrumental on Brunswick, ten days after the show opened. Ben Bernie (December 18) and Paul Whiteman (December 29) recorded it within the same month.',
    },
    facts: [
      'The show starred Fred and Adele Astaire and ran for 330 performances.',
      'Gershwin marked it to be played slowly and gracefully, but jazz musicians made it a fast swing number.',
      'In 1925 it charted three times: Paul Whiteman reached No. 2, Carl Fenton No. 9 and Cliff Edwards No. 13.',
      'A 1936 Count Basie small group, recorded as Jones-Smith Incorporated, gave Lester Young one of his most celebrated early solos on it.',
      'The 1941 MGM film Lady Be Good kept only this song and “Fascinating Rhythm” from the original score.',
    ],
    sources: [js('ohladybegood'), cjs('oh-lady-be-good'), wiki('Oh,_Lady_Be_Good!')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 23. Take the "A" Train ─────────────────────────────
  {
    id: 'take-the-a-train',
    rank: 23,
    title: 'Take the "A" Train',
    year: 1941,
    music: ['Billy Strayhorn'],
    lyrics: ['Billy Strayhorn'],
    origin: 'Written for Duke Ellington’s orchestra in 1941, during the ASCAP radio dispute; it became the band’s theme song.',
    jazzStandardsUrl: JS('taketheatrain'),
    firstRecording: {
      performer: 'Duke Ellington and His Famous Orchestra',
      recorded: '1941-01-15',
      certainty: 'documented',
      note: 'CJS says the band first recorded it, as an instrumental, at RCA’s Hollywood studios on January 15, 1941. The commercially issued Victor version (Victor 27380) was a different recording, made on February 15, 1941.',
    },
    facts: [
      'Strayhorn nearly threw it away, thinking it sounded too much like Fletcher Henderson; Mercer Ellington rescued it.',
      'Because of a licensing fight with ASCAP, Ellington could not broadcast his own tunes in 1941, so he relied on new pieces by Strayhorn and Mercer, who were with the rival BMI.',
      'The title points to the subway line that ran to Sugar Hill in Harlem; Strayhorn said it was a tip to take the A train rather than the D.',
      'The 1941 Victor record, with Ray Nance’s trumpet solo, reached No. 11 and charted again in 1943; it entered the Grammy Hall of Fame in 1976.',
    ],
    sources: [js('taketheatrain'), cjs('take-the-a-train'), wiki('Take_the_%22A%22_Train')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 24. Embraceable You ─────────────────────────────
  {
    id: 'embraceable-you',
    rank: 24,
    title: 'Embraceable You',
    year: 1930,
    music: ['George Gershwin'],
    lyrics: ['Ira Gershwin'],
    origin: 'Broadway musical Girl Crazy (opened October 14, 1930, Alvin Theatre), introduced by Ginger Rogers and Allen Kearns.',
    jazzStandardsUrl: JS('embraceableyou'),
    firstRecording: {
      performer: 'Red Nichols and His Orchestra (Dick Robertson, vocal)',
      recorded: '1930-10-23',
      certainty: 'earliest-known',
      note: 'Recorded nine days after Girl Crazy opened and issued as Brunswick 4957, with “I Got Rhythm” on the other side. CJS lists the band under its pseudonym The Captivators; DAHR gives the same date.',
    },
    facts: [
      'Gershwin wrote the music in 1928 for a Ziegfeld show based on the play East Is West; that show was never produced, and the song waited for Girl Crazy.',
      'Girl Crazy’s pit band was Red Nichols’ group, with Benny Goodman, Glenn Miller, Jack Teagarden, Jimmy Dorsey and Gene Krupa.',
      'Nichols’ 1930 record reached No. 2, outselling its flip side, “I Got Rhythm”.',
      'Bobby Hackett’s late-1930s recordings are credited with making jazz musicians notice the tune.',
      'Billie Holiday’s 1944 Commodore recording entered the Grammy Hall of Fame in 2005.',
    ],
    sources: [js('embraceableyou'), cjs('embraceable-you'), wiki('Embraceable_You')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 25. On Green Dolphin Street ─────────────────────────────
  {
    id: 'on-green-dolphin-street',
    rank: 25,
    title: 'On Green Dolphin Street',
    year: 1947,
    music: ['Bronislau Kaper'],
    lyrics: ['Ned Washington'],
    origin: 'Main theme of the MGM film Green Dolphin Street (1947), from Elizabeth Goudge’s novel.',
    jazzStandardsUrl: JS('ongreendolphinstreet'),
    firstRecording: {
      performer: 'Jimmy Dorsey and His Orchestra (Bill Lawrence, vocal)',
      recorded: '1947',
      certainty: 'earliest-known',
      note: 'No session date was found. CJS gives October 15, 1947, but that is the film’s New York premiere date, so only the year is used. The record charted at No. 25 in January 1948.',
    },
    facts: [
      'The film was the top box-office draw of 1947 and won an Academy Award for its special effects.',
      'Even with Ned Washington’s lyric, the theme flopped at first: only Jimmy Dorsey’s version charted, for a single week.',
      'Miles Davis’ 1958 sextet recording, more than ten years later, is what made it a jazz standard.',
      'Players often put the A sections over a vamp or Latin feel and swing the contrasting sections.',
      'It is mostly played instrumentally, partly because singers find its melody hard to keep in tune.',
    ],
    sources: [js('ongreendolphinstreet'), cjs('on-green-dolphin-street'), wiki('On_Green_Dolphin_Street_(song)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 26. Tenderly ─────────────────────────────
  {
    id: 'tenderly',
    rank: 26,
    title: 'Tenderly',
    year: 1946,
    music: ['Walter Gross'],
    lyrics: ['Jack Lawrence'],
    origin: 'Not written for a show: pianist Walter Gross’s instrumental “Walter’s Melody”, given words by Jack Lawrence.',
    jazzStandardsUrl: JS('tenderly'),
    firstRecording: {
      performer: 'Dick Farney',
      recorded: '1947-06-15',
      certainty: 'documented',
      note: 'Wikipedia states that the Brazilian singer and pianist recorded it first; Sarah Vaughan’s better-known version followed on July 2, 1947.',
    },
    facts: [
      'Gross played the melody for friends as “Walter’s Melody”; singer Margaret Whiting introduced him to lyricist Jack Lawrence, and Gross at first objected to the title.',
      'As head of artists and repertoire at Musicraft, Gross had Sarah Vaughan record it in 1947; it became her first solo hit.',
      'Rosemary Clooney’s 1952 record sold a million copies, and she called it the most technically satisfying record she ever made.',
      'In a 1953 Billboard poll of disc jockeys it ranked among the best popular songs of all time.',
      'Many of its key melody notes are colour tones such as major sevenths and raised elevenths, which gives it an Impressionist flavour.',
    ],
    sources: [js('tenderly'), cjs('tenderly'), wiki('Tenderly')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 27. The Way You Look Tonight ─────────────────────────────
  {
    id: 'the-way-you-look-tonight',
    rank: 27,
    title: 'The Way You Look Tonight',
    year: 1936,
    music: ['Jerome Kern'],
    lyrics: ['Dorothy Fields'],
    origin: 'RKO film Swing Time (1936), introduced by Fred Astaire.',
    jazzStandardsUrl: JS('thewayyoulooktonight'),
    firstRecording: {
      performer: 'Guy Lombardo and His Royal Canadians (Carmen Lombardo, vocal)',
      recorded: '1936-07-24',
      certainty: 'earliest-known',
      note: 'The earliest date on CJS, two days before Fred Astaire recorded his No. 1 hit version (July 26, 1936). No source names either as the first.',
    },
    facts: [
      'In Swing Time, Astaire sings it to Ginger Rogers while her hair is full of shampoo.',
      'It won the 1936 Academy Award for Best Song, beating “I’ve Got You Under My Skin” and “Pennies from Heaven”.',
      'Astaire’s record held No. 1 for six weeks, and Billie Holiday’s version with Teddy Wilson reached No. 3.',
      'Its harmony is a dressed-up I–vi–ii–V pattern, and the bridge moves to the distant key of G-flat.',
    ],
    sources: [js('thewayyoulooktonight'), cjs('the-way-look-tonight-1'), wiki('The_Way_You_Look_Tonight')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 28. These Foolish Things ─────────────────────────────
  {
    id: 'these-foolish-things',
    rank: 28,
    title: 'These Foolish Things',
    year: 1936,
    music: ['Jack Strachey', 'Harry Link'],
    lyrics: ['Eric Maschwitz'],
    origin: 'London revue Spread It Abroad (opened April 1, 1936, Saville Theatre), sung by Dorothy Dickson.',
    jazzStandardsUrl: JS('thesefoolishthings'),
    firstRecording: {
      performer: 'Leslie “Hutch” Hutchinson',
      recorded: '1936',
      certainty: 'documented',
      note: 'Wikipedia, citing Maschwitz’s memoir, says Hutch found the song on a piano at the BBC and made the first recording, which turned it into a hit. No exact date was found; one 78 listing dates his Parlophone issue to February 1936, while Wikipedia names HMV.',
    },
    facts: [
      'Maschwitz, then head of variety at the BBC, wrote the lyric under the pen name Holt Marvell.',
      'Jean Sablon was meant to introduce it, but he was in America doing radio when the delayed revue opened, so Dorothy Dickson sang it.',
      'Five American versions charted in 1936; Benny Goodman’s, sung by Helen Ward, spent two weeks at No. 1.',
      'It is a list song: each line names a small object or moment that brings back a lost love.',
      'Its chords follow the I–vi–ii–V pattern also heard in “I Got Rhythm”, with a minor twist in the bridge.',
    ],
    sources: [js('thesefoolishthings'), cjs('these-foolish-things'), wiki('These_Foolish_Things_(Remind_Me_of_You)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 29. I'll Remember April ─────────────────────────────
  {
    id: 'ill-remember-april',
    rank: 29,
    title: 'I’ll Remember April',
    year: 1941,
    music: ['Gene de Paul'],
    lyrics: ['Don Raye', 'Patricia Johnston'],
    origin: 'Abbott and Costello film Ride ’Em Cowboy (released February 1942), sung by Dick Foran.',
    jazzStandardsUrl: JS('illrememberapril'),
    firstRecording: {
      performer: 'Woody Herman and His Orchestra (Woody Herman, vocal)',
      recorded: '1941-08-28',
      certainty: 'earliest-known',
      note: 'Decca matrix DLA 2706, issued as Decca 4135, recorded months before the film came out. CJS and DAHR agree on the date; no source calls it the first.',
    },
    facts: [
      'Its 48-bar form is longer than the usual 32-bar song, which makes it harder to memorise.',
      'Bud Powell and Charlie Parker made it a bebop vehicle in the late 1940s.',
      'The bridge opens with a false key change to B-flat before working its way home.',
      'Modern players often use a Latin vamp for the intro, the ending and the start of each A section.',
      'Ride ’Em Cowboy was also Ella Fitzgerald’s first film, in which she sang “A-Tisket, A-Tasket”.',
    ],
    sources: [js('illrememberapril'), cjs('i-ll-remember-april'), wiki('I%27ll_Remember_April_(song)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 30. Love for Sale ─────────────────────────────
  {
    id: 'love-for-sale',
    rank: 30,
    title: 'Love for Sale',
    year: 1930,
    music: ['Cole Porter'],
    lyrics: ['Cole Porter'],
    origin: 'Broadway musical The New Yorkers (opened December 8, 1930), introduced by Kathryn Crawford.',
    jazzStandardsUrl: JS('loveforsale'),
    firstRecording: {
      performer: 'Fred Waring’s Pennsylvanians (Three Waring Girls, vocal)',
      recorded: '1930-12-24',
      certainty: 'earliest-known',
      note: 'Victor matrix BVE-67733, issued as Victor 22598. CJS and DAHR agree on the date. One website claims an earlier Jack Hylton recording, but no other source confirms it.',
    },
    facts: [
      'Critics were shocked by a white actress singing frankly as a streetwalker, so in January 1931 the scene was moved to the Cotton Club and given to Elizabeth Welch.',
      'Radio refused to play it, which only made it more popular; Walter Winchell plugged it in his column.',
      'Libby Holman’s 1931 record reached No. 5 and Fred Waring’s No. 14.',
      'The melody moves between minor and major over slow-changing chords, which makes it a favourite for improvising.',
    ],
    sources: [js('loveforsale'), cjs('love-for-sale'), wiki('Love_for_Sale_(song)')],
    // TODO pending Spotify match
    recordings: [],
  },
];
