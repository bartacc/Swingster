# Open answers 2 (tunes skipped in the first pass)

Method: web search snippets and page fetches only. No Spotify, no npm scripts, no repo edits. DAHR (adp.library.ucsb.edu) direct fetch returned HTTP 405, so every DAHR statement is from search snippets. 45worlds, SecondHandSongs, Sonichits and AllMusic returned 403 or were not reachable; their statements are from search snippets. Honking Duck, jazzdisco.org and Wikipedia were fetched directly.

---

## 1211 Shake, Rattle and Roll
**Question:** Is Big Joe Turner (15 Feb 1954, Atlantic 1026) right as firstRecording?
**Answer:** Yes. jazzdisco.org (fetched) lists the session as 15 February 1954, New York, matrix 1209, issued Atlantic 1026. No earlier issued recording of this melody was found; Haley's Decca (7 June 1954) is later. Elvis's 3 Feb 1956 session date rests on one search result only (not needed; the data uses the release year).
**Evidence:** https://www.jazzdisco.org/atlantic-records/discography-1954/ ; https://en.wikipedia.org/wiki/Shake,_Rattle_and_Roll
**Recommended change:** none.

## 1212 Flip, Flop and Fly
**Question:** Is Turner 28 Jan 1955 right? (Haley 1956 vs 1961 and Johnnie Ray 1955/56 were left out.)
**Answer:** Yes. jazzdisco.org (fetched): 28 January 1955, NYC, Jesse Stone's Orchestra, matrix 1427, Atlantic 1053. Nothing earlier found. Haley and Ray are later covers in any case (1955 Ray release, if 1955, still follows Turner's 28 Jan session; Atlantic 1053 was issued Feb 1955). The Nov 1955 "The Chicken and the Hawk (as Up, Up and Away)" row (3 Nov 1955, matrix 1687) is confirmed by jazzdisco.
**Evidence:** https://www.jazzdisco.org/atlantic-records/discography-1955/
**Recommended change:** none.

## 1213 Honey Hush (session place/date)
**Question:** Turner session date and place (New York 12 May 1953 vs New Orleans WDSU).
**Answer:** Date: May 1953; day 12 per jazzdisco.org and DAHR (snippet, 5/12/1953). One search result also showed a DAHR-based listing with 10 May for a different Atlantic session, so the day is not independently confirmed. Place: unresolved. Wikipedia says New Orleans, WDSU radio studio (Atlantic's studio booked), with Pluma Davis and band the Rockers, James Tolliver piano, Dimes Dupont alto, Warren Hebrew tenor (this conflicts with the data's Lee Allen tenor and Fats Domino piano). jazzdisco and DAHR say New York, with matrices 1071-1074 in sequence. Atlantic assigned matrix numbers by its own sequence even for out-of-town dates, so the matrix does not settle place. Lee Allen on "Crawdad Hole" appears in DAHR's matrix entry (snippet). No earlier record of the song found; Atlantic 1001 issued August 1953 (Wikipedia). Note Wikipedia's "Tomorrow Night" B-side claim conflicts with jazzdisco (Atlantic 1001 = Honey Hush / Crawdad Hole); the data's "Crawdad Hole" coupling follows jazzdisco and DAHR.
**Evidence:** https://www.jazzdisco.org/atlantic-records/discography-1953/ ; https://en.wikipedia.org/wiki/Honey_Hush ; https://adpprod2.library.ucsb.edu/index.php/matrix/refer/2000495220 (snippet)
**Recommended change:** keep `recorded: '1953-05-12'`. Optional: soften the personnel in the note (Lee Allen/Fats Domino come from jazzdisco; Wikipedia names different players) and say the place is unresolved rather than "discographies are followed".

