// DG-4 numbers: a privacy impact assessment for a new AI feature (Coach) at Tidewater Freight (fictional). Inputs, then
// everything derived. Python twin: dg4.py, written separately. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  // Who and what
  const euDrivers = 2400, usDrivers = 5600, drivers = euDrivers + usDrivers, cutoff = 60;
  const clipsPerWk = 3, retainDays = 30, vendorDays = 30, newDays = 14;
  const weekClips = drivers * clipsPerWk;
  const heldTF = weekClips * retainDays / 7, vendorHeld = weekClips * vendorDays / 7, heldBoth = heldTF + vendorHeld;
  const heldNew = weekClips * newDays / 7;
  // Screening: the nine European criteria the ICO reproduces; six met firmly, two more arguable
  const crit = 9, critFirm = 6, critMax = critFirm + 2;
  // Operations' business case
  const licPer = 38, license = licPer * drivers, build = 220000;
  const fleetMgrs = 120, fmHours = 4, weeksYr = 48, fmRate = 50, fmSave = fleetMgrs * fmHours * weeksYr * fmRate;
  const dispSave = 240000;
  const claimNet = fmSave + dispSave - license, claimYr1 = claimNet - build;
  // The missing cost: human review of phase 2 flags
  const flagPct = 0.05, reviewMin = 15, reviewRate = 55;
  const flagged = drivers * flagPct, reviewHrsWk = flagged * reviewMin / 60, reviewHrs = reviewHrsWk * weeksYr;
  const reviewCost = reviewHrs * reviewRate, p2Loss = reviewCost - dispSave, claimFixed = claimNet - reviewCost;
  // Measures from the assessment
  const blurPer = 6, noTrainPer = 3, blur = blurPer * drivers, noTrain = noTrainPer * drivers, measures = blur + noTrain;
  const net1 = fmSave - license - measures, net1Yr1 = net1 - build;
  const both = fmSave + dispSave - license - reviewCost - measures;
  // Risk register: likelihood and impact 1-5, score = product, 12 or more is high
  const high = 12;
  const r = { a: [5, 4, 2, 4], b: [4, 4, 2, 4], c: [4, 3, 1, 3], d: [3, 3, 2, 2], e: [3, 4, 2, 3] };
  const reg = {};
  let highIn = 0, highRes = 0;
  for (const k of Object.keys(r)) {
    const [L, I, RL, RI] = r[k];
    Object.assign(reg, { [k + 'L']: L, [k + 'I']: I, [k + 'S']: L * I, [k + 'RL']: RL, [k + 'RI']: RI, [k + 'RS']: RL * RI });
    if (L * I >= high) highIn++;
    if (RL * RI >= high) highRes++;
  }
  return Object.assign({ euDrivers, usDrivers, drivers, cutoff, clipsPerWk, retainDays, vendorDays, newDays, weekClips, heldTF, vendorHeld,
    heldBoth, heldNew, crit, critFirm, critMax, licPer, license, build, fleetMgrs, fmHours, weeksYr, fmRate, fmSave, dispSave, claimNet,
    claimYr1, flagPct, reviewMin, reviewRate, flagged, reviewHrsWk, reviewHrs, reviewCost, p2Loss, claimFixed, blurPer, noTrainPer, blur,
    noTrain, measures, net1, net1Yr1, both, high, highIn, highRes }, reg);
} };
