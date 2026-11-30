# Due Diligence

Risk, compliance and privacy leadership study app: the Chief Risk Officer, General Counsel and Chief Compliance Officer, and Chief Privacy Officer chairs. Plan of record: `claude/risk-governance-app-plan.md` in the claude.ai Project "Interview, Cert Exam, and Career Prep Apps". Status and handoffs: `claude/due-diligence-status.md`. Shared rules: `claude/study-apps-index.md`. Shared module owners: `claude/c-suite-series-plan.md`.

## Rules
- Engines come from study-kit, pinned in `vendor/study-kit/VERSION` (v0.2.3, 0fd3156). Never edit `vendor/study-kit/` by hand: engine fixes go to study-kit, get a new tag, and are copied in. Kit changes this app needs are listed in the status doc for Kristen's approval.
- Routes use the dash form only (`#lane-chief-risk-officer`, `#stage-dg-1-1`, `#run-dgn-1`).
- Never rename or drop a published id. `build.js` refuses to build if an id in `published-ids.json` is missing. After a publish, run `node build.js --record`. Section ids are claimed only when a phase's outline is approved; until then a lane lists its topics as Planned, with no ids.
- Lane names and all text use full titles. No bare colliding acronyms (CDO, CRO, CPO, CCO): Chief Risk Officer collides with Chief Revenue Officer, and Chief Compliance Officer with Customer, Communications and Commercial; write the full title every time. The build checks lane names, blurbs and planned topics.
- Not legal advice: every compliance and privacy lesson says so.
- Role-plays: rules `guarded`, `noCoaching`, `noUnpromptedOffer` and scoring `outcomeAgreesWithScore`, `verifiedQuotes` are on. Learner label 'risk leader' (approved Nov 29).
- Id prefixes (approved Nov 29): Craft packets DG-n, runs DGN-n, role-plays DGL-n (DD- is Dry Run's story deep-dives). The other apps' prefixes are in `TAKEN` in `build.js`.
- Level tags Director / VP / C-level on every item in a leveled lane; the filter is the saved preference `levels`.
- Saving: study-kit's `save.createStore`; confirmations use the in-page dialog (`host.confirm`), never `window.confirm`.
- New content: helper drafts; sources opened before writing, every claim tagged Read, Relayed or Inferred; blind check by a second model (record and fixes in `docs/`); all arithmetic in `math/`, JS checked against an independently written Python twin, text gets numbers only through placeholders; Draft label until Kristen reviews. Practice-exam questions are never copied.
- Answer keys: the key is at most 1.3 × the longest distractor, strictly longest in at most 30% of a deck, and each letter is keyed 20–30% of the time.
- Boundaries (link, never copy; check each address exists in the other repo): AIGP, the AI governance law deck, ITIL and CDMP live in Inspect & Adapt; the CISO chair, cyber risk, SOC 2 and ISO 27001, technology economics and board communication live in Blast Radius; model risk statistics, all metric formulas and the healthcare deck live in Dry Run; actuarial and finance math, audit and accounting, and negotiation cases live in Going Concern; procurement negotiation and RAID logs live in Critical Path.
- One branch per phase; open the pull request with `gh api` (`gh pr create` is refused); never push to main or force-push; publish from the branch; merge only on Kristen's word.

## Content (Phase 1, Draft): the taster
- Outline: `claude/due-diligence-phase1-proposal.md` (approved Nov 29).
- Decks: `content/rap1.js` risk appetite and the risk register (Chief Risk Officer lane, section `chief-risk-officer-appetite`); `content/ecp1.js` what an effective compliance program is (compliance lane, `chief-compliance-officer-program`). Each deck carries its own `sources`; `DECKCHECK=<id> node build.js` checks drafts.
- The risk mitigation and insurance sim DGN-1 (`#run-dgn-1`, section `chief-risk-officer-mitigation-sim`): fictional Tidewater Freight, six risks with four mitigation levels each, nine insurance programs (three retentions by three limits), a board appetite on the 1-in-20 retained loss. Data `data/risk.json`, engine `math/risk.js` (64 outcomes per plan), twin `math/risk.py` (convolution, exact fractions); `math/check.js` compares all 36,864 plans on every build. Plans over the appetite get no score; the rest score 100 × (cost of doing nothing − total cost) ÷ (cost of doing nothing − best total cost). Saved in `rk`.
- Blind check record: `docs/blind-check-phase1.md`.

## Content (Phase 2, Draft): the Chief Risk Officer lane complete
- Outline: `claude/due-diligence-phase2-proposal.md` (approved Nov 29).
- Decks: `content/rti1.js` risk transfer and insurance buying; `sst1.js` scenario analysis and stress testing; `orr1.js` operational resilience and business continuity; `emr1.js` emerging risk and horizon scanning; `rcu1.js` risk culture and incentives; `crc1.js` the Chief Risk Officer in the C-suite. Sections `chief-risk-officer-transfer`, `-scenarios`, `-resilience`, `-emerging`, `-culture`, `-c-suite`.
- Links: Blast Radius rk-2 and rk-4 (orr1), bd-1 and bd-3 (sst1, crc1).
- Blind check record: `docs/blind-check-phase2.md` (answer positions reshuffled in all eight decks after it).

## Content (Phase 3, Draft): the compliance lane complete
- Outline: `claude/due-diligence-phase3-proposal.md` (approved Nov 29).
- Decks: `content/pol1.js` policies, training and communication; `inv1.js` investigations and speak-up; `tpd1.js` third-party due diligence; `abc1.js` anti-bribery and corruption; `reg1.js` regulators, inquiries and outside counsel; `gcc1.js` the General Counsel and Chief Compliance Officer in the C-suite. Sections `chief-compliance-officer-policies`, `-investigations`, `-third-parties`, `-anti-bribery`, `-regulators`, `-c-suite`.
- The compliance program sim DGN-2 (`#run-dgn-2`, section `chief-compliance-officer-program-sim`): Tidewater Freight expanding abroad with sales agents; four program areas (training, monitoring, hotline, due diligence) set 0–3 for year 1 and year 2 inside $300,000 a year; three misconduct schemes. Data `data/compliance.json`, engine `math/compliance.js` (quarter-by-quarter state), twin `math/compliance.py` (every start and detection path, exact fractions); `math/check.js` compares all 14,400 in-budget plans of 65,536 on every build. Score 100 × (cost of doing nothing − total cost) ÷ (cost of doing nothing − best total cost). Saved in `cp`.
- Blind check record: `docs/blind-check-phase3.md`.

## Content (Phase 4a, Draft): the privacy lane decks and the breach clock
- Outline: `claude/due-diligence-phase4-proposal.md` (approved Nov 29: 4a decks and sim, 4b held-out pool and timed mock, 4c Craft packets and role-plays). CIPM format confirmed on IAPP's pages Nov 29: 90 questions, 2.5 hours, 100–500 scale with 300 to pass, Body of Knowledge v4.2.0 (effective Sept 1, 2025).
- Decks, one per CIPM domain: `content/pfw1.js` developing a privacy program framework; `pgv1.js` establishing program governance; `pad1.js` assessing data; `ppd1.js` protecting personal data; `psp1.js` sustaining program performance; `prr1.js` responding to requests and incidents. Then `pch1.js` the Chief Privacy Officer in the C-suite and `pai1.js` privacy and AI (not on the exam). Sections `chief-privacy-officer-framework`, `-governance`, `-assessing`, `-protecting`, `-sustaining`, `-responding`, `-chair`, `-ai`. Each domain deck's lessons carry `comp` tags; the build checks every competency of the domain is covered.
- The breach response clock DGN-3 (`#run-dgn-3`, section `chief-privacy-officer-breach-sim`): Tidewater Freight; four choices (containment, investigation, notice to the supervisory authority, notice to individuals), 108 plans; a notice to the authority after hour 72 scores 0. Data `data/breach.json`, engine `math/breach.js` (closed form on expected records), twin `math/breach.py` (four scenarios, exact fractions); `math/check.js` compares every allowed plan on every build. Score 100 × (worst allowed total − total) ÷ (worst − best). Saved in `br`.
- Blind check record: `docs/blind-check-phase4a.md`.

## Content (Phase 4b, Draft): the held-out pool and the timed mock
- Same approved outline (decision 4A: 90 questions in 2.5 hours).
- `content/pool/<deck>.js` for the six CIPM decks: 90 original questions, mock only, never in lessons, practice or cards. Counts by domain (19, 17, 17, 13, 10, 14) and by competency are the blueprint's range midpoints scaled to 90 by largest remainder; the build computes and checks them. Nine are multi-select (two right of five, stem ends " Select 2.", all or nothing). Item format `[lesson, competency, level, stem, right (or [two]), [three wrong], why, [three why-nots]]`; the build places the keys. Ids `DGM-<DECK>-NN`. `POOLCHECK=<deck,...> node build.js` checks drafts; the build refuses a stem that repeats a deck stem.
- The mock (`#mock-privacy`, section `chief-privacy-officer-mock`): two halves of 45 questions and 75 minutes, a break of up to 15 minutes between them, after which the first half locks; flags and a review screen per half; results by domain, with IAPP's 100–500 scale noted and no conversion. Saved in `mock` (run, last).
- Blind check record: `docs/blind-check-phase4b.md`.

## Content (Phase 4c, Draft): Craft packets and role-plays
- Same approved outline (decision 5, approved Nov 30): each packet and role-play sits in its own chair's lane, in sections `<lane>-cases` and `<lane>-role-plays`.
- Craft packets (`content/craft/dg-N.js`, `craft-src/dg-N-*.md`): DG-1 first 90 days as Chief Risk Officer; DG-2 a risk appetite statement for the board (both Chief Risk Officer); DG-3 an investigation plan after a hotline report (compliance); DG-4 a privacy impact assessment for a new AI feature; DG-5 a breach notification decision memo (both Chief Privacy Officer). Routes `#packet-dg-1`.
- Role-plays (`content/roleplay/dgl-N.js`): DGL-1 the CEO wants to launch with an open compliance finding; DGL-4 a regulator's examiner asks about a control failure (both compliance); DGL-2 a business-unit head disputes a risk rating (Chief Risk Officer); DGL-3 a marketing leader wants to reuse customer data (Chief Privacy Officer). Routes `#rp-dgl-1`.
- Numbers: per-item files `math/num/<group>.js` with Python twins `math/num/<group>.py` (groups dg1..dg5, dl1..dl4), merged by `math/numbers.js` and `math/numbers.py`.
- Validated by study-kit's `loadCraft` and `validateSims`. Tidewater Freight throughout.
- Blind check record: `docs/blind-check-phase4c.md`.

## Build and test
```sh
node build.js        # build/index.html
node test.js         # Playwright: 360/390/414 px in light and dark, lane picker, routes, level filter, confirm dialog, idle-write check
```
