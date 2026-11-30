# First 90 days as Chief Risk Officer

Tidewater Freight (fictional) moves freight by truck between its depots and a port hub on the Gulf Coast, and sells through agents abroad. You joined three weeks ago as its first Chief Risk Officer. You inherited a risk register kept by the previous risk manager, and the company has no risk appetite statement. The audit committee wants both in shape for its March meeting, and the CEO wants your plan for the first 90 days. Figures, companies and people are invented.

## Packet

### The inherited risk register

Losses are the credible worst loss from one event, after insurance. Scores are likelihood times impact, each ranked 1 to 5. The register's expected annual loss is the credible worst loss times the chance of the event in a year (for cargo damage, times the events a year). It treats every event as a worst case, so it is a rough ranking figure and overstates a true average.

| Risk | Owner | Likelihood | Impact | Score | Months since last review | Credible worst loss | How often | Expected annual loss (register) |
|---|---|---|---|---|---|---|---|---|
| Serious road accident involving a Tidewater truck | Risk team | {{dg1.lCrash}} | {{dg1.iCrash}} | {{dg1.sCrash}} | {{dg1.mCrash}} | {{dg1.crashLoss|$}} | Once in {{dg1.crashYears}} years | {{dg1.crashEal|$}} |
| Ransomware outage of dispatch systems | Chief Information Officer | {{dg1.lRans}} | {{dg1.iRans}} | {{dg1.sRans}} | {{dg1.mRans}} | {{dg1.ransLoss|$}} | Once in {{dg1.ransYears}} years | {{dg1.ransEal|$}} |
| Dispatch and routing outage from a cyber attack | Risk team | {{dg1.lDup}} | {{dg1.iDup}} | {{dg1.sDup}} | {{dg1.mDup}} | {{dg1.dupLoss|$}} | Once in {{dg1.dupYears}} years | {{dg1.dupEal|$}} |
| Hurricane closes the port hub for two weeks | Risk team | {{dg1.lHur}} | {{dg1.iHur}} | {{dg1.sHur}} | {{dg1.mHur}} | {{dg1.hurLoss|$}} | Once in {{dg1.hurYears}} years | {{dg1.hurDraft|$}} |
| Hours-of-service violations and fines | VP of Safety | {{dg1.lHos}} | {{dg1.iHos}} | {{dg1.sHos}} | {{dg1.mHos}} | {{dg1.hosLoss|$}} | Once in {{dg1.hosYears}} years | {{dg1.hosEal|$}} |
| Largest customer leaves | Risk team | {{dg1.lCust}} | {{dg1.iCust}} | {{dg1.sCust}} | {{dg1.mCust}} | {{dg1.custLoss|$}} | Once in {{dg1.custYears}} years | {{dg1.custEal|$}} |
| Diesel price spike | CFO | {{dg1.lFuel}} | {{dg1.iFuel}} | {{dg1.sFuel}} | {{dg1.mFuel}} | {{dg1.fuelLoss|$}} | Once in {{dg1.fuelYears}} years | {{dg1.fuelEal|$}} |
| Minor cargo damage claims | Head of claims | {{dg1.lCargo}} | {{dg1.iCargo}} | {{dg1.sCargo}} | {{dg1.mCargo}} | {{dg1.cargoLoss|$}} | {{dg1.cargoPerYear}} times a year | {{dg1.cargoEal|$}} |

- The port hub carries property insurance and no business interruption cover, so the hurricane loss is the revenue lost and the extra cost while the hub is closed.
- The register has no written definitions for its likelihood and impact ranks.
- Three rows name a measure to watch (patch levels, driver-hours exceptions, the diesel price). None sets a level that calls for action.
- The VP of Safety reports that driver-hours exceptions averaged {{dg1.hosExc}} a week last quarter.
- For this packet, the worst plausible year is the two largest credible worst losses on the register happening in the same year.

### The previous risk manager's cover note

