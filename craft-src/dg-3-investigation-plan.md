# An investigation plan after a hotline report

Tidewater Freight (fictional) moves freight by truck and through ports in the United States and Europe, and wins some port contracts abroad through sales agents paid on commission. You are its Chief Compliance Officer, reporting to the General Counsel, with direct access to the audit committee. {{dg3.today}} days ago an anonymous report came in through the hotline's web form. Your triage lead has drafted an investigation plan and finance has run a quick analysis. The General Counsel wants your plan before a call with the audit committee chair. Figures, companies and people are invented. This packet is study material; it is not legal advice.

## Packet

### The hotline report

> I work in the Rotterdam office. Our agent for the port contracts abroad, Marlow Maritime Services, is paid far more than its contract says, and its invoices carry "port expediting services" with no detail. People here say the agent "takes care of" the port officials so our freight clears first. The regional VP of Sales approves every payment to the agent himself. Please do not tell my manager I wrote this.

### Intake facts

| Fact | Detail |
|---|---|
| Report received | Day 0, through the hotline web form, anonymous, with a follow-up mailbox the reporter can check |
| Today | Day {{dg3.today}} |
| Reporter's office | Rotterdam, so the EU Whistleblowing Directive, as the Netherlands transposed it, applies; local counsel confirms the details |
| Acknowledgment to the reporter | Not sent yet |
| The agent's country | Rated high risk for bribery in Tidewater's compliance risk assessment |
| Who approves payments to the agent | The regional VP of Sales, alone |
| Agent invoices approved and waiting for payment | {{dg3.pending|$}} |
| People who handled the agent relationship or its payments | {{dg3.custodians}}, including the regional VP of Sales |

### Finance's quick analysis

> Paid to Marlow Maritime Services over the last four quarters: {{dg3.paid|$}} on {{dg3.finRev|$}} of revenue from the port contracts, a rate of {{dg3.finRate|%1}}, inside the {{dg3.cap|%0}} cap in our agent policy. Nothing unusual.

The figures behind it:

| Last four quarters | Amount |
|---|---|
| Total paid to the agent, all invoice lines | {{dg3.paid|$}} |
| Revenue from port contracts the agent sourced | {{dg3.src|$}} |
| Revenue from the Halvorsen Shipping renewal in the same port, won by Tidewater's own sales team | {{dg3.renewal|$}} |
| Commission rate in the agent's contract, on revenue the agent sources | {{dg3.contractRate|%0}} |
| Cap on agent commissions in Tidewater's policy | {{dg3.cap|%0}} |
| Of that total, lines billed as "port expediting services", with no description | {{dg3.expedite|$}}, on {{dg3.expInv}} of the agent's {{dg3.invoices}} invoices |
| Of that total, lines billed as commission | {{dg3.commLines|$}}, on all {{dg3.invoices}} invoices |
| Bank account the payments go to | In a third country, outside both the agent's home country and the port's |

### Draft investigation plan from your triage lead

> 1. Open the investigation on day {{dg3.openDay}}, after the triage group meets.
> 2. The regional compliance manager investigates, helped by the regional VP of Sales, who knows the agent best.
> 3. Self-disclosure: the DOJ policy lets a company that reports within {{dg3.vsdDays}} days of an internal whistleblower report still qualify. Counting from the opening on day {{dg3.openDay}}, we have until day {{dg3.draftEnd}}.
> 4. Budget: not set.

### Outside counsel's estimate for phase 1

| Phase 1 work | Estimate |
|---|---|
| Outside counsel: preservation, data collection and {{dg3.interviews}} interviews, including local Dutch counsel's advice on the Directive | {{dg3.counsel|$}} |
| Forensic accountants: tracing payments to the agent and its bank account | {{dg3.forensic|$}} |

### Task

Hand back four stages.

1. Triage the report: what happens in the next two days, who investigates and why, and what is preserved and held.
2. Correct finance's analysis, say what the figures show and what they leave open, and set the scope and budget for phase 1.
3. Set the timeline: the self-disclosure clock, the reporter's acknowledgment and feedback, and protection from retaliation.
4. Write the note to the audit committee chair, three sentences or fewer.

