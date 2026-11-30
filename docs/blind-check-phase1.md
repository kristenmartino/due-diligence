# Blind check, Phase 1 (decks rap1 and ecp1; sim DGN-1), Nov 29, 2026

Checkers: two Claude Sonnet agents, no web access.
- Decks: one opened only `.scratch/blind1/decks.md` (lessons, questions with options, cards, built from the bank in `build/index.html`), answered all 27 questions and flagged wording and facts.
- Sim: one opened only `.scratch/blind1/sim.md` (the rules) and `risk.json`, wrote its own code with exact fractions in /tmp, and reported the figures asked for.

## Decks
- 27 of 27 answers equal the key (Measured: compared against `.scratch/blind1/key.json`).
- Fixed:
  - ecp1-2 now says the DOJ's data-resources question sits under the second question (resources and empowerment), which ECP1-05 asks about.
  - ECP1C-08 adds the condition from the commentary: the day-to-day lead reports at least annually when that person is not the one with overall responsibility.
  - ecp1-1 now cites the Annotated 2025 Guidelines Manual (opened Nov 29; §8B2.1 last amended Nov 1, 2024) for the seven steps; commentary points stay cited to the 2013 manual the helper opened.
- Confirmed after Kristen approved the permission prompts (Nov 29, about 22:55 ET):
  - The IIA's 2020 model, reopened: the governing body "determines organizational appetite for risk", and second line roles "are never fully independent from management". rap1-4 and RAP1C-10 stand as written.
  - HHS OIG's 2023 General Compliance Program Guidance, opened: the compliance officer reports either to the chief executive with direct and independent access to the board, or to the board directly; should not lead or report to the legal or financial functions; meets the board no less than quarterly; the compliance committee runs risk assessments at least annually, drawing on internal and external sources, with data analytics suggested. ecp1-3, ecp1-4, ECP1-10 and ECP1C-09 now cite the guidance itself (Read) and add the board-direct option.
- Kept, with reasons:
  - rap1-2 "IRM expects appetite to sit well inside tolerance in most cases": the helper read IRM's 2011 paper (a copy hosted on a third-party site).
  - RAP1-05 uses "zero tolerance" because it quotes a draft statement's wording.
  - ECP1-08 rests partly on Skadden's summary of the 2024 update (Relayed).

## Sim DGN-1
- The checker's own enumeration matched every figure (Measured): 28,886 of 36,864 plans meet the appetite; doing nothing $1,016,000 with a 1-in-20 retained loss of $3,700,000; the best plan unique at $931,261.60 (levels 0,1,1,0,1,1, retention $1,000,000, limit $3,000,000; tail exactly $1,500,000); the cheapest plan $920,616.80 with a tail of $1,800,000; insurance alone reaches at best $1,800,000; the lowest-retention plan scores 73.06; strong mitigation everywhere −724.0; the crash-held plans $967,187.36, $995,734.40 and $1,118,757.92.
- Noted: the best plan's tail lands exactly on the cap; the twin uses exact fractions and the engine a 1e-6 tolerance, and both count it inside. A plan inside the appetite that costs more than doing nothing scores below 0, which the briefing states.

Bare colliding acronyms: none. "Not X but Y", "X rather than Y", "instead of": none.

After the fixes: deck checks clean (rap1 keys 4/4/4/3, longest 3; ecp1 3/3/3/3, longest 2); build cross-check 110,594 values JS = Python; Playwright 326 of 326 (Measured).
