"""DG-3 numbers, written separately from dg3.js. Exact fractions; totals built from quarter and invoice lists."""
from fractions import Fraction as F


def values():
    commissions = [138000, 147000, 159000, 168000]            # paid to the agent, quarter by quarter
    sourced = [1550000, 1650000, 1750000, 1850000]             # revenue on port contracts the agent sourced
    renewal = 3400000                                          # Halvorsen renewal, won by Tidewater's own team
    expedite_lines = [26000, 21000, 24000, 22000, 26000, 25000, 23000, 27000, 24000, 28000, 26000]
    contract_rate, cap = F(5, 100), F(8, 100)
    paid, src = sum(commissions), sum(sourced)
    v = dict(paid=paid, src=src, renewal=renewal, contractRate=contract_rate, cap=cap,
             expedite=sum(expedite_lines), expInv=len(expedite_lines), invoices=16, pending=48000)
    v['finRev'] = sum(sourced) + renewal
    v['finRate'] = F(paid, v['finRev'])
    v['rate'] = F(paid, src)
    # What each quarter would have paid at the contract rate and at the policy cap
    v['contractDue'] = sum(contract_rate * q for q in sourced)
    v['capDue'] = sum(cap * q for q in sourced)
    v['excess'] = sum(c - contract_rate * q for c, q in zip(commissions, sourced))
    v['overCap'] = sum(c - cap * q for c, q in zip(commissions, sourced))
    # Every invoice carries a commission line; 11 also carry an expediting line, inside the total paid
    v['commLines'] = paid - sum(expedite_lines)
    # Clock: days from the report (day 0)
    today, ack, open_day, window, find = 5, 7, 14, 120, 60
    v.update(today=today, ackDays=ack, openDay=open_day, vsdDays=window, findDay=find)
    v['ackLeft'] = len(range(today, ack))
    v['draftEnd'] = open_day + window
    v['draftLeft'] = len(range(today, open_day + window))
    v['trueEnd'] = 0 + window
    v['trueLeft'] = len(range(today, window))
    v['overstate'] = open_day - 0                              # the draft starts the window 14 days late
    v['decideGap'] = len(range(find, window))
    # Phase 1
    v.update(custodians=7, interviews=7, counsel=150000, forensic=90000)
    v['budget'] = sum([v['counsel'], v['forensic']])
    return v
