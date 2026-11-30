// Compliance program build (DGN-2) engine. Runs in Node (build, check) and in the page (template __CP_ENGINE__).
// A plan is eight digits: levels 0-3 for training, monitoring, hotline and due diligence in year 1, then the same four in
// year 2. Each scheme is tracked quarter by quarter as the chance it has not started, is running undetected, or was
// found; the expected cost follows exactly. The Python twin (math/compliance.py) enumerates every start and detection
// quarter with exact fractions instead.
(function (root) {
  'use strict';
  const AREAS = ['training', 'monitoring', 'hotline', 'diligence'], NL = 4;
  function validate(D) {
    const e = [];
    for (const a of AREAS) { const L = D.levels[a]; if (!L || L.cost.length !== NL || L.cost[0] !== 0 || L.cost.some((c, i) => i && c <= L.cost[i - 1])) e.push(a + ': four rising costs from 0'); }
    if (!(D.budget > 0) || !(D.quarters === 8) || !(D.tail >= 0)) e.push('budget, 8 quarters, tail');
    for (const s of D.schemes) {
      if (!s.id || !s.name || !(s.start > 0 && s.start < 1) || !(s.harm > 0) || !(s.self > 0) || !(s.ext > s.self)) e.push((s.id || '?') + ': id, name, 0 < start < 1, harm, self < ext');
      for (const f of ['trainF', 'diligF']) if (!Array.isArray(s[f]) || s[f].length !== NL || s[f][0] !== 1 || s[f].some((x, i) => x <= 0 || x > 1 || (i && x > s[f][i - 1]))) e.push(s.id + ': ' + f + ' four falling factors from 1');
      if (!(s.wM >= 0 && s.wM <= 1 && s.wH >= 0 && s.wH <= 1)) e.push(s.id + ': weights in [0,1]');
    }
    for (const k of ['m', 'h']) if (!Array.isArray(D.detect[k]) || D.detect[k].length !== NL || D.detect[k].some((x, i) => x < 0 || x >= 1 || (i && x <= D.detect[k][i - 1]))) e.push('detect.' + k + ': four rising chances');
    return e;
  }
  function all() { const out = []; for (let n = 0; n < Math.pow(NL, 8); n++) { const p = []; let m = n; for (let i = 0; i < 8; i++) { p.unshift(m % NL); m = Math.floor(m / NL); } out.push(p); } return out; }
  const yearLv = (plan, q) => plan.slice(q < 4 ? 0 : 4, q < 4 ? 4 : 8);   // q is 0-7
  function spendYear(D, plan, y) { return AREAS.reduce((s, a, i) => s + D.levels[a].cost[plan[y * 4 + i]], 0); }
  function scheme(D, s, plan) {
    let notStarted = 1, running = 0, harm = 0, found = 0, foundCost = 0; const foundQ = [];
    for (let q = 0; q < 8; q++) {
      const lv = yearLv(plan, q);
      const st = s.start * s.trainF[lv[0]] * s.diligF[lv[3]];
      const nw = notStarted * st; notStarted -= nw; running += nw;
      harm += running * s.harm;
      const det = 1 - (1 - s.wM * D.detect.m[lv[1]]) * (1 - s.wH * D.detect.h[lv[2]]);
      const f = running * det; running -= f; found += f; foundCost += f * s.self; foundQ.push(f);
    }
    const ext = running * (s.ext + D.tail * s.harm);
    return { harm, found, foundCost, ext, open: running, cost: harm + foundCost + ext, foundQ };
  }
  function play(D, plan) {
    const y1 = spendYear(D, plan, 0), y2 = spendYear(D, plan, 1);
    const sc = D.schemes.map(s => scheme(D, s, plan));
    const expected = sc.reduce((a, r) => a + r.cost, 0);
    return { plan: plan.slice(), spend: [y1, y2], valid: y1 <= D.budget && y2 <= D.budget, program: y1 + y2, expected, total: y1 + y2 + expected, schemes: sc };
  }
  function score(r, t0, tb) { return 100 * (t0 - r.total) / (t0 - tb); }
  function refs(D) {
    const none = play(D, [0, 0, 0, 0, 0, 0, 0, 0]); let best = null, ties = 0, valid = 0, n = 0;
    for (const p of all()) { n++; const r = play(D, p); if (!r.valid) continue; valid++;
      if (!best || r.total < best.total - 1e-6) { best = r; ties = 1; } else if (Math.abs(r.total - best.total) <= 1e-6) ties++; }
    return { n, valid, none, best, ties, t0: none.total, tb: best.total };
  }
  const api = { AREAS, validate, all, play, score, refs, spendYear };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.CP = api;
})(this);
