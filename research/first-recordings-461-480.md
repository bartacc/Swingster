# Research notes: first recordings and recording dates (#461–#480, light tier)

Data file: [`src/data/songs-461-480.ts`](../src/data/songs-461-480.ts). Written November 2026.

**Status:** Spotify was not used. Every song has `recordings: []` marked `// TODO pending Spotify match`;
candidates are listed below. No ClassicJazzStandards page exists for any of these tunes.

## Method

Sources: local JazzStandards.com page text (credits, audio samples), Wikipedia song and album articles, UCSB DAHR
(via search results). `earliest-known` = earliest dated recording found; no source read says outright that any of
these was the first, so no `documented` labels. Dates are session dates. Candidate rows list only what a source
read supports; "JS sample" means the performer and album come from the JazzStandards.com sample list (no session
date read).

## Per-song findings

- **461 Just A-Sittin' and A-Rockin'**: earliest dated = Delta Rhythm Boys, 1945-07-09, Decca 72969 (DAHR search result; Decca 18739). Kenton/June Christy AFRS 1944-45 undated (Wikipedia). June 1946 LA Delta Rhythm Boys remake (Decca L 4116, 1946-04-11).
- **462 Ornithology**: Charlie Parker Septet 1946-03-28, Dial 1002 (Wikipedia). Hawkins "Look Here" (1944-11-14) only quotes two bars.
- **463 Beale Street Blues**: Prince's Band 1917-05-24, Columbia A2327 (DAHR). Marion Harris charted Dec 1921; Jelly Roll Morton 1926-09-21, Chicago, Victor 20415 (Wikipedia).
- **464 I Don't Know Why**: Lloyd Keating 1931-08-20 (Wikipedia list; same list gives many Sept 1931 dates).
- **465 I've Never Been in Love Before**: Bing Crosby 1950-09-07 (Wikipedia). Partner not stated there.
- **466 If I Were a Bell**: Crosby with Patty Andrews 1950-09-07 (Wikipedia). Identical date to #465: plausible but WORTH A SECOND LOOK. Doris Day 1950-09-28. Miles Davis *Relaxin'* date not on the article.
- **467 Our Delight**: Dizzy Gillespie 1946-07-09, Musicraft (Wikipedia). The article also says Fats Navarro is featured, which doesn't fit a Gillespie session: CHECK a discography.
- **468 See See Rider**: Ma Rainey 1924-10-16, Paramount (Wikipedia "C. C. Rider"). Lena Arant co-credited. WARN (first recording predates listed year 1943) is explained: JS dates it by Wee Bea Booze's 1943 hit.
- **469 Russian Lullaby**: Fredric Fradkin/Lew White 1927-06-03, Brunswick E23437-40 (DAHR search snippet); other 1927 versions exist, may not be earliest. Coltrane *Soultrane* 1958-02-07 from a non-Wikipedia site.
- **470 The Good Life**: Tony Bennett 1962-12-19 (Bennett discography blog; Columbia). Betty Carter reportedly first in English, Distel's French "La belle vie": no dates found.
- **471 The Folks Who Live on the Hill**: Bing Crosby 1937-09-20, Decca 1462 (Wikipedia).
- **472 My Man**: Fanny Brice, DAHR B-25752: first session 1921-11-08, issued take 6 on 1921-11-15, so `1921-11`. French "Mon homme" 1920 recordings not checked.
- **473 I'll See You in My Dreams**: Isham Jones/Ray Miller orch., Frank Bessinger, 1924-12-04, Brunswick 2788 (DAHR snippet). Marion Harris, Earl and Bell: dates not read.
- **474 The Touch of Your Lips**: Ray Noble/Al Bowlly, 1936 (Wikipedia "original version", no date). Dated: Crosby 1936-03-24.
- **475 Ask Me Now**: Monk trio 1951-07-23, Blue Note, WOR Studios (search results only; Wikipedia song page not found).
- **476 Silent Night**: `earliest-known` (changed in sweep: was null). Wikipedia: first recorded 1905, no performer/date. JS stub also credits "Mtume" as lyricist (a jazz-version credit); omitted from `lyrics`.
  - **Sweep:** now Haydn Quartet, 1905-10-05, earliest-known. “Silent night, hallowed night”, Victor matrix B-2784, Philadelphia, October 5, 1905 (DAHR), unaccompanied male quartet, issued on Victor 4511 (a 1908 remake was later used on the same number). Wikipedia says the carol was first recorded in 1905 without naming the performer, so this stays earliest-known. A collector’s page dates an Edison cylinder in German by Hans Hoffman (No. 12388) to circa 1902, but without a source for that date.
