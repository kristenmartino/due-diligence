// Compliance program build (DGN-2). Design approved by Kristen Nov 29, 2026 (Phase 3 outline, decision 2A: levels set
// year by year, the yearly budget as a gate, scored on total cost). Engine: math/compliance.js, checked against
// math/compliance.py on every build. {key} placeholders are filled by build.js from the checked engine, and build.js
// asserts each claim the lesson makes. Tidewater Freight, its schemes and the chances are fictional.
'use strict';
module.exports = {
  id: 'DGN-2', title: 'Compliance program build', status: 'Draft', levels: ['director', 'vp', 'c-level'],
  blurb: 'Fund training, monitoring, the hotline and third-party due diligence at {company} for two years, inside a yearly budget, and keep the expected cost of misconduct down.',
  briefing: [
    'You are the Chief Compliance Officer of {company}, which is expanding into new ports through local sales agents. You have {budget} a year for the compliance program, for the next two years (eight quarters). This simulation is study material; it is not legal advice.',
    'Three kinds of misconduct may start during the two years: {schemeText}. Each quarter a scheme that has not started may start; once it runs it causes harm every quarter until it is found.',
    'Four program areas, each set to none, light, standard or strong, separately for year 1 and year 2: training ({trainCost}), monitoring and audit ({monCost}), the hotline and investigations ({hotCost}) and third-party due diligence ({ddCost}). Training lowers the chance a scheme starts; due diligence lowers the chance the agent scheme starts; monitoring and the hotline raise the chance a running scheme is found each quarter. Each scheme is found more by one channel than the other.',
    'A scheme you find yourself costs a self-report and remediation cost on top of the harm so far. A scheme still running after quarter 8 is found by a regulator, costs much more, and runs {tail} more quarters. Total cost = program spend + the expected cost of misconduct. A plan over budget in either year is not allowed. Any other plan scores 100 × (the cost of doing nothing − its total cost) ÷ (the cost of doing nothing − the best plan\'s total cost): doing nothing scores 0 and the best plan 100. {nValid} of the {nPlans} plans fit the budget. The page shows your spend but not the expected cost. The chances and costs are the simulation\'s assumptions.'
  ],
  lesson: [
    'The best plan funds {bestY1} in year 1 and {bestY2} in year 2, and never funds monitoring. It spends {bestY1Spend} and {bestY2Spend}, and its expected cost of misconduct is {bestExp}: {bestTotal} in total over two years, against {noneTotal} for doing nothing. (Computed)',
    'With no program, the chance each scheme is still running undetected after quarter 8 is {noneOpen}. The best plan brings those chances to {bestOpen}. Most of the money saved is the regulator finding what you did not. (Computed)',
    'The hotline earns its place: the best plan with no hotline in either year scores {noHotScore}. In this simulation monitoring costs more for each scheme it finds than the hotline does; the best plan that funds monitoring in both years scores {monScore}. With different costs the answer changes, so the point is to price each detection channel against what it finds. (Computed for the scores; Inferred for the lesson)',
    'Timing matters. The best plan spends more in year 2 than in year 1. Keeping the same levels in both years scores at best {sameScore}, and spending more in year 1 than year 2 scores at best {frontScore}. By year 2 some schemes have already started, so finding them before the end of quarter 8 is worth more than in year 1, when nothing has started yet. (Computed for the scores; Inferred for the reason)',
    'Putting everything into one area loses. Strong due diligence in both years and nothing else scores {allDdScore}: the agent scheme becomes rare, and the other two run unseen. Spending the full budget in both years scores at best {maxScore}: the last dollars cost more than the misconduct they prevent. (Computed)',
    'Due diligence is the agent scheme\'s control. The best plan with no due diligence scores {noDdScore}, and the best plan with no training scores {noTrainScore}. (Computed)',
    'Real programs do not come with known chances. The habits carry over: start from where misconduct is likely and costly, fund the channels that find it early, revisit the mix as the business changes, and do not judge a program by its budget alone. This simulation is study material; it is not legal advice. (Inferred)'
  ],
  links: [['ecp1-3', 'Compliance risk assessment as the starting point'], ['ecp1-5', 'Measuring whether a program works']],
  outside: [],
  sources: []
};
