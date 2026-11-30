"""DGL-4 numbers, written separately from dl4.js (exact fractions)."""
from fractions import Fraction as F


def values():
    # Days past the inspection due date for each overdue truck at the Brunswick depot (37 trucks)
    days_over = [19, 17, 16, 15, 14, 14, 13, 12, 12, 11, 11, 10, 10, 9, 9, 9, 8, 8, 7, 7, 7, 6, 6, 5, 5, 5, 4, 4, 4, 3,
                 3, 3, 2, 2, 2, 1, 1]
    needed_repair = 2                                        # brake repairs found when the 37 were inspected
    fleet = 410
    return {
        'trucks': fleet, 'overdue': len(days_over), 'longest': max(days_over), 'darkWeeks': 6, 'foundDaysAgo': 5 * 7,
        'fixDays': 4, 'repairs': needed_repair, 'followDays': 10,
        'overdueShare': F(len(days_over), fleet), 'complaintDaysAgo': 2 * 7,
        'otherDepots': len(['Savannah', 'Charleston', 'Jacksonville', 'Norfolk', 'Wilmington']),
        'weeklyReports': len(range(0, 35, 7)), 'passed': len(days_over) - needed_repair,
    }
