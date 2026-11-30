"""DG-1 numbers, written separately from dg1.js. Exact fractions; each derived value reached another way where possible."""
from fractions import Fraction as F


def values():
    # Register rows: (key, worst loss, events a year as a fraction, likelihood, impact, months since review)
    rows = [
        ('crash', 3500000, F(1, 2), 4, 5, 26),
        ('rans', 3000000, F(1, 10), 2, 5, 4),
        ('dup', 3000000, F(1, 10), 2, 5, 19),
        ('hur', 6000000, F(1, 25), 1, 5, 31),
        ('hos', 1500000, F(1, 5), 3, 3, 14),
        ('cust', 2400000, F(1, 8), 2, 4, 22),
        ('fuel', 900000, F(1, 2), 4, 3, 3),
        ('cargo', 60000, F(10), 5, 2, 8),
    ]
    v = {}
    for k, loss, freq, lk, im, mo in rows:
        v[k + 'Loss'] = loss
        v['l' + k.capitalize()] = lk
        v['i' + k.capitalize()] = im
        v['s' + k.capitalize()] = lk * im
        v['m' + k.capitalize()] = mo
        v[k + 'Eal'] = loss * freq
        if k == 'cargo':
            v['cargoPerYear'] = freq
        else:
            v[k + 'Years'] = 1 / freq
    v['hurWrongRate'] = F(1, 4)
    v['hurRate'] = F(1, 25)
    v['hurDraft'] = v['hurLoss'] * v['hurWrongRate']
    # The register's total, as entered (both cyber rows, the 25% hurricane), and the corrected total
    v['draftTotal'] = sum(v[k + 'Eal'] for k, *_ in rows) - v['hurEal'] + v['hurDraft']
    v['total'] = sum(v[k + 'Eal'] for k, *_ in rows if k != 'dup')
    v['hurOver'] = v['hurDraft'] - v['hurEal']
    v['overstated'] = v['hurOver'] + v['dupEal']
    v['rows'] = len(rows)
    v['staleN'] = sum(1 for r in rows if r[5] > 12)
    v['riskTeamN'] = len(['crash', 'dup', 'hur', 'cust'])
    v['hosExc'] = 42
    # Capacity: the EBITDA at which net debt / EBITDA reaches the covenant
    v.update(ebitda=40000000, netDebt=96000000, cov=F(3))
    v['floor'] = F(v['netDebt']) / v['cov']
    v['headroom'] = v['ebitda'] - v['floor']
    v['worst'] = v['crashLoss'] + v['hurLoss']
    v['worstOver'] = v['worst'] - v['headroom']
    v['appShare'] = F(1, 2)
    v['appLimit'] = v['headroom'] / 2
    # Business interruption cover: the insurer pays the layer from 1m to 6m
    v.update(biLimit=5000000, biRet=1000000, biPrem=270000)
    hur_after = min(v['hurLoss'], v['biRet']) + max(0, v['hurLoss'] - v['biRet'] - v['biLimit'])
    v['biEl'] = (v['hurLoss'] - hur_after) * v['hurRate']
    v['premOver'] = v['biPrem'] - v['biEl']
    v['loading'] = F(v['biPrem']) / v['biEl']
    v['worstCov'] = v['crashLoss'] + hur_after
    # The premium comes off EBITDA too, so the covenant test counts it every year
    v['worstCovAll'] = v['crashLoss'] + hur_after + v['biPrem']
    v['headLeft'] = v['ebitda'] - v['worstCovAll'] - v['floor']
    return v
