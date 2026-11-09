# Research notes: first recordings and recording dates (#921–#940)

LIGHT-tier batch. Written November 2026. Spotify was not used: every song's `recordings` list in
[`src/data/songs-921-940.ts`](../src/data/songs-921-940.ts) is empty and marked `// TODO pending Spotify match`.

## Method

- Credits and audio-sample lists: the JazzStandards.com stub page of each tune (local page text).
- None of these 20 tunes has a ClassicJazzStandards.com page.
- First recordings: Wikipedia song articles, UCSB DAHR matrix pages (mostly seen through search-result
  snippets; direct DAHR fetches returned 403) and discography listings. Wikipedia rate-limited several
  fetches, so some song articles (Hello Young Lovers, Mambo Inn, Rosalie, They All Laughed, Jump for Joy) were
  read through search summaries rather than the page itself.
- `documented` is used only where a source says "first recorded". Everything else is `earliest-known`
  and an earlier record may exist.
- Candidate tables list only values I read. Blank cells were not found. "(JS sample)" means the album
  comes from the JazzStandards.com audio-sample list, not a checked source; its session date is unknown.

## Per-song findings

### 921. Any Old Time — `earliest-known`
- **First:** Artie Shaw and His Orchestra (Billie Holiday, vocal), **1938-07-24**. Recorded for Bluebird (B-7759, Victor matrix BS-024083) in New York. DAHR and a Billie Holiday session discography both give July 24, 1938. No source calls it the first recording, and no earlier version was found. JazzStandards.com files the tune under 1930; the first dated recording found is from 1938.
- JazzStandards.com credits only Artie Shaw (“Written by”); Shaw’s own site names a different lyricist, unresolved, so `lyrics` is left empty. Only Shaw’s 1938 date was verified; the three JS-sample versions are undated.

### 922. My Baby Just Cares for Me — `earliest-known`
- **First:** Ted Weems and His Orchestra (Art Jarrett, vocal), **1930-07-25**. Victor matrix BVE-64001 (Victor 22499), recorded in Camden, NJ, per DAHR; SecondHandSongs lists it as the first recording but gives no stated source, so it is not marked documented. Cantor’s own recording was not found in DAHR, so an earlier version cannot be ruled out. Lloyd Keating followed on 1930-09-16.
- Nina Simone’s year/month is from Wikipedia (“late 1957”); no day.

### 923. Peace — `documented`
- **First:** Horace Silver Quintet, **1959-08**. Wikipedia’s song article says it was first recorded on August 29, 1959, at Van Gelder Studio, Englewood Cliffs, with Blue Mitchell, Junior Cook, Gene Taylor and Louis Hayes. The album article and a Blue Note discography put the take on August 30, so only the month is given.
- Day-level conflict (Aug 29 vs 30) reduced to month. The Baker/Getz “Peace” sample is a joint album, dated not found.

### 924. There’s a Lull in My Life — `earliest-known`
- **First:** Teddy Wilson and His Orchestra (Helen Ward, vocal), **1937-04-23**. From a Teddy Wilson session listing (Brunswick 7884) found by search; not cross-checked against DAHR. Alice Faye’s hit record, Ellington/Ivie Anderson and George Hall (all 1937) were not dated, so an earlier version cannot be ruled out.
- Faye’s record, Hall, Ellington: 1937, no day found.

### 925. Stormy Monday Blues — `documented`
- **First:** Earl Hines and His Orchestra (Billy Eckstine, vocal), **1942-03-19**. Wikipedia: “first recorded in 1942 by Earl Hines and His Orchestra with Billy Eckstine”; its infobox and DAHR (Victor matrix BS-073462, Bluebird) date the session 1942-03-19.
- Bluebird B-11567 appeared in the DAHR search list but I did not confirm it is the Hines issue; treat as unverified.

### 926. Change Partners — `earliest-known`
- **First:** Fred Astaire (Ray Noble and His Orchestra), **1938-03-24**. Recorded in Los Angeles for Brunswick 8189, per Wikipedia and a 78-rpm listing; released July 1938, before the film. Jimmy Dorsey, Ozzie Nelson and Lawrence Welk (also 1938) were not dated.
- Connick year is the album’s release year (Wikipedia list), not a session date.

### 927. They All Laughed — `earliest-known`
- **First:** Fred Astaire (Johnny Green and His Orchestra), **1937-03-18**. Per Wikipedia (via search), recorded in Los Angeles for Brunswick. Not cross-checked on DAHR. No earlier recording was found.
- JazzStandards.com says 1936; the film opened in 1937. The Wikipedia song page was not fetched directly (rate-limited).

