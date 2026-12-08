# Research notes: first recordings and recording dates (#1169–#1176, swing-dance extras)

Data file: [`src/data/songs-1169-1176.ts`](../src/data/songs-1169-1176.ts). Written December 2026.

**Status:** Spotify matching pending. Query lines are in `.matching/extras/1169-1176/queries.txt` (one per dated candidate below, keys `<rank>-<nn>` in table order, counting every row).

## Method

- Web research only; no Spotify calls. Sources read: Wikipedia song, album and artist articles (Drum Boogie, Woodchopper's Ball, Ride, Red, Ride in Hi-Fi, Harry's Choice!, Undead, Basie Jazz), Phil Schaap's essay on the Daisy Chain, a blog's notes on the Everest Barnet LP, and search-result snippets of DAHR (adp.library.ucsb.edu only), 45worlds, gkrp.net, Jazzdisco, AllMusic, MusicFactsDB, Brainz, Dusty Groove and Discogs-style listings. MusicBrainz (queried through its web service) was used to find which later versions exist and for lengths; its dates are crowd-edited.
- "released YYYY" rows have no session date and come from an album listing. Snippet-only and crowd-edited dates are flagged. A range such as "1955-03 to 1955-04" means the source gives only the album's session dates, not the track's.
- Sites that refused: DAHR matrix, object and date pages (HTTP 405 to the fetch tool; every DAHR date below is from a search snippet, which is the permitted fallback); the AllAboutJazz album page (403). Nothing on fetched pages asked for any action.
- Left out for lack of a verified date or identification (title-matches not shown to be the same tune, broadcasts and transcriptions, compilations of the original): see each tune's "Left out" line.
- None of the eight tunes is already in the catalog: grep of `src/data` for each title and id found nothing except One O'Clock Jump (#175), which is the related tune of #1172 and a different title.
- Ambiguities: (1169) the premise that Ben Kynard composed it is unsupported; MusicBrainz names Barnet. The Everest LP (SDBR 1008, issued as Cherokee) has album-level dates only. The Elgarts' 1964 year rests on a Discogs-style listing. (1170) The composers per DAHR snippet are Will Osborne and Dick Rogers; Will Hudson is not supported. The Peterson row is a release year and the Bostic and Squadronaires rows rest on one listing each. (1171) The billing is "Gene Krupa and His Orchestra"; "with Roy Eldridge" is a composer credit and Eldridge's presence on 17 January 1941 was not checked. Drummer Man is dated February 1956, with the 12th (one discography) or the 15th (AllMusic) disputed. (1172) The 1955 Capitol session is the album's March-April range. A "Varsity" label and a Ziggy Elman role in the proposal found no support; the 1939 issue is Brunswick 8337. Whether the 1955 Hi-Fi track and "The Stereophonic Sound of Harry James" are separate takes was not checked. (1173) The Decca B-side is "Big Wig in the Wigwam" in DAHR and "Indian Boogie Woogie" in Wikipedia; the proposed November 1939 date is wrong (12 April 1939). The Columbia date of 10 December 1946 rests on MusicFactsDB and a Mosaic-sourced listing, not DAHR. The Ellington album's release year is 1963 or 1965 by source. (1174) The composer credit was not confirmed (no support for Neal Hefti); the Columbia catalog number was not found and the 19 February 1945 date came from a retailer listing and a Brainz page, not DAHR. (1175) The proposal names Red Allen as the leader; the record is by the Mills Blue Rhythm Band under Millinder, with Allen. The 2 July 1935 date rests on one database entry and a neighbouring DAHR test pressing. (1176) DAHR spells the title "Swinging" and names no composer; Schaap says Eddie Durham wrote it under an earlier, unnamed title; Buck Clayton's brothel story and the Decca 1121 coupling are from Schaap and DAHR snippets.

## Per-song findings

