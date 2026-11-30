# A breach notification decision memo

Tidewater Freight (fictional) employs drivers in Ireland, the Netherlands, Germany and several U.S. states; its EU main establishment is in Ireland. Kestrel HR Cloud (fictional) runs Tidewater's driver HR system as its processor. An attacker has copied driver records from that system, and the notice decisions are yours and the General Counsel's. This packet is study material and not legal advice. It uses the GDPR and the Florida and Texas rules as the Responding to requests and incidents deck states them; in a real incident, outside counsel confirms the current law. Figures, companies and people are invented.

## Packet

### Timeline

Hours count from Kestrel's first alert on Monday morning.

| Hour | When | Event |
|---|---|---|
| {{dg5.h0}} | Monday morning | Kestrel's monitoring flags an administrator login copying driver files overnight. Kestrel's security team confirms the intrusion within the hour. |
| {{dg5.hRevoke}} | Tuesday afternoon | Kestrel disables the stolen login. |
| {{dg5.hNotice}} | Wednesday afternoon | Kestrel emails Tidewater's security team: an attacker used a stolen administrator login to copy driver records. |
| {{dg5.hConfirm}} | Thursday late morning | Tidewater's CISO confirms from Kestrel's logs which tables left the system. |
| {{dg5.hNow}} | Friday early afternoon | Now. The incident lead's draft memo reaches you. |
| {{dg5.hForensics}} | Next Monday evening | Expected: the outside forensics firm's scope report. |

Kestrel's contract requires it to tell Tidewater within {{dg5.contractHours}} hours of becoming aware of a breach.

### What was taken

| Where the driver lives | Drivers |
|---|---|
| Ireland | {{dg5.ie}} |
| Netherlands | {{dg5.nl}} |
| Germany | {{dg5.de}} |
| Florida | {{dg5.fl}} |
| Texas | {{dg5.tx}} |
| Other U.S. states | {{dg5.other}} |

- Every record holds the driver's name, home address, date of birth, driver's license number and bank account details for payroll.
- {{dg5.med}} of these records also hold a scan of the driver's medical certificate: {{dg5.medEu}} EU drivers and {{dg5.medUs}} U.S. drivers.
- Bank fields were encrypted at rest. The keys sat in a vault that the stolen administrator login could read.
- Notice letters cost {{dg5.noticePer|$}} per person; a year of credit monitoring costs {{dg5.monitorPer|$}} per person.

### The incident lead's draft memo

> Awareness: Thursday late morning, hour {{dg5.hConfirm}}, when our CISO confirmed the data loss. The {{dg5.authHours}}-hour clock runs to hour {{dg5.hMemoDeadline}}, Sunday late morning, so we have {{dg5.memoLeft}} hours.
>
> Supervisory authority: file one complete notice at hour {{dg5.hMemoDeadline}}, after we know more.
>
> People affected: {{dg5.eu}} EU drivers, {{dg5.us}} U.S. drivers and {{dg5.med}} drivers with medical certificates, {{dg5.memoTotal}} in all.
>
> Individuals: the bank data was encrypted, so Article 34's encryption exemption applies and EU drivers need no individual notice. U.S. letters go out after the forensics report.
>
> Budget: letters and credit monitoring for everyone affected, {{dg5.memoCost|$}}.

### Task

Hand back four stages.

1. Set the clocks: when Tidewater became aware, the GDPR deadline and which authority receives the notice, and the Florida and Texas clocks.
2. Size who is affected and how badly, and decide which individuals get a notice.
3. Write the decision memo you and the General Counsel will sign: the notices, their timing and content, the cost, the processor and the record.
4. Write the note to the CEO and the chair of the board's audit committee, three sentences or fewer.

Planted: a {{dg5.authHours}}-hour clock started at the CISO's confirmation, though the processor's notice had already made Tidewater aware, and an affected count that adds the medical-certificate drivers a second time.

## Key

### Clocks

- The EDPB's guidelines say a controller is generally aware once its processor informs it. Tidewater became aware at hour {{dg5.hNotice}}, Kestrel's notice. The deadline is hour {{dg5.hNotice}} + {{dg5.authHours}} = {{dg5.hDeadline}}, Saturday afternoon. At hour {{dg5.hNow}}, {{dg5.left}} hours remain, against the memo's {{dg5.memoLeft}}. Filing at the memo's hour {{dg5.hMemoDeadline}} would be {{dg5.memoGap}} hours late and would need reasons for the delay; waiting for the forensics report at hour {{dg5.hForensics}} would be {{dg5.forensicsLate}} hours late.
- Article 33 lets information come in phases. File by hour {{dg5.hDeadline}} with what is known: the nature of the breach, the approximate numbers of people and records, a contact point, the likely consequences and the measures taken. Update after the forensics report.
- The EU main establishment is in Ireland, so the Irish supervisory authority leads for this cross-border breach and is the single point of contact.
- Kestrel confirmed the intrusion at hour {{dg5.h0}} and told Tidewater at hour {{dg5.hNotice}}: {{dg5.procLate}} hours past the {{dg5.contractHours}} its contract allows.
- Florida: individual notice no later than {{dg5.flDays}} days after the breach is determined or there is reason to believe it occurred; the Department of Legal Affairs within {{dg5.flDays}} days, since {{dg5.fl}} Floridians is {{dg5.flDept}} or more; the nationwide consumer reporting agencies, since more than {{dg5.flCra}} people are notified at once. {{dg5.flExt}} more days for individual notice need written good cause within the {{dg5.flDays}}. Count from Wednesday, when Kestrel's notice gave reason to believe, unless outside counsel confirms a later start.
- Texas: the attorney general by the {{dg5.txAgDays}}th day after the determination, through the online form, since {{dg5.tx}} Texans is {{dg5.txAg}} or more; individuals by the {{dg5.txDays}}th day.
- The {{dg5.other}} drivers in other states: outside counsel confirms each state's clock, and the incident register lists every clock with its decision and reasons.

