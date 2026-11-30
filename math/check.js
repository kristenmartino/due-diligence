// Runs the Python twins and compares. Called by build.js before anything is built.
//   numbers: every deck number within 1e-9 (relative), and every placeholder the content uses prints the same text.
//   risk sim (DGN-1): every plan's appetite check, cost and score, the counts and the best plan.
'use strict';
const { execFileSync } = require('child_process');
const path = require('path');
const NJ = require('./numbers.js'), RK = require('./risk.js'), RKD = require('../data/risk.json');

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
  return { errs, n, risk: Object.assign(rRefs, { compared: rCompared }) };
}
module.exports = { check };
if (require.main === module) { const r = check(); console.log(r.errs.length ? r.errs.join('\n') : 'ok, ' + r.n + ' values'); }
