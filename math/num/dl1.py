"""DGL-1 numbers, written separately from dl1.js (exact fractions)."""
from fractions import Fraction as F


def values():
    agents = {'Brask Logistics': 'cleared', 'Keel & Mast Agency': 'cleared', 'Harbor Line Partners': 'flagged',
              'Sundra Freight Services': 'flagged'}
    revenue = {'north': 2400000, 'south': 600000}       # first-year revenue by port; the anchor customer uses the north port
    launch, diligence = 3, 6
    lag = diligence - launch
    return {
        'agents': len(agents), 'cleared': sum(1 for s in agents.values() if s == 'cleared'),
        'flagged': sum(1 for s in agents.values() if s == 'flagged'),
        'launchWeeks': launch, 'diligenceWeeks': diligence,
        'anchorRev': revenue['north'], 'port2Rev': revenue['south'], 'yr1Rev': sum(revenue.values()),
        'port2Share': F(revenue['south'], sum(revenue.values())),
        'lagWeeks': lag, 'lagRev': F(revenue['south'] * lag, 52),
    }