### Affected

- EU: {{dg5.ie}} + {{dg5.nl}} + {{dg5.de}} = {{dg5.eu}}. U.S.: {{dg5.fl}} + {{dg5.tx}} + {{dg5.other}} = {{dg5.us}}. Total {{dg5.total}} drivers.
- The {{dg5.med}} medical-certificate drivers are among the {{dg5.total}}. The memo's {{dg5.memoTotal}} counts them twice, and its budget of {{dg5.memoCost|$}} is {{dg5.memoOver|$}} too high.
- High risk: bank details with license numbers and dates of birth open the door to fraud and identity theft, and the medical certificates are health data, a special category, for {{dg5.med}} drivers.
- The encryption exemption fails: Article 34(3) needs the data to be unintelligible to anyone unauthorized, and the stolen login could read the keys. Encryption protects nothing against a login that holds the keys.
- So every affected driver gets an individual notice without undue delay: the EU drivers under Article 34, the Florida and Texas drivers inside their state clocks, and the rest as counsel confirms.
- Cost: letters {{dg5.total}} × {{dg5.noticePer|$}} = {{dg5.notice|$}}; credit monitoring {{dg5.total}} × {{dg5.monitorPer|$}} = {{dg5.monitor|$}}; {{dg5.cost|$}} in all.

## Model answer

### Stage 1

- Tidewater became aware at hour {{dg5.hNotice}}, when Kestrel told us. The GDPR deadline is hour {{dg5.hDeadline}}, Saturday afternoon: {{dg5.left}} hours from now, against the memo's {{dg5.memoLeft}}. The memo's plan would file {{dg5.memoGap}} hours late.
- We notify the Irish supervisory authority as lead authority by hour {{dg5.hDeadline}}, with what we know, and update in phases.
- Florida: individuals and the Department of Legal Affairs within {{dg5.flDays}} days, counted from Wednesday, and the consumer reporting agencies. Texas: the attorney general within {{dg5.txAgDays}} days and individuals within {{dg5.txDays}}. Outside counsel confirms the other states.
- Kestrel told us {{dg5.procLate}} hours after its contract allows; we record that and pursue it after the notices.

### Stage 2

- {{dg5.total}} drivers: {{dg5.eu}} in the EU, {{dg5.fl}} in Florida, {{dg5.tx}} in Texas and {{dg5.other}} in other states. The {{dg5.med}} with medical certificates are already in that count; the memo's {{dg5.memoTotal}} counts them twice.
- Florida passes {{dg5.flDept}} and {{dg5.flCra}}; Texas passes {{dg5.txAg}}.
- The risk is high: bank details, license numbers and dates of birth together, plus health data for {{dg5.med}} drivers.
- The encryption exemption does not hold, because the stolen login could read the keys. Every affected driver gets a notice.

### Stage 3

- Decision 1: notify the Irish supervisory authority by hour {{dg5.hDeadline}}, in phases, and update when the forensics report arrives at hour {{dg5.hForensics}}.
- Decision 2: notify all {{dg5.total}} drivers early next week in plain language: what happened, which data, what we are doing, the steps they can take with their bank and license, the credit monitoring offer and a contact point. One letter set goes to everyone, inside every clock.
- Decision 3: notify the Florida Department of Legal Affairs, the Texas attorney general through its online form and the nationwide consumer reporting agencies; outside counsel handles the other states.
- Decision 4: budget {{dg5.cost|$}}: letters {{dg5.notice|$}} and credit monitoring {{dg5.monitor|$}}.
- Owners: the Chief Privacy Officer and the General Counsel decide every notice; the CISO owns containment and the technical facts; communications drafts the letters with privacy; HR briefs drivers' managers.
- Kestrel: invoke the contract, require its logs and a written incident report, and review its terms and our oversight after the incident.
- Record: the incident register holds every clock, decision and reason, including why the authority notice is phased.

### Stage 4

- "An attacker copied records of {{dg5.total}} drivers from Kestrel, our HR system vendor, including bank details and {{dg5.med}} medical certificates, and our encryption does not protect them because the keys were exposed. We will notify the Irish supervisory authority by Saturday afternoon, inside {{dg5.authHours}} hours of Kestrel's notice, then every affected driver early next week with credit monitoring, at about {{dg5.cost|$}}, and the Florida and Texas regulators inside their clocks. Kestrel told us {{dg5.procLate}} hours later than its contract allows; I will bring the forensics findings and our response to Kestrel to the audit committee within two weeks."

## Grading notes

- A strong hand-back starts the GDPR clock at the processor's notice, finds the {{dg5.memoGap}}-hour error, and files a phased notice in time with the Irish lead authority.
- It removes the double count and checks the Florida and Texas thresholds against the correct figures.
- It rejects the encryption exemption because the keys were exposed, and notifies every affected driver.
- The memo names who decides, what each notice says, the cost, the processor follow-up and the record.
- The note gives what happened, the timing, the cost and the next step in three sentences.
