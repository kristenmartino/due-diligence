# A risk appetite statement for the board

Tidewater Freight (fictional) moves freight by truck between its depots and a port hub on the Gulf Coast. You are its Chief Risk Officer. The board asked for a risk appetite statement at its March meeting, and the strategy team has sent you a draft to finish. The CEO wants it in the board pack in two weeks. Figures, companies and people are invented.

## Packet

### The strategy team's draft

> Tidewater Freight risk appetite statement. To be approved by the audit committee.
>
> 1. Growth: we seek growth in new freight lanes.
> 2. Driver safety: minimal appetite. Limit: {{dg2.crashLimit|1}} preventable crashes per million miles. Last year: {{dg2.draftRate|1}}.
> 3. Retained loss: in a 1-in-20 year, retained losses will not exceed {{dg2.draftTol|$m}}, well within our capacity of {{dg2.draftCap|$m}}.
> 4. Compliance: zero tolerance for regulatory breaches.
> 5. Cyber: cautious. Critical systems restored within {{dg2.restoreTarget}} hours.
> 6. Customers: open to concentration up to {{dg2.custLimit|%0}} of revenue from any one customer.

### Driver safety data

| Quarter | Preventable crashes, Tidewater fleet | Tidewater fleet miles (millions) |
|---|---|---|
| First | {{dg2.c1}} | {{dg2.f1}} |
| Second | {{dg2.c2}} | {{dg2.f2}} |
| Third | {{dg2.c3}} | {{dg2.f3}} |
| Fourth | {{dg2.c4}} | {{dg2.f4}} |

Owner-operators under contract drove another {{dg2.ooMiles}} million miles for Tidewater last year. Their crashes are recorded by their own insurers and are not in this table. Fleet and owner-operator miles together came to {{dg2.allMiles}} million; the strategy team's {{dg2.draftRate|1}} in the draft is its own figure from those total miles.

### Customer data

| Quarter | Revenue | Largest customer's revenue |
|---|---|---|
| First | {{dg2.v1|$}} | {{dg2.b1|$}} |
| Second | {{dg2.v2|$}} | {{dg2.b2|$}} |
| Third | {{dg2.v3|$}} | {{dg2.b3|$}} |
| Fourth | {{dg2.v4|$}} | {{dg2.b4|$}} |

### Capacity and the loss model

- EBITDA last year: {{dg2.ebitda|$}}. Net debt: {{dg2.netDebt|$}}, treated as fixed for this test. Retained losses come straight off EBITDA, and so do insurance premiums.
- The bank loan was refinanced in June. The new covenant caps net debt at {{dg2.cov|x1}} EBITDA; the old loan allowed {{dg2.oldCov|x1}}.
- The risk team's loss model puts the 1-in-20 retained loss for next year at {{dg2.tail|$m}} with today's insurance, and at {{dg2.tailCov|$m}} if the company buys business interruption cover on the port hub for {{dg2.biPrem|$}} a year. Retained loss means losses the company pays itself; the premium is a cost of its own and sits outside that figure.

### Other facts

- Regulators cited Tidewater {{dg2.citations}} times last year for hours-of-service violations.
- In last quarter's recovery exercise, dispatch systems came back after {{dg2.restoreTest}} hours.
- The strategy team's note: "We set each limit where we are today, so the board sees no breaches on day one."

### Task

Hand back four stages.

1. Test the draft against what a usable appetite statement needs, line by line.
2. Check the numbers behind the limits and say where the company stands against each one.
3. Rewrite the statement for the board, with the decisions the board has to take.
4. Write the cover note to the board, three sentences or fewer.

Planted: a capacity figure built on the old covenant, and a crash rate divided by miles that include owner-operators whose crashes are not counted.

## Key

### Line by line

- {{dg2.noMeasure}} of {{dg2.lines}} lines have no measure: growth and compliance. Without a measure a line is empty; no one can tell whether the company is inside it.
- "Zero tolerance for regulatory breaches" claims full compliance, and Tidewater had {{dg2.citations}} hours-of-service citations last year. The line is breached before it is approved. A usable line names a measure, such as citations a year, with levels.
- The other {{dg2.noTrigger}} lines set a limit and no early-warning level. Each needs an amber level for discussion and a red level for action, and an owner who acts at each.
- No line says whether it applies to inherent or residual risk.
- The strategy team set each limit at today's level. A limit set where the company stands is a re-baseline: it makes current risk look acceptable without anyone deciding it is.
- The draft goes to the audit committee only. The appetite is the board's decision and needs the full board.

