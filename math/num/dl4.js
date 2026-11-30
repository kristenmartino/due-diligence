// DGL-4 numbers: a regulator's examiner asks about a control failure (Tidewater Freight, fictional).
// Python twin: dl4.py, written separately. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  const trucks = 410, overdue = 37, longest = 19, darkWeeks = 6, foundDaysAgo = 35, fixDays = 4, repairs = 2, followDays = 10;
  const complaintDaysAgo = 14, otherDepots = 5, weeklyReports = foundDaysAgo / 7;
  const overdueShare = overdue / trucks, passed = overdue - repairs;
  return { trucks, overdue, longest, darkWeeks, foundDaysAgo, fixDays, repairs, followDays, overdueShare, passed, complaintDaysAgo, otherDepots, weeklyReports };
} };
