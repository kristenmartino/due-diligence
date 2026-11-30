// DGL-3 numbers: a marketing leader wants to reuse customer data for a new purpose (Tidewater Freight, fictional).
// Python twin: dl3.py, written separately. Draft.
'use strict';
module.exports = { compute() {
  const listN = 420000, optOut = 63000, optIn = 147000, notes = 5200, target = 1200000, weeks = 3;
  const perIn = 5, perSilent = 1.8;
  const silent = listN - optOut - optIn, optOutShare = optOut / listN;
  const revIn = optIn * perIn, revSilent = silent * perSilent, revLawful = revIn + revSilent;
  const revAll = revIn + (listN - optIn) * perSilent;
  const revInShare = revIn / target, revLawfulShare = revLawful / target;
  return { listN, optOut, optIn, notes, target, weeks, perIn, perSilent, silent, optOutShare, revIn, revSilent, revLawful, revAll, revInShare, revLawfulShare };
} };