### The numbers

- Capacity: the covenant breaks when EBITDA falls below {{dg2.netDebt|$}} ÷ {{dg2.cov|x1}} = {{dg2.floor|$}}, so capacity is {{dg2.ebitda|$}} − {{dg2.floor|$}} = {{dg2.cap|$m}}. The draft used the old {{dg2.oldCov|x1}}: {{dg2.netDebt|$}} ÷ {{dg2.oldCov|x1}} = {{dg2.draftFloor|$}}, giving {{dg2.draftCap|$m}}.
- The draft's {{dg2.draftTol|$m}} looks like {{dg2.draftTolShare|%0}} of capacity. It is {{dg2.tolShare|%0}} of the real {{dg2.cap|$m}}. The model's {{dg2.tail|$m}} 1-in-20 loss sits inside the draft limit, and much closer to real capacity than the draft suggests.
- Crash rate: {{dg2.c1}} + {{dg2.c2}} + {{dg2.c3}} + {{dg2.c4}} = {{dg2.crashes}} crashes over {{dg2.fleetMiles}} million fleet miles is {{dg2.rate|2}} per million miles. The draft divided by {{dg2.allMiles}} million, adding the owner-operators' miles without their crashes, and got {{dg2.draftRate|2}}.
- By quarter: {{dg2.r1|2}}, {{dg2.r2|2}}, {{dg2.r3|2}} and {{dg2.r4|2}}. The second quarter was above the draft's own limit of {{dg2.crashLimit|1}}, and the year runs at {{dg2.rate|2}}, close to it. A "minimal" stance needs a limit that would make today's rate a concern; a limit just above it contradicts the stance.
- Customer concentration: the largest customer was {{dg2.q1|%0}}, {{dg2.q2|%0}}, {{dg2.q3|%0}} and {{dg2.q4|%0}} of revenue, {{dg2.bigShare|%0}} for the year. The company was outside the {{dg2.custLimit|%0}} limit in all {{dg2.qOutside}} quarters. An appetite the company always operates outside tells the board nothing.
- Cyber: the last exercise restored dispatch in {{dg2.restoreTest}} hours against the {{dg2.restoreTarget}}-hour line.

### Decisions for the board

- Retained loss: an appetite of {{dg2.appLimit|$m}} (half of capacity) and a tolerable level of {{dg2.tolLimit|$m}} ({{dg2.tolShare|%0}} of it) is one defensible pair; the board sets the levels. The model's {{dg2.tail|$m}} sits between them, so the line opens at amber. Buying the business interruption cover for {{dg2.biPrem|$}} a year cuts the 1-in-20 loss by {{dg2.tailCut|$m}}, to {{dg2.tailCov|$m}}, inside appetite. The premium sits outside retained loss, but the covenant test counts it: {{dg2.tailCov|$m}} + {{dg2.biPrem|$}} = {{dg2.tailAll|$}} off EBITDA in a 1-in-20 year, leaving {{dg2.capLeft|$}} of capacity.
- Customer concentration: the board either keeps {{dg2.custLimit|%0}} and approves a dated plan to get there, or raises the limit openly, with the reason recorded. Moving the limit to {{dg2.bigShare|%0}} without that debate is the re-baseline the draft already made.
- Driver safety: keep the stance minimal and set levels that make today's {{dg2.rate|2}} visible, for example amber at {{dg2.amber|1}} and red at {{dg2.crashLimit|1}}. The figures are judgments to agree with the VP of Safety.

## Model answer

### Stage 1

- Growth and compliance have no measure; rewrite both with one.
- "Zero tolerance" claims full compliance against {{dg2.citations}} citations last year. Replace it with citations a year and levels.
- The {{dg2.noTrigger}} lines with limits have no amber level, no owner, and no word on inherent or residual risk.
- Limits set at today's level are a re-baseline, and approval by the audit committee alone falls short: the full board approves the appetite.

### Stage 2