> Total expected annual loss across the register: {{dg1.draftTotal|$}}. Our top risk by score is a serious road accident ({{dg1.sCrash}}). A hurricane at the port hub scores {{dg1.sHur}}, our lowest, and needs no action this year.

### What the CFO sent you

- EBITDA last year: {{dg1.ebitda|$}}. Net debt: {{dg1.netDebt|$}}, which the CFO treats as fixed for this test.
- The bank loan's covenant caps net debt at {{dg1.cov|x1}} EBITDA, tested once a year. Retained losses and insurance premiums both come straight off EBITDA.
- A broker's quote for business interruption cover on the port hub: a {{dg1.biLimit|$}} limit above a {{dg1.biRet|$}} retention, for a premium of {{dg1.biPrem|$}} a year.

### Where the role sits today

You report to the head of operations, who also runs the depots, road safety and the port hub. Your charter is one paragraph. It says you "maintain the risk register" and gives you no access to the audit committee.

### What people told you this week

- CEO: "The board will ask for an appetite statement in March. I want to know which risks could actually hurt us."
- Head of operations: "The register is fine. We refresh it before each audit committee meeting."
- Audit committee chair, on a welcome call: "I see the same heat map every quarter, and I cannot tell what changed or what anyone decided."

### Task

Hand back four stages.

1. Triage the inherited register: what is stale, who owns what, and what the cover note's total gets wrong.
2. Size the principal risks in money, compare that view with the heat map scores, and test the worst plausible year against what the company can absorb.
3. Set out a 90-day plan: first appetite lines for the board, the response to the largest risk, owners, and the changes the role itself needs.
4. Write the note to the CEO, three sentences or fewer.

Planted: one cyber event entered twice and counted twice in the total, and a hurricane frequency of once in {{dg1.hurYears}} years entered as a {{dg1.hurWrongRate|%0}} annual rate.

## Key

### Register triage

- {{dg1.staleN}} of {{dg1.rows}} rows have gone more than a year without review: the road accident ({{dg1.mCrash}} months), the dispatch outage from a cyber attack ({{dg1.mDup}}), the hurricane ({{dg1.mHur}}), hours-of-service fines ({{dg1.mHos}}) and the largest customer ({{dg1.mCust}}).
- The risk team owns {{dg1.riskTeamN}} of the {{dg1.rows}} risks: the road accident, the cyber dispatch outage, the hurricane and the largest customer. A second line that owns business risks has no one left to challenge. Each needs a first-line owner with the authority and budget to act: the VP of Safety for the road accident, the manager who runs the port hub for the hurricane, the head of sales for the largest customer.
- "Ransomware outage of dispatch systems" and "Dispatch and routing outage from a cyber attack" describe one event, with the same loss and frequency. Merge them under the Chief Information Officer. The cover note's total counts {{dg1.ransEal|$}} twice.
- No row has a level that calls for action, and the ranks have no written definitions, so two people can rate the same risk differently.
- The head of operations says the register is refreshed for meetings, and the chair cannot see what anyone decided: the register informs no decision.

### Expected and worst losses

| Risk | Credible worst loss | How often | Expected annual loss, corrected | Score |
|---|---|---|---|---|
| Serious road accident | {{dg1.crashLoss|$}} | Once in {{dg1.crashYears}} years | {{dg1.crashEal|$}} | {{dg1.sCrash}} |
| Hurricane closes the port hub | {{dg1.hurLoss|$}} | Once in {{dg1.hurYears}} years | {{dg1.hurEal|$}} | {{dg1.sHur}} |
| Dispatch outage from ransomware (one row) | {{dg1.ransLoss|$}} | Once in {{dg1.ransYears}} years | {{dg1.ransEal|$}} | {{dg1.sRans}} |
| Largest customer leaves | {{dg1.custLoss|$}} | Once in {{dg1.custYears}} years | {{dg1.custEal|$}} | {{dg1.sCust}} |
| Hours-of-service violations and fines | {{dg1.hosLoss|$}} | Once in {{dg1.hosYears}} years | {{dg1.hosEal|$}} | {{dg1.sHos}} |
| Diesel price spike | {{dg1.fuelLoss|$}} | Once in {{dg1.fuelYears}} years | {{dg1.fuelEal|$}} | {{dg1.sFuel}} |
| Minor cargo damage claims | {{dg1.cargoLoss|$}} | {{dg1.cargoPerYear}} times a year | {{dg1.cargoEal|$}} | {{dg1.sCargo}} |

