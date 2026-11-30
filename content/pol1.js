// Policies, training and communication (pol1), General Counsel and Chief Compliance Officer lane. Phase 3, outline
// approved by Kristen Nov 29, 2026. Every lesson paragraph ends with its tier. Sources opened Nov 29, 2026. No computed numbers.
// Not legal advice: every lesson says so (lane rule). Boundaries: investigations and speak-up are inv1; the program-level
// view of training and measurement is ecp1; metric formulas are Dry Run's.
'use strict';
const D = 'Draft', DIR = 'director', VP = 'vp', C = 'c-level';
module.exports = {
  deck: { id: 'pol1', lane: 'chief-compliance-officer', title: 'Policies, training and communication', prefix: 'pol1', qPrefix: 'POL1', cPrefix: 'POL1C' },
  sources: {
    pol1a: ['U.S. Department of Justice, Criminal Division, Evaluation of Corporate Compliance Programs (updated Sep 2024)', 'https://www.justice.gov/criminal-fraud/page/file/937501/download', 'Read'],
    pol1b: ['U.S. Sentencing Commission, Annotated 2025 Guidelines Manual, Chapter 8 (§8B2.1)', 'https://www.ussc.gov/guidelines/2025-guidelines-manual/annotated-2025-chapter-8', 'Read'],
    pol1c: ['HHS Office of Inspector General, General Compliance Program Guidance (Nov 2023)', 'https://oig.hhs.gov/documents/compliance-guidance/1135/HHS-OIG-GCPG-2023.pdf', 'Read'],
    pol1d: ['HCCA and HHS OIG, Measuring Compliance Program Effectiveness: A Resource Guide (Mar 27, 2017)', 'https://dev.hcca-info.org/sites/hcca-info.org/files/2020-02/09_02_HCCA-OIG-Resource-Guide.pdf', 'Read']
  },
  lessons: [
    { id: 'pol1-1', title: 'A policy framework people can use', status: D, levels: [DIR, VP], sources: ['pol1b', 'pol1a', 'pol1c'], links: [], body: [
      'Section 8B2.1(b)(1) of the Sentencing Guidelines asks the organization to establish standards and procedures to prevent and detect criminal conduct. (Read, USSC, 2025 manual) The DOJ asks whether the company has a code of conduct that sets out its commitment to full compliance with relevant federal laws and applies to all employees, and whether its policies build that commitment into day-to-day operations. (Read, DOJ, 2024)',
      'A usable framework has layers. The code states the commitments and where to get help; policies set the rules for a risk area, such as gifts or sanctions; procedures tell a specific team the steps, forms and approvals. Each layer points to the next, so an employee who starts at the code can reach the procedure that applies to the task in front of them. (Inferred)',
      'The DOJ asks how policies reach employees and relevant third parties: in their languages, in a searchable format, and with tracking of which policies people actually open. (Read, DOJ, 2024) OIG\'s 2023 guidance for health care asks that the code, policies and procedures be easy for all relevant individuals to find and understand, translated where needed and written at reading levels that suit the audience. (Read, OIG, 2023)',
      'Plain language is a control: a rule that a buyer in a Tidewater Freight terminal (a fictional company) cannot apply on a busy shift will not prevent much. Short sentences, examples drawn from the work and a named contact for questions make a rule usable; counsel checks that the plain version stays accurate. This lesson is study material; it is not legal advice. (Inferred)'
    ] },
    { id: 'pol1-2', title: 'Ownership, approval and review cycles', status: D, levels: [DIR, VP], sources: ['pol1a', 'pol1c', 'pol1d'], links: [], body: [
      'The DOJ asks who is responsible for integrating policies into the business, whether business units were consulted before a policy rolled out, and whether the functions that owned a policy were held accountable when it failed. It also asks whether policies are updated for lessons learned, changes in law and emerging risks such as new technologies. (Read, DOJ, 2024)',
      'The DOJ also asks about gatekeepers: whether the people who approve or certify transactions have guidance and training on what misconduct to look for and when to escalate. (Read, DOJ, 2024) A policy that relies on an approval step is only as strong as the approver\'s grasp of it. (Inferred)',
      'OIG\'s 2023 guidance recommends reviewing policies and procedures at least annually so they reflect changes in requirements. (Read, OIG, 2023) The HCCA and OIG measurement guide suggests checking each policy\'s last review date, confirming that the named owner is the person actually responsible, and keeping a policy inventory to find overlapping or contradictory policies. (Read, HCCA and OIG, 2017)',
      'Policy management in practice means one inventory with an owner, an approver, a review date and a risk link for every document; a template; a set approval path for new and changed policies; and a retirement step so old versions stop circulating. Compliance runs the process, and the business owner answers for the content and its use. This lesson is not legal advice. (Inferred)'
    ] },
    { id: 'pol1-3', title: 'Risk-based training: who needs what', status: D, levels: [DIR, VP], sources: ['pol1b', 'pol1a', 'pol1c'], links: [], body: [
      'The Sentencing Guidelines ask the organization to communicate its standards and procedures periodically and in a practical manner, through effective training and other information suited to each person\'s role. The people covered include the governing authority, high-level personnel, substantial authority personnel, employees and, as appropriate, agents. (Read, USSC, 2025 manual)',
      'The DOJ asks whether the company analyzed who needs training and on what, and whether high-risk employees, control employees and supervisors get targeted or supplementary training. It asks whether content suits the audience\'s size, sophistication and expertise, whether training draws on lessons from the company\'s own incidents and from peers, whether shorter targeted sessions help people spot and raise issues, and whether employees can ask questions that arise from training. (Read, DOJ, 2024)',
      'OIG\'s 2023 guidance for health care calls for compliance training at least annually for board members, officers, employees, contractors and medical staff, with targeted sessions assigned by role and responsibility, and training for new board members on their oversight role soon after they join. (Read, OIG, 2023)',
      'A training plan reads like a matrix: roles down the side, risks across the top, and in each cell the course, its depth and its frequency. A sales lead who deals with government customers needs anti-corruption depth; a warehouse associate needs the code, safety and how to speak up. The matrix should trace back to the risk assessment. This lesson is not legal advice. (Inferred)'
    ] },
    { id: 'pol1-4', title: 'Measuring whether training changed behavior', status: D, levels: [DIR, VP, C], sources: ['pol1a', 'pol1d', 'pol1c'], links: [], body: [
      'The DOJ asks how the company measures the effectiveness of its training: engagement, learning, and whether the training changed behavior or operations. It asks whether training includes testing and how the company has addressed employees who fail all or part of it. (Read, DOJ, 2024)',
      'The HCCA and OIG guide lists ways to measure training: post-training tests for comprehension, a knowledge survey some months later for retention, a comparison of disclosure reports before and after education, completion audits for courses assigned to high-risk positions, tracking whether staff retrained after a failure repeat the problem, and surveys of whether employees find training useful for their jobs. (Read, HCCA and OIG, 2017) OIG\'s 2023 guidance gives the compliance committee the job of assessing training needs and effectiveness. (Read, OIG, 2023)',
      'Completion rates show that training was delivered. Behavior evidence comes from the work itself: fewer exceptions in the process the course covered, better-documented approvals, more questions to the helpline on the trained topic, and audit findings that do not repeat. Pick the measure before the course launches, so there is a baseline to compare against. (Inferred)',
      'When a measure moves, treat it as a question. A rise in reports after training can mean more misconduct or more awareness; a perfect test score can mean easy questions. Check the measure against a second source, such as an audit sample or interviews, before reporting it as a result. This lesson is not legal advice. (Inferred)'
    ] }
  ],
  questions: [
    { id: 'POL1-01', lesson: 'pol1-1', level: 'Apply', stem: 'Terminal staff say they cannot find the gifts rule when a vendor offers tickets. Which change best fits the DOJ\'s questions on policy access?',
      options: ['Publish policies in a searchable portal in staff languages, and track use', 'Add a longer legal appendix to the gifts policy for completeness', 'Email the whole policy manual to every employee at the start of each new year', 'Require a yearly signed acknowledgment of the full policy manual'], answer: 0,
      why: 'The DOJ asks about searchable formats, language barriers and tracking which policies employees access.',
      whyNot: { 1: 'More legal text makes the rule harder to find and apply.', 2: 'A yearly email does not help someone search for the rule on the day.', 3: 'A signature records receipt; staff still cannot find the rule when they need it.' } },
    { id: 'POL1-02', lesson: 'pol1-1', level: 'Understand', stem: 'In a layered policy framework, what job does a procedure do that the code of conduct does not?',
      options: ['Lists the board committees that oversee the compliance program', 'Names the outside counsel the company uses for each risk area', 'Sets out the steps, forms and approvals for one team\'s task', 'States the company\'s values and commitment to the law for everyone'], answer: 2,
      why: 'The code states commitments; policies set rules for a risk area; procedures give a team the steps.',
      whyNot: { 0: 'Committee charters cover board oversight.', 1: 'Counsel choices sit outside the policy framework.', 3: 'That is the code\'s job.' } },
    { id: 'POL1-03', lesson: 'pol1-1', level: 'Evaluate', stem: 'A draft anti-corruption policy copies statutory language word for word. Frontline managers say they cannot tell what to do. What should the policy owner do?',
      options: ['Rewrite it in plain language with work examples and a contact, with counsel review', 'Keep it as drafted, since statutory wording carries the least legal risk for the company', 'Withdraw the policy and rely on annual training to explain the law', 'Add a cover memo telling managers to call legal on every transaction'], answer: 0,
      why: 'Policies should be understood by the people who apply them; OIG asks for reading levels that suit the audience, and counsel checks accuracy.',
      whyNot: { 1: 'A rule managers cannot apply does little to prevent misconduct.', 2: 'Training supports policies; the Guidelines still expect written standards.', 3: 'Calling legal on everything floods counsel and leaves the rule unclear.' } },
    { id: 'POL1-04', lesson: 'pol1-2', level: 'Apply', stem: 'An audit finds three expense policies with conflicting limits and an owner who left the company two years ago. What fixes the cause?',
      options: ['Move all expense policies into the code of conduct as one section', 'Ask internal audit to test expense reports more often from now on', 'An inventory with an owner, approver and review date for each policy', 'Pick the strictest limit and email it to all staff this week'], answer: 2,
      why: 'The HCCA and OIG guide suggests an inventory to find overlaps and checks that owners and review dates are current.',
      whyNot: { 0: 'The code states commitments; detailed limits belong in a policy with an owner.', 1: 'More testing finds problems after the fact without fixing ownership.', 3: 'This fixes one conflict and leaves the gap that allowed it.' } },
    { id: 'POL1-05', lesson: 'pol1-2', level: 'Analyze', stem: 'Finance approvers keep signing off on vendor payments that break the third-party policy. Which DOJ question points to the gap?',
      options: ['Whether the code of conduct applies to all employees, officers and directors alike', 'Whether the policy was translated into every local language', 'Whether the board has a member with compliance experience', 'Whether gatekeepers have guidance on what to look for and when to escalate'], answer: 3,
      why: 'The DOJ asks whether people with approval or certification duties know what misconduct to look for and when to escalate.',
      whyNot: { 0: 'Coverage of the code does not explain why approvers miss the red flags.', 1: 'Translation matters for access; these approvers already work in the policy\'s language.', 2: 'Board expertise is a separate oversight question.' } },
    { id: 'POL1-06', lesson: 'pol1-2', level: 'Evaluate', stem: 'Who should answer for the content of the sanctions screening procedure used by the trade operations team?',
      options: ['The board audit committee, because it approves the program', 'The trade operations owner, with compliance running the process', 'Internal audit, because it tests the procedure each year', 'Outside counsel, because it advised the company on the sanctions rules'], answer: 1,
      why: 'The DOJ asks whether the functions that own policies are held accountable; compliance runs the policy process.',
      whyNot: { 0: 'The board oversees the program and does not own team procedures.', 2: 'Audit tests independently; owning the content would compromise that.', 3: 'Counsel advises; the business owns how its team works.' } },
    { id: 'POL1-07', lesson: 'pol1-3', level: 'Apply', stem: 'Tidewater Freight (fictional) gives every employee the same anti-corruption course. Customs brokers deal with officials daily. What do the DOJ\'s questions suggest?',
      options: ['Ask the brokers to read the policy again each quarter', 'Add targeted training for high-risk roles such as customs brokers', 'Make the course longer for everyone so it covers the brokers\' work', 'Drop the course for staff who never meet officials'], answer: 1,
      why: 'The DOJ asks whether high-risk and control employees receive targeted or supplementary training.',
      whyNot: { 0: 'Rereading a policy is not targeted training.', 2: 'Length for everyone does not target the risk.', 3: 'The Guidelines expect training to reach employees generally.' } },
    { id: 'POL1-08', lesson: 'pol1-3', level: 'Analyze', stem: 'Which group do the Sentencing Guidelines name among those who should receive compliance training?',
      options: ['Former employees during the first year after they leave the company', 'Regulators who examine the company each year', 'The governing authority, meaning the board or its equivalent', 'Customers who buy above a set amount in a year'], answer: 2,
      why: 'The guideline covers the governing authority, high-level and substantial authority personnel, employees and, as appropriate, agents.',
      whyNot: { 0: 'Former employees are not listed.', 1: 'Regulators are outside the organization\'s program.', 3: 'Customers are not listed.' } },
    { id: 'POL1-09', lesson: 'pol1-4', level: 'Evaluate', stem: 'The training report shows full completion and a high average test score. The board asks whether behavior changed. What is the best evidence to add?',
      options: ['A count of training hours delivered per employee this year', 'A survey asking whether employees enjoyed the course', 'The vendor\'s statement that the course meets industry standards', 'Exceptions and audit findings in the trained process, before and after'], answer: 3,
      why: 'The DOJ asks whether training changed behavior or operations; process exceptions and audit findings show that.',
      whyNot: { 0: 'Hours show delivery, the same as completion.', 1: 'Enjoyment says little about behavior.', 2: 'A vendor claim is not evidence from your operations.' } },
    { id: 'POL1-10', lesson: 'pol1-4', level: 'Analyze', stem: 'Hotline reports on conflicts of interest rose after a new conflicts course. How should the compliance team read the rise?',
      options: ['As a question: compare substantiation and audits to tell awareness from misconduct', 'As proof the course failed and that conflicts are spreading across the whole company', 'As noise to ignore until the next annual risk assessment comes due', 'As proof the course worked, so the conflicts topic can come off the plan'], answer: 0,
      why: 'More reports can mean more awareness or more misconduct; a second source tells them apart.',
      whyNot: { 1: 'The rise has more than one possible cause.', 2: 'The HCCA and OIG guide treats before-and-after disclosure counts as a training measure worth reading.', 3: 'One measure moving does not prove success.' } }
  ],
  cards: [
    { id: 'POL1C-01', front: 'Standards and procedures, §8B2.1(b)(1)', back: 'Establish standards and procedures to prevent and detect criminal conduct.' },
    { id: 'POL1C-02', front: 'DOJ on the code of conduct', back: 'Sets out the commitment to full compliance with relevant federal laws and applies to all employees.' },
    { id: 'POL1C-03', front: 'DOJ on policy access', back: 'Reaches employees and relevant third parties; language barriers, searchable format, tracking of which policies are opened.' },
    { id: 'POL1C-04', front: 'Gatekeepers (DOJ)', back: 'People who approve or certify: do they know what misconduct to look for and when to escalate?' },
    { id: 'POL1C-05', front: 'OIG 2023 policy review cycle (health care)', back: 'Review policies and procedures at least annually; easy to find and understand, at suitable reading levels.' },
    { id: 'POL1C-06', front: 'Who gets training, §8B2.1(b)(4)(B)', back: 'Governing authority, high-level personnel, substantial authority personnel, employees and, as appropriate, agents.' },
    { id: 'POL1C-07', front: 'Risk-based training (DOJ)', back: 'Analysis of who needs what; targeted training for high-risk and control employees and supervisors; a way to ask questions.' },
    { id: 'POL1C-08', front: 'Training effectiveness (DOJ, HCCA and OIG)', back: 'Engagement, learning, behavior change; testing and follow-up on failures; retention surveys; before-and-after reports; repeat issues.' }
  ]
};