### 928. Hello Young Lovers — `earliest-known`
- **First:** Frank Sinatra (Axel Stordahl and His Orchestra), **1951-03-02**. Per Wikipedia’s song article, which dates the Sinatra record to March 2, 1951, before Perry Como (March 20) and Bing Crosby (April 9). The original-cast Decca session is dated 1951-04-17 (Decca session list via search).
- Hank Mobley’s album *Another Workout* was issued decades later; its year (1961) is as Wikipedia gives it and the session date was not checked. I did not verify Sinatra’s label.

### 929. Kansas City — `documented`
- **First:** Little Willie Littlefield (as “K. C. Loving”), **1952**. Wikipedia: “First recorded by Little Willie Littlefield” in 1952, at his first Federal session in Los Angeles (Federal 12110), retitled “K. C. Loving” by Ralph Bass. A search result gave August 12, 1952 for the session, which I could not confirm, so only the year is given.
- JazzStandards.com lists Leiber as music and Stoller as lyrics; Wikipedia says Leiber wrote the lyrics, so I followed Wikipedia. Harrison is not a jazz version but the hit one.

### 930. Roll ’Em Pete — `documented`
- **First:** Pete Johnson and Big Joe Turner, **1938-12-30**. Wikipedia: “originally recorded in December 1938 by Big Joe Turner and Pete Johnson”, with the Vocalion session on December 30, 1938. JazzStandards.com files the tune under 1941, when Columbia issued it in the album Boogie Woogie. At the Carnegie Hall concert a week earlier they recorded an earlier version under the title “It’s All Right Baby”.
- Wikipedia’s “It’s Alright Baby” Carnegie recording is a different title, so it is not counted as the first recording.

### 931. Every Tub — `earliest-known`
- **First:** Count Basie and His Orchestra, **1938-02-16**. DAHR: Decca matrix 63287, released as Decca 1728, recorded in New York on February 16, 1938. No source calls it the first, and the King Oliver version in JazzStandards.com’s sample list is undated.
- Only 3 candidates (JS gives only 3 samples). The King Oliver track is undated; it could be a different tune with a similar title, so check before use.

### 932. Ring Dem Bells — `earliest-known`
- **First:** Duke Ellington and His Orchestra, **1930-08**. DAHR listings via search show Victor sessions in Hollywood on 1930-08-20 (Victor 22528) and 1930-08-26, with an OKeh recording on 1930-10-30 (matrix W404519). Which August date is the first was not settled, so only the month is given.
- OKeh and Victor versions are different recordings; the Victor/film one is probably the better match for “Ellington 1930”. Origin (film) comes from the DAHR search listing only.

### 933. Rocks in My Bed — `earliest-known`
- **First:** Duke Ellington and His Famous Orchestra (Ivie Anderson, vocal), **1941-09-26**. DAHR: Victor matrix PBS-061685, recorded in Hollywood on September 26, 1941 (Victor 27639). Turner sang it in the revue, which opened in July 1941, but no earlier record was found.
- Wikipedia gives Ella’s record as 1958 (Songbook). Roché recorded 1960, released 1961.

### 934. Let Me Off Uptown — `earliest-known`
- **First:** Gene Krupa and His Orchestra (Anita O’Day and Roy Eldridge), **1941-05**. Wikipedia says May 1941, issued on OKeh in June 1941 as the A-side of “Flamingo”. A Krupa discography lists 05/08/1941 (matrix 30443-1), but its day-first/month-first format is unclear, so only the month is given.
- Writers per JazzStandards.com; Wikipedia agrees (Earl Bostic, Redd Evans).

### 935. Jump for Joy — `earliest-known`
- **First:** Duke Ellington and His Orchestra, **1941-07-02**. A Victor discography and Hollywood session database give 2 July 1941 (Herb Jeffries vocal; Victor 27517). A second take with Ivie Anderson was made the same day but issued much later. Sources disagree on which vocalist is on the first issued disc.
- Wikipedia page for the revue exists at kiwix mirror only; I cited it without direct fetch. The Victor 27517 vocalist is contested (Jeffries vs Anderson).

### 936. Make Believe — `earliest-known`
- **First:** Paul Whiteman and His Orchestra (Bing Crosby, vocal), **1928-01-27**. Wikipedia calls this “the first successful recording” (not the first recording), and DAHR (Victor BVE-41470) dates it 1928-01-27. Another Whiteman “Make believe” matrix (B-24893) in the search is likely an older song; not checked.
- Hawkins and De Franco are undated.

