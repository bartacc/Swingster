// Swingster catalog, tunes #521–#540 of https://www.jazzstandards.com/compositions-5/ (LIGHT tier)
//
// How this data was put together:
// - JazzStandards.com has only a stub page for these tunes (credits and a few audio samples). Credits come
//   from those stubs; "facts" are paraphrased from Wikipedia song/album articles (ClassicJazzStandards.com
//   has no page for any tune in this batch).
// - First-recording dates are ORIGINAL session dates from Wikipedia, DAHR and discography listings, never
//   reissue dates. Where no source gives a dated recording, firstRecording is null.
// - Spotify matching is not done: every song's recordings list is empty. The candidate versions are listed
//   under "Pending Spotify match" in research/first-recordings-521-540.md.

import type { Song } from '../catalog.ts';
import { wiki } from './helpers.ts';

const JSU = (slug: string) => ({
  label: 'JazzStandards.com',
  url: `https://www.jazzstandards.com/compositions-5/${slug}.htm`,
});

export const songs: Song[] = [
  {
    id: 'dont-take-your-love-from-me',
    rank: 521,
    title: 'Don’t Take Your Love from Me',
    year: 1941,
    music: ['Henry Nemo'],
    lyrics: ['Henry Nemo'],
    origin: 'Popular song by Henry Nemo, published in 1941 by M. Witmark & Sons; Joan Brooks is billed on the sheet music as its introducer.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/donttakeyourlovefromme.htm',
    firstRecording: {
      performer: 'Mildred Bailey',
      recorded: '1940-01-25',
      certainty: 'earliest-known',
      note: 'Columbia 35921, recorded before the song was published in 1941 (Wikipedia). No source calls it the first recording in so many words.',
    },
    facts: [
      'Mildred Bailey recorded it in January 1940, over a year before the sheet music was published.',
      'Singer Joan Brooks is named on the published sheet music as having introduced and featured the song.',
      'Artie Shaw’s 1941 Victor record with Lena Horne and Harry James’s 1941 Columbia record were early hits for the tune; Frank Sinatra revisited it on Come Swing with Me! (1961).',
    ],
    sources: [JSU('donttakeyourlovefromme'), wiki('Don%27t_Take_Your_Love_from_Me')],
    // TODO pending Spotify match
    recordings: [],
  },
  {
    id: 'until-i-met-you-corner-pocket',
    rank: 522,
    title: 'Until I Met You (Corner Pocket)',
    year: 1956,
    music: ['Freddie Green'],
    lyrics: ['Donald E. Wolf'],
    origin: 'Count Basie–band instrumental by guitarist Freddie Green, titled “Corner Pocket”; lyrics were added later for the vocal version.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/untilimetyou.htm',
    firstRecording: {
      performer: 'Joe Newman (with Freddie Green)',
      recorded: '1955-02-08',
      certainty: 'earliest-known',
      note: 'Earliest dated recording found: a freddiegreen.org discography lists “Corner Pocket” on a 1955-02-08 Joe Newman session (RCA). Basie’s well-known version is on April in Paris (Verve, released 1956/57; session date not found). Recorded as the instrumental “Corner Pocket”. No source calls any recording the first. JazzStandards.com dates the tune 1956; Wikipedia says 1955.',
    },
    facts: [
      'The instrumental “Corner Pocket” came first; the title “Until I Met You” belongs to the later vocal version with Donald Wolf’s lyrics.',
      'Sarah Vaughan made the first vocal recording, with the Basie orchestra, in 1961.',
      'The Manhattan Transfer recorded a vocalese version with Jon Hendricks’s lyrics on Mecca for Moderns (1981), which won a Grammy.',
    ],
    sources: [
      JSU('untilimetyou'),
      wiki('Corner_Pocket'),
      { label: 'Freddie Green discography by date', url: 'https://freddiegreen.org/discog_date.html' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },
  {
    id: 'au-privave',
    rank: 523,
    title: 'Au Privave',
    year: 1951,
    music: ['Charlie Parker'],
    lyrics: [],
    origin: 'Bebop blues by Charlie Parker, recorded in 1951.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/auprivave.htm',
    firstRecording: {
      performer: 'Charlie Parker Quintet',
      recorded: '1951-01-17',
      certainty: 'earliest-known',
      note: 'New York City session with Miles Davis, Walter Bishop Jr., Teddy Kotick and Max Roach (Wikipedia; discography listings agree). Parker is the composer; no source says “first recording” outright.',
    },
    facts: [
      'Parker cut it on January 17, 1951, in a quintet with Miles Davis, Walter Bishop Jr., Teddy Kotick and Max Roach.',
      'The title’s meaning is unknown; “Privave” is not a French word, though Parker liked playing with words in titles.',
      'Max Roach recorded the tune under the variant title “Après Vous” (After You).',
    ],
    sources: [JSU('auprivave'), wiki('Au_Privave')],
    // TODO pending Spotify match
    recordings: [],
  },
  {
    id: 'smile',
    rank: 524,
    title: 'Smile',
    year: 1954,
    music: ['Charles Chaplin'],
    lyrics: ['Geoffrey Parsons', 'John Turner'],
    origin: 'Instrumental theme from Charlie Chaplin’s film Modern Times (1936), given lyrics and a title in 1954.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/smile.htm',
    firstRecording: {
      performer: 'Nat King Cole',
      recorded: '1954',
      certainty: 'earliest-known',
      note: 'First version with lyrics (Wikipedia); a MusicBrainz listing dates the Nelson Riddle-arranged Capitol session 1954-07-27, but only that one crowd-edited source gives the day. The 1936 Modern Times instrumental theme is a film score, not counted here.',
    },
    facts: [
      'Chaplin composed the melody with David Raksin for Modern Times (1936), reportedly inspired by a love duet from Puccini’s Tosca.',
      'John Turner and Geoffrey Parsons added words and the title “Smile” in 1954.',
      'Nat King Cole’s 1954 record was the first with lyrics and reached No. 10 in the US and No. 2 in the UK.',
    ],
    sources: [JSU('smile'), wiki('Smile_(Charlie_Chaplin_song)')],
    // TODO pending Spotify match
    recordings: [],
  },
  {
    id: 'youre-mine-you',
    rank: 525,
    title: 'You’re Mine You',
    year: 1933,
    music: ['Johnny Green'],
    lyrics: ['Edward Heyman'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/youremineyou.htm',
    firstRecording: {
      performer: 'Gertrude Niesen (with Johnny Green)',
      recorded: '1933-02-09',
      certainty: 'earliest-known',
      note: 'Columbia matrix W152376 take 2, dated 1933-02-09 by DAHR; the composer is credited alongside the singer. Guy Lombardo’s version followed on 1933-02-16 (per a SecondHandSongs listing). No source calls it the first.',
    },
    facts: [
      'Johnny Green and Edward Heyman also wrote “Body and Soul” (1930) and “Out of Nowhere” (1931).',
      'Sarah Vaughan used the song as the title of her 1962 Roulette album, arranged and conducted by Quincy Jones.',
    ],
    sources: [
      JSU('youremineyou'),
      wiki('You%27re_Mine_You', 'Wikipedia (Sarah Vaughan album)'),
      { label: 'UCSB DAHR: Columbia matrix W152376', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000041871' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },
  {
    id: 'last-night-when-we-were-young',
    rank: 526,
    title: 'Last Night When We Were Young',
    year: 1937,
    music: ['Harold Arlen'],
    lyrics: ['Yip Harburg'],
    origin: 'Written for the film Metropolitan (1935), starring Lawrence Tibbett; cut from the finished picture.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/lastnightwhenwewereyoung.htm',
    firstRecording: {
      performer: 'Lawrence Tibbett',
      recorded: '1935-10-09',
      certainty: 'earliest-known',
      note: 'Per Wikipedia. The song was written in 1935 for the film Metropolitan, so this session predates the 1937 year JazzStandards.com gives. No source calls it the first.',
    },
    facts: [
      'Tibbett’s vocal was dropped from the film Metropolitan, though the melody plays instrumentally behind the credits.',
      'Arlen counted it among his favorites of his own songs.',
      'Judy Garland recorded it twice, and Frank Sinatra made it a centerpiece of In the Wee Small Hours (1955).',
    ],
    sources: [JSU('lastnightwhenwewereyoung'), wiki('Last_Night_When_We_Were_Young')],
    // TODO pending Spotify match
    recordings: [],
  },
  {
    id: 'its-easy-to-remember',
    rank: 527,
    title: 'It’s Easy to Remember',
    year: 1935,
    music: ['Richard Rodgers'],
    lyrics: ['Lorenz Hart'],
    origin: 'Film Mississippi (1935), introduced by Bing Crosby.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/itseasytoremember.htm',
    firstRecording: {
      performer: 'Bing Crosby',
      recorded: '1935-02-21',
      certainty: 'earliest-known',
      note: 'Decca session with Georgie Stoll’s orchestra (Wikipedia). Crosby introduced it in the film; no source calls the record the first.',
    },
    facts: [
      'Rodgers and Hart wrote it for Mississippi, a film starring Bing Crosby and W. C. Fields.',
      'Crosby’s Decca record topped the charts of the day.',
      'John Coltrane recorded it on Ballads (1962), and Keith Jarrett played it live at the Deer Head Inn in 1992.',
    ],
    sources: [JSU('itseasytoremember'), wiki('It%27s_Easy_to_Remember')],
    // TODO pending Spotify match
    recordings: [],
  },
  {
    id: 'i-gotta-right-to-sing-the-blues',
    rank: 528,
    title: 'I Gotta Right to Sing the Blues',
    year: 1932,
    music: ['Harold Arlen'],
    lyrics: ['Ted Koehler'],
    origin: 'Published in 1932 for the Broadway revue Earl Carroll’s Vanities.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/igottarighttosingtheblues.htm',
    firstRecording: {
      performer: 'Ethel Merman (with Nat Shilkret’s orchestra)',
      recorded: '1932-09-29',
      certainty: 'earliest-known',
      note: 'Per Wikipedia, her first solo session. No source calls it the first recording of the song.',
    },
    facts: [
      'Ethel Merman recorded it at her first solo session in September 1932, with Nat Shilkret’s orchestra.',
      'The biggest 1933–34 versions came from Cab Calloway, Louis Armstrong and Benny Goodman (with Jack Teagarden).',
      'It became a standard in both the jazz and blues repertoires; Billie Holiday recorded it in 1939.',
    ],
    sources: [JSU('igottarighttosingtheblues'), wiki('I_Gotta_Right_to_Sing_the_Blues')],
    // TODO pending Spotify match
    recordings: [],
  },
  {
    id: 'bouncin-with-bud',
    rank: 529,
    title: 'Bouncin’ with Bud',
    year: 1947,
    music: ['Walter Gilbert Fuller', 'Bud Powell'],
    lyrics: [],
    origin: 'Bebop theme by Bud Powell and Gil Fuller, first recorded as “Bebop in Pastel”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/bouncinwithbud.htm',
    firstRecording: {
      performer: 'Bud Powell',
      recorded: '1946-08-23',
      certainty: 'earliest-known',
      note: 'Recorded for Savoy as “Bebop in Pastel” (Wikipedia). The 1949 Blue Note session is often mistaken for the original but is where the “Bouncing with Bud” title debuted. JazzStandards.com dates the tune 1947.',
    },
    facts: [
      'Powell recorded the tune on August 23, 1946, under the title “Bebop in Pastel”.',
      'The 1949 Blue Note version (August 9, 1949, with Fats Navarro and Sonny Rollins) carried the “Bouncing with Bud” title and is often wrongly taken as the original.',
      'It is an A-A’-B-A’ theme in B-flat with an eight-bar interlude not used for solos.',
    ],
    sources: [JSU('bouncinwithbud'), wiki('Bouncin%27_with_Bud')],
    // TODO pending Spotify match
    recordings: [],
  },
  {
    id: 'the-lamp-is-low',
    rank: 530,
    title: 'The Lamp Is Low',
    year: 1939,
    music: ['Peter De Rose', 'Maurice Joseph Ravel', 'Bert A. Shefter'],
    lyrics: ['Mitchell Parish'],
    origin: 'Popular song adapted from Maurice Ravel’s Pavane pour une infante défunte.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/thelampislow.htm',
    firstRecording: {
      performer: 'Mildred Bailey',
      recorded: '1939-04-24',
      certainty: 'earliest-known',
      note: 'Vocalion 4845 (Wikipedia). No source calls it the first.',
    },
    facts: [
      'The melody is borrowed from Ravel’s Pavane pour une infante défunte; Peter DeRose and Bert Shefter adapted it and Mitchell Parish wrote the words.',
      'Tommy Dorsey’s version with Jack Leonard (May 1, 1939) was a hit, spending nine weeks on the hit parade.',
      'Glenn Miller, Kay Kyser and Jimmy Dorsey all recorded it within weeks in spring 1939.',
    ],
    sources: [JSU('thelampislow'), wiki('The_Lamp_Is_Low')],
    // TODO pending Spotify match
    recordings: [],
  },
  {
    id: 'ill-get-by-as-long-as-i-have-you',
    rank: 531,
    title: 'I’ll Get By (As Long As I Have You)',
    year: 1928,
    music: ['Fred Ahlert'],
    lyrics: ['Roy Turk'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/illgetby.htm',
    firstRecording: {
      performer: 'Ben Bernie and His Orchestra',
      recorded: '1928-12-20',
      certainty: 'earliest-known',
      note: 'Brunswick (Wikipedia); the Ipana Troubadors with Bing Crosby followed on 1928-12-28. Dates for Nick Lucas and Aileen Stanley are not given, so they may be as early.',
    },
    facts: [
      'The song was published in 1928; Ben Bernie and the Ipana Troubadors (with Bing Crosby) recorded it that December.',
      'Harry James’s hit with Dick Haymes reached No. 1 in 1944 but was an April 1941 recording reissued during the musicians’ strike.',
      'Judy Garland sang it in A Star Is Born (1954), and it also appeared in A Guy Named Joe (1943) and Follow the Boys (1944).',
    ],
    sources: [JSU('illgetby'), wiki('I%27ll_Get_By_(As_Long_as_I_Have_You)')],
    // TODO pending Spotify match
    recordings: [],
  },
  {
    id: 'afternoon-in-paris',
    rank: 532,
    title: 'Afternoon in Paris',
    year: 1949,
    music: ['John Lewis'],
    lyrics: [],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/afternooninparis.htm',
    firstRecording: {
      performer: 'Jay Jay Johnson’s Boppers (with Sonny Stitt and John Lewis)',
      recorded: '1949-10-17',
      certainty: 'earliest-known',
      note: 'Sweep: New York session of October 17, 1949 (Prestige/New Jazz; take 2 issued on New Jazz 820), per jazzdisco.org’s Prestige 1949 discography: J.J. Johnson, Sonny Stitt, John Lewis, Nelson Boyd, Max Roach. Earliest session found; the composer is on piano.',
    },
    facts: [
      'It is a 32-bar AABA tune usually played in C, with phrases that shift the tonal center to B-flat and A-flat.',
      'A 2009 paper by Rohrmeier and Cross analyzes its harmonic structure.',
    ],
    sources: [JSU('afternooninparis'), wiki('Afternoon_in_Paris'), { label: 'jazzdisco.org: Prestige discography 1949', url: 'https://www.jazzdisco.org/prestige-records/discography-1949' }],
    // TODO pending Spotify match
    recordings: [],
  },
  {
    id: 'one-note-samba',
    rank: 533,
    title: 'One Note Samba',
    year: 1961,
    music: ['Antonio Carlos Jobim'],
    lyrics: ['Newton Mendonça', 'Jon Hendricks'],
    origin: 'Bossa nova by Jobim, “Samba de uma nota só”, with Portuguese words by Newton Mendonça and English words by Jon Hendricks.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/onenotesamba.htm',
    firstRecording: {
      performer: 'João Gilberto',
      recorded: '1960',
      certainty: 'earliest-known',
      note: 'Wikipedia gives only the year (1960) and tags it “citation needed”; Sylvia Telles also recorded it in 1960. Recorded under the Portuguese title “Samba de uma nota só”. JazzStandards.com dates the tune 1961.',
    },
    facts: [
      'The title refers to the melody, which starts with a long run of one repeated note over a descending chord progression.',
      'Stan Getz and Charlie Byrd’s Jazz Samba (1962), which includes it, won a Grammy and topped the Billboard 200 in 1963.',
      'The tune was heard in a 1963 episode of the TV series Naked City.',
    ],
    sources: [JSU('onenotesamba'), wiki('One_Note_Samba')],
    // TODO pending Spotify match
    recordings: [],
  },
  {
    id: 'ooh-what-a-little-moonlight-can-do',
    rank: 534,
    title: '(Ooh) What a Little Moonlight Can Do',
    year: 1934,
    music: ['Harry M. Woods'],
    lyrics: ['Harry M. Woods'],
    origin: 'Written in London for the British film Road House (1934), where Violet Loraine sang it.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/whatalittlemoonlightcando.htm',
    firstRecording: {
      performer: 'Lew Stone and His Band (Al Bowlly, vocal)',
      recorded: '1934-08-03',
      certainty: 'earliest-known',
      note: 'Decca F-5270, recorded in London (Wikipedia). No source calls it the first.',
    },
    facts: [
      'Harry Woods wrote it during a three-year stay in London, for Gaumont British’s film Road House.',
      'Billie Holiday’s July 2, 1935 record with Teddy Wilson’s orchestra made the US charts and became her signature piece; it omits the film’s introductory verse.',
      'Holiday re-recorded it in 1954.',
    ],
    sources: [JSU('whatalittlemoonlightcando'), wiki('What_a_Little_Moonlight_Can_Do')],
    // TODO pending Spotify match
    recordings: [],
  },
  {
    id: 'goin-to-chicago-blues',
    rank: 535,
    title: 'Goin’ to Chicago Blues',
    year: 1941,
    music: ['Count Basie', 'Jimmy Rushing'],
    lyrics: ['Count Basie', 'Jimmy Rushing'],
    origin: 'Blues feature for Jimmy Rushing with the Count Basie orchestra.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/gointochicagoblues.htm',
    firstRecording: {
      performer: 'Count Basie and His Orchestra (Jimmy Rushing, vocal)',
      recorded: '1941',
      certainty: 'earliest-known',
      note: 'A search snippet from SecondHandSongs gives 1941-04-10 (Okeh), but I could not open the page to confirm, and one track listing shows a Basie “Goin’ to Chicago” dated 1939-02-13, so the exact day is unverified. Only the year is stated.',
    },
    facts: [
      'Wikipedia counts it among Jimmy Rushing’s best-known recordings with Count Basie.',
      'Joe Turner also recorded it in 1941, with the Freddie Slack Trio.',
    ],
    sources: [JSU('gointochicagoblues'), wiki('Jimmy_Rushing')],
    // TODO pending Spotify match
    recordings: [],
  },
  {
    id: 'with-a-song-in-my-heart',
    rank: 536,
    title: 'With a Song in My Heart',
    year: 1929,
    music: ['Richard Rodgers'],
    lyrics: ['Lorenz Hart'],
    origin: 'Broadway musical Spring Is Here (opened March 1929), introduced by John Hundley and Lillian Taiz.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/withasonginmyheart.htm',
    firstRecording: {
      performer: 'Leo Reisman and His Orchestra (Ran Weeks, vocal)',
      recorded: '1929-03-18',
      certainty: 'earliest-known',
      note: 'Sweep: Victor matrix BVE-50949, take 2, recorded March 18, 1929 and issued on Victor 21923 (DAHR, via search results). Other 1929 versions found in DAHR (Ted Bartell, Johnny Fulton, James Melton on Columbia; Brunswick Salon Orchestra) carry later matrix numbers; no earlier session found.',
    },
    facts: [
      'It comes from the 1929 Rodgers and Hart musical Spring Is Here; John Hundley and Lillian Taiz introduced it on Broadway.',
      'Lawrence Gray sang it in the 1930 film version.',
      'Leo Reisman’s was the most popular 1929 recording; Ella Fitzgerald included it on her Rodgers and Hart Songbook (1956).',
    ],
    sources: [JSU('withasonginmyheart'), wiki('With_a_Song_in_My_Heart_(song)'), { label: 'UCSB DAHR: Victor matrix BVE-50949 (Reisman)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800024105' }],
    // TODO pending Spotify match
    recordings: [],
  },
  {
    id: 'four',
    rank: 537,
    title: 'Four',
    year: 1954,
    music: ['Miles Davis'],
    lyrics: [],
    origin: 'Instrumental credited to Miles Davis; first recorded for Prestige.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/four.htm',
    firstRecording: {
      performer: 'Miles Davis Quartet',
      recorded: '1954-03-15',
      certainty: 'earliest-known',
      note: 'Miles Davis, Horace Silver, Percy Heath, Art Blakey; Prestige (later on Blue Haze). Wikipedia’s Blue Haze article puts “Four” on March 15; the Four article says March 15 and April 3, so March 15 is used. No source calls it the first outright.',
    },
    facts: [
      'Davis is the credited composer, but saxophonist Eddie “Cleanhead” Vinson has been widely said to have written it.',
      'Davis recorded it at a 1954 Prestige session with Horace Silver, Percy Heath and Art Blakey.',
      'Lambert, Hendricks & Ross used Davis’s solo for a vocalese version on The Swingers (1958).',
    ],
    sources: [JSU('four'), wiki('Four_(composition)'), wiki('Blue_Haze')],
    // TODO pending Spotify match
    recordings: [],
  },
  {
    id: 'nobody-knows-the-trouble-ive-seen',
    rank: 538,
    title: 'Nobody Knows the Trouble I’ve Seen',
    year: null,
    music: ['Traditional'],
    lyrics: [],
    origin: 'African American spiritual from the era of slavery.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/nobodyknowsthetroubleiveseen.htm',
    firstRecording: {
      performer: 'Tuskegee Institute Singers',
      recorded: '1916-02-14',
      certainty: 'earliest-known',
      note: 'Sweep: Victor matrix B-16516, take 2 recorded in Camden on February 14, 1916 and issued on Victor 18237 (DAHR, via search results; one DAHR listing gives 9/20/1915 for the matrix, probably an unissued first take). The next dated version found is Oscar Seagle’s Columbia recording of the Burleigh arrangement, November 21, 1917. Fisk Jubilee singers recorded spirituals from 1909 on, but no dated Fisk recording of this song was found.',
    },
    facts: [
      'The spiritual dates from slavery but was first published in 1866 in The Child at Home, described there as a hymn sung by freedmen.',
      'It appeared in Slave Songs of the United States (1867) under the title “Nobody Knows the Trouble I’ve Had”.',
      'Florence Price quoted it directly in her Mississippi River Suite (1934).',
    ],
    sources: [JSU('nobodyknowsthetroubleiveseen'), wiki('Nobody_Knows_the_Trouble_I%27ve_Seen'), { label: 'UCSB DAHR: Victor matrix B-16516 (Tuskegee Institute Singers)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/700001511' }, { label: 'UCSB DAHR: Columbia matrix 77522 (Oscar Seagle)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000025304' }],
    // TODO pending Spotify match
    recordings: [],
  },
  {
    id: 'bess-you-is-my-woman-now',
    rank: 539,
    title: 'Bess, You Is My Woman Now',
    year: 1935,
    music: ['George Gershwin'],
    lyrics: ['Ira Gershwin', 'DuBose Heyward'],
    origin: 'Love duet from Gershwin’s opera Porgy and Bess (1935).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/bessyouismywomannow.htm',
    firstRecording: {
      performer: 'Lawrence Tibbett and Helen Jepson (cond. Alexander Smallens)',
      recorded: '1935-10',
      certainty: 'earliest-known',
      note: 'Castalbums lists the Tibbett/Jepson session as 1935-10-14 and SecondHandSongs lists it as the first release; the day is not confirmed by a second source, so only the month is given. The Todd Duncan/Anne Brown Decca recording is later (DAHR: 1940-05-15). The opera premiered on stage 1935-09-30.',
    },
    facts: [
      'Porgy and Bess affirm their love to each other in this duet; critic Carlton Jones called it the most beautiful duet in American folk music.',
      'Geoffrey Block sees it as the opera’s one scene of unclouded optimism about the couple’s future.',
      'Ella Fitzgerald and Louis Armstrong recorded it in 1959, and Harry James had a 1954 version on Trumpet After Midnight.',
    ],
    sources: [
      JSU('bessyouismywomannow'),
      wiki('Bess,_You_Is_My_Woman_Now'),
      { label: 'Castalbums: Selections from Porgy and Bess', url: 'https://castalbums.org/releases/13800' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },
  {
    id: 'whispering',
    rank: 540,
    title: 'Whispering',
    year: 1920,
    music: ['John Schonberger'],
    lyrics: ['Malvin Schonberger', 'Richard Coburn'],
    origin: 'Popular song published in 1920 by Sherman, Clay & Co. of San Francisco; made famous by Paul Whiteman.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/whispering.htm',
    firstRecording: {
      performer: 'Ray Miller and His Black and White Melody Boys',
      recorded: '1920-07',
      certainty: 'earliest-known',
      note: 'Wikipedia (citing TJD Online) gives the earliest band recording as Okeh 4167-A, “around July 16, 1920”; the day is approximate. Paul Whiteman’s famous Victor master is 1920-08-23 (DAHR matrix B-24393, take 9; an earlier 1920-08-09 attempt was destroyed). George Gershwin’s Sept 1919 piano roll is a roll, not a recording.',
    },
    facts: [
      'Whiteman’s record was No. 1 for eleven weeks and sold more than two million copies.',
      'The copyright credits John and Malvin Schonberger, while the sheet music credits Richard Coburn and Vincent Rose as lyricists.',
      'The Library of Congress added Whiteman’s record to the National Recording Registry in 2020; it also entered the Grammy Hall of Fame in 1998.',
    ],
    sources: [
      JSU('whispering'),
      wiki('Whispering_(song)'),
      { label: 'UCSB DAHR: Victor matrix B-24393', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/700009606' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },
];
