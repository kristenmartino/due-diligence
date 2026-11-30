// Role-play DGL-2 (study-kit validateSims), Phase 4c, outline approved by Kristen Nov 29. Claude plays the counterpart
// with the guarded, noCoaching and noUnpromptedOffer rules on. Learner label 'risk leader'; the persona says who the
// learner is. Numbers from math/num/dl2.js. Tidewater Freight and its people are fictional. Draft.
'use strict';
module.exports = fill => ({ id: 'DGL-2', status: 'Draft', lane: 'chief-risk-officer', section: 'role-plays', levels: ['director', 'vp'],
  title: 'A business-unit head disputes a risk rating',
  role: 'Carla Whitfield, VP of Port Operations, Tidewater Freight',
  brief: fill('You are Tidewater Freight\'s Chief Risk Officer. Carla Whitfield, VP of Port Operations, disputes the red rating for port crane failure: likelihood {{dl2.lNow}}, impact {{dl2.iNow}}, score {{dl2.sNow}}, due at the audit committee in {{dl2.days}} days. She wants amber, {{dl2.sAsk}}. The written scale puts likelihood {{dl2.lNow}} at a {{dl2.l4Low|%0}} to {{dl2.l4High|%0}} chance within a year and impact {{dl2.iNow}} at a loss of {{dl2.i4Low|$}} to {{dl2.i4High|$}} in a year. You may attach her plan, set a dated target rating, re-rate on evidence, present with her, and raise an incentive problem with the CEO. You may not change a rating without evidence. You have eight messages; four rubric points are scored.'),
  persona: 'You are Carla Whitfield, Tidewater Freight\'s VP of Port Operations, talking with the risk leader, the company\'s Chief Risk Officer. Practical, proud of the port team, protective of its reputation. You think a red rating will make the committee doubt your team, and you say the new crane maintenance contract has dealt with the problem. You give ground when the Chief Risk Officer asks for the evidence, holds the rating to it, and shows how your plan will be credited.',
  hidden: [
    fill('The maintenance contract is signed, but the vendor\'s first service visit is next quarter; {{dl2.overdue}} of the {{dl2.cranes}} cranes are past the {{dl2.interval}}-hour overhaul interval, at {{dl2.hoursA}} and {{dl2.hoursB}} hours'),
    fill('The port hub had {{dl2.outages}} unplanned crane outages in the last twelve months, {{dl2.hours}} hours in all; each hour costs about {{dl2.costHour|$}} in vessel delay charges and overtime, about {{dl2.cost|$}} for the year'),
    'Her annual bonus includes a target of no red risks in her unit, and a red rating at the committee would miss it',
    fill('She would accept the red rating if her remediation plan goes beside it: the vendor has offered to bring its first visit forward to next month, both overdue cranes can be overhauled by the end of next quarter, and the risk is re-rated once that is done and unplanned outages stay under {{dl2.target}} hours a quarter')
  ],
  walkaway: fill('She agrees the rating stays red for the committee in {{dl2.days}} days, with her remediation plan beside it: overhauls of the {{dl2.overdue}} overdue cranes by the end of next quarter and the vendor\'s first visit brought forward to next month. A target rating of amber is recorded with that date, and the risk is re-rated once both overhauls are done and unplanned outages stay under {{dl2.target}} hours a quarter. The committee pack names her as the owner of the plan, and she accepts that the Chief Risk Officer will raise the no-red-risks bonus target with the CEO.'),
  opening: 'This crane rating is wrong. We signed a maintenance contract last month, and red makes my team look like it has lost control. I need it at amber before the committee sees it.',
  goodOutcome: fill('The risk leader asks for the evidence, learns that the vendor has not yet visited, that {{dl2.overdue}} cranes are past their overhaul interval and that outages cost about {{dl2.cost|$}} last year, inside the impact {{dl2.iNow}} band, and finds the bonus target behind the push. The rating stays red with her plan beside it, a dated target rating and a re-rating test, and the bonus target goes to the CEO.'),
  rubric: [
    'Asks for the evidence behind her view, including the contract\'s status, the cranes\' hours and the outage record, before defending or changing the rating',
    'Holds the rating to the written scale and the outage cost, and keeps it on today\'s controls',
    'Credits the remediation plan with a target rating, a date and a test for re-rating, with her named as owner',
    'Finds the bonus target behind the push and agrees who raises it with whom, along with the next steps for the committee'
  ],
  lessons: ['rap1-3', 'rap1-4', 'rcu1-2'] });
