# A privacy impact assessment for a new AI feature

Tidewater Freight (fictional) runs trucks, ports and depots in the EU and the United States; its EU main establishment is in Ireland. Operations wants to launch Coach, an AI feature that scores each driver's safety every week and drafts coaching notes, and later uses the scores to assign long-haul lanes. You lead privacy, and the impact assessment is due before the launch review. This packet is study material and not legal advice. Figures, companies and people are invented.

## Packet

### What Coach does

- Phase 1, planned for next quarter: Coach reads each driver's telematics (speed, harsh braking, location every minute on shift), in-cab camera clips that start on a harsh event, and dispatcher notes. A model from Northlight Vision (fictional) scores each driver from 0 to 100 every week and drafts a coaching note. The driver and the fleet manager see both.
- Phase 2, on the roadmap for the quarter after: a driver who scores below {{dg4.cutoff}} two weeks in a row comes off long-haul lane assignments, which pay more, until the score recovers. The roadmap says dispatchers "will no longer need to review these changes".

### Drivers and data

| Measure | Amount |
|---|---|
| Drivers in Ireland, the Netherlands and Germany | {{dg4.euDrivers}} |
| Drivers in the United States | {{dg4.usDrivers}} |
| Camera clips per driver per week, average | {{dg4.clipsPerWk}} |
| Clip retention at Tidewater, proposed | {{dg4.retainDays}} days |
| Clip retention at Northlight under the draft contract | {{dg4.vendorDays}} days |

- Clips show the driver's face and cab, and sometimes a passenger or a worker at a loading dock.
- Tidewater collected telematics under its driver handbook "for vehicle safety and maintenance".

### Northlight's draft contract and claims

- Northlight processes all data in its U.S. region.
- Northlight keeps inputs for {{dg4.vendorDays}} days and may use them to improve its models. A "no training" option costs {{dg4.noTrainPer|$}} per driver per year and sets input retention to zero.
- A face-blurring option for anyone other than the driver costs {{dg4.blurPer|$}} per driver per year.
- Northlight's sales deck says its model is anonymous, "so the GDPR does not apply to it".

### The product team's screening note

> Coach only coaches; it decides nothing, so a full impact assessment is unnecessary. The data held is small: about {{dg4.weekClips}} clips at any one time. Main risks: a security breach at Northlight, a Northlight outage, and model accuracy.

### Operations' business case

| Line | Per year |
|---|---|
| Northlight license, {{dg4.licPer|$}} per driver | {{dg4.license|$}} |
| Fleet manager time saved: {{dg4.fleetMgrs}} managers × {{dg4.fmHours}} hours a week × {{dg4.weeksYr}} weeks × {{dg4.fmRate|$}} an hour | {{dg4.fmSave|$}} |
| Dispatcher time saved by automatic lane changes (phase 2) | {{dg4.dispSave|$}} |
| Net saving each year | {{dg4.claimNet|$}} |

- One-time integration: {{dg4.build|$}}. First-year net: {{dg4.claimYr1|$}}.
- A dispatch lead estimates that in phase 2 about {{dg4.flagPct|%0}} of drivers would fall below the cutoff in a given week, and that a fair review of one case takes {{dg4.reviewMin}} minutes of a senior dispatcher's time at {{dg4.reviewRate|$}} an hour, over the same {{dg4.weeksYr}} working weeks a year.

### Task

Hand back four stages.

1. Screen Coach for an impact assessment, map where personal data sits, and correct the screening note's figures.
2. Assess the risks to drivers and the measure for each, including the lawful basis for reusing telematics and what phase 2 needs.
3. Correct the business case and recommend what launches, on what conditions, and what Northlight must change.
4. Write the note to the CEO, three sentences or fewer.

Planted: a clip count that treats one week's clips as the amount held, and a phase 2 saving that leaves out the cost of the human review phase 2 needs.

## Key

### Screening

