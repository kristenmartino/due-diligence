// Risk mitigation and insurance (DGN-1) engine. Runs in Node (build, check) and in the page (template __RK_ENGINE__).
// A plan is seven digits: a mitigation level 0-3 for each of the six risks, then an insurance program 0-8
// (retention index × 3 + limit index). The six risks are independent and each happens at most once a year with one loss,
// so the yearly loss has 64 outcomes and every figure is exact up to floating point. The Python twin (math/risk.py)
// builds the same distribution by convolution with exact fractions.
(function (root) {
  'use strict';
  const NL = 4, NP = 9;
  function validate(D) {
    const e = [];
    if (!D || !Array.isArray(D.risks) || D.risks.length !== 6) return ['six risks required'];
    for (const r of D.risks) {
      if (!r.id || !r.name || typeof r.insurable !== 'boolean' || !Array.isArray(r.levels) || r.levels.length !== NL) { e.push(r.id + ': id, name, insurable and four levels'); continue; }
      if (r.levels[0].cost !== 0) e.push(r.id + ': level 0 costs nothing');
      r.levels.forEach((l, i) => { if (!(l.p > 0 && l.p < 1) || !(l.loss > 0) || !(l.cost >= 0)) e.push(r.id + ' level ' + i + ': 0 < p < 1, loss > 0, cost >= 0');
        if (i && !(l.cost > r.levels[i - 1].cost && l.p * l.loss < r.levels[i - 1].p * r.levels[i - 1].loss)) e.push(r.id + ' level ' + i + ': costs more and lowers the expected loss'); });
    }
    const I = D.insurance;
    if (!I || I.retentions.length !== 3 || I.limits.length !== 3 || !(I.loading > 1) || !Array.isArray(I.fees) || I.fees.length !== 3 || I.fees.some((f, i) => !(f >= 0) || (i && f <= I.fees[i - 1]))) e.push('insurance: three retentions, three limits, loading > 1, a fee per limit rising with the limit');
    if (!(D.appetite && D.appetite.tail > 0 && D.appetite.tail < 1 && D.appetite.cap > 0)) e.push('appetite: tail in (0,1) and a cap');
    return e;
  }
  function all() { const out = []; for (let n = 0; n < Math.pow(NL, 6) * NP; n++) { const p = []; let m = n; p.unshift(m % NP); m = Math.floor(m / NP); for (let i = 0; i < 6; i++) { p.unshift(m % NL); m = Math.floor(m / NL); } out.push(p); } return out; }
  // Outcomes for a set of mitigation levels: [prob, insurable loss, other loss] for each of the 64 combinations.
  function outcomes(D, lv) {
    const out = [];
    for (let mask = 0; mask < 64; mask++) {
      let pr = 1, ins = 0, oth = 0;
      for (let i = 0; i < 6; i++) { const l = D.risks[i].levels[lv[i]], hit = (mask >> i) & 1;
        pr *= hit ? l.p : 1 - l.p; if (hit) { if (D.risks[i].insurable) ins += l.loss; else oth += l.loss; } }
      out.push([pr, ins, oth]);
    }
    return out;
  }
  // The 1-in-N retained loss: the smallest loss x with P(retained > x) <= tail. Ties in loss are summed first.
  function tailLoss(dist, tail) {
    const m = new Map(); for (const [p, x] of dist) m.set(x, (m.get(x) || 0) + p);
    const xs = Array.from(m.keys()).sort((a, b) => b - a); let above = 0;
    for (let i = 0; i < xs.length; i++) { if (above + m.get(xs[i]) > tail + 1e-12) return xs[i]; above += m.get(xs[i]); }
    return 0;
  }
  // program: null for no insurance (the do-nothing baseline only), else 0-8.
  function evaluate(D, lv, program) {
    const oc = outcomes(D, lv), I = D.insurance;
    const R = program === null ? 0 : I.retentions[Math.floor(program / 3)], Lim = program === null ? 0 : I.limits[program % 3];
    let eCeded = 0, eRet = 0, eLoss = 0; const dist = [];
    for (const [p, ins, oth] of oc) { const ced = Math.min(Math.max(ins - R, 0), Lim), ret = ins + oth - ced; eCeded += p * ced; eRet += p * ret; eLoss += p * (ins + oth); dist.push([p, ret]); }
    const mitigation = lv.reduce((s, l, i) => s + D.risks[i].levels[l].cost, 0);
    const premium = program === null ? 0 : I.loading * eCeded + I.fees[program % 3];
    const tail = tailLoss(dist, D.appetite.tail);
    return { mitigation, premium, eCeded, eRet, eLoss, tail, valid: tail <= D.appetite.cap + 1e-6, total: mitigation + premium + eRet, retention: R, limit: Lim };
  }
  function play(D, plan) { const r = evaluate(D, plan.slice(0, 6), plan[6]); r.plan = plan.slice(); return r; }
  function nothing(D) { const r = evaluate(D, [0, 0, 0, 0, 0, 0], null); r.plan = null; return r; }
  function score(r, t0, tb) { return 100 * (t0 - r.total) / (t0 - tb); }
  // Reference figures: counts, the best valid plan and its ties, the do-nothing baseline.
  function refs(D) {
    const t0 = nothing(D); let best = null, ties = 0, valid = 0, n = 0;
    for (const p of all()) { n++; const r = play(D, p); if (!r.valid) continue; valid++;
      if (!best || r.total < best.total - 1e-6) { best = r; ties = 1; } else if (Math.abs(r.total - best.total) <= 1e-6) ties++; }
    return { n, valid, nothing: t0, best, ties, t0: t0.total, tb: best.total };
  }
  const api = { validate, all, outcomes, tailLoss, evaluate, play, nothing, score, refs, NL, NP };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.RK = api;
})(this);