## 1214 Chicken Shack Boogie
**Question:** Is Milburn's 19 Nov 1947 (Aladdin 3014, 1948) first? Any earlier record of the tune?
**Answer:** Nothing found contradicting it. No earlier tune identified. Release month for Aladdin 3014 (Sept per Wikipedia, Oct per Tim's Blackcat) not further resolved; no data change needed because session date is used.
**Evidence:** https://en.wikipedia.org/wiki/Chicken_Shack_Boogie ; https://tims.blackcat.nl/messages/amos_milburn.htm (from the existing note)
**Recommended change:** none.

## 1215 Bad, Bad Whiskey (Maxwell Davis "Bristol Drive")
**Question:** Is "Bristol Drive" the same melody, and which issued first?
**Answer:** Same melody: yes per Wikipedia ("some sources say it was initially an instrumental titled Bristol Drive, which Milburn adapted") and SecondHandSongs (credits Davis and Jules Taub for the music, Milburn for lyrics; sole-crowd-edited source for these dates). Which issued first: Milburn. Aladdin 3068 was issued October 1950 (Wikipedia, 45worlds snippet, bsnpubs). SecondHandSongs gives Bristol Drive a first release of March 1951; Sonichits (snippet, 403 on fetch) gives it as Maxwell Davis and His Orchestra, "Bristol Drive / Resistor", Modern 20-805, but dates it "June 1950", which looks copied from SHS's recording date. Modern's 20-79x numbers are Dec 1950 to Jan 1951 (45worlds snippets: 20-793 Dec 1950, 20-791 Jan 1951 [inconsistent order, both around then]), so 20-805 falls in early 1951 by sequence (inference). So the instrumental was issued after Milburn's record. Even if recorded in June 1950, a session date does not count; only an issued record does. Milburn stays first.
**Evidence:** https://en.wikipedia.org/wiki/Bad,_Bad_Whiskey ; https://secondhandsongs.com/work/91168/all (snippet) ; https://sonichits.com/video/Maxwell_Davis_and_His_Orchestra/Bristol_Drive (snippet) ; https://mail.45worlds.com/78rpm/label/modern-us/3 (snippet)
**Recommended change:** none to firstRecording. Optional note update: Bristol Drive is Modern 20-805 (label number from Sonichits snippet only), issued after Aladdin 3068 by sequence and per SHS (March 1951). Session date of Milburn (21 Sep 1950) is from the earlier pass's discography snippet and was not re-verified here.

## 1225 Hittin' on Me (17 Feb vs April 1953)
**Question:** Buddy Johnson session 17 Feb 1953 or April 1953?
**Answer:** unresolved for the day. The earlier "DAHR 17 Feb 1953" could not be reproduced: DAHR's Mercury matrix 9482 entry shows only the range "1945-1968 Chicago" (snippet). What does exist: the Bear Family box "Buddy and Ella Johnson 1953-1964" lists a recording-date range starting 17 February 1953 (AllMusic snippet), which plausibly is this track's session (matrix 9482 is the lowest 1953 Mercury matrix of the box; other 1953 Mercury matrices, 9916/9919, are dated July 1953 by DAHR, 9932 September 1953). Honking Duck (fetched) gives 1953-04-01 for matrix YW9482 and Mercury 70116, which matches 45worlds' April 1953 release and is a release/placeholder date. jazzdisco's Mercury 1953 index has only a Sept 1953 Buddy Johnson session (NYC), not this one. So session is on or before April 1953, 17 Feb plausible; April is the release.
**Evidence:** http://honkingduck.com/discography/artist/buddy_johnson_and_his_orchestra ; https://adp.library.ucsb.edu/index.php/matrix/refer/2000539529 (snippet) ; https://www.allmusic.com/album/buddy-and-ella-johnson-1953-1964-mw0000092926 (snippet)
**Recommended change:** keep `recorded: '1953-02-17'` for the session but reword the source note: "Bear Family box 1953-1964 begins 17 Feb 1953 (AllMusic snippet; day not confirmed for this track); DAHR gives only 1945-1968; Honking Duck and 45worlds give April 1953 (release)". If a stricter rule is wanted: '1953-02' or '1953'.

## 1235 Yes Sir, That's My Baby: is Gene Austin 24 Apr 1925 first?
**Answer:** Earliest found, not documented as the first. DAHR (snippet): Victor B-32469, 24 April 1925, New York, Victor 19656. Pop Archives says Austin's record is "most often cited as the original" with Ace Brigode (Columbia, 30 April 1925) sometimes cited. Other 1925 DAHR sessions found are later (Coon-Sanders 28 Jul; Ben Bernie 10 Aug; Kaufman 11 Aug; Young 12 Aug; Krueger 31 Aug). Wikipedia gives no priority claim (published 1925 by Irving Berlin Inc.). Lee Morse and Blossom Seeley dates not found. Victor 19656's release date not found, so issue order vs. Brigode is unconfirmed, but a session 6 days earlier on a major label makes Austin the safe choice.
**Evidence:** https://adp.library.ucsb.edu/index.php/matrix/refer/800006724 (snippet) ; https://poparchives.com.au/col-joye-and-the-joy-boys/yes-sir-thats-my-baby/ ; https://en.wikipedia.org/wiki/Yes_Sir,_That%27s_My_Baby_(song)
**Recommended change:** none (keep Austin, `recorded: '1925-04-24'`, `earliest-known`).

## 1243 Shake That Thing (Papa Charlie Jackson)
**Q1: day in May 1925.** unresolved. Wikipedia and a Syncopated Times discography table give May 1925, Chicago, Paramount 12281-B, with "The Faking Blues" as 12281-A; release 11 July 1925. DAHR's Jackson artist page (names/106245) was not readable. No day found.
**Q2: is "Salty Dog" the same melody?** unresolved. Wikipedia only says "Shake That Thing" is "similar to Jackson's earlier eight-bar 'Salty Dog Blues' recorded in September 1924". Elijah Wald's Salty Dog post says nothing on melody. A blog (dippermouth) says "Shake That Thing" and "Georgia Grind" share the same melody; that is a later tune. No source compares the tunes; Salty Dog is an eight-bar blues, so not counted as the same tune. Jackson stays first.
**Evidence:** https://en.wikipedia.org/wiki/Shake_That_Thing ; https://syncopatedtimes.com/papa-charlie-jackson-1890-1938 (snippet) ; https://www.elijahwald.com/songblog/salty-dog/
**Recommended change:** none (keep '1925-05').

## 1219 The Train Kept A-Rollin' (Tiny Bradshaw): 6 Oct 1951 vs July 1951
**Answer:** 6 October 1951, Cincinnati (Wikipedia; sole source for the day). Wikiwand copy of the Tiny Bradshaw article gives King 4497 coupled with "Knockin' Blues". Tim's Blackcat's July 1951 is not supported elsewhere; October fits a late-1951 release (Wikipedia: December 1951). Not re-fetched Tim's Blackcat here.
**Evidence:** https://en.wikipedia.org/wiki/The_Train_Kept_A-Rollin%27
**Recommended change:** songs-1217-1224.ts, #1219 firstRecording `recorded: '1951-10-06'` (from '1951'), flag "Wikipedia only; Tim's Blackcat says July 1951". If the single-source rule is strict, `'1951-10'` would still depend on Wikipedia, so keep the day with the flag.

## 1234 Cadillac Boogie (Jimmy Liggins, Specialty 521): 1947 or 1948
**Answer:** Session 1947 (San Diego Reader, originals.be, Ace Records: "cut in 1947, released 1948"; Liggins recorded a string of sessions in fall 1947 before the AFM ban, per Spontaneous Lunacy). Specialty 521 released January 1948 (Spontaneous Lunacy discography listing; Wikipedia says 1948). Rocky-52 gives 1947 for the catalog number. No session day found; DAHR matrix page for the side not found. So 1947 = session year, 1948 = release.
**Evidence:** https://www.sandiegoreader.com/bands/jimmy-liggins/ ; https://www.spontaneouslunacy.net/artists-jimmy-liggins/ ; https://en.wikipedia.org/wiki/Jimmy_Liggins ; https://acerecords.co.uk/jimmy-liggins-and-his-drops-of-joy
**Recommended change:** keep `recorded: '1947'` (session year) with a note "release January 1948 (Spontaneous Lunacy), Specialty 521". Do not use '1948' as a session date; if the field is a release, mark it as release.

---
## Summary of recommended changes
1. 1219 (songs-1217-1224.ts): recorded '1951-10-06', flag Wikipedia-only (Tim's Blackcat July 1951 unsupported).
2. 1225 (songs-1225-1232.ts): keep '1953-02-17' but replace the "DAHR snippet" attribution with the Bear Family box range start (AllMusic snippet), noting DAHR shows only 1945-1968; day unconfirmed for this track. Stricter alternative: '1953-02'.
3. 1213 (songs-1209-1216.ts): keep '1953-05-12'; note that the place is unresolved (New York per jazzdisco/DAHR, New Orleans WDSU per Wikipedia) and Wikipedia's personnel differ.
4. 1234 (songs-1233-1240.ts): keep '1947' as session year; add release January 1948 (Specialty 521) to the note.
5. 1215: no change; optionally note Modern 20-805 "Bristol Drive" issued after Aladdin 3068 (Sonichits snippet, SHS crowd-edited).
6. None for 1211, 1212, 1214, 1235, 1243 (1243 day and Salty Dog melody unresolved).