- The European criteria the ICO reproduces number {{dg4.crit}}. Coach meets at least {{dg4.critFirm}}: evaluation or scoring (weekly scores); automated decisions with legal or similar effects (phase 2 takes drivers off better-paid lanes); systematic monitoring (location every minute, cameras); large scale ({{dg4.drivers}} drivers); matching or combining datasets (telematics, clips, dispatcher notes); innovative technology (a vendor AI model).
- Two more are arguable, for {{dg4.critMax}} in all: highly personal data (video of a person at work in the cab) and vulnerable data subjects (employees, given their employer's power over them). Two criteria together usually point to a DPIA.
- Article 35 names systematic and extensive evaluation by automated processing, including profiling, that leads to decisions with legal or similarly significant effects. Phase 2 is that case. The ICO adds that AI use is likely to be high risk in the vast majority of cases.
- "Only coaches" describes phase 1. The assessment covers all the planned processing, phase 2 included, and the data protection officer's advice is sought.

### Data map

- Inputs: telematics, clips and dispatcher notes, at Tidewater and at Northlight.
- Training: Northlight's base model, and Tidewater's clips too while the improve-models term stands.
- The model: Northlight's anonymity claim is a claim to test against the EDPB's standard; ask for its design records and its testing against extraction attacks.
- Outputs: weekly scores, coaching notes and, in phase 2, lane flags. Scores are personal data about each driver.
- Transfer: EU drivers' data goes to Northlight's U.S. region. Unless an adequacy decision covers Northlight, the transfer needs appropriate safeguards such as standard data protection clauses.
- Clips held: {{dg4.weekClips}} a week × {{dg4.retainDays}} days ÷ 7 = about {{dg4.heldTF|0}} at Tidewater, and as many again at Northlight, about {{dg4.heldBoth|0}} in all. The note's {{dg4.weekClips}} is one week's clips. With Tidewater's retention cut to {{dg4.newDays}} days and Northlight's to zero, Tidewater holds about {{dg4.heldNew}}.

### Risk register

Likelihood (L) and impact on drivers (I) each run 1 to 5; the score is L × I, and {{dg4.high}} or more is high.

| Risk to drivers | Inherent L × I | Measure | Residual L × I |
|---|---|---|---|
| Phase 2 takes drivers off lanes on the model's score alone | {{dg4.aL}} × {{dg4.aI}} = {{dg4.aS}} | A senior dispatcher reviews each flag and decides; the driver sees the reasons, can give a view and can contest | {{dg4.aRL}} × {{dg4.aRI}} = {{dg4.aRS}} |
| Scores and clips drift into discipline or pay | {{dg4.bL}} × {{dg4.bI}} = {{dg4.bS}} | Purpose stated in the record of processing and the driver notice; access limited to the driver, the fleet manager and the safety team; any new use reopens the assessment | {{dg4.bRL}} × {{dg4.bRI}} = {{dg4.bRS}} |
| Northlight trains its models on drivers' clips | {{dg4.cL}} × {{dg4.cI}} = {{dg4.cS}} | The no-training option and zero input retention, written into the contract | {{dg4.cRL}} × {{dg4.cRI}} = {{dg4.cRS}} |
| Faces of drivers and bystanders kept in two places | {{dg4.dL}} × {{dg4.dI}} = {{dg4.dS}} | Blur everyone but the driver; keep clips {{dg4.newDays}} days | {{dg4.dRL}} × {{dg4.dRI}} = {{dg4.dRS}} |
| Score errors fall harder on some routes or shifts | {{dg4.eL}} × {{dg4.eI}} = {{dg4.eS}} | Test error rates by route type and shift before launch; the driver can contest a score; the fleet manager reviews before acting | {{dg4.eRL}} × {{dg4.eRI}} = {{dg4.eRS}} |

- {{dg4.highIn}} risks are high before measures and {{dg4.highRes}} after. The screening note's three risks are security and service risks to Tidewater; the assessment asks about risks to drivers.
- Without human review, phase 2 keeps its inherent score of {{dg4.aS}}. High residual risk that cannot be reduced means consulting the supervisory authority before processing starts.
- Reopen the assessment on a new data source, a retrained model, a new user group, a change in how much a person reviews the output, or a move from suggesting to deciding.

### Lawful basis

- Telematics was collected for vehicle safety and maintenance. Scoring drivers is a further purpose, so Article 6(4) weighs the link between the purposes (close: both concern safety), the context and the relationship (employer and employee), the nature of the data (location every minute, video), the consequences (coaching in phase 1; lanes and pay in phase 2) and the safeguards (blurring, short retention, access limits).
- Consent is a weak basis here: it must be freely given, and a driver may not feel free to refuse an employer.
- Legitimate interests runs the three steps: road safety is a legitimate interest; necessity asks whether coaching could work on harsh events alone, without continuous location; in the balance, drivers' expectations, set by the handbook, cover safety and maintenance, and lane and pay decisions sit outside them. Phase 1 can pass with the measures; phase 2 needs its own assessment.
- Each purpose and its basis go into the register of AI uses before processing starts, and the driver notice is updated.

### Business case

- Phase 2 needs human review: {{dg4.drivers}} × {{dg4.flagPct|%0}} = {{dg4.flagged}} flags a week × {{dg4.reviewMin}} minutes = {{dg4.reviewHrsWk}} hours a week; × {{dg4.weeksYr}} weeks = {{dg4.reviewHrs}} hours × {{dg4.reviewRate|$}} = {{dg4.reviewCost|$}} a year.
- The {{dg4.dispSave|$}} dispatcher saving less {{dg4.reviewCost|$}} of review is a loss of {{dg4.p2Loss|$}} a year. Counting review, the claimed {{dg4.claimNet|$}} falls to {{dg4.claimFixed|$}}.
- Measures: blurring {{dg4.blurPer|$}} × {{dg4.drivers}} = {{dg4.blur|$}}; no training {{dg4.noTrainPer|$}} × {{dg4.drivers}} = {{dg4.noTrain|$}}; {{dg4.measures|$}} in all.
- Phase 1 with the measures: {{dg4.fmSave|$}} − {{dg4.license|$}} − {{dg4.measures|$}} = {{dg4.net1|$}} a year, and {{dg4.net1Yr1|$}} in the first year after the {{dg4.build|$}} integration. Both phases with review and measures: {{dg4.both|$}} a year, less than phase 1 alone.
- The fleet manager saving is Operations' estimate; the first quarter should measure it.

## Model answer

### Stage 1

- Coach needs a full DPIA. It meets at least {{dg4.critFirm}} of the {{dg4.crit}} criteria, and phase 2 is the Article 35 case of automated evaluation leading to decisions with similarly significant effects. The assessment covers both phases, and I will seek the data protection officer's advice.
- Personal data sits in four places: the inputs (telematics, clips, dispatcher notes), Northlight's training data while its improve-models term stands, the model, and the outputs (scores, coaching notes, lane flags). Each needs a retention rule, an access rule and a route for drivers' rights.
- EU drivers' data goes to Northlight's U.S. region; the contract needs transfer safeguards unless an adequacy decision covers Northlight.
- Northlight's anonymity claim is to be tested: we will ask for its design records and extraction testing.
- The note's {{dg4.weekClips}} clips is one week's worth. At {{dg4.retainDays}} days we would hold about {{dg4.heldTF|0}}, and Northlight as many again, about {{dg4.heldBoth|0}} in all.

### Stage 2

- Five risks to drivers, {{dg4.highIn}} of them high before measures: solely automated lane removal ({{dg4.aS}}), drift into discipline or pay ({{dg4.bS}}), Northlight training on clips ({{dg4.cS}}), uneven score errors ({{dg4.eS}}), and faces kept in two places ({{dg4.dS}}). With the measures in the register, none stays high.
- Lawful basis: legitimate interests for phase 1, after the Article 6(4) test of reusing safety telematics; consent from employees is a weak basis. Coaching should use harsh events and drop continuous location where it adds nothing.
- Phase 2 as designed is a decision based solely on automated processing with similarly significant effects. It needs a senior dispatcher who reviews each flag and decides, reasons the driver can see, and a way to give a view and contest. Without that, the risk stays at {{dg4.aS}} and we would have to consult the supervisory authority before processing.
- The release process reopens the assessment on a new data source, a retrained model, a new user group, a change in human review, or a move from suggesting to deciding.

### Stage 3

- Phase 2's saving leaves out review: {{dg4.flagged}} flags a week, {{dg4.reviewHrs}} hours a year, {{dg4.reviewCost|$}}. Phase 2 then loses {{dg4.p2Loss|$}} a year, and the claimed {{dg4.claimNet|$}} becomes {{dg4.claimFixed|$}}.
- Recommendation: launch phase 1 with the measures, {{dg4.measures|$}} a year, for a net of {{dg4.net1|$}} a year. Hold phase 2 until it is redesigned with human decisions and reassessed.
- Conditions for phase 1: Northlight's no-training option and zero input retention; blurring of everyone but the driver; clips kept {{dg4.newDays}} days; transfer safeguards and Article 28 terms with audit rights and a sub-processor list; error rates tested by route and shift before launch; an updated driver notice; access limited to the driver, the fleet manager and the safety team.
- Privacy holds a vote at the launch review, and the first quarter measures the fleet manager time saved.

### Stage 4

- "Coach can launch next quarter as a coaching tool for drivers and fleet managers, with Northlight barred from training on our clips, bystanders blurred and clips kept {{dg4.newDays}} days, for a net saving of about {{dg4.net1|$}} a year. I am holding the automatic lane removal: it is a solely automated decision about drivers' pay, and once we add the human review it needs it loses {{dg4.p2Loss|$}} a year, so the claimed {{dg4.claimNet|$}} saving was overstated. I will bring the first quarter's results and any redesign of lane assignment back to you before it goes further."

## Grading notes

- A strong hand-back runs the screening against the criteria and Article 35, and assesses phase 2 now, before it is built.
- It corrects the clip count to the amount held over the retention period, in both places.
- It scores risks to drivers, treats the solely automated lane decision as the top risk, and names human review, reasons and a way to contest.
- It tests the reuse of telematics under Article 6(4) and picks a lawful basis with reasons.
- It adds the missing review cost, shows phase 2 loses money, and recommends phase 1 with conditions on Northlight.
- The CEO note gives the decision, the reason and the corrected figure in three sentences.