- Once in {{dg1.hurYears}} years is {{dg1.hurRate|%0}} a year: {{dg1.hurLoss|$}} × {{dg1.hurRate|%0}} = {{dg1.hurEal|$}}. The register multiplied by {{dg1.hurWrongRate|%0}} and showed {{dg1.hurDraft|$}}, {{dg1.hurOver|$}} too much.
- Corrected total: {{dg1.total|$}}, against the cover note's {{dg1.draftTotal|$}}. The {{dg1.overstated|$}} difference is the {{dg1.ransEal|$}} double count plus the {{dg1.hurOver|$}} hurricane error.
- The heat map ranks the hurricane last, at {{dg1.sHur}}, though its worst loss, {{dg1.hurLoss|$}}, is the largest on the register. Minor cargo damage ties the ransomware outage at {{dg1.sCargo}}, though its worst loss is {{dg1.cargoLoss|$}} against {{dg1.ransLoss|$}}. Multiplying ranks gives an order with no defined meaning, and it hides the rare, large loss.
- The expected loss view also puts the hurricane near the bottom, at {{dg1.hurEal|$}} a year. For what the company can absorb, the size of one bad year matters more than the average.

### Capacity

- The covenant breaks when EBITDA falls below {{dg1.netDebt|$}} ÷ {{dg1.cov|x1}} = {{dg1.floor|$}}. Headroom: {{dg1.ebitda|$}} − {{dg1.floor|$}} = {{dg1.headroom|$}} of retained loss in one year.
- The worst plausible year, the hurricane and a serious road accident together, costs {{dg1.hurLoss|$}} + {{dg1.crashLoss|$}} = {{dg1.worst|$}}, {{dg1.worstOver|$}} past the headroom. Either event alone fits; together they breach the covenant. That pair is severe and plausible: both are on the register, and neither depends on the other.
- The {{dg1.headroom|$}} is capacity. Appetite should sit well inside it. A limit of half the headroom, {{dg1.appLimit|$}} retained from any single event, is one defensible line; the level is a judgment for the board. The hurricane is the only risk above it.

### The hurricane response

- With the business interruption cover, the retained hurricane loss falls from {{dg1.hurLoss|$}} to {{dg1.biRet|$}}. Retained losses in the worst year become {{dg1.biRet|$}} + {{dg1.crashLoss|$}} = {{dg1.worstCov|$}}. The premium also comes off EBITDA, so the covenant test counts {{dg1.worstCov|$}} + {{dg1.biPrem|$}} = {{dg1.worstCovAll|$}}, leaving {{dg1.headLeft|$}} of headroom.
- The cover pays up to {{dg1.biLimit|$}} once in {{dg1.hurYears}} years, an expected {{dg1.biEl|$}} a year. The premium, {{dg1.biPrem|$}}, is {{dg1.premOver|$}} more than that. The cover earns its cost by keeping the worst year inside capacity: transfer suits the severe, infrequent loss the balance sheet cannot absorb.
- Insurance moves the money. The hub still closes and customers still wait, so the plan also needs a continuity plan for diverting freight during a closure.

## Model answer

### Stage 1

- {{dg1.staleN}} of {{dg1.rows}} rows are more than a year old, the hurricane at {{dg1.mHur}} months.
- The risk team owns {{dg1.riskTeamN}} risks. Move each to a first-line owner: the VP of Safety for the road accident, the port hub manager for the hurricane, the head of sales for the largest customer, and the Chief Information Officer for the merged cyber row.
- The two dispatch outage rows are one event. The cover note's {{dg1.draftTotal|$}} counts {{dg1.ransEal|$}} twice.
- No row has an action level and the ranks have no definitions. Write the definitions down before the next rating round.

