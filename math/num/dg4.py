"""DG-4 numbers, written separately from dg4.js. Exact fractions; derived values reached another way where possible."""
from fractions import Fraction as F


def values():
    v = {}
    countries = {'ie_nl_de': 2400}
    v['euDrivers'] = sum(countries.values())
    v['usDrivers'] = 5600
    v['drivers'] = v['euDrivers'] + v['usDrivers']
    v.update(cutoff=60, clipsPerWk=3, retainDays=30, vendorDays=30, newDays=14)
    # Clips: daily inflow times days kept (a steady state), at each holder
    per_day = F(v['drivers'] * v['clipsPerWk'], 7)
    v['weekClips'] = per_day * 7
    v['heldTF'] = per_day * v['retainDays']
    v['vendorHeld'] = per_day * v['vendorDays']
    v['heldBoth'] = per_day * (v['retainDays'] + v['vendorDays'])
    v['heldNew'] = per_day * v['newDays']
    # Screening: list the criteria and mark each
    criteria = {'evaluation or scoring': 'met', 'automated decisions with legal or similar effect': 'met',
                'systematic monitoring': 'met', 'sensitive or highly personal data': 'arguable', 'large scale': 'met',
                'matching or combining datasets': 'met', 'vulnerable data subjects': 'arguable',
                'innovative technology': 'met', 'prevents exercising a right or using a service': 'no'}
    v['crit'] = len(criteria)
    v['critFirm'] = sum(1 for x in criteria.values() if x == 'met')
    v['critMax'] = sum(1 for x in criteria.values() if x != 'no')
    # Business case, per driver and per hour
    v.update(licPer=38, build=220000, fleetMgrs=120, fmHours=4, weeksYr=48, fmRate=50, dispSave=240000)
    v['license'] = sum(v['licPer'] for _ in range(v['drivers']))
    fm_hours_year = v['fleetMgrs'] * v['fmHours'] * v['weeksYr']
    v['fmSave'] = fm_hours_year * v['fmRate']
    v['claimNet'] = v['fmSave'] - v['license'] + v['dispSave']
    v['claimYr1'] = v['claimNet'] - v['build']
    # Review: minutes a year, then hours, then dollars
    v.update(flagPct=F(5, 100), reviewMin=15, reviewRate=55)
    v['flagged'] = v['drivers'] * v['flagPct']
    minutes_year = v['flagged'] * v['reviewMin'] * v['weeksYr']
    v['reviewHrs'] = F(minutes_year, 60)
    v['reviewHrsWk'] = v['reviewHrs'] / v['weeksYr']
    v['reviewCost'] = v['reviewHrs'] * v['reviewRate']
    v['p2Loss'] = -(v['dispSave'] - v['reviewCost'])
    v['claimFixed'] = v['fmSave'] - v['license'] + (v['dispSave'] - v['reviewCost'])
    # Measures per driver, then totals
    v.update(blurPer=6, noTrainPer=3)
    v['measures'] = (v['blurPer'] + v['noTrainPer']) * v['drivers']
    v['blur'] = v['blurPer'] * v['drivers']
    v['noTrain'] = v['measures'] - v['blur']
    v['net1'] = v['fmSave'] - (v['license'] + v['measures'])
    v['net1Yr1'] = v['net1'] - v['build']
    v['both'] = v['net1'] - v['p2Loss']
    # Risk register
    v['high'] = 12
    reg = {'a': (5, 4, 2, 4), 'b': (4, 4, 2, 4), 'c': (4, 3, 1, 3), 'd': (3, 3, 2, 2), 'e': (3, 4, 2, 3)}
    for k, (L, I, RL, RI) in reg.items():
        v[k + 'L'], v[k + 'I'], v[k + 'RL'], v[k + 'RI'] = L, I, RL, RI
        v[k + 'S'] = sum(I for _ in range(L))
        v[k + 'RS'] = sum(RI for _ in range(RL))
    v['highIn'] = len([k for k in reg if v[k + 'S'] >= v['high']])
    v['highRes'] = len([k for k in reg if v[k + 'RS'] >= v['high']])
    return v