### 1169. Skyliner: `earliest-known`
- Composers: Charlie Barnet (MusicBrainz) (1944).
- First recording: **Charlie Barnet and His Orchestra**, 1944-08-03 (Los Angeles per 45worlds; Decca matrix L 3487, Decca 18659; DAHR snippet). No earlier recording found.
- Dated candidates: 5 (the 1958 row is the album's session range; the 1964 and 1988 rows are release years; the Elgart row rests on one listing)

### 1170. Pompton Turnpike: `earliest-known`
- Composers: Will Osborne and Dick Rogers per a DAHR snippet (1940).
- First recording: **Charlie Barnet and His Orchestra**, 1940-07-19 (New York; Victor matrix BS-054601, Bluebird B-10825; DAHR snippet).
- Dated candidates: 6 (the Squadronaires, Peterson and Bostic rows are release years; the Bostic row rests on MusicBrainz alone)

### 1171. Drum Boogie: `documented`
- Composers: Gene Krupa and Roy Eldridge (1941).
- First recording: **Gene Krupa and His Orchestra**, 1941-01-17 (Chicago; matrix C-3530-1, OKeh 6046; Wikipedia and gkrp.net).
- Dated candidates: 5 (the 1956 date is month-only; the 2004 row is a release year resting on MusicBrainz alone)

### 1172. Two O'Clock Jump: `earliest-known`
- Composers: Count Basie, Benny Goodman and Harry James per the sources found (1939). Related to One O'Clock Jump (#175, Basie, Decca, 1937-07-07): same riff idiom, not the same melody, so it is its own tune.
- First recording: **Harry James and His Orchestra**, 1939-03-06 (New York; matrix B-24194, Brunswick 8337; DAHR snippet).
- Dated candidates: 5 (the 1955 row is a session range; the 1964 row is a release year resting on MusicBrainz alone)

### 1173. Woodchopper's Ball: `earliest-known`
- Composers: Joe Bishop and Woody Herman per Wikipedia; DAHR names none (1939).
- First recording: **Woody Herman and His Orchestra**, 1939-04-12 (New York; Decca matrix 65379, Decca 2440; DAHR snippet).
- Dated candidates: 6 (the Bostic and Fountain rows are release years resting on MusicBrainz alone; the Ellington row is a session range; the 1946 date is not from DAHR)

### 1174. Apple Honey: `earliest-known`
- Composers: unsettled; listed under Woody Herman (arranger Ralph Burns per a snippet) (1945).
- First recording: **Woody Herman and His Orchestra**, 1945-02-19 (New York; Columbia; Mosaic-sourced listing, not DAHR).
- Dated candidates: 5 (the Kaempfert, Hamilton and Gelato rows are release years resting on MusicBrainz alone)

### 1175. Ride, Red, Ride: `earliest-known`
- Composers: Irving Mills and Lucky Millinder (1935).
- First recording: **Mills Blue Rhythm Band with Henry Red Allen**, 1935-07-02 (New York; Columbia matrix CO17759, Columbia 3087-D). No earlier recording of the melody under another title was looked for beyond this search.
- Dated candidates: 5 (the 1957 row is a release year)

### 1176. Swingin' at the Daisy Chain: `earliest-known`
- Composers: Count Basie in most listings; Eddie Durham per Phil Schaap; DAHR names none (1937).
- First recording: **Count Basie and His Orchestra**, 1937-01-21 (New York; Decca matrix 61544, Decca 1121; DAHR snippet). Schaap says Durham wrote it under another, forgotten title while in Bennie Moten's band; no earlier record of that title was found.
- Dated candidates: 1 (fewer than 8: no later studio or dance-band version was found; the compilations of the 1937 side are reissues)

## Pending Spotify match

Only values read in a source are filled; blank = not found. Lengths are from the source where given (MusicBrainz lengths are rounded). DAHR dates are from search snippets (pages refused fetching).

### 1169. Skyliner

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Charlie Barnet and His Orchestra (**first**) | Charlie Barnet saxophone | 1944-08-03 | DAHR https://adp.library.ucsb.edu/index.php/objects/refer/317816 (search snippet; Decca matrix L 3487); 45worlds https://mail.45worlds.com/78rpm/record/18659us (search snippet; Los Angeles) | Decca 18659 (78, a Barnet saxophone solo on the flip; MusicBrainz lists "Skyliner / West End Blues"), 1944 | Skyliner: 1940-1945 | about 3:01 (MusicBrainz) | Big-band swing |
| Carmen McRae | vocal; trio backing | 1956-05-04 | DAHR (search snippet; Decca matrix 89906); a Dusty Groove listing and AllMusic-type snippets agree on 1956 | Decca 30004 (78) and 9-30004 (45), coupled with "If You Should Leave Me", 1956 | Carmen McRae on Decca compilations | about 2:58 (MusicBrainz) | Vocal jazz |
| Charlie Barnet and His Orchestra | Barnet saxophone; Nat Pierce piano; chart by Billy Moore (blog notes) | 1958-08-05 to 1958-09-29 | AllMusic (search snippet; album session range, not the track's; a reissue listing says New York 5-6 August); blog notes https://artworkbymanicmark.blogspot.com/2023/03/cherokee-charlie-barnet.html | Cherokee (cover title; MusicBrainz "East Side, West Side"), Everest SDBR 1008 stereo and LPBR 5008 mono, 1958 | The Everest Years / Cherokee | about 3:00 (MusicBrainz) | Hi-fi big-band remake |
| Les and Larry Elgart | Les and Larry Elgart | released 1964 | muzilla.ru https://muzilla.ru/disco/release/2702461 (search snippet; one listing; no session date) | Command Performance!, Columbia CL 2221 (stereo CS 9021), 1964 | Command Performance! | about 2:12 (MusicBrainz, a compilation track; may differ) | Big-band swing |
| Claude Bolling Big Band | Claude Bolling piano and leader | released 1988 | AllMusic (search snippet; live at the Meridien, Paris; album sessions October 1984 to April 1985) | Jazz Brunch, CBS, 1988 | Jazz Brunch | about 3:33 (MusicBrainz and track listing) | Big-band swing (live) |

Dated candidates: 5 (the 1958 row is the album's session range; the 1964 and 1988 rows are release years; the Elgart row rests on one listing)

Left out: Carmen McRae live at Newport, 5 July 1957 (snippet only; whether it was issued then was unclear); The Swingle Singers' "Swingle Skyliner" (1979 album, the vocal version was not checked against Barnet's tune); Syd Lawrence, Ted Heath, Billy May and BBC Big Band listings (compilation years only); the Atomic Rhythm All-Stars (no source found); RBT-Orchester Berlin (1947, year from MusicBrainz alone, label not found).

### 1170. Pompton Turnpike

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Charlie Barnet and His Orchestra (**first**) | Charlie Barnet saxophone | 1940-07-19 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200045898 (search snippet; Victor matrix BS-054601, Studio 2, New York) | Bluebird B-10825 (78), 1940 (MusicBrainz lists "I Don't Want to Cry Any More / Pompton Turnpike") | Skyliner: 1940-1945 / Cherokee | about 2:57 (MusicBrainz) | Big-band swing |
| Louis Jordan and His Tympany Five | Louis Jordan alto saxophone and leader | 1940-09-30 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000296283 (search snippet; Decca matrix 68170, New York) | Decca 8500 (78, coupled with "Do You Call That a Buddy?"), 1940 | The Chronological Classics: Louis Jordan 1940-1941 | about 3:11 (MusicBrainz) | Jump blues |
| The Squadronaires | RAF dance band | released 1947-04 | 45worlds https://mail.45worlds.com/78rpm/artist/the-squadronaires (search snippet; no session date) | Decca (UK) F 8750, with "Stay Out of My Dreams", April 1947 | Squadronaires compilations | about 2:43 (MusicBrainz) | British big-band swing |
| Oscar Peterson | Peterson piano; Barney Kessel guitar; Ray Brown bass (Mosaic box listing) | released 1954 | MusicBrainz only for the year (crowd-edited); the Mosaic Clef/Mercury box lists the tune in the 1951-53 studio sessions but no day was found | Recital by Oscar Peterson, Clef, 1954 | The Complete Clef/Mercury Studio Recordings of the Oscar Peterson Trio | about 6:45 (MusicBrainz) | Piano-trio jazz |
| Earl Bostic | Earl Bostic alto saxophone | released 1958 | MusicBrainz only (crowd-edited; no session date) | Bostic Rocks: Hits of the Swing Age, 1958 (label not confirmed) | Bostic Rocks | about 2:29 (MusicBrainz) | Rhythm and blues / swing |
| Charlie Barnet and His Orchestra | Barnet; Clark Terry duet; Billy May's arrangement adapted by Andy Gibson and Bob Young (blog notes) | 1958-08-05 to 1958-09-29 | AllMusic (search snippet; album session range, not the track's); blog notes https://artworkbymanicmark.blogspot.com/2023/03/cherokee-charlie-barnet.html | Cherokee (cover title), Everest SDBR 1008, 1958 | The Everest Years / Cherokee | about 2:23 (MusicBrainz) | Hi-fi big-band remake |

Dated candidates: 6 (the Squadronaires, Peterson and Bostic rows are release years; the Peterson and Bostic rows rest on MusicBrainz alone; the 1958 row is a session range)

Left out: Oscar Peterson's live Zardi's version (1955 sessions, release years only from MusicBrainz), Tiny Bradshaw (year not found), Wild Bill Davis (compilation), T.C. Pfeiler (1997), The Raggedy Junkers (2020, no source), the 1944 and 1947 reissues of Barnet's side.

### 1171. Drum Boogie

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Gene Krupa and His Orchestra (**first**) | Gene Krupa drums; Roy Eldridge trumpet (credit; presence not checked); Irene Daye vocal (Wikipedia) | 1941-01-17 | gkrp.net https://www.gkrp.net/?p=1970 (Chicago, matrix C-3530-1); Wikipedia https://en.wikipedia.org/wiki/Drum_Boogie | OKeh 6046 (78, coupled with "How 'Bout That Mess"), 1941; Conqueror 9748 | The Chronological Classics: Gene Krupa 1941 / Drummin' Man | 3:07 (gkrp.net) | Big-band swing |
| Gene Krupa and His Orchestra | Krupa; Roy Eldridge and Anita O'Day featured on the album; Bernie Glow, J. J. Johnson | 1956-02 | A discography listing gives 12 February 1956 (Fine Sound, New York); AllMusic gives 15 February 1956; the day is disputed | Drummer Man, Verve MGV-2008, 1956 | Drummer Man | about 3:38 (MusicBrainz) | Hi-fi big-band remake |
| Kenny Burrell | Burrell guitar; Tommy Flanagan piano; Doug Watkins bass; Elvin Jones drums; Cecil Payne baritone (not on every track) | 1957-02-01 | Wikipedia and Jazzdisco (search snippets; Van Gelder Studio, Hackensack) | Kenny Burrell, Prestige PRLP 7088, 1957 (reissued as Blue Moods, 1964) | Kenny Burrell / Blue Moods | about 9:16 (Wikipedia 9:14) | Hard bop |
| Benny Golson | Golson tenor saxophone; session personnel not checked | 1959-08-28 | Wikipedia and Jazzdisco (search snippets; Van Gelder Studio, Englewood Cliffs) | Groovin' with Golson, New Jazz NJLP 8220, 1959 | Groovin' with Golson | about 4:02 (MusicBrainz) | Hard bop |
| Jonathan Stout and His Campus Five | Hilary Alexander vocal | released 2004 | MusicBrainz only (crowd-edited; release 2004-07-06; no session date) | Crazy Rhythm, 2004 | Crazy Rhythm | about 3:17 (MusicBrainz) | Swing revival (small group) |

Dated candidates: 5 (the 1956 date is month-only; the 2004 row is a release year resting on MusicBrainz alone)

Left out: the 1941 Lang-Worth radio transcriptions and 1941 film soundtrack (not retail records), the JATP and Krupa Trio drum-battle versions (year only from MusicBrainz), Krupa's 1948 and 1962 reissue couplings, Plas Johnson, Scott Hamilton 1991 (no source beyond MusicBrainz), Maryann Price, Girly and The Blue Caps, Kenny Clare and Ronnie Stephenson (1966, no source), Lenny White 2010.

### 1172. Two O'Clock Jump

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Harry James and His Orchestra (**first**) | Harry James trumpet | 1939-03-06 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000596880 (search snippet; Columbia matrix BW24194, New York) | Brunswick 8337 (78, coupled with "'Tain't What You Do"), 1939 | The Chronological Classics: Harry James 1937-1939 | about 3:15 (MusicBrainz) | Big-band swing |
| Muggsy Spanier and His Orchestra | Muggsy Spanier cornet | 1942-06-01 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000298916 (search snippet; Decca matrix 70803, New York) | Decca 4336 (78), 1942 | The Chronological Classics: Muggsy Spanier 1939-1942 | about 2:57 (MusicBrainz) | Hot jazz / swing |
| Harry James and His Orchestra | James trumpet; recorded in stereo by Gerry Macdonald at the Hollywood Palladium | 1955-03 to 1955-04 | Search snippet of a Capitol Harry James in Hi-Fi page (album session range, not the track's) and AllAboutJazz | Harry James in Hi-Fi, Capitol W 654, 1955 | The Complete Harry James in Hi-Fi | about 6:06 (retailer listing) | Hi-fi big-band remake |
| Harry James and His Orchestra | James trumpet; arrangement by Neal Hefti | 1958-06 | Wikipedia https://en.wikipedia.org/wiki/Harry%27s_Choice! (recorded in Hollywood, June 1958; no track date) | Harry's Choice!, Capitol T 1093 and ST 1093 (title "The New Two O'Clock Jump"), 1958 | Harry's Choice! | 6:15 (Wikipedia) | Hi-fi big-band remake |
| Bill Black's Combo | Bill Black bass and leader | released 1964 | MusicBrainz only (crowd-edited; no session date) | Bill Black's Combo Goes Big Band, 1964 (label not confirmed) | Bill Black's Combo Goes Big Band | about 3:03 (MusicBrainz) | Combo instrumental |

Dated candidates: 5 (the 1955 row is a session range; the 1964 row is a release year resting on MusicBrainz alone)

Left out: Harry James 1959 "The Stereophonic Sound of Harry James Vol. 1" (opens with Two O'Clock Jump, 6:06; label and session date not found, and it may be the same take as the 1955 track), the 1943-12 James side (MusicBrainz, likely a V-Disc), Charlie Barnet 1956 (MusicBrainz only), Ted Heath, Erroll Garner and Earl Bostic (year only), the Harry James 1977 and later listings.

### 1173. Woodchopper's Ball

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Woody Herman and His Orchestra (**first**) | Woody Herman clarinet | 1939-04-12 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000293492 (search snippet; Decca matrix 65379, New York) | Decca 2440 (78, flip side "Big Wig in the Wigwam" per DAHR), 1939 | The Complete Decca Recordings / Woody Herman compilations | 3:17 (Wikipedia) | Big-band swing |
| Woody Herman and His Orchestra | Herman clarinet | 1946-12-10 | MusicFactsDB https://musicfactsdb.com/Recording/Index/12806504 and a Mosaic-sourced listing (search snippet; not DAHR; location not stated) | Columbia (Mosaic: The Complete Columbia Recordings of Woody Herman, 1945-1947) | The Thundering Herds 1945-1947 | 3:07 (Mosaic track list) | Big-band swing remake |
| Earl Bostic | Earl Bostic alto saxophone | released 1958 | MusicBrainz only (crowd-edited; no session date) | Bostic Rocks: Hits of the Swing Age, 1958 (label not confirmed) | Bostic Rocks | about 2:27 (MusicBrainz) | Rhythm and blues / swing |
| Pete Fountain | Pete Fountain clarinet | released 1960 | MusicBrainz only (crowd-edited; no session date) | Pete Fountain Salutes the Great Clarinetists, 1960 (label not confirmed) | Pete Fountain Salutes the Great Clarinetists | about 2:26 (MusicBrainz) | Dixieland clarinet |
| Duke Ellington and His Orchestra | Ellington piano and leader; arrangements mostly Billy Strayhorn | 1962-11-29 to 1963-01-04 | AllMusic and Wikipedia mirror (search snippets; album session range, not the track's) | Will Big Bands Ever Come Back?, Reprise, 1963 or 1965 (sources differ) | Will Big Bands Ever Come Back? | about 3:17 (MusicBrainz) | Big-band swing remake |
| Ten Years After | Alvin Lee guitar; Chick Churchill organ | 1968-05-14 | Wikipedia https://en.wikipedia.org/wiki/Undead_(Ten_Years_After_album) (live at Klooks Kleek, London) | Undead, Deram, July 1968 (US) and 16 August 1968 (UK) | Undead | 7:38 or 7:48 (sources differ) | Blues rock (live) |

Dated candidates: 6 (the Bostic and Fountain rows are release years resting on MusicBrainz alone; the Ellington row is a session range; the 1946 date is not from DAHR)

Left out: Ronn Metcalfe's "Twistin' at the Woodchopper's Ball" (1962, a derivative with its own credit), Xavier Cugat (1962, release year only), Les Brown, Bill Harris, Bert Kaempfert, Syd Lawrence, Hank Thompson, Bob Wills's Tiffany Transcriptions (transcriptions; date not found), Woody Herman's Everest, Third Herd and later live versions (no dates found; one 1944 live set is not a retail record), compilations of the Decca original.

### 1174. Apple Honey

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Woody Herman and His Orchestra (**first**) | Woody Herman clarinet; Ralph Burns piano and arranger (Mosaic liner excerpt) | 1945-02-19 | Mosaic liner excerpt via a retailer listing and a Brainz page https://brainz.musichoarders.xyz/release/3c2dcb2f-d2f6-46a1-81c3-b9f3746f938e (Liederkranz Hall, New York; not DAHR) | Columbia (78); MusicBrainz lists "Apple Honey / Harvard Blues" and "Apple Honey / Out of This World", 1945; catalog number not found | Blowin' Up a Storm! The Columbia Years 1945-47 | about 3:17 (MusicBrainz) | Big-band swing |
| Les Brown and His Band of Renown | Les Brown leader | 1959-05-29 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000277964 (search snippet; Decca matrix L 11541) | Jazz Song Book, Coral, 1960 (MusicBrainz year) | Jazz Song Book | about 2:27 (MusicBrainz) | Big-band swing |
| Bert Kaempfert and His Orchestra | Bert Kaempfert leader | released 1978 | MusicBrainz only (crowd-edited; no session date) | Swing, 1978 (label not confirmed) | Swing | about 3:23 (MusicBrainz) | Studio big band |
| Scott Hamilton | Scott Hamilton tenor saxophone | released 1990 | MusicBrainz only (crowd-edited; no session date) | Radio City, 1990 (label not confirmed) | Radio City | about 4:44 (MusicBrainz) | Mainstream jazz |
| The Ray Gelato Giants | Ray Gelato tenor saxophone and vocals | released 1995 | MusicBrainz only (crowd-edited; no session date) | The Full Flavour, 1995 | The Full Flavour | about 5:31 (MusicBrainz) | Jump swing revival |

Dated candidates: 5 (the Kaempfert, Hamilton and Gelato rows are release years resting on MusicBrainz alone)

Left out: Herman's V-Disc and radio versions of 1944-45, the Hollywood Palladium 1948 live set, the 1977 Carnegie Hall 40th-anniversary concert (no source found), Bill Harris 1957 and Django Reinhardt's big-band listing (no date found), Ted Heath and BBC Big Band (compilation years), Humphrey Lyttelton, Flip Phillips, Warne Marsh.

### 1175. Ride, Red, Ride

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Mills Blue Rhythm Band with Henry Red Allen (**first**) | Lucky Millinder directing; Red Allen trumpet and vocal; J. C. Higginbotham trombone | 1935-07-02 | MusicFactsDB https://musicfactsdb.com/Recording/Index/9506787 (search snippet; Columbia matrix CO17759, New York); DAHR test pressing of neighbouring matrix CO17760 dated 7/2/1935 | Columbia 3087-D (78, coupled with "Congo Caravan"), September 1935 | The Chronological Classics: Mills Blue Rhythm Band 1935-1936 | about 3:01 (MusicBrainz) | Big-band swing |
| Willie Bryant and His Orchestra | Willie Bryant leader | 1936-04-09 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200023437 (search snippet; Victor matrix BS-99976, Studio 3, New York) | Bluebird B-6374 (78, coupled with "The Glory of Love"), 6 May 1936 | Willie Bryant compilations | about 2:31 (MusicBrainz) | Big-band swing |
| Lucky Millinder and His Orchestra | Lucky Millinder leader | 1941-06-27 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000297552 (search snippet; Decca matrix 69439, New York) | Decca (78), 1941; catalog number not found | The Chronological Classics: Lucky Millinder 1941-1942 | about 3:19 (MusicBrainz) | Big-band swing |
| Henry Red Allen | Allen trumpet and vocal; J. C. Higginbotham trombone; Don Stovall alto; Al Williams piano; Benny Moten bass; Alvin Burroughs drums (Ruppli, via DAHR) | 1944-05-05 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000359249 (search snippet; Decca matrix C 25186, Chicago) | Brunswick 80136 (78), 1944 | The Chronological Classics: Henry Red Allen 1944-1947 | about 2:32 (MusicBrainz) | Small-band swing |
| Henry Red Allen | Allen trumpet and vocal; Buster Bailey clarinet; Coleman Hawkins tenor; J. C. Higginbotham trombone; Marty Napoleon piano; Cozy Cole drums | released 1957 | Wikipedia https://en.wikipedia.org/wiki/Ride,_Red,_Ride_in_Hi-Fi (recorded 1957; no session date) | Ride, Red, Ride in Hi-Fi, RCA Victor, 1957 | Ride, Red, Ride in Hi-Fi | 4:40 (Wikipedia) | Hi-fi small-band swing remake |

Dated candidates: 5 (the 1957 row is a release year)

Left out: Van Alexander (1959, MusicBrainz only), Duke Ellington's 1946 Chicago concert listing, the 1991 Red Allen "World on a String" and 1997 compilation tracks (reissues).

### 1176. Swingin' at the Daisy Chain

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Count Basie and His Orchestra (**first**) | Count Basie piano; Buck Clayton trumpet and Herschel Evans tenor featured (Shazam track list); Lester Young not tied to this track | 1937-01-21 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000289657 (search snippet; Decca matrix 61544, New York) | Decca 1121 (78, coupled with "Pennies from Heaven"), 1937 | The Complete Decca Recordings / The Original American Decca Recordings | 2:48 (Wikipedia) | Big-band swing |

Dated candidates: 1 (fewer than 8: no later studio remake, small-group version or dance-band version was found by search; every other listing is a reissue of the Decca side)

Left out: the live broadcast of 10 February 1937 (Schaap; not a retail record, and its compilation "Swingin' at the Chatterbox 1937" was not checked), the 1961 and 1941 compilations of the Decca side, and the Buck Clayton compilation tracks.

## Spotify matching (2026-12-08)

28 recordings matched; `tracks:verify` reports 0 issues.

Per tune: Skyliner 4, Pompton Turnpike 4, Drum Boogie 4, Two O'Clock Jump 3, Woodchopper's Ball 5, Apple Honey 3, Ride, Red, Ride 4, Swingin' at the Daisy Chain 1.

No first recording on Spotify:
- Two O'Clock Jump: the 1939 Brunswick side could not be told apart from James's later remakes (the Trumpet Blues compilation is a Capitol-era collection).
- Ride, Red, Ride: no Mills Blue Rhythm Band track found.

Left out: Barnet's 1958 Everest remakes (could not be told apart from the 1940s sides); Krupa's 1956 Drummer Man; Harry James in Hi-Fi 1955; the Squadronaires (2:52–2:59 tracks against about 2:43, unconfirmed); Ellington's Reprise Woodchopper's Ball (session range across two years and unsettled release); Scott Hamilton (no hit); the Ray Gelato Giants (Spotify dates the album 1991, earlier than the notes' 1995).
