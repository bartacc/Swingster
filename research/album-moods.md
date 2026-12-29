# How albums are tagged for the explore page

The explore page (`/explore/`) asks four questions and suggests an album. Each album the catalog's recordings come
from has a line in [`src/data/album-tags.txt`](../src/data/album-tags.txt):

```
id | moods | occasions | sound | voice | title | kind
```

The tags describe the **album as a whole**, not one tune. They are judgements, from general knowledge of the album and
artist or, for less known ones, from the genre, style, tunes and year in the catalog.

**Moods** (1–3, strongest first)

| Letter | Mood | Use for |
| --- | --- | --- |
| H | happy | Upbeat, cheerful, swinging hard, funny, party music |
| M | mellow | Relaxed, gentle, medium or slow, easy on the ear |
| R | romantic | Love songs, warm ballads, strings, bossa nova sung softly |
| B | blue | Sad, lonely, melancholy, torch songs, slow deep blues |
| A | adventurous | Surprising, intense, free, modal, dense bebop, unusual line-ups |

A blues *form* isn't enough for B: shouting jump blues is H.

**Occasions** (1–3)

| Letter | Plan | Use for |
| --- | --- | --- |
| L | just listening | Rewards attention: great solos, strong concept, important album |
| G | background | Doesn't interrupt dinner or work: even dynamics, not abrasive. Never for free or very intense music |
| N | late at night | Quiet, intimate, smoky, ballads |

Dancing isn't written down: an album suits dancing when more than half of its recordings in the catalog are
`danceable` ([danceability.md](danceability.md)).

**Sound** (1–2)

| Letter | Sound | Use for |
| --- | --- | --- |
| S | vintage swing | 1920s–40s jazz and swing, later big bands and small groups in that style, today's swing-dance bands |
| C | classic 50s–60s | Bebop, cool, hard bop, bossa nova and vocal albums with that era's sound, whenever they were made |
| G | groovy and bluesy | Soul jazz, organ combos, blues, R&B, jump blues, gospel, funk, rock and roll |
| M | modern | From about 1970 on with a contemporary sound: fusion, ECM, post-bop, today's singers, pop and rock |

**Voice**: V = singer on most of it, I = instrumental, X = both.

**Kind** is left out for an ordinary album. `compilation` is a later collection, `single` a single: recordings from 78s are
often only on those. `id|?||||title|kind` still waits for its tags; singles aren't suggested, so they keep the `?`.

## Checked against reviews (December 2026)

All tags were first assigned from general knowledge, not by listening. Then, for the 866 albums whose Wikipedia article
describes the music, the tags were compared with those descriptions. 58 albums changed; the rest agreed, or the article said
nothing about mood. Albums without an article haven't been checked.

