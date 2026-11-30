// DGL-1 numbers: the CEO wants to launch with an open compliance finding (Tidewater Freight, fictional).
// Python twin: dl1.py, written separately. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  const agents = 4, cleared = 2, launchWeeks = 3, diligenceWeeks = 6;
  const anchorRev = 2400000, port2Rev = 600000;
  const flagged = agents - cleared, yr1Rev = anchorRev + port2Rev, port2Share = port2Rev / yr1Rev;
  const lagWeeks = diligenceWeeks - launchWeeks, lagRev = port2Rev * lagWeeks / 52;
  return { agents, cleared, flagged, launchWeeks, diligenceWeeks, anchorRev, port2Rev, yr1Rev, port2Share, lagWeeks, lagRev };
} };
