"""Independent Python twin of math/risk.js (DGN-1), written separately with exact fractions.

The yearly loss distribution for a set of mitigation levels is built by convolution, one risk at a time, as a map from
(insurable loss, other loss) to probability. For each insurance program the ceded and retained losses, the premium,
the 1-in-20 retained loss and the total cost follow from that map. Prints JSON: plan counts, every plan's
[valid, total, score], the do-nothing total, the best plan and how many plans tie with it.
"""
import json
import os
from fractions import Fraction as F
from itertools import product

HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(HERE, "..", "data", "risk.json")))
RISKS = D["risks"]
INS = D["insurance"]
TAIL = F(str(D["appetite"]["tail"]))
CAP = F(D["appetite"]["cap"])
LOAD = F(str(INS["loading"]))


def dist_for(levels):
    d = {(0, 0): F(1)}
    for r, lv in zip(RISKS, levels):
        L = r["levels"][lv]
        p, loss = F(str(L["p"])), L["loss"]
        nd = {}
        for (a, b), q in d.items():
            nd[(a, b)] = nd.get((a, b), F(0)) + q * (1 - p)
            k = (a + loss, b) if r["insurable"] else (a, b + loss)
            nd[k] = nd.get(k, F(0)) + q * p
        d = nd
    return d


def tail_loss(ret):
    # smallest x such that P(retained > x) <= TAIL
    xs = sorted(ret)
    above = F(0)
    need = []
    for x in reversed(xs):
        need.append((x, above))
        above += ret[x]
    for x, a in reversed(need):
        if a <= TAIL:
            return x
    return xs[-1]


def cost(d, levels, prog):
    mit = sum(RISKS[i]["levels"][lv]["cost"] for i, lv in enumerate(levels))
    if prog is None:
        R, lim, fee = 0, 0, 0
    else:
        R, lim, fee = INS["retentions"][prog // 3], INS["limits"][prog % 3], INS["fees"][prog % 3]
    ec, er, ret = F(0), F(0), {}
    for (a, b), q in d.items():
        ced = min(max(a - R, 0), lim)
        r = a + b - ced
        ec += q * ced
        er += q * r
        ret[r] = ret.get(r, F(0)) + q
    prem = F(0) if prog is None else LOAD * ec + fee
    t = tail_loss(ret)
    return t <= CAP, mit + prem + er, t


def main():
    t0 = cost(dist_for([0] * 6), [0] * 6, None)[1]
    plans, best, ties, valid = {}, None, 0, 0
    for levels in product(range(4), repeat=6):
        d = dist_for(levels)
        for prog in range(9):
            ok, tot, _ = cost(d, levels, prog)
            key = "".join(map(str, levels)) + str(prog)
            plans[key] = [ok, tot]
            if ok:
                valid += 1
                if best is None or tot < best[1]:
                    best, ties = (key, tot), 1
                elif tot == best[1]:
                    ties += 1
    tb = best[1]
    out = {k: [v[0], float(v[1]), float(100 * (t0 - v[1]) / (t0 - tb))] for k, v in plans.items()}
    print(json.dumps({"n": len(plans), "valid": valid, "t0": float(t0), "best": best[0], "bestTotal": float(tb), "ties": ties, "plans": out}))


if __name__ == "__main__":
    main()