### 937. It All Depends on You — `earliest-known`
- **First:** Ben Bernie and His Hotel Roosevelt Orchestra, **1927-02-17**. From a DAHR Brunswick matrix listing (via search). The same search gave Paul Whiteman’s Victor session as 1927-03-09. A 1926 recording, possibly by Jolson, cannot be ruled out: I found no source naming one.
- JS says 1926; Wikipedia says Big Boy opened in 1925 stage production. The Singing Fool detail is from Wikipedia.

### 938. Mambo Inn — `null` (still null after sweep)
- **First:** none found; no source gives a dated recording.
- No dated recording found, so firstRecording is null. JS credits “Grace Samson”; other sources name Edgar Sampson. Attribution unresolved.
- **Sweep:** still null. Checked Wikipedia (Mario Bauzá), UCLA Frontera (Machito, Perfect P52216; Tito Puente, Tico 10-190, matrix TR-853, both undated), Fresh Sound (Puente’s Mambo-scope, recorded 1952–54, track not dated), reviews of Machito’s Columbia masters (1951–55, track not dated) and DAHR searches. No source gives a session date for any early recording.

### 939. Rosalie — `earliest-known`
- **First:** Leo Reisman and His Orchestra (Lee Sullivan, vocal), **1937-10-13**. DAHR: Victor matrix BS-014671, recorded 1937-10-13. Other 1937 versions (Sammy Kaye, Jan Garber, Horace Heidt, Louis Prima, Artie Shaw) were not dated, so an earlier one is possible; Artie Shaw’s date was disputed (1937 vs 1939).
- Wikipedia film page not fetched directly (rate limit); details from search summary.

### 940. You’re the Top — `earliest-known`
- **First:** Paul Whiteman and His Orchestra (Johnny Hauser and Peggy Healy, vocal), **1934-10-26**. From a Victor card seen via search (BS-84772, release 1934-11-19). Wikipedia’s song article dates Cole Porter’s own voice-and-piano record 1934-11-26, which would be later; a secondary source said Porter’s was the same day as Whiteman’s, unverified.
- Cole Porter date conflict noted above.

## Pending Spotify match

### 921. Any Old Time
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Artie Shaw and His Orchestra (**first**) | Billie Holiday, vocal | 1938-07-24, New York | DAHR BS-024083; billieholiday.be | Bluebird B-7759 |  |  | Swing big band |
| Carmen McRae |  | session date not found |  |  | I’ll Be Seeing You: A Tribute To Carmen McRae (JS sample) |  | Vocal jazz |
| Ella Fitzgerald |  | session date not found |  |  | The Best Of Ella Fitzgerald (JS sample) |  | Vocal jazz |
| Beverly Kenney |  | session date not found |  |  | Sings for Playboys / Like Yesterday (JS sample) |  | Vocal jazz |

### 922. My Baby Just Cares for Me
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ted Weems and His Orchestra (**first**) | Art Jarrett, vocal | 1930-07-25, Camden NJ | DAHR BVE-64001 | Victor 22499 |  |  | Dance band |
| Nina Simone |  | 1957 (late; day not found) | Wikipedia | *Little Girl Blue* (Bethlehem, released 1959) | *Little Girl Blue* |  | Vocal jazz / piano trio |
| Harry James |  | session date not found |  |  | Harry James & His Orchestra, 1943-46 (JS sample) |  | Swing big band |
| Julie London |  | session date not found |  |  | Live At The Americana (JS sample) |  | Vocal jazz |
| John Pizzarelli |  | session date not found |  |  | All Of Me (JS sample) |  | Contemporary |

### 923. Peace
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Horace Silver Quintet (**first**) | Blue Mitchell, Junior Cook, Gene Taylor, Louis Hayes | 1959-08-29 or 30 (sources differ), Englewood Cliffs | Wikipedia song and album articles | *Blowin’ the Blues Away* (Blue Note) | *Blowin’ the Blues Away*; or *The Best Of Horace Silver* |  | Hard bop |
| Tommy Flanagan |  | session date not found |  |  | Something Borrowed, Something Blue (JS sample) |  | Mainstream piano |
| Chet Baker / Stan Getz |  | session date not found |  |  | Peace (JS sample) |  | Cool jazz |
| Gonzalo Rubalcaba |  | session date not found |  |  | Avatar (JS sample) |  | Contemporary / Latin |
| Norah Jones |  | session date not found |  |  | A Very Special Acoustic Christmas (JS sample) |  | Contemporary |

