# Blind check, Phase 2 (decks rti1, sst1, orr1, emr1, rcu1, crc1), Nov 29, 2026

Checkers: two Claude Sonnet agents, no web access. One opened only `.scratch/blind2/decks-a.md` (rti1, sst1, orr1); the other only `decks-b.md` (emr1, rcu1, crc1). Both packets were built from the bank in `build/index.html`.

## Results
- 36 of 36 and 30 of 30 answers equal the key (Measured: compared against `.scratch/blind2/key.json`).

## Fixed
- **Answer positions:** the checker found rti1 and orr1 keyed in the identical letter sequence (B D A C A D B C D A C B), with sst1 a shifted copy; ecp1, emr1, rcu1 and crc1 followed the same pattern. `tools/reshuffle.js` (in the session workspace) reordered each question's options with a seeded shuffle in all eight decks, keeping each letter keyed 20–30% of the time and no letter keyed more than twice in a row. A check confirmed every question keeps its stem, why, keyed text and each wrong option's whyNot (Measured).
- emr1-2: the Global Risks Report "carries little information" about one company's exposure (it said "no information").
- RCU1-04: a distractor names "the SEC's 2022 recovery rule", the lesson's wording.
- orr1-5: "Where a firm has one" added before the SMF24 holder's responsibility.

## Confirmed
- orr1-5 and ORR1-12, the SMF24 function shared among no more than three people: PRA SS1/21 section 7.2 says the function "may be shared or split among two or more individuals" and that the PRA does not expect a split among more than three (Read, PRA Rulebook, via search result, Nov 29; CGI's summary says the same).

## Kept, with reasons
- Absolute wording in some distractors ("always", "only"): left; each still has a whyNot that teaches the point.
- The Marsh Q3 2026 and Aon 2026 figures in rti1: the helper opened both pages.
- rti1-4 on catastrophe bonds is tagged Inferred.

Bare colliding acronyms: none. "Not X but Y", "X rather than Y", "instead of": none in lessons and cards (one "instead" in an ORR1-02 distractor is the option's own wrong reasoning).

After the fixes: deck checks clean; build cross-check JS = Python; Playwright 734 of 734 (Measured).