- **477 Soul Eyes**: *Interplay for 2 Trumpets and 2 Tenors* 1957-03-22 (Wikipedia). Personnel is album-wide; it doesn't say who plays on the track.
- **478 Swing Low, Sweet Chariot**: Standard Quartette 1894 (year only, Wikipedia). Dated: Fisk Jubilee Quartet 1909-12-01; Paul Robeson 1926-01-07; Bing Crosby 1938-04-25.
- **479 The Girl from Ipanema**: Pery Ribeiro 1962 (year only, Wikipedia). Getz/Gilberto March 1963.
- **480 Let's Fall in Love**: George Hall/Barry Wells, Victor BVE-81010, 1933-12-27 (DAHR listing of a Montgomery Ward reissue; unconfirmed). Duchin 1934-01-05 (DAHR BS-81037, catalogue no. doubtful); Annette Hanshaw 1934-02-03, Vocalion 2635.

## Pending Spotify match

Columns: Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style

### 461. Just A-Sittin' and A-Rockin'
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Delta Rhythm Boys (**earliest**) | | 1945-07-09 | DAHR | Decca 18739 | Delta Rhythm Boys compilations | 2:40-3:20 | Vocal group |
| Ella Fitzgerald | | 1957 (Duke Ellington Song Book; session date not found) | Wikipedia says 1958 release | Verve | *Ella Fitzgerald Sings the Duke Ellington Song Book* | | Vocal jazz |
| Oscar Peterson | | session date not found | JS sample | | *Plays the Duke Ellington Song Book* | | Piano trio |
| Chico Hamilton / Eric Dolphy | | session date not found | JS sample | | *The Original Ellington Suite* | | Cool / chamber |
| Kenny Burrell | | session date not found | JS sample | | *Verve Jazz Masters 45* | | Guitar |

### 462. Ornithology
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Charlie Parker Septet (**earliest**) | | 1946-03-28 | Wikipedia | Dial 1002 | *The Complete Dial Sessions* / Bird compilations | 3:00 | Bebop |
| Gerry Mulligan / Chet Baker | | 1957 (exact date not found) | Wikipedia | | | | Cool |
| Milt Jackson | | date not found | JS sample | | *Bebop* | | Hard bop |
| Warne Marsh / Red Mitchell | | date not found | JS sample | | *Big Two Vol. 2* | | Cool duo |
| Lou Donaldson | | date not found | JS sample | | *Caracas* | | Soul jazz |

### 463. Beale Street Blues
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Prince's Band (**earliest**) | | 1917-05-24 | DAHR | Columbia A2327 | 1910s compilations | ~3:00 | Early dance band |
| Jelly Roll Morton's Red Hot Peppers | | 1926-09-21 | Wikipedia | Victor 20415 | *Complete Jelly Roll Morton* | ~3:00 | Early jazz |
| Marion Harris | | 1921 (chart Dec 1921; session date not found) | Wikipedia | | | | Vocal |
| Louis Armstrong All-Stars | | date not found | JS sample | | *Satch Blows the Blues* | | Trad / swing |
| Tommy Dorsey Orch. | | date not found (1936-39) | JS sample | | *Stop, Look & Listen* | | Swing |

