// Breach response clock (DGN-3) engine. Runs in Node (build, check) and in the page (template __BR_ENGINE__).
// A plan is four digits: containment, investigation, notice to the supervisory authority, notice to individuals.
// Every cost is linear in the records exposed, so this engine works from the expected scope and the chance of sensitive
// data in closed form. The Python twin (math/breach.py) enumerates the four scope and sensitivity scenarios with exact
// fractions instead. A plan whose notice to the authority comes after the 72-hour deadline is not allowed (score 0).
(function (root) {
  'use strict';
  const NOPT = [3, 3, 3, 4];
  function validate(D) {
    const e = [];
    if (!Array.isArray(D.steps) || D.steps.length !== 4) return ['four steps'];
    D.steps.forEach((s, i) => { if (!s.options || s.options.length !== NOPT[i]) e.push(s.id + ': ' + NOPT[i] + ' options'); });
    const sp = D.scope.reduce((a, s) => a + s.p, 0);
    if (Math.abs(sp - 1) > 1e-12 || D.scope.some(s => !(s.records > 0) || !(s.p > 0))) e.push('scope: positive records, chances summing to 1');
    if (!(D.sensitive.p > 0 && D.sensitive.p < 1 && D.sensitive.share > 0 && D.sensitive.share <= 1)) e.push('sensitive p and share');
    if (!(D.deadline === 72)) e.push('deadline 72');
    if (!(D.stateDeadline > 0 && D.reportHour > D.stateDeadline && D.earlyHour < D.deadline)) e.push('hours');
    return e;
  }
  function all() { const out = []; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) for (let c = 0; c < 3; c++) for (let d = 0; d < 4; d++) out.push([a, b, c, d]); return out; }
  const maxScope = D => Math.max.apply(null, D.scope.map(s => s.records));
  function play(D, plan) {
    const C = D.steps[0].options[plan[0]], I = D.steps[1].options[plan[1]], A = D.steps[2].options[plan[2]], N = D.steps[3].options[plan[3]];
    const confirm = Math.max(I.confirm + C.delay, C.isolate);
    const authHour = A.hour === 'confirm' ? confirm : A.hour;
    const indivHour = N.when === 'early' ? D.earlyHour : N.when === 'report' ? D.reportHour : confirm;
    const spend = C.cost + I.cost + A.cost;
    const ER = D.scope.reduce((a, s) => a + s.p * s.records, 0) * C.factor;   // expected records exposed
    const ES = D.sensitive.p * D.sensitive.share * ER;                          // expected sensitive records
    const notices = N.when === 'early' ? maxScope(D) * C.factor : ER * I.reach; // expected notices sent
    const over = N.when === 'early' ? notices - ER : 0;
    const monitor = N.monitor ? D.sensitive.p * ER * I.reach * D.monitorCost : 0; // offered to the notified group when sensitive data is found
    const late = indivHour > D.stateDeadline ? D.stateFine : 0;
    const mult = 1 + Math.min(indivHour, D.harm.cap) / D.harm.hours;
    const harm = ((ER - ES) * D.harm.base + ES * D.harm.sensitive * (N.monitor ? D.harm.monitorF : 1)) * mult;
    const notify = notices * D.noticeCost + over * D.overCost + monitor;
    const expected = notify + late + harm;
    return { plan: plan.slice(), valid: authHour <= D.deadline, confirm, authHour, indivHour, spend, notify, late, harm, expected, total: spend + expected, records: ER };
  }
  function score(r, tw, tb) { return r.valid ? 100 * (tw - r.total) / (tw - tb) : 0; }
  function refs(D) {
    let best = null, worst = null, ties = 0, valid = 0, n = 0;
    for (const p of all()) { n++; const r = play(D, p); if (!r.valid) continue; valid++;
      if (!best || r.total < best.total - 1e-6) { best = r; ties = 1; } else if (Math.abs(r.total - best.total) <= 1e-6) ties++;
      if (!worst || r.total > worst.total) worst = r; }
    return { n, valid, best, worst, ties, tw: worst.total, tb: best.total };
  }
  const api = { validate, all, play, score, refs };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.BR = api;
})(this);