### 924. There’s a Lull in My Life
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Teddy Wilson and His Orchestra (**first, earliest dated**) | Helen Ward, vocal | 1937-04-23, New York (partly confirmed) | session listing via search | Brunswick 7884 | *Fine & Dandy* (JS sample) |  | Swing |
| Duke Ellington (Ivie Anderson) |  | 1937 (day not found) | Wikipedia |  | *All God’s Chillun… Ivie & Duke Vol. 2* |  | Swing big band |
| Ella Fitzgerald |  | session date not found |  |  | Ella & Oscar (JS sample) |  | Vocal jazz |
| Chet Baker |  | session date not found |  |  | Embraceable You (JS sample) |  | Cool jazz |
| Anita O’Day |  | session date not found |  |  | Pick Yourself Up (JS sample) |  | Vocal jazz |

### 925. Stormy Monday Blues
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Earl Hines and His Orchestra (**first**) | Billy Eckstine, vocal; Shorty McConnell, trumpet | 1942-03-19 | Wikipedia; DAHR BS-073462 | Bluebird B-11567 (per DAHR search listing) |  |  | Swing big band / blues |
| Billy Eckstine with Count Basie |  | 1959 (day not found) | Wikipedia | *Basie/Eckstine Incorporated* (Roulette) | *Basie/Eckstine Incorporated* |  | Vocal jazz / big band |
| Gene Ammons |  | session date not found |  |  | The Gene Ammons Story: Organ Combos (JS sample) |  | Soul jazz |
| Kenny Burrell |  | session date not found |  |  | Stormy Monday Blues (JS sample) |  | Guitar / soul jazz |
| Gloria Lynne |  | session date not found |  |  | Love Songs - The Singles Collection (JS sample) |  | Vocal jazz |

### 926. Change Partners
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Fred Astaire (**first, earliest dated**) | Ray Noble and His Orchestra | 1938-03-24, Los Angeles | Wikipedia; 78-rpm listing | Brunswick 8189 |  |  | Show / dance band |
| Glenn Miller (Ray Eberle) |  | session date not found |  |  | The Glenn Miller Story Vol. 3-4 (JS sample) |  | Swing big band |
| Dave Pell Octet |  | session date not found |  |  | Irving Berlin Songbook (JS sample) |  | West Coast |
| Phil Woods Quintet |  | session date not found |  |  | Songs For Sisyphus (JS sample) |  | Post-bop |
| Harry Connick Jr. |  | 1999 (album year only) | Wikipedia |  | Come By Me |  | Contemporary |

### 927. They All Laughed
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Fred Astaire (**first, earliest dated**) | Johnny Green and His Orchestra | 1937-03-18, Los Angeles | Wikipedia (via search) | Brunswick |  |  | Show / dance band |
| Sarah Vaughan |  | session date not found |  |  | Sarah Vaughan Sings George Gershwin (JS sample) |  | Vocal jazz |
| Chet Baker |  | session date not found |  |  | Embraceable You (JS sample) |  | Cool jazz |
| Dakota Staton |  | session date not found |  |  | Dynamic! (JS sample) |  | Vocal jazz |
| Stacey Kent |  | session date not found |  |  | Let Yourself Go (JS sample) |  | Contemporary vocal |

### 928. Hello Young Lovers
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Frank Sinatra (**first, earliest dated**) | Axel Stordahl Orch. | 1951-03-02 | Wikipedia |  |  |  | Vocal pop / jazz |
| Gertrude Lawrence (original cast) |  | 1951-04-17 | Decca session list via search | Decca cast album |  |  | Show |
| Hank Mobley |  | 1961 per Wikipedia (day not found) | Wikipedia |  | Another Workout (JS sample) |  | Hard bop |
| Wes Montgomery |  | session date not found |  |  | Wes Montgomery: Greatest Hits (JS sample) |  | Guitar jazz |
| Nancy Wilson | George Shearing arrangements | 1962 (album year only) | Wikipedia | *Hello Young Lovers* (Capitol) | *Hello Young Lovers* |  | Vocal jazz |

