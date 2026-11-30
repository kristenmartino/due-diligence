# Blind check, Phase 4a (decks pfw1, pgv1, pad1, ppd1, psp1, prr1, pch1, pai1; sim DGN-3), Nov 30, 2026

Checkers: Claude Sonnet agents, no web access.
- Decks: one opened only `.scratch/blind4a/decks-a.md` (pfw1, pgv1, pad1, ppd1), the other only `decks-b.md` (psp1, prr1, pch1, pai1), built from the bank in `build/index.html`. Options had already been reshuffled with `tools/reshuffle.js` (session workspace): the helpers' keys followed the same letter sequences across decks. A check confirmed every question kept its keyed text and every wrong option kept its why-not.
- Sim: one opened only `.scratch/blind4a/sim.md` (the briefing and the model) and `breach.json`, wrote its own code with exact fractions, and reported the figures asked for.

## Decks
- 46 of 46 and 42 of 42 answers equal the key (Measured, 88 of 88 against `.scratch/blind4a/key.json`).
- Fixed:
  - PFW1-14's key says the 1.1 draft aligns to CSF 2.0 (version 1.0 is the current final framework).
  - PCH1-04 asks about Article 38(3) as the ICO reads it; pch1-2 says the DPO may report through a line manager below board level and must have direct access to senior managers.
  - pgv1-1 states the purpose principle positively.
  - ppd1-2 gives Privacy by Design's seven principles as Cavoukian's titles, in quotation marks, so the contrasts inside two titles read as names.
  - Earlier, three why-nots that defined by contrast (pfw1, pgv1).
- Kept, with reasons:
  - Keys that echo lesson wording (PFW1-13, PGV1-11, PPD1-07, PRR1-08, PSP1-04): left; the key-length and letter rules hold, and each option has a why-not.
  - pfw1's keys put A at 5 of 14 (36%): within the build's rule (at most the ceiling of 30%, 5).
  - Facts the checkers could not confirm offline (NIST SP 800-88 Rev. 2 in pad1-3; NIST Privacy Framework 1.1 dates in pfw1-5): opened by the helpers and tagged Read.

## Sim DGN-3
- The checker's enumeration matched every figure (Measured): 96 of 108 plans allowed (the 12 others pair the internal team with notice when confirmed); best plan 0211 unique at $2,238,800 (facts confirmed at hour 38); worst allowed 2023 at $7,463,720; best with watching the attacker 80.06; imaging first 95.86 (confirmed at hour 26); internal team 88.07; outside forensics at normal pace 98.34; phased notice 99.71; holding to hour 70 98.47; notifying everyone at hour 24 82.52; no credit monitoring 95.87; waiting for the report 53.98.
- Its notes on the briefing led to these fixes: the investigation's hours are stated as before containment, with how each containment choice moves them; holding the notice costs $80,000 whenever it is chosen; notifying everyone at hour 24 means the largest possible group; credit monitoring halves the harm from sensitive records; harm per record and how it grows with waiting (100% more every 150 hours, counted to hour 240) are stated. The build asserts the stated containment hours and the monitoring factor.

Bare colliding acronyms: none.

After the fixes: deck checks clean; build cross-check JS = Python (three sims); Playwright 1,769 of 1,769 (Measured).
