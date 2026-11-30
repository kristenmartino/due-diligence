"""DG-2 numbers, written separately from dg2.js. Exact fractions; quarterly lists summed here."""
from fractions import Fraction as F


def values():
    v = {}
    v.update(ebitda=40000000, netDebt=96000000, cov=F(3), oldCov=F(7, 2))
    v['floor'] = v['netDebt'] / v['cov']
    v['draftFloor'] = v['netDebt'] / v['oldCov']
    v['cap'] = v['ebitda'] - v['floor']
    v['draftCap'] = v['ebitda'] - v['draftFloor']
    v['draftTol'] = 6000000
    v['tolShare'] = v['draftTol'] / v['cap']
    v['draftTolShare'] = v['draftTol'] / v['draftCap']
    v.update(tail=5200000, tailCov=3800000, biPrem=270000)
    v['appLimit'] = v['cap'] * F(1, 2)
    v['tolLimit'] = v['cap'] * F(3, 4)
    v['tailCut'] = v['tail'] - v['tailCov']
    # Retained loss excludes the premium; the covenant test counts both
    v['capLeft'] = v['ebitda'] - v['floor'] - v['tailCov'] - v['biPrem']
    v['tailAll'] = v['cap'] - v['capLeft']
    crashes, miles = [12, 16, 15, 11], [14, 15, 16, 15]
    for i, (c, m) in enumerate(zip(crashes, miles), 1):
        v['c%d' % i], v['f%d' % i], v['r%d' % i] = c, m, F(c, m)
    v['ooMiles'] = 30
    v['crashes'], v['fleetMiles'] = sum(crashes), sum(miles)
    v['allMiles'] = v['fleetMiles'] + v['ooMiles']
    v['rate'] = F(v['crashes'], v['fleetMiles'])
    v['draftRate'] = F(v['crashes'], v['allMiles'])
    v['crashLimit'], v['amber'] = F(1), F(4, 5)
    rev = [95000000, 100000000, 105000000, 100000000]
    big = [16150000, 18000000, 18900000, 19000000]
    for i, (r, b) in enumerate(zip(rev, big), 1):
        v['v%d' % i], v['b%d' % i], v['q%d' % i] = r, b, F(b, r)
    v['rev'], v['big'] = sum(rev), sum(big)
    v['bigShare'] = F(v['big'], v['rev'])
    v['custLimit'] = F(15, 100)
    v['qOutside'] = sum(1 for b, r in zip(big, rev) if F(b, r) > v['custLimit'])
    v.update(citations=7, restoreTarget=24, restoreTest=30)
    # The draft's six lines: which carry a measure, and which a limit with no trigger
    draft = {'growth': (False, False), 'safety': (True, True), 'loss': (True, True), 'compliance': (False, False),
             'cyber': (True, True), 'customer': (True, True)}
    v['lines'] = len(draft)
    v['noMeasure'] = sum(1 for m, _ in draft.values() if not m)
    v['noTrigger'] = sum(1 for _, lim in draft.values() if lim)
    return v