### 929. Kansas City
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Little Willie Littlefield (**first**) | Maxwell Davis, tenor sax | 1952 (Aug 12 unconfirmed), Los Angeles | Wikipedia | Federal 12110 (“K. C. Loving”) |  |  | R&B |
| Wilbert Harrison |  | 1959-03 | Wikipedia (“In March 1959”) | Fury single |  |  | R&B |
| Lou Rawls |  | session date not found |  |  | Black and Blue/Tobacco Road (JS sample) |  | Soul jazz |
| Jay McShann |  | session date not found |  |  | Goin’ To Kansas City (JS sample) |  | Kansas City blues |
| Count Basie |  | session date not found |  |  | Basie’s Beatle Bag (JS sample) |  | Big band |

### 930. Roll ’Em Pete
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Pete Johnson & Big Joe Turner (**first**) |  | 1938-12-30, New York | Wikipedia | Vocalion 4607 (per video note) | *Juke Joint Jump* (JS sample) |  | Boogie-woogie / blues |
| Count Basie & Joe Williams |  | 1956 (album year only) | Wikipedia | *Count Basie Swings, Joe Williams Sings* | same |  | Big band blues |
| Lou Rawls |  | 1963 (album year only) | Wikipedia | *Black and Blue* | Black and Blue/Tobacco Road |  | Soul jazz |
| Coleman Hawkins |  | session date not found |  |  | Bean And The Boys (JS sample) |  | Swing / mainstream |
| Jimmy Rushing |  | session date not found |  |  | Every Day (JS sample) |  | Blues shouter |

### 931. Every Tub
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Count Basie and His Orchestra (**first, earliest dated**) |  | 1938-02-16, New York | DAHR 63287 | Decca 1728 | *A Study in Brown* (JS sample) |  | Swing big band |
| King Oliver |  | session date not found |  |  | The Legendary King Oliver (JS sample) |  | Early jazz |
| Billy May |  | session date not found |  |  | Swing Era Plus No. 1 (JS sample) |  | Swing |

### 932. Ring Dem Bells
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington and His Orchestra (**first, earliest dated**) |  | 1930-08-20 or 26 (partly confirmed), Hollywood | DAHR via search | Victor 22528 |  |  | Early big band |
| Duke Ellington (OKeh) |  | 1930-10-30, New York | DAHR W404519 | OKeh 41468 |  |  | Early big band |
| Lionel Hampton |  | session date not found |  |  | Ring Dem Bells (Bluebird’s Best) (JS sample) |  | Swing |
| Mary Lou Williams |  | session date not found |  |  | Queen of Jazz Piano (JS sample) |  | Swing / piano |
| Zoot Sims & Bucky Pizzarelli, Buddy Rich |  | session date not found |  |  | Somebody Loves Me (JS sample) |  | Mainstream |

### 933. Rocks in My Bed
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington / Ivie Anderson (**first, earliest dated**) |  | 1941-09-26, Hollywood | DAHR PBS-061685 | Victor 27639 |  |  | Swing big band |
| Ella Fitzgerald | Duke Ellington Song Book | 1957-1958 (album; day not found) | Wikipedia (1958) | *Ella Fitzgerald Sings the Duke Ellington Songbook* | *The Complete Ella Fitzgerald Song Books* |  | Vocal jazz |
| Betty Roché |  | 1960 (Wikipedia) | Wikipedia | *Lightly and Politely* | Lightly and Politely |  | Vocal jazz |
| Red Garland |  | session date not found |  |  | Blues In the Night (JS sample) |  | Hard bop |
| Jimmy Witherspoon |  | session date not found |  |  | Baby, Baby, Baby (JS sample) |  | Blues |

### 934. Let Me Off Uptown
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Gene Krupa, Anita O’Day, Roy Eldridge (**first**) |  | 1941-05 (maybe 05-08) | Wikipedia; Krupa discography | OKeh (June 1941) | *I’m Beginning To See The Light* (JS sample) |  | Swing big band |
| Anita O’Day & Roy Eldridge |  | 1956-02 (12 or 15 Feb, sources differ) | database snippet (not primary) |  | Let Me Off Uptown: The Best Of Anita O’Day |  | Vocal jazz |
| Benny Goodman |  | 1950 (Lausanne radio, day not found) | JS sample title |  | Lausanne 1950 / Swiss Radio Days |  | Swing (live) |
| Dakota Staton |  | session date not found |  |  | Dynamic! (JS sample) |  | Vocal jazz |

