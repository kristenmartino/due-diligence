"""DGL-3 numbers, written separately from dl3.js (exact fractions; revenue in cents per customer)."""
from fractions import Fraction as F


def values():
    groups = {'optIn': 147000, 'optOut': 63000, 'silent': 210000}   # every customer on the list falls in one group
    cents = {'optIn': 500, 'optOut': 180, 'silent': 180}             # analyst's revenue per customer reached
    target = 1200000
    rev = {g: F(n * cents[g], 100) for g, n in groups.items()}
    v = dict(groups)
    v.update(listN=sum(groups.values()), notes=5200, target=target, weeks=3,
             perIn=F(cents['optIn'], 100), perSilent=F(cents['silent'], 100))
    v['optOutShare'] = F(groups['optOut'], v['listN'])
    v['revIn'], v['revSilent'] = rev['optIn'], rev['silent']
    v['revLawful'] = rev['optIn'] + rev['silent']
    v['revAll'] = sum(rev.values())
    v['revInShare'] = rev['optIn'] / target
    v['revLawfulShare'] = v['revLawful'] / target
    return v