### 464. I Don't Know Why (I Just Do)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Lloyd Keating Orch. (**earliest**) | | 1931-08-20 | Wikipedia | | 1931 compilations | ~3:00 | Dance band |
| Claude Thornhill Orch. | | 1942-07-25 | Wikipedia | | *Buster's Last Stand* (check) | | Swing / dance |
| Frank Sinatra | | 1945-07-30 | Wikipedia | Columbia | Columbia 1940s compilations | ~3:00 | Vocal |
| Erroll Garner Trio | | 1950-06-28 | Wikipedia | | *Long Ago and Far Away* (check) | | Piano trio |
| Eddie "Lockjaw" Davis Trio | | 1955-08-16 | Wikipedia | | | | Hard bop |

### 465. I've Never Been in Love Before
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Bing Crosby (**earliest**) | | 1950-09-07 | Wikipedia | Decca | Crosby Decca compilations | ~3:00 | Vocal pop |
| Chet Baker | | 1956 (session date not found) | Wikipedia | *Chet Baker Sings* | *My Funny Valentine* (JS) | | Cool vocal |
| June Christy | | 1957 (date not found) | Wikipedia | *Fair and Warmer!* | same | | Vocal jazz |
| Oscar Peterson Trio | | 1961 (live; date not found) | Wikipedia | *The Trio* | *The Trio Live from Chicago* | | Piano trio |

### 466. If I Were a Bell
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Bing Crosby & Patty Andrews (**earliest**) | | 1950-09-07 | Wikipedia | Decca | Crosby compilations | ~3:00 | Vocal pop |
| Miles Davis Quintet | Coltrane, Garland, Chambers, Philly Joe Jones | 1956 (date not confirmed in sources read) | Wikipedia (album 1958) | *Relaxin'* (Prestige) | same | ~5:00 | Hard bop |
| Dinah Washington | | 1956 | Wikipedia | *In the Land of Hi-Fi* | same | | Vocal jazz |
| Ella Fitzgerald | | 1958 | Wikipedia | *Ella Swings Lightly* | same | | Vocal jazz |
| Blossom Dearie | | 1959 | Wikipedia | *Once Upon a Summertime* | same | | Vocal jazz |

### 467. Our Delight
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Dizzy Gillespie Orch. (**earliest**) | | 1946-07-09 | Wikipedia (personnel doubtful) | Musicraft | Gillespie 1940s compilations | ~3:00 | Bebop big band |
| Bill Evans | | 1956 | Wikipedia | *New Jazz Conceptions* (Riverside) | same | ~3:00 | Piano trio |
| Cannonball Adderley Quintet | | live; date not found | JS sample | *At the Lighthouse* | same | | Hard bop |
| Tadd Dameron Orch. | | date not found | JS sample | | *The Magic Touch* | | Bebop |
| Fats Navarro | | date not found | JS sample | | *The Fabulous Fats Navarro* | | Bebop |

### 468. See See Rider
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ma Rainey (**earliest**) | | 1924-10-16 | Wikipedia | Paramount (1925) | Rainey compilations | ~3:00 | Classic blues |
| Wee Bea Booze | | 1943 (date not found) | Wikipedia | | | | Jump blues |
| Jimmy Rushing | | date not found | JS sample | | *The Essential Jimmy Rushing* | | Swing blues |
| Jimmy McGriff | | date not found | JS sample | | *Greatest Hits* | | Soul jazz |
| Yusef Lateef | | date not found | JS sample | | *Live at Pep's* | | Hard bop |