### 935. Jump for Joy
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington (Herb Jeffries) | (**first, earliest dated**) | 1941-07-02, Hollywood | Victor discography via search | Victor 27517 |  |  | Swing big band |
| Peggy Lee |  | session date not found |  |  | Capitol Sings Duke Ellington (JS sample) |  | Vocal jazz |
| Cannonball Adderley |  | session date not found |  |  | And Strings / Jump For Joy (JS sample) |  | Hard bop |
| Kenny Burrell |  | session date not found |  |  | Kenny Burrell And The Jazz Giants (JS sample) |  | Guitar jazz |
| Joe Williams |  | session date not found |  |  | Mr. Williams, Vol. 2 (JS sample) |  | Vocal jazz |

### 936. Make Believe
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Paul Whiteman Orch. (**first successful**) | Bing Crosby, vocal | 1928-01-27 | Wikipedia; DAHR BVE-41470 | Victor |  |  | Dance band |
| Coleman Hawkins |  | session date not found |  |  | Bean Soup (JS sample) |  | Swing / mainstream |
| Jo Stafford |  | 1950 (year only) | Wikipedia |  | Yes Indeed - Haunted Heart (JS sample) |  | Vocal pop / jazz |
| Buddy De Franco |  | 1949-52 (studio performances) | JS sample title |  | 1949-’52 Studio Performances |  | Bebop clarinet |

### 937. It All Depends on You
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ben Bernie / Hotel Roosevelt Orch. (**first, earliest dated**) |  | 1927-02-17 | DAHR via search | Brunswick |  |  | Dance band |
| Paul Whiteman Orchestra |  | 1927-03-09 | DAHR via search | Victor |  |  | Dance band |
| Ruth Etting |  | 1927 (day not found) | Wikipedia |  | Love Me Or Leave Me (JS sample) |  | Vocal |
| Lester Young |  | session date not found |  |  | The Complete Lester Young Studio Sessions On Verve (JS sample) |  | Swing / cool |
| Sonny Stitt |  | session date not found |  |  | Sonny Stitt At The D.J. Lounge (JS sample) |  | Bebop |
| Eddie Condon |  | 1952 (Wikipedia year) | Wikipedia |  | Dr. Jazz, Vol. 8 (JS sample) |  | Dixieland |

### 938. Mambo Inn
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Machito and His Afro-Cubans | Graciela, vocal (UCLA 78) | date not found (Clef sessions Dec 1948 to Jan 1949 are only a possibility) |  | Perfect P52216 (UCLA catalog) | *Machito The Early Years* (JS sample) |  | Afro-Cuban jazz |
| Tito Puente |  | session date not found |  | Tico (per UCLA entry) | 20th Century Master (JS sample) |  | Latin jazz |
| George Shearing |  | session date not found |  |  | Verve Jazz Masters 57 (JS sample) |  | Cool / Latin jazz |
| Count Basie |  | session date not found |  |  | April In Paris (JS sample) |  | Big band |

### 939. Rosalie
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Leo Reisman Orch. (**first, earliest dated**) | Lee Sullivan, vocal | 1937-10-13 | DAHR BS-014671 | Victor |  |  | Dance band |
| Artie Shaw |  | 1937 or 1939-01-17 (conflict) | Sondheim Guide vs artieshaw.com | Thesaurus transcription? | The Very Best Of (JS sample) |  | Swing |
| Erroll Garner |  | session date not found |  |  | The Original Misty (JS sample) |  | Piano jazz |
| Ray Brown |  | session date not found |  |  | Jazz Cello (JS sample) |  | Mainstream |
| Ned Goold Trio |  | session date not found |  |  | The Flows (JS sample) |  | Contemporary |

### 940. You’re the Top
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Paul Whiteman Orch. (**first, earliest dated**) | Johnny Hauser, Peggy Healy | 1934-10-26 (partly confirmed) | Victor card via search | Victor |  |  | Dance band |
| Cole Porter |  | 1934-11-26 or Oct 26 (conflict) | Wikipedia vs. secondary | Victor | Cole Porter: A Centennial Collection |  | Composer vocal/piano |
| Louis Armstrong |  | session date not found |  |  | Cole Porter Songbook Vol. 2 (JS sample) |  | Vocal / trumpet |
| Ella Fitzgerald |  |  |  | Verve | Ella Fitzgerald Sings The Cole Porter Songbook |  | Vocal jazz |
| Anita O’Day |  | session date not found |  |  | Swings Cole Porter (JS sample) |  | Vocal jazz |
| Marcus Roberts Trio |  | session date not found |  |  | Cole After Midnight (JS sample) |  | Contemporary |