| Album | Moods | Occasions | The article says |
| --- | --- | --- | --- |
| `a-charlie-brown-christmas--vince-guaraldi--1965` | MHR → MHB | GL → GL | "mellow and sometimes sad mood" |
| `a-man-with-a-horn--lou-donaldson--1961` | RM → MBR | NG → NG | "mainly mellow affair ... ballads and slow blues" |
| `a-walkin-thing--shirley-scott--1992` | H → MH | LG → LG | "fine and mellow ... serene, soulful way" |
| `at-the-top-poinciana-revisited--ahmad-jamal--1968` | MR → MHR | GL → GL | "more driving, percussive style" |
| `bill-evans-at-the-montreux-jazz-festival--bill-evans--1968` | AMR → AHM | L → L | "lively, playful, and experimental ... most extroverted" |
| `bill-evans-at-town-hall--bill-evans--1966` | MBR → BMR | LN → LN | "mood of the music is elegiac ... melancholy" |
| `bing-satchmo--bing-crosby--1960` | H → HM | GL → GL | "excellent easy listening" |
| `blues-ette--curtis-fuller--1959` | HM → MH | LG → LG | "relaxed hard bop classic" |
| `brubeck-and-rushing--dave-brubeck--1960` | HB → HM | LG → LG | "very relaxed and refreshing ... swinging affair" |
| `brubeck-rushing--dave-brubeck--1960` | HB → HM | LG → LG | "very relaxed and refreshing ... swinging affair" |
| `bye-bye-blackbird--keith-jarrett--1991` | MB → HMB | LN → LN | "how energetic, for the most part" |
| `chet-baker-strings--chet-baker--1953` | RM → MR | NG → NG | "easygoing ... light, airy" |
| `christmas-songs--diana-krall--2005` | MRH → MHR | G → G | "swingin', fun and jazzy" |
| `close-your-eyes--kurt-elling--1994` | MA → MAR | L → L | "the romantic in him is also pretty prevalent" |
| `daydream--karrin-allyson--1997` | MR → MRH | GL → GL | "heated moments ... hard swinging" |
| `duke-ellingtons-jazz-violin-session--duke-ellington--1963` | MAR → MHR | L → LG | "loose, relaxed, and full of warmth ... gentle, swinging" |
| `east-to-wes--emily-remler--1988` | MHA → HM | LG → LG | "breezily funky swing" |
| `el-sonido-nuevo--cal-tjader--1966` | HA → HM | LG → GL | "quite lightweight ... easy listening melodies" |
| `ellington-suite--chico-hamilton--1959` | MAR → HAM | LN → LN | "one of Hamilton's hardest-swinging sets" |
| `everything-happens-to-me--chet-baker--1983` | HMA → MH | LG → LG | "uneventful, if nonetheless relaxingly swinging" |
| `everything-i-love--eliane-elias--1999` | MRA → MRH | GN → GN | "relaxed phrasing ... spirited, romantic quality" |
| `fine-and-mellow--ella-fitzgerald--1974` | HMB → MH | LG → LG | "Relaxed is the word ... sense of fun" |
| `from-the-heart--hank-crawford--1961` | BRM → HBR | NL → NL | "From the Heart is a lot of fun" |
| `garden-of-eden--paul-motian--2004` | AM → AMH | L → L | "full of humor, charm, warmth" |
| `gettin-to-it--christian-mcbride--1994` | HA → HM | L → LG | "isn't particularly adventurous ... rhythmic vigor and a sonic warmth" |
| `go--dexter-gordon--1962` | HRM → MHR | LGN → LGN | "matches the relaxed atmosphere" |
| `goin-to-kansas-city-blues--jay-mcshann--1957` | BHM → MHB | LG → LG | "A relaxed, swinging set" |
| `help-me-make-it-through-the-night--hank-crawford--1972` | RM → RMH | GN → GN | "movin' and groovin' style" |
| `in-montreux--dee-dee-bridgewater--1990` | HAB → HA | L → L | "joy, energy" |
| `inner-urge--joe-henderson--1964` | AHM → AB | L → L | "dark and intense" |
| `intensity--art-pepper--1960` | RMB → AH | NL → L | "freeing up his playing ... greater intensity" |
| `intuition--bill-evans--1974` | MA → MBA | LN → LN | "haunting ... wistful ... introspective" |
| `its-all-right--wynton-kelly--1964` | HMB → MH | GL → GL | "essentially easy listening jazz" |
| `jack-montrose-sextet--jack-montrose--1955` | MH → MHA | LG → LG | "unexpected surprises while always swinging" |
| `jacky-terrasson--jacky-terrasson--1994` | MRA → AH | LN → L | "fiery display of untraditional ideas and virtuoso daring" |
| `jug-dodo--dodo-marmarosa--1962` | MBH → HMB | GN → GN | "plenty of hard-swinging performances" |
| `live-at-yoshis--pat-martino--2001` | MHA → HMA | LG → LGN | "upbeat numbers swing like an axe... smoky, late-night" |
| `live-in-japan--sarah-vaughan--1973` | BRH → BRM | L → LN | "soft, delicate... slowest and most intimate" |
| `mellow-mood--oscar-peterson--1968` | MR → HM | GN → GL | "another lively trio affair... title Mellow Mood is a bit deceptive" |
| `rendezvous--cassandra-wilson--1997` | MAR → BMR | LN → LN | "mood throughout the album is dark and thoughtful" |
| `round-about-midnight-at-the-cafe-bohemia--kenny-dorham--1956` | HM → MH | L → LG | "designed for relaxing and grooving out" |
| `royal-garden-blues--branford-marsalis--1986` | MA → HMA | L → L | "one of Branford's more playful albums" |
| `smile--jacky-terrasson--2002` | MAH → HMA | LG → LG | "performs with panache and exuberance" |
| `some-time-ago--mark-murphy--1999` | MR → MBR | LN → LN | "desperately sad and lonely" |
| `something-you-got--art-farmer--1977` | HM → MH | GL → GL | "relaxed pace of the set... easy jazz-funk" |
| `south-central--hank-crawford--1992` | MRH → HMR | GN → GL | "raw, elemental and mostly funky" |
| `standards-in-silhouette--stan-kenton--1959` | MBA → BAM | L → L | "dark, moody and experimental" |
| `sunny-side-up--lou-donaldson--1960` | HM → MH | LG → LG | "uptempo numbers sound relaxed, never fiery" |
| `sweet-and-soulful-sounds--bobby-timmons--1962` | MBH → MRB | GLN → GLN | "play prettily... ballad-heavy set" |
| `swingin-easy--sarah-vaughan--1954` | HMR → MHR | LG → LG | "Relaxed quality is keynote here" |
| `thanks-for-the-ether--rasputina--1996` | AB → BA | L → L | "gothic landscape... dark and artful" |
| `the-audience-with-betty-carter--betty-carter--1979` | AH → HA | L → L | "joyfully throwing her musical weight around" |
| `the-band-and-i--irene-kral--1958` | MRH → HMR | LG → LG | "energetic, robust arrangements... upbeat" |
| `the-peaceful-side--billy-strayhorn--1961` | MRB → MBR | NL → NL | "quite somber, peaceful in volume" |
| `this-ones-for-blanton--duke-ellington--1972` | MAB → HMA | LN → LG | "delightful and often-playful music" |
| `tokyo-96--keith-jarrett--1996` | MR → HMR | LG → LG | "swinging harder... than ever" |
| `whisper-not--keith-jarrett--1999` | MH → HM | L → L | "makes a Steinway dance buoyantly" |
| `youre-gonna-hear-from-me--bill-evans--1969` | MR → HMR | LG → LG | "in exuberant form... enthusiastic crowd" |