### 469. Russian Lullaby
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Fredric Fradkin / Lew White (**earliest**) | | 1927-06-03 | DAHR snippet | Brunswick | likely not on Spotify | | Dance |
| John Coltrane | Red Garland, Paul Chambers, Art Taylor | 1958-02-07 | non-Wikipedia site; unconfirmed | *Soultrane* (Prestige) | same | 5:33 | Hard bop |
| Bunny Berigan | | date not found (1930s) | JS sample | | *Let's Do It!* | | Swing |
| Cab Calloway Orch. | | date not found | JS sample | | *Boog It* | | Swing |
| Tony Bennett / Dizzy Gillespie | | date not found | JS sample | *Bennett/Berlin* | same | | Vocal |

### 470. The Good Life
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Tony Bennett (**earliest dated**) | | 1962-12-19 | Bennett discography | *I Wanna Be Around* (Columbia) | same | ~3:00 | Vocal pop/jazz |
| Julie London | | date not found | JS sample | | *The Very Best Of* | | Vocal |
| Nancy Wilson | | date not found | JS sample | | *Today, Tomorrow, Forever* | | Vocal jazz |
| Hank Mobley | | date not found | JS sample | | *Music for Lovers* | | Hard bop |
| Charles McPherson | | date not found | JS sample | | *From This Moment On!* | | Bop |

### 471. The Folks Who Live on the Hill
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Bing Crosby (**earliest**) | | 1937-09-20 | Wikipedia | Decca 1462 | Crosby compilations | ~3:00 | Vocal pop |
| Peggy Lee, Nelson Riddle arr. | | 1957 (date not found) | Wikipedia | *The Man I Love* | same | | Vocal jazz |
| Stan Getz | | date not found | JS sample | | *Artistry of Stan Getz Vol. 2* | | Cool |
| Johnny Hartman | | 1972 (date not found) | Wikipedia | *Today* | same | | Vocal jazz |
| Diana Krall | | 1995 (date not found) | Wikipedia | *Only Trust Your Heart* | same | | Contemporary vocal |

### 472. My Man
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Fanny Brice (**earliest English**) | | 1921-11 (Nov 8 / Nov 15) | DAHR | Victor 45263 | Brice compilations | ~3:00 | Vaudeville |
| Billie Holiday | | 1937 (date not found) | Wikipedia | | *Anthology Deluxe Edition* (JS) | | Vocal jazz |
| Peggy Lee | | 1959 | Wikipedia | *I Like Men!* | same | | Vocal |
| Pearl Bailey | | date not found | JS sample | | *My Man* | | Vocal |
| Etta James | | 2001 | Wikipedia | *Blue Gardenia* | same | | Contemporary vocal |

### 473. I'll See You in My Dreams
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Isham Jones Orch., Frank Bessinger (**earliest**) | | 1924-12-04 | DAHR snippet | Brunswick 2788 | 1920s compilations | ~3:00 | Dance band |
| Django Reinhardt & Grappelli, Hot Club Quintet | | date not found | JS sample | | *Parisian Swing* | | Gypsy jazz |
| Claude Thornhill Orch. | | date not found (1949-53) | JS sample | | *1949-1953 Performances* | | Swing |
| Ella Fitzgerald | | date not found | JS sample | | *The Best Of* | | Vocal |
| Anita O'Day | | date not found | JS sample | | *Anita* | | Vocal |

### 474. The Touch of Your Lips
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ray Noble Orch., Al Bowlly (**earliest**) | | 1936 (date not found) | Wikipedia | | 1930s compilations | ~3:00 | Dance band |
| Bing Crosby, Victor Young | | 1936-03-24 | Wikipedia | Decca | Crosby compilations | ~3:00 | Vocal |
| Art Farmer | | 1958 | Wikipedia | *Modern Art* (UA) | same | | Hard bop |
| Bill Evans ("Alone (Again)") | | 1975-12 | Wikipedia | | | | Piano |
| Oscar Peterson / Ben Webster | | 1959 | Wikipedia (year) | *Ben Webster Meets Oscar Peterson* | same | | Mainstream |

