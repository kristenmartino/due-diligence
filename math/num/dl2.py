"""DGL-2 numbers, written separately from dl2.js. The outage log is listed event by event and summed here."""
from fractions import Fraction as F


def values():
    outage_hours = [6, 22, 11, 30, 9, 14, 18, 12, 18]     # last twelve months, unplanned crane outages at the port hub
    crane_hours = {'A': 23500, 'B': 21800, 'C': 14200, 'D': 9600}
    interval = 20000
    over = {k: h - interval for k, h in crane_hours.items() if h > interval}
    hours = sum(outage_hours)
    return {
        'lNow': 4, 'iNow': 4, 'lAsk': 3, 'iAsk': 3, 'sNow': 4 * 4, 'sAsk': 3 * 3,
        'i4Low': 1000000, 'i4High': 5000000, 'days': 7, 'l4Low': F(1, 2), 'l4High': F(9, 10),
        'outages': len(outage_hours), 'hours': hours, 'costHour': 12000, 'cost': hours * 12000,
        'cranes': len(crane_hours), 'overdue': len(over), 'interval': interval,
        'hoursA': crane_hours['A'], 'hoursB': crane_hours['B'], 'overA': over['A'], 'overB': over['B'],
        'target': 20, 'quarters': 4, 'perQuarter': F(hours, 4),
    }