### Stage 2

- The hurricane is {{dg1.hurRate|%0}} a year, so its expected loss is {{dg1.hurEal|$}}, against the register's {{dg1.hurDraft|$}}. The corrected total is {{dg1.total|$}}.
- The heat map puts the hurricane last although its {{dg1.hurLoss|$}} worst loss is the largest, and it ties cargo damage with ransomware at {{dg1.sCargo}}. Keep the heat map as a shared vocabulary and size the few large risks in money.
- Covenant headroom is {{dg1.headroom|$}}. A year with the hurricane and a serious road accident, {{dg1.worst|$}}, breaches it by {{dg1.worstOver|$}}.

### First appetite lines

| Risk | Stance | Measure | Amber | Red | Owner |
|---|---|---|---|---|---|
| Retained loss | Cautious | Credible worst retained loss from any single event | Above half the limit | Above {{dg1.appLimit|$}} | CFO |
| Driver safety | Minimal | Weekly driver-hours exceptions, now {{dg1.hosExc}} | Level set with the VP of Safety from the last year's data | A lower, firmer level the VP of Safety must act on that week | VP of Safety |
| Customer concentration | Cautious | Largest customer's share of revenue | Agreed with the head of sales | Agreed with the head of sales | Head of sales |
| New freight lanes | Open | Business case clears the hurdle rate | Case below the hurdle | Lane opened without a case | Head of operations |

- Each line names the risk, the stance, the measure and who acts when a level is crossed. The levels marked as agreed come from the owners' data in the first 60 days; inventing them now would give the board numbers no one can defend.
- The statement says it applies to residual risk, after current controls, and goes to the full board for approval.

### Stage 3

- Days 1 to 30: merge the duplicate row, correct the hurricane rate, move the four risks to first-line owners and write the rating definitions.
- Days 31 to 60: draft the appetite lines with the owners, setting the retained-loss line at {{dg1.appLimit|$}}, inside the {{dg1.headroom|$}} capacity, and agree the indicator levels.
- Take the business interruption cover. It costs {{dg1.biPrem|$}} a year, {{dg1.premOver|$}} more than the {{dg1.biEl|$}} of expected loss it removes, and brings the worst year down to {{dg1.worstCovAll|$}} off EBITDA, premium included. Ask the port hub manager for a continuity plan for a two-week closure.
- Days 61 to 90: take the statement and a one-page report, principal risks against appetite with trend and decisions needed, to the audit committee in March and the full board for approval.
- The role: the head of operations owns the largest risks, so ask the CEO for a solid line to the CEO, regular private time with the audit committee chair and a written charter covering access to the committee and how a risk call the CEO overrides reaches the board.

### Stage 4

- "The register's {{dg1.draftTotal|$}} of expected loss counts one cyber event twice and uses the wrong hurricane rate; the corrected figure is {{dg1.total|$}}, and the larger finding is that a hurricane at the port hub and a serious road accident in the same year would cost {{dg1.worst|$}} against {{dg1.headroom|$}} of covenant headroom. I propose taking an appetite statement to the board in March with a {{dg1.appLimit|$}} limit on retained loss from any single event, buying business interruption cover on the port hub for {{dg1.biPrem|$}} a year, and moving four risks from my team to the managers who run them. Before March I would like to agree with you my reporting line and my access to the audit committee chair."

## Grading notes

- A strong hand-back finds the duplicate cyber row and the wrong hurricane rate from the register itself, and gives the corrected total.
- It sees that the heat map and the expected loss both bury the hurricane, and tests the worst plausible year against the covenant headroom.
- It sets appetite inside capacity, says the levels are the board's judgment, and gives each line a measure, levels and an owner.
- It buys the cover for the tail and knows the premium exceeds the expected loss it removes.
- It moves business risks to first-line owners and fixes the role's reporting line and access.
- The CEO note gives the correction, the worst year, the proposal and the ask in three sentences.