- Capacity is {{dg2.cap|$m}} under the June covenant of {{dg2.cov|x1}}. The draft's {{dg2.draftCap|$m}} came from the old loan. The {{dg2.draftTol|$m}} limit is {{dg2.tolShare|%0}} of real capacity.
- The crash rate is {{dg2.rate|2}} per million fleet miles. The draft's {{dg2.draftRate|2}} came from adding owner-operator miles without their crashes. The second quarter, at {{dg2.r2|2}}, broke the draft's own limit.
- The largest customer was above {{dg2.custLimit|%0}} in every quarter, {{dg2.bigShare|%0}} for the year.
- Dispatch took {{dg2.restoreTest}} hours to restore in the last exercise, against the {{dg2.restoreTarget}}-hour line.

### Revised statement

| Risk | Stance | Measure | Amber | Red | Owner | Today |
|---|---|---|---|---|---|---|
| Retained loss | Cautious | Modelled 1-in-20 retained loss | {{dg2.appLimit|$m}} | {{dg2.tolLimit|$m}} | CFO | {{dg2.tail|$m}}, amber |
| Driver safety | Minimal | Preventable crashes per million fleet miles, last four quarters, with each quarter shown | {{dg2.amber|1}} | {{dg2.crashLimit|1}} | VP of Safety | {{dg2.rate|2}}, amber; the second quarter alone was {{dg2.r2|2}}, red |
| Regulatory compliance | Minimal | Hours-of-service citations a year | Set with the VP of Safety | Set with the VP of Safety | VP of Safety | {{dg2.citations}} |
| Cyber | Cautious | Hours to restore dispatch in the quarterly exercise | Set with the Chief Information Officer | {{dg2.restoreTarget}} | Chief Information Officer | {{dg2.restoreTest}}, red |
| Customer concentration | Cautious | Largest customer's share of revenue, by quarter | Board decision | Board decision | Head of sales | {{dg2.bigShare|%0}} |
| New freight lanes | Open | Business case clears the hurdle rate | Case below the hurdle | Lane opened without a case | Head of operations | Measured from approval |

- The statement applies to residual risk, after current controls, and the full board approves it.
- A breach is reported to the next board meeting with the owner's action and date; a decision to stay outside a level is taken openly and recorded.

### Stage 3

- Present the revised statement with three lines outside a level on day one: retained loss at amber, driver safety at amber on the four-quarter rate of {{dg2.rate|2}} (one quarter, the second, was red at {{dg2.r2|2}}), and cyber at red. Customer concentration sits above today's {{dg2.custLimit|%0}} limit until the board decides. The statement shows the gaps the draft hid.
- Ask the board for three decisions: approve the retained-loss levels of {{dg2.appLimit|$m}} and {{dg2.tolLimit|$m}}, against capacity of {{dg2.cap|$m}}; approve the business interruption cover for {{dg2.biPrem|$}} a year, which brings the 1-in-20 loss to {{dg2.tailCov|$m}}; and choose between a dated plan to bring the largest customer to {{dg2.custLimit|%0}} and a higher limit with the reason recorded.
- Ask the Chief Information Officer for a plan to meet the {{dg2.restoreTarget}}-hour line, and the VP of Safety for actions on the second-quarter crash rate.

### Stage 4

- "The attached appetite statement replaces a draft that used the old loan covenant, which overstated our capacity to absorb losses as {{dg2.draftCap|$m}} when it is {{dg2.cap|$m}}, and that showed a crash rate of {{dg2.draftRate|2}} per million miles when our own fleet runs at {{dg2.rate|2}}. On day one, retained loss and driver safety sit at amber and cyber recovery at red, and our largest customer has been above the {{dg2.custLimit|%0}} limit all year, so we ask the board to approve the levels, the business interruption cover for the port hub at {{dg2.biPrem|$}} a year, and a decision on customer concentration. Each line has a named owner and comes back to you each quarter with its trend."

## Grading notes

- A strong hand-back recomputes capacity from the June covenant and the crash rate from fleet miles before it judges any limit.
- It names the lines with no measure, the zero-tolerance claim against the citations, the missing amber levels, the missing inherent or residual note and the committee-only approval.
- It sees that limits set at today's level and a concentration limit breached all year are re-baselines, and puts those choices to the board openly.
- Its statement gives each line a stance, a measure, two levels, an owner and today's position.
- The board note gives both corrections, the day-one position and the decisions asked for, in three sentences.
