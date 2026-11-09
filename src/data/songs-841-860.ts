// Swingster catalog, tunes #841–#860 of https://www.jazzstandards.com/compositions/index.htm (LIGHT tier)
//
// How this data was put together:
// - JazzStandards.com has only a stub page for these tunes (credits and a few audio samples), so the
//   "facts" are short and paraphrased from Wikipedia (and DAHR where noted); fewer facts where no source had any.
// - ClassicJazzStandards.com has no page for any tune in this batch.
// - Recording dates are ORIGINAL session dates, never reissue dates (Wikipedia, UCSB DAHR, album articles).
//   A first recording is marked "earliest-known" unless a source explicitly says it was the first;
//   it is null where no dated recording was found.
// - Spotify may not be used for this batch, so every song's recordings list is empty. The candidate versions
//   are listed under "Pending Spotify match" in research/first-recordings-841-860.md.

import type { Song } from '../catalog.ts';
import { wiki } from './helpers.ts';

const JSC = (page: string) => ({
  label: 'JazzStandards.com',
  url: `https://www.jazzstandards.com/compositions-8/${page}.htm`,
});

export const songs: Song[] = [
  // ───────────────────────────── 841. I Could Have Danced All Night ─────────────────────────────
  {
    id: 'i-could-have-danced-all-night',
    rank: 841,
    title: 'I Could Have Danced All Night',
    year: 1956,
    music: ['Frederick Loewe'],
    lyrics: ['Alan Jay Lerner'],
    origin: 'Broadway musical My Fair Lady (1956); sung in the original production by Julie Andrews.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/icouldhavedancedallnight.htm',
    firstRecording: {
      performer: 'Julie Andrews, Philippa Bevans and ensemble (original Broadway cast; Franz Allers, conductor)',
      recorded: '1956-03-25',
      certainty: 'earliest-known',
      note: 'Sweep: the My Fair Lady original cast album (Columbia OL 5090), recorded in one session at Columbia’s 30th Street Studio, New York. Wikipedia’s text and library catalogue records give March 25, 1956; Wikipedia’s infobox and some CD booklets say March 24, which CastAlbums calls a booklet error. The show opened on March 15, 1956, and no earlier recording was found.',
    },
    facts: [
      'Julie Andrews introduced it in the original Broadway production of My Fair Lady.',
      'In the 1964 film, Marni Nixon sang it in place of Audrey Hepburn; her version ranked No. 17 on the American Film Institute’s 2004 list of 100 Years…100 Songs.',
      'Peggy Lee gave it a cha-cha treatment on her 1960 album Latin ala Lee!',
    ],
    sources: [
      JSC('icouldhavedancedallnight'), wiki('I_Could_Have_Danced_All_Night'),
      { label: 'Wikipedia: My Fair Lady (Broadway cast recording)', url: 'https://en.wikipedia.org/wiki/My_Fair_Lady_(Broadway_cast_recording)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 842. Ev'rything I've Got (Belongs to You) ─────────────────────────────
  {
    id: 'evrything-ive-got-belongs-to-you',
    rank: 842,
    title: 'Ev’rything I’ve Got (Belongs to You)',
    year: 1942,
    music: ['Richard Rodgers'],
    lyrics: ['Lorenz Hart'],
    origin: 'Broadway musical By Jupiter (1942); introduced by Ray Bolger and Benay Venuta.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/evrythingivegot.htm',
    firstRecording: {
      performer: 'Ella Fitzgerald (Buddy Bregman, arranger and conductor)',
      recorded: '1956-08',
      certainty: 'earliest-known',
      note: 'The earliest recording listed on Wikipedia (Ella Fitzgerald Sings the Rodgers & Hart Song Book, Verve). The album was recorded August 21–31, 1956 in Los Angeles; the date of this track within that window was not found. I did not find a 1942 cast or other earlier recording and could not check for one thoroughly.',
    },
    facts: [
      'The tune comes from By Jupiter, a 1942 Rodgers and Hart show; Ray Bolger and Benay Venuta introduced it.',
      'It is also known as “Everything I’ve Got.”',
    ],
    sources: [JSC('evrythingivegot'), wiki('Ev%27rything_I%27ve_Got')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 843. Nobody’s Sweetheart Now ─────────────────────────────
  {
    id: 'nobodys-sweetheart-now',
    rank: 843,
    title: 'Nobody’s Sweetheart Now',
    year: 1924,
    music: ['Billy Meyers', 'Elmer Schoebel'],
    lyrics: ['Gus Kahn', 'Ernie Erdman'],
    origin: 'Popular song published in 1924; Wikipedia says Ted Lewis introduced it in the Broadway revue The Passing Show of 1923.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/nobodyssweetheartnow.htm',
    firstRecording: {
      performer: 'Isham Jones and His Orchestra',
      recorded: '1924-02-22',
      certainty: 'earliest-known',
      note: 'Brunswick 78. Wikipedia lists it as the first recording; this is the earliest dated one found, and no earlier version was found.',
    },
    facts: [
      'The tune served as the theme of the old-time radio show Joan Davis Time.',
      'Rudy Vallée and the Connecticut Yankees performed it in the 1929 film The Vagabond Lover.',
      'Early jazz versions include Red Nichols’s 1928 recording and Louis Armstrong’s in 1930.',
    ],
    sources: [JSC('nobodyssweetheartnow'), wiki('Nobody%27s_Sweetheart')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 844. I’ll String Along with You ─────────────────────────────
  {
    id: 'ill-string-along-with-you',
    rank: 844,
    title: 'I’ll String Along with You',
    year: 1934,
    music: ['Harry Warren'],
    lyrics: ['Al Dubin'],
    origin: 'Warner Bros. film Twenty Million Sweethearts (1934), starring Dick Powell and Ginger Rogers; the Mills Brothers also appear.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/illstringalongwithyou.htm',
    firstRecording: {
      performer: 'Tom Coakley and His Palace Hotel Orchestra (Carl Ravazza, vocal)',
      recorded: '1934-03-24',
      certainty: 'earliest-known',
      note: 'Sweep: Victor matrix PBS-79127, titled “You May Not Be an Angel (But I’ll String Along with You)”, recorded at the Palace Hotel, San Francisco, and issued on Victor 24600 (released 1934-04-18), per DAHR (search snippets). It is the earliest dated version found; Dave Harman’s Victor (1934-04-03) and Nye Mayhew’s ARC (1934-04-09) followed.',
    },
    facts: [
      'The song comes from the 1934 film Twenty Million Sweethearts, in which Dick Powell plays a singing waiter turned radio star.',
      'The Mills Brothers appear in the film as themselves.',
    ],
    sources: [
      JSC('illstringalongwithyou'), wiki('Twenty_Million_Sweethearts'),
      { label: 'UCSB DAHR: Victor matrix PBS-79127', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800043691' },
      { label: 'UCSB DAHR: Victor 24600', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/22377' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 845. My Monday Date ─────────────────────────────
  {
    id: 'my-monday-date',
    rank: 845,
    title: 'My Monday Date',
    year: 1928,
    music: ['Earl Hines'],
    lyrics: ['Sid Robin'],
    origin: 'Instrumental by pianist Earl Hines, first recorded in 1928 as “A Monday Date.”',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/mymondaydate.htm',
    firstRecording: {
      performer: 'Louis Armstrong and His Hot Five',
      recorded: '1928-06-27',
      certainty: 'earliest-known',
      note: 'Recorded in Chicago for OKeh (matrix W400962) under the title “A Monday Date”; DAHR credits Hines as composer. Earl Hines’s own OKeh solo version followed on 1928-12-09. No earlier recording was found.',
    },
    facts: [
      'It was first recorded as an instrumental titled “A Monday Date”; lyrics by Sid Robin came later.',
      'In 1928 both Louis Armstrong’s Hot Five (June) and Earl Hines as a solo pianist (December) recorded it for OKeh.',
    ],
    sources: [
      JSC('mymondaydate'),
      { label: 'UCSB DAHR: OKeh matrix W400962', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000209782' },
      { label: 'UCSB DAHR: OKeh matrix W402211', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000211033' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 846. Shine on Harvest Moon ─────────────────────────────
  {
    id: 'shine-on-harvest-moon',
    rank: 846,
    title: 'Shine on Harvest Moon',
    year: 1908,
    music: ['Jack Norworth'],
    lyrics: ['Nora Bayes'],
    origin: 'Vaudeville song published in 1908 and credited to the husband-and-wife team Nora Bayes and Jack Norworth; first heard in the Ziegfeld Follies of 1908.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/shineonharvestmoon.htm',
    firstRecording: {
      performer: 'Harry Macdonough and Elise Stevenson (credited as “Miss Walton”)',
      recorded: '1908-12-23',
      certainty: 'earliest-known',
      note: 'Sweep: Victor matrix B-6666 (DAHR). Takes 1–3 were made on 1908-12-15 and destroyed; the issued take for Victor 16259 came from 1908-12-23 (DAHR’s take table and ledger note disagree on whether take 4 or 5), with a remake on 1909-01-15. Victor lists the duet partner as “Miss Walton”, believed to be Stevenson. The Ada Jones and Billy Murray Edison cylinder 10134 was released around April–May 1909; its session date was not found.',
    },
    facts: [
      'The song was one of many moon-themed Tin Pan Alley hits of its era; its authorship is disputed, with some writers crediting Edward Madden and Gus Edwards or Dave Stamper instead of the credited pair.',
      'Laurel and Hardy danced to it in the 1939 film The Flying Deuces.',
      'Ruth Etting revived it in the Ziegfeld Follies of 1931, and the Boswell Sisters recorded it on 1931-08-27.',
    ],
    sources: [
      JSC('shineonharvestmoon'), wiki('Shine_On,_Harvest_Moon'),
      { label: 'UCSB DAHR: Victor matrix B-6666', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200007620' },
      { label: 'UCSB DAHR: Victor 16259', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/10175' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 847. Close Enough for Love ─────────────────────────────
  {
    id: 'close-enough-for-love',
    rank: 847,
    title: 'Close Enough for Love',
    year: 1979,
    music: ['Johnny Mandel'],
    lyrics: ['Paul Williams'],
    origin: 'Described by Wikipedia as the theme of the 1979 film Agatha; first recorded by Peggy Lee for her album of the same name.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/closeenoughforlove.htm',
    firstRecording: {
      performer: 'Peggy Lee',
      recorded: '1979-05',
      certainty: 'documented',
      note: 'Wikipedia states the song was first recorded by Peggy Lee on her album Close Enough for Love (DRG), recorded May 30–31, 1979. A fan blog disputes the film origin.',
    },
    facts: [
      'Johnny Mandel wrote the music and Paul Williams the lyric in 1979.',
      'Peggy Lee’s album, her first U.S. recording since 1975’s Mirrors, took its title from the song.',
      'Andy Williams (1986) and Tony Bennett (The Art of Romance, 2004) later recorded it.',
    ],
    sources: [
      JSC('closeenoughforlove'),
      wiki('Close_Enough_for_Love_(song)'),
      wiki('Close_Enough_for_Love_(Peggy_Lee_album)', 'Wikipedia: Peggy Lee album'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 848. You Make Me Feel So Young ─────────────────────────────
  {
    id: 'you-make-me-feel-so-young',
    rank: 848,
    title: 'You Make Me Feel So Young',
    year: 1946,
    music: ['Josef Myrow'],
    lyrics: ['Mack Gordon'],
    origin: 'Fox musical film Three Little Girls in Blue (1946), where it is sung and danced by Vera-Ellen and Charles Smith (voices dubbed by Carol Stewart and Del Porter).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/youmakemefeelsoyoung.htm',
    firstRecording: {
      performer: 'Dick Haymes (Earle Hagen’s orchestra)',
      recorded: '1946-08-10',
      certainty: 'earliest-known',
      note: 'Sweep: Decca matrix L 4262, issued on Decca 18914 with “On the Boardwalk” (DAHR). Haymes had already cut it as a duet with Celeste Holm and Gordon Jenkins’ orchestra on 1946-07-01 (Decca L 4223), but no issue of that take was found, and the August solo remake is the one Decca released.',
    },
    facts: [
      'The song was introduced in the 1946 film Three Little Girls in Blue.',
      'Frank Sinatra performed it frequently, recording it for Songs for Swingin’ Lovers! (1956) and performing it often, including on Sinatra at the Sands (1966).',
    ],
    sources: [
      JSC('youmakemefeelsoyoung'), wiki('You_Make_Me_Feel_So_Young'),
      { label: 'UCSB DAHR: Decca matrix L 4262', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000270685' },
      { label: 'UCSB DAHR: Decca 18914', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/318071' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 849. South ─────────────────────────────
  {
    id: 'south',
    rank: 849,
    title: 'South',
    year: 1924,
    music: ['Bennie Moten', 'Thamon Hayes'],
    lyrics: [],
    origin: 'Instrumental by Kansas City bandleader Bennie Moten and trombonist Thamon Hayes; Moten’s orchestra introduced it in 1924.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/south.htm',
    firstRecording: {
      performer: 'Bennie Moten’s Kansas City Orchestra',
      recorded: '1924-11-29',
      certainty: 'earliest-known',
      note: 'Sweep: OKeh matrix 8769, recorded in St. Louis; take B was issued on OKeh 8194 with “Vine Street Blues” (DAHR). This is the 1924 version Wikipedia implies (“recorded again in 1928”); the famous Victor remake followed on 1928-09-07.',
    },
    facts: [
      'It was Moten’s most popular composition, and the 1928 Victor record became a national hit.',
      'It began as an instrumental; lyrics were added later under the pseudonym Ray Charles (Charles Carpenter).',
    ],
    sources: [
      JSC('south'),
      wiki('South_(song)'),
      { label: 'UCSB DAHR: Victor matrix BVE-42935', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800017118' },
      { label: 'UCSB DAHR: OKeh matrix 8769', url: 'https://adp.library.ucsb.edu/index.php/matrix/detail/2000200908/8769-South' },
      { label: 'UCSB DAHR: OKeh 8194', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/251581' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 850. Taboo ─────────────────────────────
  {
    id: 'taboo',
    rank: 850,
    title: 'Taboo',
    year: 1934,
    music: ['Margarita Lecuona'],
    lyrics: [],
    origin: 'Cuban song “Tabú” by Margarita Lecuona.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/taboo.htm',
    firstRecording: {
      performer: 'Cuarteto Machín',
      recorded: '1934-03-20',
      certainty: 'earliest-known',
      note: 'Recorded as “Tabú” (Spanish title). Date from a SecondHandSongs listing seen in search results (page not opened because of its bot check); it also describes this as the first recording, so treat the day as partly confirmed.',
    },
    facts: [
      'The tune was originally the Cuban song “Tabú.”',
      'Stan Kenton’s Orchestra recorded it as a Decca side (matrix DLA 2751).',
    ],
    sources: [JSC('taboo'), wiki('Margarita_Lecuona'), { label: 'UCSB DAHR: Decca matrix DLA 2751', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000269174' }],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 851. Sippin’ at Bells ─────────────────────────────
  {
    id: 'sippin-at-bells',
    rank: 851,
    title: 'Sippin’ at Bells',
    year: 1947,
    music: ['Miles Davis'],
    lyrics: [],
    origin: 'Bebop blues in F by Miles Davis, recorded at his first session as a leader.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/sippinatbells.htm',
    firstRecording: {
      performer: 'Miles Davis All Stars (Charlie Parker on tenor sax)',
      recorded: '1947-08-14',
      certainty: 'earliest-known',
      note: 'Savoy session in New York, Davis’s first as leader; sources list Miles Davis, Charlie Parker, John Lewis, Nelson Boyd and Max Roach. Some databases credit Parker as co-composer. No earlier version was found.',
    },
    facts: [
      'It is a 12-bar blues in F that Miles Davis recorded at his first date as a bandleader, with Charlie Parker on tenor sax.',
      'Several takes were made at the Savoy session, and later reissues collect them under varying take numbers.',
    ],
    sources: [JSC('sippinatbells'), wiki('Charlie_Parker%27s_Savoy_and_Dial_sessions', 'Wikipedia: Charlie Parker’s Savoy and Dial sessions')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 852. It’s Wonderful ─────────────────────────────
  {
    id: 'its-wonderful',
    rank: 852,
    title: 'It’s Wonderful',
    year: 1938,
    music: ['Stuff Smith'],
    lyrics: ['Mitchell Parish'],
    origin: 'Written by violinist Stuff Smith (the year given by JazzStandards.com is 1938; Wikipedia’s Stuff Smith article says 1937).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/itswonderful.htm',
    firstRecording: {
      performer: 'Tommy Dorsey and His Orchestra (Jack Leonard, vocal)',
      recorded: '1938-02-03',
      certainty: 'earliest-known',
      note: 'Sweep: Victor matrix BS-019621-1, RCA Studio 3, New York, issued on Victor 25795-B (the University of Colorado’s Tommy Dorsey 1938 chronology and DAHR). Maxine Sullivan recorded it the next day (Vocalion 3993, 1938-02-04) and Louis Armstrong on 1938-05-18. Dorsey had played it on a radio broadcast on 1938-01-07, which is not a record.',
    },
    facts: [
      'Violinist Stuff Smith wrote the music; Louis Armstrong and Ella Fitzgerald often performed it.',
    ],
    sources: [
      JSC('itswonderful'), wiki('Stuff_Smith'),
      { label: 'Tommy Dorsey 1938 chronology (University of Colorado American Music Research Center)', url: 'https://www.colorado.edu/amrc/dorsey1938' },
      { label: 'UCSB DAHR: Victor matrix BS-019621', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200031167' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 853. Stolen Moments ─────────────────────────────
  {
    id: 'stolen-moments',
    rank: 853,
    title: 'Stolen Moments',
    year: 1961,
    music: ['Oliver Nelson'],
    lyrics: [],
    origin: 'Opening track of Oliver Nelson’s Impulse! album The Blues and the Abstract Truth.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/stolenmoments.htm',
    firstRecording: {
      performer: 'Oliver Nelson Sextet (with Freddie Hubbard, Eric Dolphy and Bill Evans)',
      recorded: '1961-02-23',
      certainty: 'earliest-known',
      note: 'Van Gelder Studio, Englewood Cliffs, N.J.; the composer’s own album The Blues and the Abstract Truth. No earlier version was found.',
    },
    facts: [
      'Oliver Nelson wrote it for his 1961 album The Blues and the Abstract Truth, recorded in a single session with Eric Dolphy, Freddie Hubbard and Bill Evans.',
      'It opens the album and runs close to nine minutes.',
    ],
    sources: [JSC('stolenmoments'), wiki('The_Blues_and_the_Abstract_Truth')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 854. Walk on By ─────────────────────────────
  {
    id: 'walk-on-by',
    rank: 854,
    title: 'Walk on By',
    year: 1961,
    music: ['Burt Bacharach'],
    lyrics: ['Hal David'],
    origin: 'Written for Dionne Warwick (Scepter Records).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/walkonby.htm',
    firstRecording: {
      performer: 'Dionne Warwick',
      recorded: '1963',
      certainty: 'earliest-known',
      note: 'Recorded November–December 1963 at Bell Sound Studios, New York; released April 26, 1964 (Scepter). JazzStandards.com lists the year as 1961, but Wikipedia says the song was written in 1963 for Warwick. No earlier version was found.',
    },
    facts: [
      'Burt Bacharach and Hal David wrote it for Dionne Warwick; her record reached No. 6 on the Billboard Hot 100 and No. 1 on the Cash Box R&B chart.',
      'It entered the Grammy Hall of Fame in 1998.',
    ],
    sources: [JSC('walkonby'), wiki('Walk_On_By_(Dionne_Warwick_song)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 855. Red Top ─────────────────────────────
  {
    id: 'red-top',
    rank: 855,
    title: 'Red Top',
    year: 1947,
    music: ['Lionel Hampton', 'Ken Kynard'],
    lyrics: [],
    origin: 'Swing-era riff tune from the Lionel Hampton band; saxophonist Ben Kynard said he wrote it in 1946.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/redtop.htm',
    firstRecording: {
      performer: 'Gene Ammons',
      recorded: '1947-10-04',
      certainty: 'earliest-known',
      note: 'Savoy, Detroit, per a library record for “Red Top: The Savoy Sessions” seen in search results (single source; partly confirmed). Lionel Hampton’s Decca version was recorded 1947-11-03 in Los Angeles (DAHR matrix L 4529). Hampton’s band may have played it earlier.',
    },
    facts: [
      'Saxophonist Ben Kynard (JazzStandards.com spells it Ken) said he wrote it in 1946 while in Hampton’s band, though Hampton shares the credit.',
      'Hampton’s own Decca recording was made in Los Angeles on November 3, 1947.',
    ],
    sources: [
      JSC('redtop'),
      wiki('Ben_Kynard'),
      { label: 'UCSB DAHR: Decca matrix L 4529', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000270952' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 856. Fever ─────────────────────────────
  {
    id: 'fever',
    rank: 856,
    title: 'Fever',
    year: 1956,
    music: ['Eddie Cooley', 'John Davenport (pseudonym of Otis Blackwell)'],
    lyrics: ['Eddie Cooley', 'John Davenport (pseudonym of Otis Blackwell)'],
    origin: 'R&B song first recorded by Little Willie John for King Records.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/fever.htm',
    firstRecording: {
      performer: 'Little Willie John',
      recorded: '1956-03-01',
      certainty: 'earliest-known',
      note: 'King Records; single released April 1956 and topped the R&B chart for three weeks. No earlier version was found.',
    },
    facts: [
      '“John Davenport” was a pseudonym for Otis Blackwell, who was under contract to another publisher.',
      'Little Willie John’s record sold about a million copies and won a BMI award for best R&B song.',
      'Peggy Lee’s slower, finger-snapping version, recorded May 19, 1958, became her signature song and her only top-10 hit.',
    ],
    sources: [JSC('fever'), wiki('Fever_(Little_Willie_John_song)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 857. Blame It on My Youth ─────────────────────────────
  {
    id: 'blame-it-on-my-youth',
    rank: 857,
    title: 'Blame It on My Youth',
    year: 1934,
    music: ['Oscar Levant'],
    lyrics: ['Edward Heyman'],
    origin: 'Written in 1934 by Oscar Levant and Edward Heyman.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/blameitonmyyouth.htm',
    firstRecording: {
      performer: 'Freddy Martin and His Orchestra (Terry Shand, vocal)',
      recorded: '1934-10-25',
      certainty: 'earliest-known',
      note: 'Date from a SecondHandSongs listing seen in search results (page not opened because of its bot check). Dorsey Brothers (Bob Crosby vocal; Nov. 15 or Dec. 1934) and Jan Garber (Nov. 1934) followed; sources disagree on their days.',
    },
    facts: [
      'Oscar Levant, better known as a pianist and wit, composed the music; Edward Heyman wrote the lyric.',
      'Several dance bands (Freddy Martin, the Dorsey Brothers, Jan Garber) recorded it within weeks in late 1934.',
    ],
    sources: [JSC('blameitonmyyouth'), wiki('Blame_It_on_My_Youth')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 858. Ow! ─────────────────────────────
  {
    id: 'ow',
    rank: 858,
    title: 'Ow!',
    year: 1947,
    music: ['Dizzy Gillespie'],
    lyrics: [],
    origin: 'Big-band bebop tune by Dizzy Gillespie.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/ow.htm',
    firstRecording: {
      performer: 'Dizzy Gillespie and His Orchestra',
      recorded: '1947-08-22',
      certainty: 'earliest-known',
      note: 'Victor matrix D7VB-1542, New York, issued on Victor 20-2480 (DAHR). No earlier recording was found.',
    },
    facts: [
      'Gillespie’s big band recorded it for Victor on August 22, 1947, the same session as “Oop-Pop-A-Da” with vocalist Kenny Hagood.',
      'DAHR credits Dizzy Gillespie as composer.',
    ],
    sources: [JSC('ow'), { label: 'UCSB DAHR: Victor matrix D7VB-1542', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/300009588' }],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 859. Dexterity ─────────────────────────────
  {
    id: 'dexterity',
    rank: 859,
    title: 'Dexterity',
    year: 1947,
    music: ['Charlie Parker'],
    lyrics: [],
    origin: 'Bebop line by Charlie Parker, recorded for Dial.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/dexterity.htm',
    firstRecording: {
      performer: 'Charlie Parker Quintet',
      recorded: '1947-10-28',
      certainty: 'earliest-known',
      note: 'Dial session at WOR Studios, New York, with Miles Davis, Duke Jordan, Tommy Potter and Max Roach (Wikipedia and jazzdisco.org). No earlier version was found.',
    },
    facts: [
      'Parker recorded it for Dial on October 28, 1947, with a quintet including Miles Davis, Duke Jordan, Tommy Potter and Max Roach.',
      'A live version from Waukegan in December 1947 is also known.',
    ],
    sources: [JSC('dexterity'), wiki('Charlie_Parker%27s_Savoy_and_Dial_sessions', 'Wikipedia: Charlie Parker’s Savoy and Dial sessions')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 860. The Man That Got Away ─────────────────────────────
  {
    id: 'the-man-that-got-away',
    rank: 860,
    title: 'The Man That Got Away',
    year: 1954,
    music: ['Harold Arlen'],
    lyrics: ['Ira Gershwin'],
    origin: 'Film A Star Is Born (1954), sung by Judy Garland.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/themanthatgotaway.htm',
    firstRecording: {
      performer: 'Judy Garland',
      recorded: '1953-09-04',
      certainty: 'earliest-known',
      note: 'Recorded at Warner Bros. Studios, Burbank, for the film; Columbia released it in June 1954. No earlier version was found.',
    },
    facts: [
      'Screenwriter Moss Hart asked for a “dive song”; Harold Arlen reworked a melody from an unfinished song he had begun with Johnny Mercer, and Ira Gershwin suggested the title.',
      'It was nominated for the Best Original Song Oscar but lost to “Three Coins in the Fountain.”',
      'Garland’s opening trombone solo became a favourite moment in her concerts.',
    ],
    sources: [JSC('themanthatgotaway'), wiki('The_Man_That_Got_Away')],
    // TODO pending Spotify match
    recordings: [],
  },
];
