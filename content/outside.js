// Links into the other study apps. Link, never copy (Decision 22 and the topic homes in claude/study-apps-index.md).
// Each address must be checked in that app's repo before it is added here (Measured, with the date and commit).
// build.js refuses a lesson or sim link whose key is not here. Phase 1 adds Blast Radius's risk and board lessons.
'use strict';
const DR = 'https://claude.ai/artifact/1kZMmGtxwBPidFEo3Uwfea',   // Dry Run
  GC = 'https://claude.ai/artifact/FA9wJXoytrZgYyirLzyhtC',        // Going Concern
  IA = 'https://claude.ai/artifact/QYnRq1waW4tqzRKHHVBD7H',        // Inspect & Adapt
  RR = 'https://claude.ai/artifact/KykV6ysX5EGn7ayaYZt6xy',        // Run Rate
  BR = 'https://claude.ai/artifact/QbeJDU4G7k8QAM4pEM5DJw';        // Blast Radius
module.exports = {
  // Blast Radius lessons (ids Read in kristenmartino/blast-radius at ac9e11a, Nov 29; route form #lesson-<id> as linked by North Star).
  'br-rk-1': ['Blast Radius: Risk appetite and the risk register, for technology leaders (rk-1)', BR + '#lesson-rk-1'],
  'br-rk-6': ['Blast Radius: Compliance programs and who owns them (rk-6)', BR + '#lesson-rk-6'],
  'br-rk-2': ['Blast Radius: Leading an incident response (rk-2)', BR + '#lesson-rk-2'],
  'br-rk-4': ['Blast Radius: Third-party and vendor risk (rk-4)', BR + '#lesson-rk-4'],
  'br-bd-1': ['Blast Radius: Oversight and management: what the board needs from you (bd-1)', BR + '#lesson-bd-1'],
  'br-bd-3': ['Blast Radius: The quarterly board update (bd-3)', BR + '#lesson-bd-3']
};
// The app bases, for entries added later: e.g. 'dr-fn-08': ['Dry Run: CAC payback (FN-08)', DR + '#dk-fn-08'].
Object.defineProperty(module.exports, 'BASES', { value: { DR, GC, IA, RR, BR }, enumerable: false });
