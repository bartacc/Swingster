# Christmas recordings

Every recording in `src/data/` has `christmas: true` or `false`. The game's **Christmas only** switch (the one with the
Santa cap) and the admin dashboard's **Christmas only** switch (`?xmas=1`) use it. This file has the rules, so
recordings added later get the same call.

**Totals (2026-12-19): 125 of 10,247 recordings are Christmas recordings, from 22 tunes. All 125 are playable.**

## The rule

A recording is a Christmas recording when **either**:

1. **The tune is a Christmas or holiday-season tune.** Every recording of the tune counts, wherever it was issued:
   on a 78, on a jazz album or live. Today these tunes are:
   - Carols and hymns: Silent Night, Holy Night · God Rest Ye Merry Gentlemen · Away in a Manger · O Little Town of
     Bethlehem · It Came Upon a Midnight Clear
   - Christmas pop songs: Jingle Bells · The Christmas Song · White Christmas · Santa Claus Is Coming to Town · Have
     Yourself a Merry Little Christmas · Rudolph the Red-Nosed Reindeer · Christmas Time Is Here
   - Holiday-season songs that are always on Christmas records, though their words never say “Christmas”: Winter
     Wonderland · Let It Snow! Let It Snow! Let It Snow!
   - New Year's songs, since the holiday season runs to New Year's Eve: What Are You Doing New Year's Eve? · Auld Lang
     Syne

2. **Any other tune, recorded for a Christmas album or a Christmas concert.** Examples: “Snowfall” on the Doris Day,
   Tony Bennett and Manhattan Transfer Christmas albums, “My Favorite Things” on Tony Bennett's *Snowfall*, “Baby,
   It's Cold Outside” on Dean Martin's *A Winter Romance* and on *Jazz to the World*, and “Greensleeves” from the
   Modern Jazz Quartet's 1971 Christmas-night concert. Other recordings of the same tunes stay `false`. For example,
   Claude Thornhill's “Snowfall”, Coltrane's “My Favorite Things” and Coltrane's “Greensleeves” are not Christmas
   recordings.

Winter songs that aren't holiday songs (“Baby, It's Cold Outside”, “I've Got My Love to Keep Me Warm”, “Snowfall”) count
only under rule 2. *A Winter Romance* is a winter-season album rather than a Christmas album as such, but it has
“Rudolph” and “Let It Snow” on it and is sold as holiday music, so it counts.

## How the flags were set

- Rule 1 goes by the tune's title.
- Rule 2 goes by the recording's `originalRelease`, `note` and `sources`: the release or album names Christmas, or it
  is a known Christmas album.
- Then the catalog was searched for Christmas words (Christmas, holiday, Santa, snow, winter, Noel and others). Wrong
  matches were dropped: Billie Holiday, *Snowbound*, *Winter Moon*, *Holiday for Soul Dance*, *Snow White*, the Holiday
  record label and similar.
- A few releases don't name the album, so the album comes from the recording's note or source:
  - Ray Charles, “Columbia 39415”: *The Spirit of Christmas*
  - Etta James, “Private Music, 1998”: *12 Songs of Christmas*
  - Charles Brown, “Bullseye Blues, 1994”: *Cool Christmas Blues*
  - Ron Affif: *Christmas Songs*
  - Jimmy Smith's 1964-04-20 and 1964-09-29 sessions: *Christmas '64*

  These only matter for rule 2 when the tune isn't already a Christmas tune, and none of them is such a case.

To add a recording: set `christmas: true` if the tune is on the list above, or if it was recorded for a Christmas
album or concert. A new Christmas tune joins the list in rule 1 here.

## Christmas albums and concerts in the catalog