Planted: a commission rate that divides by revenue the agent did not source, and a self-disclosure clock counted from the day the investigation opens.

## Key

### Intake

- Acknowledgment: the Directive asks for one within {{dg3.ackDays}} days of receipt. Day {{dg3.ackDays}} is {{dg3.ackLeft}} days away, so it goes out now through the follow-up mailbox, naming the impartial person or team who will follow up.
- Severity: possible bribery of officials through an agent, with a senior executive approving every payment. That is high severity, and it calls for counsel to direct the work, usually outside counsel reporting to the audit committee, so the investigators are independent of the people involved. The regional VP of Sales is in scope; the draft plan's second step puts him on the team.
- Preservation: a written legal hold to the {{dg3.custodians}} custodians and the data stewards for email, chat, the finance system and the agent's file, with auto-delete suspended for them.
- Payments: hold the {{dg3.pending|$}} of approved invoices while counsel reviews, without paying any part of a possible bribe through them, and move approval of payments to this agent away from the regional VP of Sales for the duration.
- The reporter's identity stays with the people handling the report. The reporter's manager is not told.

### Commission figures

- Correct rate: {{dg3.paid|$}} ÷ {{dg3.src|$}} = {{dg3.rate|%1}}. Finance divided by {{dg3.src|$}} + {{dg3.renewal|$}} = {{dg3.finRev|$}}, which gives {{dg3.finRate|%1}}. The Halvorsen renewal was won by Tidewater's own team, and the agent's contract pays only on revenue the agent sources.
- {{dg3.rate|%1}} is above the contract's {{dg3.contractRate|%0}} and the policy's {{dg3.cap|%0}} cap.
- At the contract rate the agent would have earned {{dg3.contractRate|%0}} × {{dg3.src|$}} = {{dg3.contractDue|$}}. Paid above that: {{dg3.paid|$}} − {{dg3.contractDue|$}} = {{dg3.excess|$}}. Paid above the policy cap ({{dg3.capDue|$}}): {{dg3.overCap|$}}.
- The expediting lines are inside the {{dg3.paid|$}}, so the total is not {{dg3.paid|$}} + {{dg3.expedite|$}}. The commission lines, {{dg3.paid|$}} − {{dg3.expedite|$}} = {{dg3.commLines|$}}, equal the contract's {{dg3.contractDue|$}} exactly: everything paid above the contract, {{dg3.excess|$}}, came as undescribed expediting on {{dg3.expInv}} of {{dg3.invoices}} invoices. That pattern is worth tracing; it does not show where the money went.
- Red flags the FCPA Resource Guide names are all present: total pay well above the contracted commission, vaguely described services and payment to an account outside the agent's country.

### Phase 1 scope and budget

- Scope, in writing: payments to the agent over the last four quarters, its invoices, contract and due diligence file, the third-country bank account, the regional VP of Sales's approvals, and the custodians' communications about the agent.
- Widen in writing if the facts call for it, for example to other agents whose payments the same VP approves.
- {{dg3.interviews}} interviews, one for each custodian on hold, starting with the people who process the invoices and ending with the regional VP of Sales.
- Budget: {{dg3.counsel|$}} + {{dg3.forensic|$}} = {{dg3.budget|$}}, local Dutch counsel included in outside counsel's figure, with a reserve the General Counsel holds, since one investigation can outrun its first estimate.
- Privilege: counsel directs the work, decided at the start, so findings can be kept privileged; the Chief Compliance Officer stays involved.

### Disclosure clock

- The DOJ policy's {{dg3.vsdDays}} days run from the internal report, day 0, so the window closes on day {{dg3.trueEnd}}: {{dg3.trueLeft}} days from today. The draft starts the count on day {{dg3.openDay}} and shows {{dg3.draftLeft}} days left, {{dg3.overstate}} too many.
- Phase 1 findings to the General Counsel by day {{dg3.findDay}} leave {{dg3.decideGap}} days for the board and counsel to decide. The decision is theirs; the compliance leader's job is to keep the choice open.
- Feedback to the reporter within three months of the acknowledgment: that the matter is being looked into, and what can be shared within privacy and privilege limits.
- Retaliation watch: Directive protection applies, and a detriment after a report is presumed retaliatory unless the employer proves justified grounds. Check later reviews, pay and assignments in the Rotterdam office, and keep checking the follow-up mailbox.

