// Lanes, levels and planned topics. Ids are link ids: once published they never change (published-ids.json).
// Lane names use full titles (naming rule, claude/c-suite-series-plan.md); colliding acronyms never appear alone.
// Lane order is the build order in claude/risk-governance-app-plan.md (approved Nov 29): Chief Risk Officer, then
// General Counsel and Chief Compliance Officer, then Chief Privacy Officer.
'use strict';
module.exports = {
  // Level tags, the same three as Blast Radius, Throughput, Run Rate and North Star. Items in leveled lanes carry one or more.
  levels: [
    { id: 'director', name: 'Director', scope: 'Runs a risk, compliance or privacy program' },
    { id: 'vp', name: 'VP', scope: 'Owns the function, the budget and the team' },
    { id: 'c-level', name: 'C-level', scope: 'Owns the framework, the appetite and the board update' }
  ],
  lanes: [
    { id: 'chief-risk-officer', name: 'Chief Risk Officer', short: 'Chief Risk Officer', active: true, leveled: true, color: '--s-sky',
      blurb: 'Enterprise risk management, risk appetite, the risk register and the three lines, key risk indicators, insurance and risk transfer, reporting risk to the board.' },
    { id: 'chief-compliance-officer', name: 'General Counsel and Chief Compliance Officer', short: 'Chief Compliance Officer', active: true, leveled: true, color: '--s-pink',
      blurb: 'Compliance program design, investigations and speak-up culture, third-party due diligence, anti-bribery, regulators and outside counsel. Not legal advice.' },
    { id: 'chief-privacy-officer', name: 'Chief Privacy Officer', short: 'Chief Privacy Officer', active: false, leveled: true, color: '--s-mint',
      blurb: 'Privacy program management shaped on the CIPM, data inventory and assessments, data subject requests, breach response, privacy and AI.' }
  ],
  // Built sections, by lane. Section ids are link ids (lane-section) and never change once published. Phase 1 sections
  // approved Nov 29 (claude/due-diligence-phase1-proposal.md).
  sections: {
    'chief-risk-officer': [
      { id: 'appetite', title: 'Risk appetite and the risk register', kind: 'Deck', deck: 'rap1', phase: 1 },
      { id: 'mitigation-sim', title: 'Risk mitigation and insurance', kind: 'Simulation', route: '#run-dgn-1', phase: 1 }
    ],
    'chief-compliance-officer': [
      { id: 'program', title: 'What an effective compliance program is', kind: 'Deck', deck: 'ecp1', phase: 1 }
    ]
  },
  // Planned topics shown on a lane screen until they are built. Text only: no link ids. From the plan's lanes and phases
  // (Read, claude/risk-governance-app-plan.md). Phase 1 is built (sections above).
  planned: {
    'chief-risk-officer': [
      { title: 'Frameworks, the three lines, key risk indicators, risk transfer, scenarios, emerging risk, board reporting', kind: 'Decks', phase: 2 }
    ],
    'chief-compliance-officer': [
      { title: 'Compliance risk assessment, policies and training, investigations, third parties, anti-bribery, regulators and outside counsel', kind: 'Decks', phase: 3 },
      { title: 'Compliance program build', kind: 'Simulation', phase: 3 }
    ],
    'chief-privacy-officer': [
      { title: 'Privacy program management, shaped on the CIPM, with a timed mock', kind: 'Decks', phase: 4 },
      { title: 'Breach response clock', kind: 'Simulation', phase: 4 },
      { title: 'Craft packets and role-plays', kind: 'Practice', phase: 4 }
    ]
  },
  exam: {}
};
