# How albums are tagged for the explore page

The explore page (`/explore/`) asks four questions and suggests an album. Each album the catalog's recordings come
from has a line in [`src/data/album-tags.txt`](../src/data/album-tags.txt):

```
id | moods | occasions | sound | voice | corrected title (optional)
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

`id|-` leaves a release out because it isn't an album: a single, a 78, a radio transcription, a stray note.
