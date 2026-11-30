# Blind check, Phase 4b (the held-out mock pool, 90 questions), Nov 30, 2026

Checkers: Claude Sonnet agents, no web access. One opened only `.scratch/blind4b/pool-a.md` (the lessons of pfw1, pgv1 and pad1 and their 53 pool questions), the other only `pool-b.md` (ppd1, psp1, prr1; 37 questions), built from the bank in `build/index.html`. Multi-select questions were answered as two letters.

## Results
- 53 of 53 and 37 of 37 answers equal the key, including all nine multi-select pairs (Measured, 90 of 90 against `.scratch/blind4b/key.json`).
- Neither checker found a question without a single best answer or pair, a factual error, or an answer the lessons do not support.

## Fixed
- DGM-PFW1-19: three wrong options began "Agree" and gave the key away by form; they now read as different actions.
- DGM-PPD1-12: a single-answer stem asked "Which factors"; it now asks "Which pair of factors".

## Kept, with reasons
- Keys that echo lesson wording (DGM-PGV1-01, DGM-PGV1-13, DGM-PSP1-02, DGM-PSP1-09): left; the build's key-length rules hold and each wrong option has a why-not.
- DGM-PAD1-09 (a full production copy in a test environment): storage limitation is arguable, but it is not among the options; data minimisation is the best of the four.
- Items resting on lesson paragraphs tagged Inferred (for example DGM-PPD1-03, segregation of duties as an organizational measure): listed for Kristen's review in the status doc.
- Lesson sentences the checkers flagged as defining by what something is not (pfw1-5, pgv1-3, pad1-1, psp1-1, psp1-4, ppd1-1): most follow their sources' wording; left for Kristen's review with the decks.

After the fixes: pool checks clean; build cross-check JS = Python (three sims); Playwright 1,812 of 1,812 (Measured).
