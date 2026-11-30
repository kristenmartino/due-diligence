// DG-3 numbers: an investigation plan after a hotline report (Tidewater Freight, fictional). Inputs, then everything
// derived. Python twin: dg3.py, written separately. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  // Clock (days counted from the report, day 0)
  const today = 5, ackDays = 7, openDay = 14, vsdDays = 120, findDay = 60;
  const ackLeft = ackDays - today;
  const draftEnd = openDay + vsdDays, draftLeft = draftEnd - today;
  const trueEnd = vsdDays, trueLeft = trueEnd - today, overstate = draftLeft - trueLeft;
  const decideGap = trueEnd - findDay;
  // The agent's commissions over the last four quarters
  const paid = 612000, src = 6800000, renewal = 3400000, contractRate = 0.05, cap = 0.08;
  const finRev = src + renewal, finRate = paid / finRev, rate = paid / src;
  const contractDue = contractRate * src, excess = paid - contractDue;
  const capDue = cap * src, overCap = paid - capDue;
  const expedite = 272000, expInv = 11, invoices = 16, pending = 48000;
  // The expediting lines are part of the amount paid; the commission lines are the rest
  const commLines = paid - expedite;
  // Phase 1
  const custodians = 7, interviews = 7, counsel = 150000, forensic = 90000, budget = counsel + forensic;
  return { today, ackDays, openDay, vsdDays, findDay, ackLeft, draftEnd, draftLeft, trueEnd, trueLeft, overstate, decideGap,
    paid, src, renewal, contractRate, cap, finRev, finRate, rate, contractDue, excess, capDue, overCap,
    commLines, expedite, expInv, invoices, pending, custodians, interviews, counsel, forensic, budget };
} };
