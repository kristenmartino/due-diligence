# Blind check, Phase 3 (decks pol1, inv1, tpd1, abc1, reg1, gcc1; sim DGN-2), Nov 29, 2026

Checkers: Claude Sonnet agents, no web access.
- Decks: one opened only `.scratch/blind3/decks-a.md` (pol1, inv1, tpd1), the other only `decks-b.md` (abc1, reg1, gcc1), built from the bank in `build/index.html`. Options had already been reshuffled with `tools/reshuffle.js` (session workspace) so key letters show no pattern; a check confirmed every question kept its meaning.
- Sim: one opened only `.scratch/blind3/sim.md` (the rules) and `compliance.json`, wrote its own code with exact fractions, and reported the figures asked for.

## Decks
- 34 of 34 and 32 of 32 answers equal the key (Measured, against `.scratch/blind3/key.json`).
- Fixed:
  - inv1-2 separates SEC Rule 21F-17(a) (no impeding communication with the SEC) from the Exchange Act's anti-retaliation provision (no discharge, demotion and so on).
  - INV1-10's keyed option now parses as a sentence; INV1-06's group-hotline distractor is clearly wrong (no local follow-up), and its whyNot says what resource sharing still requires.
  - TPD1-12 asks which control the DOJ's questions point to (the DOJ asks; it does not prescribe). tpd1-5 describes cases where the agencies declined action and cases where they pursued successors.
  - POL1-08 asks about the Sentencing Guidelines without a subsection number the lesson does not give.
  - Contrast phrasings removed: abc1-3 (the FCPA prohibits bribes disguised as gifts), gcc1-4 (what the certification step was meant to do), reg1-1 (regular routine meetings).
  - The disclaimer reads "study material; it is not legal advice" in every deck and sim.
- Kept, with reasons:
  - Distractors with "since…" clauses and keys that echo lesson terms: left; each option has a whyNot and the rules on key length and letters hold.
  - Post-2025 facts the checkers could not confirm from memory (the DOJ pilot's 2026 subject areas, the March 10, 2026 self-disclosure policy, certiorari denied in US v. Sullivan in June 2026): opened by the helpers, or tagged Relayed where they rest on law-firm summaries.

## Sim DGN-2
- The checker's enumeration matched every figure (Measured): 14,400 of 65,536 plans in budget; doing nothing $1,300,340.71 with chances still running after quarter 8 of 33.8%, 28.5% and 23.3%; the best plan 10112021 unique at $898,864.28 (12.5%, 12.7% and 8.0% still running); same levels both years 95.68; more spend in year 1 97.51; 00030003 23.56; full budget both years 69.82; no hotline 75.70; monitoring both years 89.32; no due diligence 90.09; no training 88.14.

Bare colliding acronyms: none. "Not X but Y", "X rather than Y", "instead of": none in lessons and cards.

After the fixes: deck checks clean; build cross-check JS = Python (both sims); Playwright 1,177 of 1,177 (Measured).
