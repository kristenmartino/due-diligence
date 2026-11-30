"""Independent Python twin of math/compliance.js (DGN-2), written separately with exact fractions.

For each scheme it enumerates every path: the quarter the scheme starts (or never) and the quarter it is found (or never),
with the path's probability built from the per-quarter start and detection chances. Cost of a path: harm for every quarter
the scheme runs, plus the self-report cost if found, or the external cost and the tail of harm if still running after
quarter 8. Prints JSON: plan counts, every in-budget plan's [total, score], the do-nothing total, the best plan and ties.
"""
import json
import os
from fractions import Fraction as F
from itertools import product

HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(HERE, "..", "data", "compliance.json")))
AREAS = ["training", "monitoring", "hotline", "diligence"]
COST = [[D["levels"][a]["cost"][l] for l in range(4)] for a in AREAS]
DM = [F(str(x)) for x in D["detect"]["m"]]
DH = [F(str(x)) for x in D["detect"]["h"]]
TAIL = D["tail"]
SCHEMES = []
for s in D["schemes"]:
    SCHEMES.append({
        "start": F(str(s["start"])), "tf": [F(str(x)) for x in s["trainF"]], "df": [F(str(x)) for x in s["diligF"]],
        "wM": F(str(s["wM"])), "wH": F(str(s["wH"])), "harm": s["harm"], "self": s["self"], "ext": s["ext"],
    })


def scheme_cost(s, y1, y2):
    lv = [y1] * 4 + [y2] * 4
    st = [s["start"] * s["tf"][l[0]] * s["df"][l[3]] for l in lv]
    de = [1 - (1 - s["wM"] * DM[l[1]]) * (1 - s["wH"] * DH[l[2]]) for l in lv]
    total = F(0)
    p_not = F(1)  # probability not started before quarter q
    for q in range(8):
        p_start = p_not * st[q]
        p_not = p_not * (1 - st[q])
        p_run = p_start  # running and undetected through quarter k's harm
        for k in range(q, 8):
            # found at the end of quarter k after (k - q + 1) quarters of harm
            p_found = p_run * de[k]
            total += p_found * (s["harm"] * (k - q + 1) + s["self"])
            p_run = p_run * (1 - de[k])
        total += p_run * (s["harm"] * (8 - q) + s["ext"] + TAIL * s["harm"])
    return total


def spend(lv):
    return sum(COST[i][lv[i]] for i in range(4))


def main():
    levels = list(product(range(4), repeat=4))
    cache = {}
    def expected(y1, y2):
        key = (y1, y2)
        if key not in cache:
            cache[key] = sum(scheme_cost(s, y1, y2) for s in SCHEMES)
        return cache[key]
    t0 = expected((0, 0, 0, 0), (0, 0, 0, 0))
    plans, best, ties, n = {}, None, 0, 0
    ok = [l for l in levels if spend(l) <= D["budget"]]
    for y1 in levels:
        for y2 in levels:
            n += 1
    for y1 in ok:
        for y2 in ok:
            tot = spend(y1) + spend(y2) + expected(y1, y2)
            key = "".join(map(str, y1 + y2))
            plans[key] = tot
            if best is None or tot < best[1]:
                best, ties = (key, tot), 1
            elif tot == best[1]:
                ties += 1
    tb = best[1]
    out = {k: [float(v), float(100 * (t0 - v) / (t0 - tb))] for k, v in plans.items()}
    print(json.dumps({"n": n, "valid": len(plans), "t0": float(t0), "best": best[0], "bestTotal": float(tb), "ties": ties, "plans": out}))


if __name__ == "__main__":
    main()
