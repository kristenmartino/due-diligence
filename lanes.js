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
    { id: 'chief-privacy-officer', name: 'Chief Privacy Officer', short: 'Chief Privacy Officer', active: true, leveled: true, color: '--s-mint',
      blurb: 'Privacy program management shaped on the CIPM, data inventory and assessments, data subject requests, breach response, privacy and AI.' }
  ],
  // Built sections, by lane. Section ids are link ids (lane-section) and never change once published. Phase 1 sections
  // approved Nov 29 (claude/due-diligence-phase1-proposal.md).
  sections: {
    'chief-risk-officer': [
      { id: 'appetite', title: 'Risk appetite and the risk register', kind: 'Deck', deck: 'rap1', phase: 1 },
      { id: 'mitigation-sim', title: 'Risk mitigation and insurance', kind: 'Simulation', route: '#run-dgn-1', phase: 1 },
      // Phase 2 (outline approved Nov 29): the lane complete.
      { id: 'transfer', title: 'Risk transfer and insurance buying', kind: 'Deck', deck: 'rti1', phase: 2 },
      { id: 'scenarios', title: 'Scenario analysis and stress testing', kind: 'Deck', deck: 'sst1', phase: 2 },
      { id: 'resilience', title: 'Operational resilience and business continuity', kind: 'Deck', deck: 'orr1', phase: 2 },
      { id: 'emerging', title: 'Emerging risk and horizon scanning', kind: 'Deck', deck: 'emr1', phase: 2 },
      { id: 'culture', title: 'Risk culture and incentives', kind: 'Deck', deck: 'rcu1', phase: 2 },
      { id: 'c-suite', title: 'The Chief Risk Officer in the C-suite', kind: 'Deck', deck: 'crc1', phase: 2 },
      // Phase 4c (decision 5, Nov 30): this chair's Craft packets and role-plays.
      { id: 'cases', title: 'Craft packets', kind: 'Craft packets', phase: 4 },
      { id: 'role-plays', title: 'Role-plays', kind: 'Role-plays', phase: 4 }
    ],
    'chief-compliance-officer': [
      { id: 'program', title: 'What an effective compliance program is', kind: 'Deck', deck: 'ecp1', phase: 1 },
      { id: 'program-sim', title: 'Compliance program build', kind: 'Simulation', route: '#run-dgn-2', phase: 3 },
      // Phase 3 (outline approved Nov 29): the lane complete.
      { id: 'policies', title: 'Policies, training and communication', kind: 'Deck', deck: 'pol1', phase: 3 },
      { id: 'investigations', title: 'Investigations and speak-up', kind: 'Deck', deck: 'inv1', phase: 3 },
      { id: 'third-parties', title: 'Third-party due diligence', kind: 'Deck', deck: 'tpd1', phase: 3 },
      { id: 'anti-bribery', title: 'Anti-bribery and corruption', kind: 'Deck', deck: 'abc1', phase: 3 },
      { id: 'regulators', title: 'Regulators, inquiries and outside counsel', kind: 'Deck', deck: 'reg1', phase: 3 },
      { id: 'c-suite', title: 'The General Counsel and Chief Compliance Officer in the C-suite', kind: 'Deck', deck: 'gcc1', phase: 3 },
      // Phase 4c (decision 5, Nov 30): this chair's Craft packets and role-plays.
      { id: 'cases', title: 'Craft packets', kind: 'Craft packets', phase: 4 },
      { id: 'role-plays', title: 'Role-plays', kind: 'Role-plays', phase: 4 }
    ],
    // Phase 4a (outline approved Nov 29): one deck per CIPM domain (Body of Knowledge v4.2.0), the breach clock, then the
    // chair and privacy and AI.
    'chief-privacy-officer': [
      { id: 'framework', title: 'Developing a privacy program framework', kind: 'Deck', deck: 'pfw1', phase: 4 },
      { id: 'governance', title: 'Establishing program governance', kind: 'Deck', deck: 'pgv1', phase: 4 },
      { id: 'assessing', title: 'Assessing data', kind: 'Deck', deck: 'pad1', phase: 4 },
      { id: 'protecting', title: 'Protecting personal data', kind: 'Deck', deck: 'ppd1', phase: 4 },
      { id: 'sustaining', title: 'Sustaining program performance', kind: 'Deck', deck: 'psp1', phase: 4 },
      { id: 'responding', title: 'Responding to requests and incidents', kind: 'Deck', deck: 'prr1', phase: 4 },
      { id: 'breach-sim', title: 'Breach response clock', kind: 'Simulation', route: '#run-dgn-3', phase: 4 },
      { id: 'chair', title: 'The Chief Privacy Officer in the C-suite', kind: 'Deck', deck: 'pch1', phase: 4 },
      { id: 'ai', title: 'Privacy and AI', kind: 'Deck', deck: 'pai1', phase: 4 },
      // Phase 4b (decision 4A): the CIPM-shaped timed mock on the held-out pool.
      { id: 'mock', title: 'CIPM-shaped timed mock (90 questions, 2.5 h)', kind: 'Mock exam', route: '#mock-privacy', phase: 4 },
      // Phase 4c (decision 5, Nov 30): this chair's Craft packets and role-plays.
      { id: 'cases', title: 'Craft packets', kind: 'Craft packets', phase: 4 },
      { id: 'role-plays', title: 'Role-plays', kind: 'Role-plays', phase: 4 }
    ]
  },
  // Planned topics shown on a lane screen until they are built. Text only: no link ids. From the plan's lanes and phases
  // (Read, claude/risk-governance-app-plan.md). Phase 1 is built (sections above).
  planned: { 'chief-risk-officer': [], 'chief-compliance-officer': [], 'chief-privacy-officer': [] },
  exam: {}
};