| Artist | Album | Tunes in Swingster |
|---|---|---|
| Big Bad Voodoo Daddy | *It Feels Like Christmas Time* (Savoy, 2013) | Jingle Bells; Santa Claus Is Coming to Town; What Are You Doing New Year’s Eve?; Rudolph the Red-Nosed Reindeer |
| Carla Bley | *Carla’s Christmas Carols* (Watt/ECM, 2009) | Away in a Manger; It Came Upon a Midnight Clear |
| Charles Brown | *Charles Brown’s Cool Christmas Blues* (Bullseye Blues, 1994) — the catalog gives only “Bullseye Blues, 1994” | Silent Night, Holy Night |
| Dave Brubeck | *A Dave Brubeck Christmas* (Telarc, 1996) | Silent Night, Holy Night; Away in a Manger |
| Dean Martin | *A Winter Romance (winter/holiday-season album)* (Capitol, 1959) | Let It Snow! Let It Snow! Let It Snow!; The Things We Did Last Summer; Baby, It’s Cold Outside; Rudolph the Red-Nosed Reindeer |
| Diana Krall | *Christmas Songs* (Verve, 2005) | The Christmas Song; Winter Wonderland; White Christmas; Santa Claus Is Coming to Town; Have Yourself a Merry Little Christmas; Let It Snow! Let It Snow! Let It Snow!; Christmas Time Is Here; What Are You Doing New Year’s Eve? |
| Doris Day | *The Doris Day Christmas Album* (Columbia, 1964) | Snowfall |
| Duke Ellington | *Jingle Bell Jazz (various artists)* (Columbia, 1962) | Jingle Bells |
| Ella Fitzgerald | *Ella Wishes You a Swinging Christmas* (Verve, 1960) | Jingle Bells; Winter Wonderland; White Christmas; Santa Claus Is Coming to Town; Have Yourself a Merry Little Christmas; Let It Snow! Let It Snow! Let It Snow!; What Are You Doing New Year’s Eve?; Rudolph the Red-Nosed Reindeer |
| Ella Fitzgerald | *Ella Fitzgerald’s Christmas* (Capitol, 1967) | Away in a Manger; O Little Town of Bethlehem; It Came Upon a Midnight Clear |
| Etta James | *12 Songs of Christmas* (Private Music, 1998) — the catalog gives only “Private Music, 1998-10-13” | The Christmas Song; Winter Wonderland; White Christmas; Santa Claus Is Coming to Town; Have Yourself a Merry Little Christmas; Silent Night, Holy Night |
| Frank Sinatra | *A Jolly Christmas from Frank Sinatra* (Capitol, 1957) — “White Christmas” is the 1954 Capitol single, added to the album as a CD bonus track | White Christmas; Have Yourself a Merry Little Christmas; O Little Town of Bethlehem; It Came Upon a Midnight Clear |
| Frank Sinatra | *Christmas Songs by Sinatra* (Columbia, 1948) — a 1947 Columbia side; the catalog only says “Columbia” and cites this album | Santa Claus Is Coming to Town |
| Gene Ammons | *The Christmas Collection (compilation)* (2018) | The Christmas Song |
| George Shearing | *Christmas with the George Shearing Quintet* (Telarc, 1998) | God Rest Ye Merry Gentlemen |
| Grover Washington, Jr. | *Breath of Heaven: A Holiday Collection* (Columbia, 1997) | Christmas Time Is Here |
| Jim Galloway and Jay McShann | *Jim & Jay’s Christmas* (Sackville, 1993) | The Christmas Song; White Christmas |
| Jimmy McGriff | *Christmas with McGriff* (Sue, 1963) | Jingle Bells; Winter Wonderland; White Christmas |
| Jimmy Smith | *Christmas ’64 / Christmas Cookin’* (Verve, 1964) — three tracks have no release in the catalog; matched by their 1964-04-20 / 1964-09-29 session dates | Jingle Bells; The Christmas Song; White Christmas; Santa Claus Is Coming to Town; Silent Night, Holy Night; God Rest Ye Merry Gentlemen |
| Johnny Mathis | *Merry Christmas* (Columbia, 1958) | It Came Upon a Midnight Clear |
| Jonathan Stout and his Campus Five | *Let It Snow* (2022) | Jingle Bells; Winter Wonderland; Santa Claus Is Coming to Town; Let It Snow! Let It Snow! Let It Snow!; I’ve Got My Love to Keep Me Warm; Rudolph the Red-Nosed Reindeer |
| Kenny Burrell | *Have Yourself a Soulful Little Christmas* (Cadet, 1966) | Have Yourself a Merry Little Christmas; Away in a Manger |
| Lena Horne | *Merry from Lena* (United Artists, 1966) | Let It Snow! Let It Snow! Let It Snow!; What Are You Doing New Year’s Eve? |
| Loretta Lynn | *Country Christmas* (Decca, 1966) | Away in a Manger |
| Lou Rawls | *Merry Christmas Ho! Ho! Ho!* (Capitol, 1967) | What Are You Doing New Year’s Eve? |
| Lou Rawls and Dianne Reeves | *Jazz to the World (various artists)* (Blue Note, 1995) | Baby, It’s Cold Outside |
| Mahalia Jackson | *Silent Night: Songs for Christmas* (Columbia, 1962) | O Little Town of Bethlehem |
| Mark Shane’s X-Mas Allstars | *What Would Santa Say?* (Nagel-Heyer, 1999) | Silent Night, Holy Night |
| Nat King Cole | *The Magic of Christmas* (Capitol, 1960) | O Little Town of Bethlehem |
| Oscar Peterson | *An Oscar Peterson Christmas* (Telarc, 1995) | God Rest Ye Merry Gentlemen |
| Paul Desmond & The Modern Jazz Quartet | *Christmas 1971 concert at Town Hall, New York (issued as “The Only Recorded Performance of Paul Desmond with The Modern Jazz Quartet”)* (recorded 1971-12-25) [live] — the album title is not in the catalog | Greensleeves |
| Ramsey Lewis Trio | *Sound of Christmas* (Argo, 1961) | What Are You Doing New Year’s Eve? |
| Ray Charles | *The Spirit of Christmas* (Columbia, 1985) — the catalog gives only “Columbia 39415”; its note ties the track to Ray Charles’s 1984–85 Christmas album | Winter Wonderland |
| Ron Affif Quartet | *Christmas Songs* (Pablo, 1992) — release blank in the catalog; the note names the album | Have Yourself a Merry Little Christmas |
| Rosemary Clooney | *White Christmas* (Concord, 1996) | Christmas Time Is Here |
| The Manhattan Transfer | *The Christmas Album* (Columbia, 1992) | Snowfall |
| The Mighty Blue Kings | *The Mighty Blue Kings Christmas Album* (2000) | I’ve Got My Love to Keep Me Warm |
| Tony Bennett | *Snowfall: The Tony Bennett Christmas Album* (Columbia, 1968) | Winter Wonderland; My Favorite Things; Snowfall |
| Tony Bennett & the Count Basie Big Band | *A Swingin’ Christmas* (Columbia, 2008) | Christmas Time Is Here |
| Vince Guaraldi Trio | *A Charlie Brown Christmas* (Fantasy, 1965) | Christmas Time Is Here |
| Wynton Marsalis | *Christmas Jazz Jam* (Blue Engine) | O Little Town of Bethlehem |
| Wynton Marsalis, Kathleen Battle, Frederica von Stade, André Previn | *A Carnegie Hall Christmas Concert* (Sony, 1992 (concert of Dec 1991)) [live] | Winter Wonderland |

The full listing, with genres, the Christmas tunes that came out on singles or non-Christmas albums, and every live
concert in the catalog, is in [`../christmas-and-live-albums.md`](../christmas-and-live-albums.md).
