// DGL-2 numbers: a business-unit head disputes a risk rating (Tidewater Freight, fictional). Python twin: dl2.py.
'use strict';
module.exports = { compute() {
  const lNow = 4, iNow = 4, lAsk = 3, iAsk = 3, sNow = lNow * iNow, sAsk = lAsk * iAsk;
  const i4Low = 1000000, i4High = 5000000, days = 7, l4Low = 0.5, l4High = 0.9;
  const outages = 9, hours = 140, costHour = 12000, cost = hours * costHour;
  const cranes = 4, overdue = 2, interval = 20000, hoursA = 23500, hoursB = 21800, overA = hoursA - interval, overB = hoursB - interval;
  const target = 20, quarters = 4, perQuarter = hours / quarters;
  return { lNow, iNow, lAsk, iAsk, sNow, sAsk, i4Low, i4High, days, l4Low, l4High, outages, hours, costHour, cost, cranes, overdue, interval, hoursA, hoursB, overA, overB, target, quarters, perQuarter };
} };