### 475. Ask Me Now
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Thelonious Monk Trio (**earliest**) | Al McKibbon, Art Blakey | 1951-07-23 | search results | Blue Note | *Genius of Modern Music Vol. 2* | ~3:00 | Bebop |
| Thelonious Monk solo | | date not found | JS sample | *Solo Monk* | same | | Solo piano |
| Barry Harris Trio | | date not found | JS sample | *Backyard* | same | | Bop |
| Tommy Flanagan | | date not found | JS sample | *Thelonica* | same | | Piano trio |
| Kenny Barron | | date not found | JS sample | *Lemuria-Seascape* | same | | Contemporary |

### 476. Silent Night, Holy Night
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Bing Crosby | | date not found | JS sample | | *Bing: His Legendary Years* | | Vocal |
| Doc Severinsen | | date not found | JS sample | | *Merry Christmas from Doc Severinsen* | | Big band |
| Joe Satriani | | date not found | JS sample | | *Merry Axemas* | | Rock guitar |

### 477. Soul Eyes
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Mal Waldron et al. (**earliest**) | Coltrane, Jaspar, Sulieman, Young, Burrell, Chambers, Taylor | 1957-03-22 | Wikipedia | *Interplay for 2 Trumpets and 2 Tenors* (Prestige) | same | 17:31 | Hard bop |
| John Coltrane | | 1962 (session date not found) | Wikipedia | *Coltrane* (Impulse!) | same | | Modal / post-bop |
| Mal Waldron | | date not found | JS sample | *Moods* | same | | Post-bop |
| Jeanne Lee / Mal Waldron | | 1997 | Wikipedia | *Soul Eyes* | same | | Vocal |
| Kandace Springs | | 2016 | Wikipedia | *Soul Eyes* | same | | Contemporary |

### 478. Swing Low, Sweet Chariot
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Standard Quartette (**earliest**) | | 1894 | Wikipedia | | unlikely on Spotify | | Early vocal |
| Fisk University Jubilee Quartet | | 1909-12-01 | Wikipedia | Victor | spiritual compilations | | Spiritual |
| Paul Robeson | | 1926-01-07 | Wikipedia | Victor | Robeson compilations | | Vocal |
| Bing Crosby | | 1938-04-25 | Wikipedia | | Crosby compilations | | Vocal |
| Louis Armstrong | | date not found | JS sample | | *Louis and the Good Book* | | Vocal / trad |

### 479. The Girl from Ipanema
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Pery Ribeiro (**earliest**) | | 1962 | Wikipedia | | Brazilian compilations | | Bossa nova |
| Stan Getz / Gilberto, Jobim | | 1963-03 | Wikipedia | *Getz/Gilberto* (Verve) | same | 5:20 | Bossa nova |
| Frank Sinatra & Jobim | | 1967 | Wikipedia | | *Francis Albert Sinatra & Antonio Carlos Jobim* | | Vocal |
| Vince Guaraldi | | date not found | JS sample | | *From All Sides* | | Piano trio |
| Eliane Elias | | 1998 / 2003 | Wikipedia | | *Bossa Nova Stories* | | Contemporary |

### 480. Let's Fall in Love
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| George Hall Orch., Barry Wells (**earliest**, unconfirmed) | | 1933-12-27 | DAHR listing | Victor | 1930s compilations | ~3:00 | Dance band |
| Eddy Duchin, Lew Sherwood | | 1934-01-05 | DAHR | Victor | | ~3:00 | Dance band |
| Annette Hanshaw | | 1934-02-03 | Wikipedia | Vocalion 2635 | | | Vocal |
| Johnny Hodges Orch. | | date not found | JS sample | | *Side by Side* | | Swing |
| Stan Getz / Gerry Mulligan | | date not found | JS sample | | *Getz Meets Mulligan in Hi-Fi* | | Cool |
| Oscar Peterson | | date not found | JS sample | | *Plays the Harold Arlen Song Book* | | Piano trio |
