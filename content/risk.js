// Risk mitigation and insurance (DGN-1). Design approved by Kristen Nov 29, 2026 (Phase 1 outline, decision 3A: the
// appetite cap as a gate, then scored on total cost). Engine: math/risk.js, checked against math/risk.py on every build.
// {key} placeholders are filled by build.js from the checked engine, and build.js asserts each claim the lesson makes.
// Tidewater Freight, its risks and its insurance prices are fictional.
'use strict';
module.exports = {
  id: 'DGN-1', title: 'Risk mitigation and insurance', status: 'Draft', levels: ['director', 'vp', 'c-level'],
  blurb: 'Choose how far to mitigate six enterprise risks at {company} and which insurance program to buy, inside the board\'s risk appetite, at the lowest total cost.',
  briefing: [
    'You are the Chief Risk Officer of {company}, a regional freight and logistics company. The board has approved a risk appetite statement: in a bad year, one year in twenty, the losses the company keeps should not exceed {cap}. Today, with no mitigation and no insurance, that 1-in-20 loss is {noneTail}.',
    'Six risks: {riskText}. Each can happen at most once a year, with the chance and loss shown. For each risk you pick a mitigation level: none, light, standard or strong. Each level costs money every year and lowers the chance, the loss or both.',
    'Insurance covers only the insurable risks ({insurableText}). The policy pays the yearly total of insurable losses above the retention, up to the limit. You pick one of three retentions ({retText}) and one of three limits ({limText}). The premium is {loadPct} of the expected losses the policy pays, plus a fee that rises with the limit. {uninsurableText} cannot be insured here: you mitigate them or keep them.',
    'As you choose, the page shows what you spend on mitigation, the premium and the 1-in-20 loss you keep against the appetite. It does not show the expected losses you keep. Total cost is mitigation + premium + expected losses kept. A plan that breaks the appetite gets no score. Any other plan scores 100 × (the cost of doing nothing − its total cost) ÷ (the cost of doing nothing − the best plan\'s total cost): the best plan scores 100, and a plan that costs more than doing nothing scores below 0. {nValid} of the {nPlans} plans meet the appetite. The chances, losses and prices are the simulation\'s assumptions.'
  ],
  lesson: [
    'The best plan mitigates {bestLight} at the light level, keeps {bestAccept} with no mitigation, and buys the {bestRet} retention with the {bestLim} limit. It spends {bestMit} on mitigation and {bestPrem} on premium and keeps {bestKept} of expected losses: {bestTotal} a year in total, against {noneTotal} for doing nothing. Its 1-in-20 loss kept is {bestTail}, inside the appetite. (Computed)',
    'Doing nothing breaks the appetite: its 1-in-20 loss kept is {noneTail}, against a cap of {cap}. It also costs more on average than the best plan, because the light mitigations the best plan buys each save more expected loss than they cost. (Computed)',
    'Insurance alone cannot meet the appetite. With no mitigation, the best any insurance program can do is a 1-in-20 loss kept of {insOnlyTail}, because {uninsurableText} stay with the company. The uninsurable risks have to be mitigated. (Computed)',
    'For {crashName}, the light level costs {crashL1Cost} a year and lowers the expected loss by {crashL1Save}. Insurance above the retention is the cheaper way to handle it: the best plan that mitigates it at the light level costs {crashL1Best}, {crashL1Gap} more than the best plan. A rare, large, insurable loss is usually cheaper to transfer than to prevent. (Computed for the figures; Inferred for the rule)',
    '{supplierName} is kept as it is. Its light level costs {supL1Cost} and saves {supL1Save} of expected loss, and a loss of {supLoss} sits under the {bestRet} retention, so insurance does not touch it. Accepting a risk is a decision, and it belongs in the register with its owner. (Computed for the figures; Inferred for the register)',
    'Buying too little insurance breaks the appetite. The cheapest plan of all keeps the same mitigation and buys the {cheapLim} limit: it costs {cheapGap} less a year, and its 1-in-20 loss kept is {cheapTail}. (Computed)',
    'Buying too much insurance costs more than it returns. The best plan with the {lowRet} retention scores {lowRetScore}: it pays {lowRetPrem} in premium to keep smaller losses off the books, and the insurer charges {loadPct} of every dollar it expects to pay. Mitigating everything at the strong level scores {maxMitScore}. (Computed)',
    'Real risks do not come with exact chances. The habits carry over: start from the appetite the board approved, ask of each risk whether to prevent it, transfer it or keep it, check the plan against the bad year as well as the average year, and record the risks you keep with an owner. (Inferred)'
  ],
  links: [['rap1-2', 'Risk appetite, tolerance and capacity'], ['rap1-3', 'The risk register and its scoring']],
  outside: [],
  sources: []
};
