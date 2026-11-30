"""Independent Python twin of math/breach.js (DGN-3), written separately with exact fractions.

It enumerates the four scenarios (small or large scope, with or without sensitive data), computes each scenario's cost
for every plan record by record, and weights by the scenario's chance. A plan whose notice to the supervisory authority
lands after hour 72 is not allowed. Prints JSON: plan counts, every allowed plan's [total, score], the best and worst
allowed plans and the number of plans tied for best.
"""
import json
import os
from fractions import Fraction as F

HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(HERE, "..", "data", "breach.json")))
Q = lambda x: F(str(x))
STEPS = [s["options"] for s in D["steps"]]
LARGEST = max(s["records"] for s in D["scope"])
HARM = D["harm"]


def scenario_cost(plan, records, sensitive):
    c, i, a, n = (STEPS[k][plan[k]] for k in range(4))
    confirm = max(Q(i["confirm"]) + Q(c["delay"]), Q(c["isolate"]))
    when = n["when"]
    hour = Q(D["earlyHour"]) if when == "early" else Q(D["reportHour"]) if when == "report" else confirm
    exposed = Q(records) * Q(c["factor"])
    sens = exposed * Q(D["sensitive"]["share"]) if sensitive else F(0)
    if when == "early":
        sent = Q(LARGEST) * Q(c["factor"])
        cost = sent * Q(D["noticeCost"]) + (sent - exposed) * Q(D["overCost"])
    else:
        sent = exposed * Q(i["reach"])
        cost = sent * Q(D["noticeCost"])
    monitored = n.get("monitor", False) and sensitive
    if monitored:
        cost += sent * Q(D["monitorCost"])
    if hour > D["stateDeadline"]:
        cost += Q(D["stateFine"])
    per_sens = Q(HARM["sensitive"]) * (Q(HARM["monitorF"]) if n.get("monitor", False) else 1)
    factor = 1 + min(hour, Q(HARM["cap"])) / Q(HARM["hours"])
    cost += ((exposed - sens) * Q(HARM["base"]) + sens * per_sens) * factor
    return cost


def evaluate(plan):
    c, i, a, _ = (STEPS[k][plan[k]] for k in range(4))
    confirm = max(Q(i["confirm"]) + Q(c["delay"]), Q(c["isolate"]))
    auth = confirm if a["hour"] == "confirm" else Q(a["hour"])
    spend = Q(c["cost"]) + Q(i["cost"]) + Q(a["cost"])
    exp = F(0)
    ps = Q(D["sensitive"]["p"])
    for sc in D["scope"]:
        for sensitive, p in ((True, ps), (False, 1 - ps)):
            exp += Q(sc["p"]) * p * scenario_cost(plan, sc["records"], sensitive)
    return auth <= D["deadline"], spend + exp


def main():
    plans, n = {}, 0
    for a in range(3):
        for b in range(3):
            for c in range(3):
                for d in range(4):
                    n += 1
                    ok, tot = evaluate((a, b, c, d))
                    if ok:
                        plans["%d%d%d%d" % (a, b, c, d)] = tot
    tb = min(plans.values())
    tw = max(plans.values())
    best = [k for k, v in plans.items() if v == tb]
    worst = [k for k, v in plans.items() if v == tw]
    out = {k: [float(v), float(100 * (tw - v) / (tw - tb))] for k, v in plans.items()}
    print(json.dumps({"n": n, "valid": len(plans), "best": best[0], "bestTotal": float(tb), "ties": len(best),
                      "worst": worst[0], "worstTotal": float(tw), "plans": out}))


if __name__ == "__main__":
    main()
