// DG-5 numbers: a breach notification decision memo at Tidewater Freight (fictional); Kestrel HR Cloud is a fictional
// processor. Hours count from Kestrel's first alert (Monday morning). Python twin: dg5.py, written separately. Draft.
'use strict';
module.exports = { compute() {
  // Timeline (hours from Kestrel's first alert)
  const h0 = 0, hRevoke = 30, hNotice = 54, hConfirm = 74, hNow = 100, hForensics = 176;
  const authHours = 72, contractHours = 24;
  const hDeadline = hNotice + authHours, hMemoDeadline = hConfirm + authHours;
  const left = hDeadline - hNow, memoLeft = hMemoDeadline - hNow, memoGap = hMemoDeadline - hDeadline;
  const forensicsLate = hForensics - hDeadline, procLate = hNotice - h0 - contractHours;
  // Drivers affected
  const ie = 1100, nl = 650, de = 450, fl = 1800, tx = 2400, other = 1000;
  const eu = ie + nl + de, us = fl + tx + other, total = eu + us;
  const medEu = 250, medUs = 650, med = medEu + medUs, memoTotal = eu + us + med;
  // State rules as the Responding to requests and incidents deck states them (prr1-4)
  const flDept = 500, flCra = 1000, flDays = 30, flExt = 15, txAg = 250, txAgDays = 30, txDays = 60;
  // Costs per driver
  const noticePer = 4, monitorPer = 10;
  const notice = total * noticePer, monitor = total * monitorPer, cost = notice + monitor;
  const memoCost = memoTotal * (noticePer + monitorPer), memoOver = memoCost - cost;
  return { h0, hRevoke, hNotice, hConfirm, hNow, hForensics, authHours, contractHours, hDeadline, hMemoDeadline, left, memoLeft, memoGap,
    forensicsLate, procLate, ie, nl, de, fl, tx, other, eu, us, total, medEu, medUs, med, memoTotal, flDept, flCra, flDays, flExt, txAg,
    txAgDays, txDays, noticePer, monitorPer, notice, monitor, cost, memoCost, memoOver };
} };