## Model answer

### Stage 1

- Today: send the acknowledgment through the follow-up mailbox ({{dg3.ackLeft}} days remain of the {{dg3.ackDays}}), log the report centrally and rate it high severity.
- Ask the General Counsel to engage outside counsel, reporting to the audit committee, to direct the investigation. The regional VP of Sales approves every payment and is in scope, so he has no role in it.
- Issue a written legal hold to the {{dg3.custodians}} custodians and the data stewards, and suspend auto-delete for them.
- Hold the {{dg3.pending|$}} of approved invoices pending review, and route approval of any payment to the agent to the regional finance director and me for the duration.
- Keep the reporter's identity with the triage group and counsel, and do not tell the Rotterdam office manager.

### Stage 2

- Finance's {{dg3.finRate|%1}} divides by revenue that includes the Halvorsen renewal, which the agent did not source. On the agent's own revenue the rate is {{dg3.rate|%1}}, above both the {{dg3.contractRate|%0}} contract rate and the {{dg3.cap|%0}} policy cap.
- The agent was paid {{dg3.excess|$}} above its contract. The commission lines match the contract rate exactly; the whole {{dg3.excess|$}} came as undescribed expediting on {{dg3.expInv}} of {{dg3.invoices}} invoices, paid to a third-country account.
- These are red flags that justify a full investigation. They do not show that anyone was bribed; tracing the payments will.
- Phase 1 scope in writing: the last four quarters of payments, invoices, the contract and due diligence file, the bank account, the VP's approvals and the custodians' communications, widened in writing if needed.
- Budget {{dg3.budget|$}} ({{dg3.counsel|$}} outside counsel, {{dg3.forensic|$}} forensic accountants), with a reserve held by the General Counsel.

### Stage 3

- The {{dg3.vsdDays}}-day window runs from the report on day 0 and closes on day {{dg3.trueEnd}}, {{dg3.trueLeft}} days from today. The draft plan's day {{dg3.draftEnd}} gives {{dg3.overstate}} days that do not exist.
- Phase 1 findings go to the General Counsel by day {{dg3.findDay}}, leaving {{dg3.decideGap}} days for the board and counsel to decide on self-disclosure.
- Feedback to the reporter within three months of the acknowledgment, through the mailbox.
- Watch for retaliation in the Rotterdam office: reviews, pay and assignments, with local counsel on the Dutch rules.
- After phase 1: a root cause, including how a single approver went unchecked, with owners and dates for each fix.

### Stage 4

- "A hotline report alleges that our port agent, Marlow Maritime Services, pays officials abroad; the agent was paid {{dg3.rate|%1}} of the revenue it sourced against a {{dg3.contractRate|%0}} contract rate, {{dg3.excess|$}} above contract, all of it billed as undescribed expediting. Outside counsel reporting to your committee is running phase 1 on a {{dg3.budget|$}} budget, with documents preserved and payments to the agent held. Findings reach the General Counsel by day {{dg3.findDay}}, which leaves {{dg3.decideGap}} days inside the {{dg3.vsdDays}}-day self-disclosure window for the board to decide, and I would like a private session at the next meeting."

## Grading notes

- A strong hand-back acknowledges the reporter inside the {{dg3.ackDays}} days and takes the investigation out of the regional VP of Sales's reach before it does anything else.
- It finds the renewal in finance's denominator and corrects the rate to the agent's own revenue.
- It counts the self-disclosure window from the report and plans findings early enough for the board and counsel to decide.
- It preserves documents, holds payments without paying through a possible bribe, and protects the reporter.
- The note to the chair gives the allegation, the figures, who is investigating and the decision date in three sentences.
