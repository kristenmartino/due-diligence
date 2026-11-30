// DG-2 numbers: a risk appetite statement for the board at Tidewater Freight (fictional). Inputs, then everything derived.
// Python twin: dg2.py, written separately. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  // Capacity: the loan covenant after the June refinancing (3.0x) and the old one the draft used (3.5x)
  const ebitda = 40000000, netDebt = 96000000, cov = 3.0, oldCov = 3.5;
  const floor = netDebt / cov, cap = ebitda - floor, draftFloor = netDebt / oldCov, draftCap = ebitda - draftFloor;
  const draftTol = 6000000, tolShare = draftTol / cap, draftTolShare = draftTol / draftCap;
  // The risk team's model of the 1-in-20 retained loss, now and with business interruption cover on the port hub
  const tail = 5200000, tailCov = 3800000, biPrem = 270000;
  const appLimit = cap * 0.5, tolLimit = cap * 0.75, tailCut = tail - tailCov, tailAll = tailCov + biPrem, capLeft = cap - tailAll;
  // Driver safety: preventable crashes by quarter (Tidewater fleet only) and miles in millions
  const c1 = 12, c2 = 16, c3 = 15, c4 = 11, f1 = 14, f2 = 15, f3 = 16, f4 = 15, ooMiles = 30;
  const crashes = c1 + c2 + c3 + c4, fleetMiles = f1 + f2 + f3 + f4, allMiles = fleetMiles + ooMiles;
  const rate = crashes / fleetMiles, draftRate = crashes / allMiles;
  const r1 = c1 / f1, r2 = c2 / f2, r3 = c3 / f3, r4 = c4 / f4;
  const crashLimit = 1.0, amber = 0.8;
  // Customer concentration: revenue by quarter and the largest customer's revenue ($)
  const v1 = 95000000, v2 = 100000000, v3 = 105000000, v4 = 100000000;
  const b1 = 16150000, b2 = 18000000, b3 = 18900000, b4 = 19000000;
  const q1 = b1 / v1, q2 = b2 / v2, q3 = b3 / v3, q4 = b4 / v4;
  const rev = v1 + v2 + v3 + v4, big = b1 + b2 + b3 + b4, bigShare = big / rev, custLimit = 0.15;
  const qOutside = [q1, q2, q3, q4].filter(x => x > custLimit).length;
  // Compliance and cyber facts
  const citations = 7, restoreTarget = 24, restoreTest = 30;
  const lines = 6, noMeasure = 2, noTrigger = 4;
  return { ebitda, netDebt, cov, oldCov, floor, cap, draftFloor, draftCap, draftTol, tolShare, draftTolShare, tail, tailCov, biPrem,
    appLimit, tolLimit, tailCut, tailAll, capLeft, c1, c2, c3, c4, f1, f2, f3, f4, ooMiles, crashes, fleetMiles, allMiles, rate, draftRate, r1, r2, r3, r4,
    crashLimit, amber, v1, v2, v3, v4, b1, b2, b3, b4, q1, q2, q3, q4, rev, big, bigShare, custLimit, qOutside,
    citations, restoreTarget, restoreTest, lines, noMeasure, noTrigger };
} };
