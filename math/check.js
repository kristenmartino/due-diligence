// Runs the Python twins and compares. Called by build.js before anything is built.
//   numbers: every deck number within 1e-9 (relative), and every placeholder the content uses prints the same text.
//   risk sim (DGN-1): every plan's appetite check, cost and score, the counts and the best plan.
'use strict';
const { execFileSync } = require('child_process');
const path = require('path');
const NJ = require('./numbers.js'), RK = require('./risk.js'), RKD = require('../data/risk.json'), CP = require('./compliance.js'), CPD = require('../data/compliance.json'),
  BR = require('./breach.js'), BRD = require('../data/breach.json');

function py(file, input, args) { return JSON.parse(execFileSync('python3', ['-I', path.join(__dirname, file)].concat(args || []), { input: input || '', maxBuffer: 1 << 28, timeout: 600000 }).toString()); }

function check(usedFormats) {
  const errs = []; let n = 0;
  // ---- deck numbers
  const J = NJ.flat(NJ.compute()), P = py('numbers.py');
  for (const k of new Set(Object.keys(J).concat(Object.keys(P)))) {
    n++;
    if (!(k in J) || !(k in P)) { errs.push('number ' + k + ' only in ' + (k in J ? 'JS' : 'Python')); continue; }
    if (Math.abs(J[k] - P[k]) > 1e-9 * Math.max(1, Math.abs(P[k]))) errs.push('number ' + k + ': JS ' + J[k] + ' vs Python ' + P[k]);
  }
  const fm = (usedFormats || []).filter(u => u[0] in J);
  if (fm.length) { const PF = py('numbers.py', JSON.stringify(fm), ['--fmt']);
    for (const [k, f] of fm) { n++; if (NJ.fmt(J[k], f) !== PF[k + '|' + f]) errs.push('number ' + k + '|' + f + ' prints ' + NJ.fmt(J[k], f) + ' in JS and ' + PF[k + '|' + f] + ' in Python'); } }
  // ---- risk sim (DGN-1): all 36,864 plans in both engines. The appetite check must agree for every plan; total cost
  // and score must agree for every plan (the twin uses exact fractions); counts, the best plan and its uniqueness must agree.
  const rv = RK.validate(RKD); if (rv.length) errs.push('risk data: ' + rv.join('; '));
  const rRefs = RK.refs(RKD), RP = py('risk.py');
  if (RP.n !== rRefs.n || RP.valid !== rRefs.valid) errs.push('risk: plan counts differ (JS ' + rRefs.n + '/' + rRefs.valid + ' valid, Python ' + RP.n + '/' + RP.valid + ')');
  n++; if (Math.abs(RP.t0 - rRefs.t0) > 1e-6) errs.push('risk: do-nothing cost JS ' + rRefs.t0 + ' vs Python ' + RP.t0);
  let rCompared = 0;
  for (const plan of RK.all()) { const key = plan.join(''), a = RK.play(RKD, plan), b = RP.plans[key]; n++;
    if (!b) { errs.push('risk plan ' + key + ' missing in Python'); continue; }
    if (a.valid !== b[0]) { errs.push('risk plan ' + key + ': meets the appetite in ' + (a.valid ? 'JS' : 'Python') + ' only'); continue; }
    rCompared++; n += 2;
    if (Math.abs(a.total - b[1]) > 1e-6) errs.push('risk plan ' + key + ' total: JS ' + a.total + ' vs Python ' + b[1]);
    if (Math.abs(RK.score(a, rRefs.t0, rRefs.tb) - b[2]) > 1e-9) errs.push('risk plan ' + key + ' score: JS ' + RK.score(a, rRefs.t0, rRefs.tb) + ' vs Python ' + b[2]); }
  n++; if (rRefs.best.plan.join('') !== RP.best || Math.abs(rRefs.tb - RP.bestTotal) > 1e-6 || RP.ties !== 1 || rRefs.ties !== 1) errs.push('risk: best plan differs or is not unique (JS ' + rRefs.best.plan.join('') + ' x' + rRefs.ties + ', Python ' + RP.best + ' x' + RP.ties + ')');
  // ---- compliance sim (DGN-2): every in-budget plan in both engines (the twin enumerates start and detection paths).
  const cv = CP.validate(CPD); if (cv.length) errs.push('compliance data: ' + cv.join('; '));
  const cRefs = CP.refs(CPD), CQ = py('compliance.py');
  if (CQ.n !== cRefs.n || CQ.valid !== cRefs.valid) errs.push('compliance: plan counts differ (JS ' + cRefs.n + '/' + cRefs.valid + ', Python ' + CQ.n + '/' + CQ.valid + ')');
  n++; if (Math.abs(CQ.t0 - cRefs.t0) > 1e-6) errs.push('compliance: do-nothing cost JS ' + cRefs.t0 + ' vs Python ' + CQ.t0);
  let cCompared = 0;
  for (const plan of CP.all()) { const a = CP.play(CPD, plan), key = plan.join(''), b = CQ.plans[key]; n++;
    if (!a.valid) { if (b) errs.push('compliance plan ' + key + ': in budget in Python only'); continue; }
    if (!b) { errs.push('compliance plan ' + key + ' missing in Python'); continue; }
    cCompared++; n += 2;
    if (Math.abs(a.total - b[0]) > 1e-6) errs.push('compliance plan ' + key + ' total: JS ' + a.total + ' vs Python ' + b[0]);
    if (Math.abs(CP.score(a, cRefs.t0, cRefs.tb) - b[1]) > 1e-9) errs.push('compliance plan ' + key + ' score differs'); }
  n++; if (cRefs.best.plan.join('') !== CQ.best || Math.abs(cRefs.tb - CQ.bestTotal) > 1e-6 || CQ.ties !== 1 || cRefs.ties !== 1) errs.push('compliance: best plan differs or is not unique (JS ' + cRefs.best.plan.join('') + ', Python ' + CQ.best + ')');
  // ---- breach response clock (DGN-3): every plan in both engines (the twin enumerates the four scenarios).
  const bv = BR.validate(BRD); if (bv.length) errs.push('breach data: ' + bv.join('; '));
  const bRefs = BR.refs(BRD), BQ = py('breach.py');
  if (BQ.n !== bRefs.n || BQ.valid !== bRefs.valid) errs.push('breach: plan counts differ (JS ' + bRefs.n + '/' + bRefs.valid + ', Python ' + BQ.n + '/' + BQ.valid + ')');
  let bCompared = 0;
  for (const plan of BR.all()) { const a = BR.play(BRD, plan), key = plan.join(''), b = BQ.plans[key]; n++;
    if (!a.valid) { if (b) errs.push('breach plan ' + key + ': allowed in Python only'); continue; }
    if (!b) { errs.push('breach plan ' + key + ' missing in Python'); continue; }
    bCompared++; n += 2;
    if (Math.abs(a.total - b[0]) > 1e-6) errs.push('breach plan ' + key + ' total: JS ' + a.total + ' vs Python ' + b[0]);
    if (Math.abs(BR.score(a, bRefs.tw, bRefs.tb) - b[1]) > 1e-9) errs.push('breach plan ' + key + ' score differs'); }
  n++; if (bRefs.best.plan.join('') !== BQ.best || Math.abs(bRefs.tb - BQ.bestTotal) > 1e-6 || BQ.ties !== 1 || bRefs.ties !== 1) errs.push('breach: best plan differs or is not unique (JS ' + bRefs.best.plan.join('') + ', Python ' + BQ.best + ')');
  n++; if (bRefs.worst.plan.join('') !== BQ.worst || Math.abs(bRefs.tw - BQ.worstTotal) > 1e-6) errs.push('breach: worst allowed plan differs (JS ' + bRefs.worst.plan.join('') + ', Python ' + BQ.worst + ')');
  return { errs, n, breach: Object.assign(bRefs, { compared: bCompared }), compliance: Object.assign(cRefs, { compared: cCompared }), risk: Object.assign(rRefs, { compared: rCompared }) };
}
module.exports = { check };
if (require.main === module) { const r = check(); console.log(r.errs.length ? r.errs.join('\n') : 'ok, ' + r.n + ' values'); }
