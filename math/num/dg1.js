// DG-1 numbers: first 90 days as Chief Risk Officer at Tidewater Freight (fictional). Inputs, then everything derived.
// Python twin: dg1.py, written separately. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  // The inherited register: credible worst loss in one event (after insurance), once in N years, 1-5 ranks, months since review
  const crashLoss = 3500000, crashYears = 2, lCrash = 4, iCrash = 5, mCrash = 26;
  const ransLoss = 3000000, ransYears = 10, lRans = 2, iRans = 5, mRans = 4;
  const dupLoss = 3000000, dupYears = 10, lDup = 2, iDup = 5, mDup = 19;            // the same cyber event, entered twice
  const hurLoss = 6000000, hurYears = 25, lHur = 1, iHur = 5, mHur = 31, hurWrongRate = 0.25;
  const hosLoss = 1500000, hosYears = 5, lHos = 3, iHos = 3, mHos = 14;
  const custLoss = 2400000, custYears = 8, lCust = 2, iCust = 4, mCust = 22;
  const fuelLoss = 900000, fuelYears = 2, lFuel = 4, iFuel = 3, mFuel = 3;
  const cargoLoss = 60000, cargoPerYear = 10, lCargo = 5, iCargo = 2, mCargo = 8;
  const sCrash = lCrash * iCrash, sRans = lRans * iRans, sDup = lDup * iDup, sHur = lHur * iHur, sHos = lHos * iHos;
  const sCust = lCust * iCust, sFuel = lFuel * iFuel, sCargo = lCargo * iCargo;
  // Expected annual loss: loss ÷ years (cargo: loss × events a year). The register used 25% a year for the hurricane.
  const crashEal = crashLoss / crashYears, ransEal = ransLoss / ransYears, dupEal = dupLoss / dupYears;
  const hurRate = 1 / hurYears, hurEal = hurLoss * hurRate, hurDraft = hurLoss * hurWrongRate;
  const hosEal = hosLoss / hosYears, custEal = custLoss / custYears, fuelEal = fuelLoss / fuelYears, cargoEal = cargoLoss * cargoPerYear;
  const draftTotal = crashEal + ransEal + dupEal + hurDraft + hosEal + custEal + fuelEal + cargoEal;
  const total = crashEal + ransEal + hurEal + hosEal + custEal + fuelEal + cargoEal;
  const overstated = draftTotal - total, hurOver = hurDraft - hurEal;
  const rows = 8, staleN = [mCrash, mRans, mDup, mHur, mHos, mCust, mFuel, mCargo].filter(m => m > 12).length, riskTeamN = 4;
  const hosExc = 42;
  // Capacity from the loan covenant
  const ebitda = 40000000, netDebt = 96000000, cov = 3.0;
  const floor = netDebt / cov, headroom = ebitda - floor;
  const worst = hurLoss + crashLoss, worstOver = worst - headroom;
  // First appetite line (a judgment: half the headroom) and the business interruption quote
  const appShare = 0.5, appLimit = headroom * appShare;
  const biLimit = 5000000, biRet = 1000000, biPrem = 270000;
  const biEl = biLimit / hurYears, premOver = biPrem - biEl, loading = biPrem / biEl;
  // The premium is an operating cost: it comes off EBITDA in the covenant test, like a retained loss
  const worstCov = biRet + crashLoss, worstCovAll = worstCov + biPrem, headLeft = headroom - worstCovAll;
  return { crashLoss, crashYears, lCrash, iCrash, mCrash, ransLoss, ransYears, lRans, iRans, mRans, dupLoss, dupYears, lDup, iDup, mDup,
    hurLoss, hurYears, lHur, iHur, mHur, hurWrongRate, hosLoss, hosYears, lHos, iHos, mHos, custLoss, custYears, lCust, iCust, mCust,
    fuelLoss, fuelYears, lFuel, iFuel, mFuel, cargoLoss, cargoPerYear, lCargo, iCargo, mCargo,
    sCrash, sRans, sDup, sHur, sHos, sCust, sFuel, sCargo,
    crashEal, ransEal, dupEal, hurRate, hurEal, hurDraft, hosEal, custEal, fuelEal, cargoEal, draftTotal, total, overstated, hurOver,
    rows, staleN, riskTeamN, hosExc, ebitda, netDebt, cov, floor, headroom, worst, worstOver,
    appShare, appLimit, biLimit, biRet, biPrem, biEl, premOver, loading, worstCov, worstCovAll, headLeft };
} };
