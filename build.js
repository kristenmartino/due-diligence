// Builds build/index.html from index.src.html, the lane data, the decks and the risk sim, after validating them.
// Engines come from study-kit, pinned in vendor/study-kit/VERSION. Never edit the vendored files by hand.
// `node build.js --record` adds every current link id to published-ids.json (run after a publish).
'use strict';
const fs = require('fs');
const path = require('path');
const here = __dirname;
const { loadCraft } = require('./vendor/study-kit/tools/craft-parse.js');
const { validateSims } = require('./vendor/study-kit/tools/sims-validate.js');
const L = require('./lanes.js');
const NUM = require('./math/numbers.js');
const SRC = require('./content/sources.js');
const OUT = require('./content/outside.js');

// Id prefixes (approved Nov 29, Phase 1 outline): Craft packets DG-n, runs DGN-n, role-plays DGL-n. None of the local app
// clones uses DG-, DGN- or DGL- as an id (Measured, Nov 29); DD- is Dry Run's story deep-dives.
const PREFIX = { craft: 'DG', run: 'DGN', rp: 'DGL' };
// Some prefixes the other study apps use for packets, runs, role-plays and mock items (their published-ids.json and
// source, Measured Nov 25 and Nov 29; Dry Run uses many more for its own rooms). A Due Diligence id may not start with one of these
// followed by a dash and a digit.
const TAKEN = ['TP', 'TPN', 'TPL', 'MK', 'BR', 'BRN', 'BRL', 'BP', 'CF', 'RL', 'RN', 'FX', 'RR', 'RP', 'PK', 'RT', 'RTN', 'RTL', 'RTD', 'RTM', 'NS', 'NSN', 'NSL', 'DD'];
for (const p of Object.values(PREFIX)) if (TAKEN.indexOf(p) !== -1) { console.error('prefix ' + p + ' is used by another app'); process.exit(1); }

const errors = [];
const laneIds = [], sectionIds = [], seen = new Set();
const claim = (id, w) => { if (seen.has(id)) errors.push(w + ': duplicate id ' + id); seen.add(id); };
// Naming rule: colliding acronyms appear only in brackets after the full title, never alone.
const bareAcronym = t => /\b(CDO|CRO|CPO|CCO)\b/.test(String(t).replace(/\((CDO|CRO|CPO|CCO)\)/g, ''));
// Link ids use the dash form only (#lane-chief-risk-officer, #stage-dg-1-1).
const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const ORDER = 'chief-risk-officer,chief-compliance-officer,chief-privacy-officer';
const SIM_ROUTES = ['#run-dgn-1', '#run-dgn-2', '#run-dgn-3'];
for (const ln of L.lanes) {
  if (!ID.test(ln.id)) errors.push('lane ' + ln.id + ': bad id');
  claim(ln.id, 'lane'); laneIds.push(ln.id);
  if (!ln.name || !ln.blurb || !ln.short || !ln.color) errors.push('lane ' + ln.id + ': name, short, blurb and color required');
  for (const t of [ln.name, ln.short, ln.blurb]) if (bareAcronym(t)) errors.push('lane ' + ln.id + ': bare colliding acronym in "' + t + '"');
}
if (laneIds.join() !== ORDER) errors.push('lanes are ' + ORDER + ' in that order (got ' + laneIds.join() + ')');
if (L.lanes.filter(l => l.active).map(l => l.id).join() !== ORDER) errors.push('Phase 4: all three lanes are open');
const levelIds = (L.levels || []).map(l => l.id);
if (levelIds.join() !== 'director,vp,c-level') errors.push('levels are director, vp, c-level');
const badLevels = v => !Array.isArray(v) || !v.length || v.some(x => levelIds.indexOf(x) === -1);
for (const lane in L.sections) {
  if (laneIds.indexOf(lane) === -1) errors.push('sections for unknown lane ' + lane);
  for (const s of L.sections[lane]) {
    const id = lane + '-' + s.id;
    if (!ID.test(id)) errors.push('section ' + id + ': bad id');
    claim(id, 'section'); sectionIds.push(id);
    if (!s.title || !s.kind || !(s.phase >= 1)) errors.push('section ' + id + ': title, kind and phase required');
    if (s.kind === 'Deck' && !fs.existsSync(path.join(here, 'content', s.deck + '.js'))) errors.push('section ' + id + ': deck ' + s.deck + ' has no content file (leave DECKS_ON false in lanes.js until it exists)');
    if (s.kind === 'Mock exam' && s.route !== '#mock-privacy') errors.push('section ' + id + ': the mock route is #mock-privacy');
    if (s.kind === 'Simulation' && SIM_ROUTES.indexOf(s.route) === -1) errors.push('section ' + id + ': a simulation needs a known route');
    if (bareAcronym(s.title)) errors.push('section ' + id + ': bare colliding acronym');
  }
}
for (const lane in L.planned) {
  if (laneIds.indexOf(lane) === -1) errors.push('planned topics for unknown lane ' + lane);
  for (const p of L.planned[lane]) {
    if (!p.title || !p.kind || !(p.phase >= 2)) errors.push('planned ' + lane + ': title, kind and a phase from 2 on required (Phase 1 is built)');
    if (bareAcronym(p.title)) errors.push('planned ' + lane + ': bare colliding acronym in "' + p.title + '"');
  }
}
for (const ln of L.lanes.filter(l => l.active)) if (!(L.sections[ln.id] || []).length && !(L.planned[ln.id] || []).length) errors.push('open lane ' + ln.id + ': sections or planned topics required');

// ---- Decks (Phase 1 outline approved Nov 29: rap1 6 lessons / 15 questions / 12 cards; ecp1 5 / 12 / 10). Ported from
// North Star's build.js (Nov 29).
const FL = NUM.flat(NUM.compute()), used = new Map();
const fill = (s, w) => { try { String(s).replace(/\{\{([a-z0-9.]+)(?:\|([^}]+))?\}\}/gi, (m, k, f) => { used.set(k + '|' + (f || '0'), [k, f || '0']); if (!f && typeof FL[k] === 'number' && !Number.isInteger(FL[k])) errors.push(w + ': {{' + k + '}} is ' + FL[k] + ' but has no format, so it prints rounded to a whole number'); return ''; }); return NUM.fill(s, FL); } catch (e) { errors.push(w + ': ' + e.message); return s; } };
const BLOOM = ['Remember', 'Understand', 'Apply', 'Analyze', 'Evaluate', 'Create'];
const OUTLINE = { rap1: { counts: [3, 3, 3, 2, 2, 2], cards: 12 }, ecp1: { counts: [3, 3, 2, 2, 2], cards: 10 },
  // Phase 2 (outline approved Nov 29): the Chief Risk Officer lane complete.
  rti1: { counts: [3, 3, 2, 2, 2], cards: 10 }, sst1: { counts: [3, 3, 2, 2, 2], cards: 10 }, orr1: { counts: [3, 3, 2, 2, 2], cards: 10 },
  emr1: { counts: [3, 3, 2, 2], cards: 8 }, rcu1: { counts: [3, 3, 2, 2], cards: 8 }, crc1: { counts: [3, 3, 2, 2], cards: 8 },
  // Phase 3 (outline approved Nov 29): the compliance lane complete.
  pol1: { counts: [3, 3, 2, 2], cards: 8 }, inv1: { counts: [3, 3, 2, 2, 2], cards: 10 }, tpd1: { counts: [3, 3, 2, 2, 2], cards: 10 },
  abc1: { counts: [3, 3, 2, 2, 2], cards: 10 }, reg1: { counts: [3, 3, 2, 2], cards: 8 }, gcc1: { counts: [3, 3, 2, 2], cards: 8 },
  // Phase 4a (outline approved Nov 29): the privacy lane decks, one per CIPM domain, then the chair and privacy and AI.
  pfw1: { counts: [3, 3, 3, 3, 2], cards: 10 }, pgv1: { counts: [3, 3, 2, 2, 2], cards: 10 }, pad1: { counts: [3, 3, 2, 2, 2], cards: 10 },
  ppd1: { counts: [3, 3, 2, 2], cards: 8 }, psp1: { counts: [2, 2, 2, 2], cards: 8 }, prr1: { counts: [3, 3, 2, 2, 2], cards: 10 },
  pch1: { counts: [3, 3, 2, 2], cards: 8 }, pai1: { counts: [3, 3, 2, 2], cards: 8 } };
const TIER = /\([^()]*\b(Read|Relayed|Inferred|Computed)\b[^()]*\)\s*$/;
const words = s => String(s || '').trim().split(/\s+/).filter(Boolean).length;
const outLink = k => { if (!OUT[k]) { errors.push('unknown outside link ' + k); return null; } return OUT[k]; };
const deckIds = [].concat(...Object.values(L.sections).map(a => a.filter(s => s.kind === 'Deck').map(s => s.deck)));
// Draft check for decks not yet placed in a lane: DECKCHECK=rap1,ecp1 node build.js checks them and writes nothing.
const DECKCHECK = (process.env.DECKCHECK || '').split(',').filter(Boolean);
for (const id of DECKCHECK) if (deckIds.indexOf(id) === -1) deckIds.push(id);
const DECKS = deckIds.map(id => {
  let src;
  try { src = require('./content/' + id + '.js'); } catch (e) { errors.push('deck ' + id + ': cannot load content/' + id + '.js: ' + e.message); return null; }
  const d = src.deck || {}, o = OUTLINE[d.id], w = 'deck ' + d.id;
  if (d.id !== id) errors.push('deck ' + id + ': content/' + id + '.js declares deck id ' + d.id);
  // A deck may carry its own sources: merged into SRC, never overriding a shared key.
  for (const k in (src.sources || {})) {
    if (SRC[k]) errors.push(w + ': source key ' + k + ' already exists'); else SRC[k] = src.sources[k];
    const sv = src.sources[k];
    if (!Array.isArray(sv) || sv.length !== 3 || !/^https?:\/\//.test(sv[1]) || ['Read', 'Relayed', 'Inferred'].indexOf(sv[2]) === -1) errors.push(w + ': source ' + k + ' must be [title, url, Read|Relayed|Inferred]');
    else if (bareAcronym(sv[0])) errors.push(w + ': bare colliding acronym in source ' + k);
    if (k.indexOf(d.id) !== 0) errors.push(w + ': source key ' + k + ' should start with the deck id ' + d.id);
  }
  const sec = [].concat(...Object.keys(L.sections).map(lane => L.sections[lane].filter(s => s.deck === d.id).map(s => Object.assign({ lane }, s))))[0] || {};
  if (!o) errors.push(w + ': no approved outline');
  if (laneIds.indexOf(d.lane) === -1) errors.push(w + ': unknown lane ' + d.lane);
  if (sec.lane !== d.lane && DECKCHECK.indexOf(d.id) === -1) errors.push(w + ': its lane is ' + d.lane + ' but its section is in ' + sec.lane);
  if (!ID.test(d.id || '') || d.prefix !== d.id || d.qPrefix !== String(d.id).toUpperCase() || d.cPrefix !== String(d.id).toUpperCase() + 'C') errors.push(w + ': bad id or prefixes (prefix ' + d.id + ', qPrefix ' + String(d.id).toUpperCase() + ', cPrefix ' + String(d.id).toUpperCase() + 'C)');
  if (!d.title || bareAcronym(d.title)) errors.push(w + ': a title with no bare colliding acronym');
  claim('deck-' + d.id, w);
  const lv = (x, xw) => { if (badLevels(x.levels)) errors.push(xw + ': levels must be a non-empty list of ' + levelIds.join(', ')); return x.levels; };
  const srcLessons = src.lessons || [], srcQs = src.questions || [], srcCards = src.cards || [];
  const lessons = srcLessons.map((l, i) => {
    const lw = 'lesson ' + l.id + ' (' + d.id + ')'; claim(l.id, lw);
    if (l.id !== d.prefix + '-' + (i + 1) || !l.title || !Array.isArray(l.body) || !l.body.length) errors.push(lw + ': id ' + d.prefix + '-n in order, title and body required');
    if (l.status !== 'Draft') errors.push(lw + ': status must be Draft until Kristen reviews');
    for (const p of (l.body || [])) if (!TIER.test(p)) errors.push(lw + ': every paragraph needs a tier tag: ' + String(p).slice(0, 60));
    if (!(l.sources || []).length) errors.push(lw + ': at least one source');
    for (const k of (l.sources || [])) if (!SRC[k]) errors.push(lw + ': unknown source ' + k);
    return { id: l.id, title: l.title, status: l.status, levels: lv(l, lw), body: (l.body || []).map(p => fill(p, lw)), sources: (l.sources || []).map(k => SRC[k]).filter(Boolean), links: (l.links || []).map(outLink).filter(Boolean) };
  });
  if (o && lessons.length !== o.counts.length) errors.push(w + ': ' + o.counts.length + ' lessons in the approved outline, got ' + lessons.length);
  const lessonOf = lid => srcLessons.find(l => l.id === lid);
  const pos = [0, 0, 0, 0];
  const questions = srcQs.map((q, i) => {
    const qw = 'question ' + q.id + ' (' + d.id + ')'; claim(q.id, qw);
    if (q.id !== d.qPrefix + '-' + String(i + 1).padStart(2, '0')) errors.push(qw + ': ids must run ' + d.qPrefix + '-01.. in order');
    const les = lessonOf(q.lesson); if (!les) errors.push(qw + ': unknown lesson ' + q.lesson);
    if (BLOOM.indexOf(q.level) === -1) errors.push(qw + ': level must be one of ' + BLOOM.join(', '));
    if (!Array.isArray(q.options) || q.options.length !== 4 || !(q.answer >= 0 && q.answer < 4) || !q.why || words(q.stem) < 6) { errors.push(qw + ': stem of 6+ words, four options, an answer and a why'); return null; }
    for (let j = 0; j < 4; j++) if (j !== q.answer && !(q.whyNot && q.whyNot[j])) errors.push(qw + ': option ' + j + ' needs a whyNot');
    if (q.whyNot && q.whyNot[q.answer]) errors.push(qw + ': the answer has a whyNot');
    pos[q.answer]++;
    const levels = q.levels || (les && les.levels);
    const out = { id: q.id, levels: lv({ levels }, qw), lesson: q.lesson, level: q.level, status: q.status === undefined ? 'Draft' : q.status, stem: fill(q.stem, qw), options: q.options.map(x => fill(x, qw)), answer: q.answer, why: fill(q.why, qw), whyNot: {} };
    for (const j in (q.whyNot || {})) out.whyNot[j] = fill(q.whyNot[j], qw);
    if (new Set(out.options).size !== 4) errors.push(qw + ': two options print the same text: ' + out.options.join(' | '));
    return out;
  }).filter(Boolean);
  if (o) o.counts.forEach((n, i) => { const got = questions.filter(q => q.lesson === d.prefix + '-' + (i + 1)).length; if (got !== n) errors.push(w + ': lesson ' + d.prefix + '-' + (i + 1) + ' needs ' + n + ' questions (outline), has ' + got); });
  // Answer keys: the key is at most 1.3 × the longest distractor, strictly longest in at most 30% of a deck, and each
  // letter is keyed 20–30% of the time.
  let longest = 0;
  for (const q of questions) { const Ls = q.options.map(x => x.length), k = Ls[q.answer], other = Math.max(...Ls.filter((x, j) => j !== q.answer));
    if (k > 1.3 * other) errors.push('question ' + q.id + ' (' + d.id + '): keyed option is ' + (k / other).toFixed(2) + ' times the longest distractor (limit 1.3)');
    if (Ls.every((x, j) => j === q.answer || x < k)) longest++; }
  if (longest > Math.floor(0.3 * questions.length)) errors.push(w + ': keyed option is the longest in ' + longest + ' of ' + questions.length + ' questions (limit ' + Math.floor(0.3 * questions.length) + ')');
  { const n = questions.length, lo = Math.floor(0.2 * n), hi = Math.ceil(0.3 * n);
    if (pos.some(k => k < lo || k > hi)) errors.push(w + ': keyed answers should spread over A–D, each ' + lo + '–' + hi + ' (got ' + pos.join('/') + ')'); }
  const cards = srcCards.map((c, i) => {
    const cw = 'card ' + c.id + ' (' + d.id + ')'; claim(c.id, cw);
    if (c.id !== d.cPrefix + '-' + String(i + 1).padStart(2, '0') || !c.front || !c.back) errors.push(cw + ': id ' + d.cPrefix + '-nn in order, front and back');
    return { id: c.id, levels: lv({ levels: c.levels || levelIds.filter(x => srcLessons.some(l => (l.levels || []).indexOf(x) !== -1)) }, cw), front: fill(c.front, cw), back: fill(c.back, cw), status: c.status === undefined ? 'Draft' : c.status };
  });
  if (o && cards.length !== o.cards) errors.push(w + ': ' + o.cards + ' cards in the approved outline, got ' + cards.length);
  const ln = L.lanes.find(x => x.id === d.lane);
  return { id: d.id, title: d.title, lane: d.lane, laneShort: ln ? ln.short : d.lane, lessons, questions, cards, keyPositions: pos.join('/'), keyLongest: longest };
}).filter(Boolean);
for (const dk of DECKS) for (const t of [dk.title].concat(...dk.lessons.map(l => l.body.concat([l.title])), ...dk.questions.map(q => [q.stem, q.why].concat(q.options, Object.values(q.whyNot))), ...dk.cards.map(c => [c.front, c.back]))) {
  if (/\{\{|NaN|undefined|Infinity/.test(t)) errors.push('deck ' + dk.id + ': unfilled or bad number in: ' + String(t).slice(0, 80));
  if (bareAcronym(t)) errors.push('deck ' + dk.id + ': bare colliding acronym in: ' + String(t).slice(0, 80));
}
// CIPM coverage (Body of Knowledge v4.2.0, Read Nov 29): each domain deck's lessons tag the competencies they teach, and
// together they cover every competency of the domain.
const CIPM = { pfw1: ['I.A', 'I.B', 'I.C'], pgv1: ['II.A', 'II.B', 'II.C', 'II.D'], pad1: ['III.A', 'III.B', 'III.C', 'III.D', 'III.E'],
  ppd1: ['IV.A', 'IV.B', 'IV.C'], psp1: ['V.A', 'V.B', 'V.C'], prr1: ['VI.A', 'VI.B', 'VI.C'] };
for (const id in CIPM) { if (deckIds.indexOf(id) === -1) continue; let src; try { src = require('./content/' + id + '.js'); } catch (e) { continue; }
  const got = new Set([].concat(...(src.lessons || []).map(l => l.comp || [])));
  for (const c of got) if (CIPM[id].indexOf(c) === -1) errors.push('deck ' + id + ': competency ' + c + ' is outside its domain');
  for (const c of CIPM[id]) if (!got.has(c)) errors.push('deck ' + id + ': no lesson covers CIPM competency ' + c); }
const GAMES = [];   // sim ids, filled by the sim blocks below
const lessonIdSet = new Set([].concat(...DECKS.map(d => d.lessons.map(l => l.id))));

// ---- Numbers and the risk sim: JS against Python (math/check.js)
const mc = require('./math/check.js').check(Array.from(used.values()));
if (mc.errs.length) errors.push('math cross-check failed:\n  ' + mc.errs.slice(0, 20).join('\n  '));

// ---- Shared helpers for the sims (from Run Rate's build.js)
const usd0 = d => '$' + Math.round(d).toLocaleString('en-US');
const listText = (a, c) => a.length <= 1 ? a.join('') : a.slice(0, -1).join(', ') + ' ' + (c || 'and') + ' ' + a[a.length - 1];
const simText = (C, V, w) => {
  const f = (t, ww) => t.replace(/\{([A-Za-z0-9]+)\}/g, (m, k) => { if (!(k in V)) { errors.push(w + ' ' + ww + ': unknown {' + k + '}'); return m; } return String(V[k]); });
  C.lesson.forEach((p, i) => { if (!TIER.test(p)) errors.push(w + ' lesson ' + (i + 1) + ': needs a tier tag'); });
  for (const [id] of C.links) if (!lessonIdSet.has(id)) errors.push(w + ': unknown lesson ' + id);
  if (badLevels(C.levels)) errors.push(w + ': bad levels');
  if (C.status !== 'Draft') errors.push(w + ': Draft until Kristen reviews');
  for (const k of C.sources) if (!SRC[k]) errors.push(w + ': unknown source ' + k);
  const out = { id: C.id, title: C.title, status: C.status, levels: C.levels, blurb: f(C.blurb, 'blurb'), briefing: C.briefing.map((p, i) => f(p, 'briefing ' + i)), lesson: C.lesson.map((p, i) => f(p, 'lesson ' + i)),
    links: C.links, outside: C.outside.map(outLink).filter(Boolean), sources: C.sources.map(k => SRC[k]) };
  for (const t of [out.title, out.blurb].concat(out.briefing, out.lesson)) { if (/\{[A-Za-z0-9]+\}|NaN|undefined|null/.test(t)) errors.push(w + ': unfilled text: ' + t.slice(0, 60)); if (bareAcronym(t)) errors.push(w + ': bare colliding acronym in: ' + t.slice(0, 60)); }
  return { out, f };
};

// ---- Risk mitigation and insurance (DGN-1): engine math/risk.js, checked against math/risk.py above. Every claim the
// debrief makes is asserted here from the engine.
const RK = require('./math/risk.js'), RKD = require('./data/risk.json'), RKC = require('./content/risk.js');
claim(RKC.id, 'game'); GAMES.push(RKC.id);
const risk = (() => {
  const w = 'risk', R = mc.risk, B = R.best, rs = RKD.risks, I = RKD.insurance, ix = id => rs.findIndex(r => r.id === id);
  const sc = r => RK.score(r, R.t0, R.tb).toFixed(1), LV = ['none', 'light', 'standard', 'strong'];
  const bestBy = f => { let b = null; for (const p of RK.all()) { if (!f(p)) continue; const r = RK.play(RKD, p); if (r.valid && (!b || r.total < b.total)) b = r; } return b; };
  let cheap = null; for (const p of RK.all()) { const r = RK.play(RKD, p); if (!cheap || r.total < cheap.total) cheap = r; }
  let insOnly = null; for (let g = 0; g < 9; g++) { const r = RK.play(RKD, [0, 0, 0, 0, 0, 0, g]); if (!insOnly || r.tail < insOnly.tail || (r.tail === insOnly.tail && r.total < insOnly.total)) insOnly = r; }
  const lowRet = bestBy(p => p[6] < 3), maxMit = bestBy(p => p.slice(0, 6).every(x => x === 3)), none = R.nothing;
  const CRASH = ix('crash'), SUP = ix('supplier'), bp = B.plan;
  const el = (i, l) => rs[i].levels[l].p * rs[i].levels[l].loss;
  const lightIds = rs.filter((r, i) => bp[i] === 1).map(r => r.id), acceptIds = rs.filter((r, i) => bp[i] === 0).map(r => r.id);
  const unins = rs.filter(r => !r.insurable), insr = rs.filter(r => r.insurable);
  // Design rules: a unique best, doing nothing breaks the appetite and costs more than the best plan.
  if (R.ties !== 1) errors.push(w + ': the best plan should be unique (' + R.ties + ')');
  if (!(none.valid === false && R.t0 > R.tb)) errors.push(w + ': doing nothing should break the appetite and cost more than the best plan');
  if (!(R.valid > 0 && R.valid < R.n)) errors.push(w + ': the appetite should rule out some plans and allow others');
  // Lesson 1: the best plan's shape: light on the uninsurable risks and ransomware, nothing on the accident and the supplier, the top retention.
  if (!(lightIds.join() === 'ransom,customer,fine,fuel' && acceptIds.join() === 'crash,supplier' && Math.floor(bp[6] / 3) === 2 && B.tail <= RKD.appetite.cap)) errors.push(w + ' lesson 1: the best plan should be light on ransom, customer, fine and fuel, none on crash and supplier, with the highest retention (got ' + bp.join('') + ')');
  // Lesson 2: light mitigations in the best plan each save more expected loss than they cost.
  if (!lightIds.every(id => { const i = ix(id); return el(i, 0) - el(i, 1) > rs[i].levels[1].cost; })) errors.push(w + ' lesson 2: each light mitigation in the best plan should save more than it costs');
  // Lesson 3: insurance alone cannot meet the appetite.
  if (insOnly.valid || !unins.length) errors.push(w + ' lesson 3: no plan without mitigation should meet the appetite');
  // Lesson 4: crash light costs more than it saves, and every plan that mitigates crash costs more than the best.
  const crashL1 = bestBy(p => p[CRASH] === 1);
  if (!(rs[CRASH].insurable && rs[CRASH].levels[1].cost > el(CRASH, 0) - el(CRASH, 1) && [1, 2, 3].every(l => bestBy(p => p[CRASH] === l).total > R.tb))) errors.push(w + ' lesson 4: mitigating the accident should cost more than it saves at every level');
  // Lesson 5: supplier light costs more than it saves and its loss sits under the best retention.
  if (!(rs[SUP].levels[1].cost > el(SUP, 0) - el(SUP, 1) && rs[SUP].levels[0].loss <= B.retention && bp[SUP] === 0)) errors.push(w + ' lesson 5: the supplier risk should be kept: light costs more than it saves and the loss sits under the retention');
  // Lesson 6: the cheapest plan of all keeps the best plan's mitigation, buys a lower limit and breaks the appetite.
  if (!(!cheap.valid && cheap.plan.slice(0, 6).join('') === bp.slice(0, 6).join('') && Math.floor(cheap.plan[6] / 3) === Math.floor(bp[6] / 3) && cheap.limit < B.limit && cheap.total < R.tb)) errors.push(w + ' lesson 6: the cheapest plan should differ from the best only by a lower limit and break the appetite');
  // Lesson 7: the lowest-retention plan pays more premium; mitigating everything at strong scores below zero.
  if (!(lowRet.premium > B.premium && lowRet.retention === I.retentions[0] && RK.score(maxMit, R.t0, R.tb) < 0 && RK.score(lowRet, R.t0, R.tb) < 100)) errors.push(w + ' lesson 7: low retention should cost more premium; strong everywhere should score below 0');
  if (!(+sc(lowRet) < 100 && +sc(maxMit) < +sc(lowRet))) errors.push(w + ': rounded scores lose their order');
  const pct = x => Math.round(x * 100) + '%';
  const V = { company: RKD.company, cap: usd0(RKD.appetite.cap), noneTail: usd0(none.tail), noneTotal: usd0(none.total), nValid: R.valid.toLocaleString('en-US'), nPlans: R.n.toLocaleString('en-US'),
    riskText: listText(rs.map(r => r.name.toLowerCase() + ' (' + pct(r.levels[0].p) + ' a year, ' + usd0(r.levels[0].loss) + ')')),
    insurableText: listText(insr.map(r => r.name.toLowerCase())), uninsurableText: listText(unins.map(r => r.name)).replace(/^./, c => c.toUpperCase()),
    retText: listText(I.retentions.map(usd0), 'or'), limText: listText(I.limits.map(usd0), 'or'), loadPct: pct(I.loading),
    bestLight: listText(lightIds.map(id => rs[ix(id)].name.toLowerCase())), bestAccept: listText(acceptIds.map(id => rs[ix(id)].name.toLowerCase())),
    bestRet: usd0(B.retention), bestLim: usd0(B.limit), bestMit: usd0(B.mitigation), bestPrem: usd0(B.premium), bestKept: usd0(B.eRet), bestTotal: usd0(B.total), bestTail: usd0(B.tail),
    insOnlyTail: usd0(insOnly.tail),
    crashName: rs[CRASH].name, crashL1Cost: usd0(rs[CRASH].levels[1].cost), crashL1Save: usd0(el(CRASH, 0) - el(CRASH, 1)), crashL1Best: usd0(crashL1.total), crashL1Gap: usd0(crashL1.total - R.tb),
    supplierName: rs[SUP].name, supL1Cost: usd0(rs[SUP].levels[1].cost), supL1Save: usd0(el(SUP, 0) - el(SUP, 1)), supLoss: usd0(rs[SUP].levels[0].loss),
    cheapLim: usd0(cheap.limit), cheapGap: usd0(R.tb - cheap.total), cheapTail: usd0(cheap.tail),
    lowRet: usd0(lowRet.retention), lowRetScore: sc(lowRet), lowRetPrem: usd0(lowRet.premium), maxMitScore: sc(maxMit) };
  const { out } = simText(RKC, V, w);
  for (const r of rs) if (bareAcronym(r.name)) errors.push(w + ': bare colliding acronym in risk ' + r.id);
  const text = p => rs.map((r, i) => r.name + ' ' + LV[p[i]]).join(', ') + '; retention ' + usd0(I.retentions[Math.floor(p[6] / 3)]) + ', limit ' + usd0(I.limits[p[6] % 3]);
  const ref = { best: B, cheap, lowRet, maxMit };
  return Object.assign(out, { data: RKD, t0: R.t0, tb: R.tb, nValid: R.valid, compared: R.compared, noneTail: none.tail, noneTotal: none.total,
    ref: Object.keys(ref).map(k => { const r = ref[k]; return { k, plan: r.plan, text: text(r.plan), valid: r.valid, total: r.total, tail: r.tail, mitigation: r.mitigation, premium: r.premium, kept: r.eRet, score: RK.score(r, R.t0, R.tb) }; }) });
})();

// ---- Compliance program build (DGN-2): engine math/compliance.js, checked against math/compliance.py above. Every claim
// the debrief makes is asserted here from the engine.
const CP = require('./math/compliance.js'), CPD = require('./data/compliance.json'), CPC = require('./content/compliance.js');
claim(CPC.id, 'game'); GAMES.push(CPC.id);
const compliance = (() => {
  const w = 'compliance', R = mc.compliance, B = R.best, A = CP.AREAS, LVN = ['none', 'light', 'standard', 'strong'];
  const sc = r => CP.score(r, R.t0, R.tb).toFixed(1);
  const bestBy = f => { let b = null; for (const p of CP.all()) { if (!f(p)) continue; const r = CP.play(CPD, p); if (r.valid && (!b || r.total < b.total)) b = r; } return b; };
  const same = bestBy(p => p.slice(0, 4).join('') === p.slice(4).join('')), front = bestBy(p => CP.spendYear(CPD, p, 0) > CP.spendYear(CPD, p, 1));
  const noDd = bestBy(p => p[3] === 0 && p[7] === 0), mon = bestBy(p => p[1] > 0 && p[5] > 0), noHot = bestBy(p => p[2] === 0 && p[6] === 0), noTrain = bestBy(p => p[0] === 0 && p[4] === 0);
  const allDd = CP.play(CPD, [0, 0, 0, 3, 0, 0, 0, 3]), maxS = bestBy(p => CP.spendYear(CPD, p, 0) === CPD.budget && CP.spendYear(CPD, p, 1) === CPD.budget), none = R.none, bp = B.plan;
  if (R.ties !== 1) errors.push(w + ': the best plan should be unique');
  if (!(R.t0 > R.tb)) errors.push(w + ': doing nothing should cost more than the best plan');
  if (!(R.valid > 0 && R.valid < R.n)) errors.push(w + ': the budget should rule out some plans and allow others');
  // Lesson 1: no monitoring in either year.
  if (!(bp[1] === 0 && bp[5] === 0)) errors.push(w + ' lesson 1: the best plan should never fund monitoring');
  // Lesson 2: open chances fall for every scheme.
  if (!B.schemes.every((x, i) => x.open < none.schemes[i].open)) errors.push(w + ' lesson 2: the best plan should lower every scheme\'s chance of running past quarter 8');
  // Lesson 3: no hotline and monitoring-both-years both score below 100 and below the best.
  if (!(noHot.total > R.tb && mon.total > R.tb && +sc(noHot) < 100 && +sc(mon) < 100)) errors.push(w + ' lesson 3: no hotline and monitoring in both years should both score below the best');
  // Lesson 4: the best spends more in year 2; same-both-years and front-loaded plans score lower.
  if (!(B.spend[1] > B.spend[0] && same.total > R.tb && front.total > R.tb && +sc(same) < 100 && +sc(front) < 100)) errors.push(w + ' lesson 4: the best should spend more in year 2, and same and front-loaded plans score lower');
  // Lesson 5: all into due diligence and full budget both years score lower; all-DD leaves the other two schemes as open as doing nothing.
  const othersOpen = CPD.schemes.every((s, i) => s.id === 'agent' || Math.abs(allDd.schemes[i].open - none.schemes[i].open) < 1e-12);
  if (!(allDd.valid && +sc(allDd) < +sc(maxS) && maxS.total > R.tb && othersOpen)) errors.push(w + ' lesson 5: all into due diligence should score below the full-budget plan and leave the other schemes untouched');
  // Lesson 6: only the agent scheme responds to due diligence.
  if (!(CPD.schemes.filter(s => s.diligF.some(x => x < 1)).map(s => s.id).join() === 'agent' && noDd.total > R.tb && noTrain.total > R.tb)) errors.push(w + ' lesson 6: due diligence should act only on the agent scheme, and dropping it or training should cost more');
  const usd = d => '$' + Math.round(d).toLocaleString('en-US'), pct = x => Math.round(x * 100) + '%';
  const yearText = y => listText(A.map((a, i) => [a, bp[y * 4 + i]]).filter(x => x[1] > 0).map(x => LVN[x[1]] + ' ' + ({ training: 'training', monitoring: 'monitoring', hotline: 'hotline', diligence: 'due diligence' })[x[0]]));
  const costText = a => CPD.levels[a].cost.slice(1).map(usd).join(', ') + ' a year';
  const V = { company: CPD.company, budget: usd(CPD.budget), tail: CPD.tail, nValid: R.valid.toLocaleString('en-US'), nPlans: R.n.toLocaleString('en-US'),
    schemeText: listText(CPD.schemes.map(s => s.name.charAt(0).toLowerCase() + s.name.slice(1))),
    trainCost: costText('training'), monCost: costText('monitoring'), hotCost: costText('hotline'), ddCost: costText('diligence'),
    bestY1: yearText(0), bestY2: yearText(1), bestY1Spend: usd(B.spend[0]), bestY2Spend: usd(B.spend[1]), bestExp: usd(B.expected), bestTotal: usd(B.total), noneTotal: usd(none.total),
    noneOpen: listText(none.schemes.map(x => pct(x.open))), bestOpen: listText(B.schemes.map(x => pct(x.open))),
    noHotScore: sc(noHot), monScore: sc(mon), sameScore: sc(same), frontScore: sc(front), allDdScore: sc(allDd), maxScore: sc(maxS), noDdScore: sc(noDd), noTrainScore: sc(noTrain) };
  const { out } = simText(CPC, V, w);
  for (const s of CPD.schemes) if (bareAcronym(s.name)) errors.push(w + ': bare colliding acronym in scheme ' + s.id);
  const text = p => ['Year 1', 'Year 2'].map((y, k) => y + ': ' + A.map((a, i) => a + ' ' + LVN[p[k * 4 + i]]).join(', ')).join('; ');
  const ref = { best: B, same, front, allDd, maxSpend: maxS };
  return Object.assign(out, { data: CPD, t0: R.t0, tb: R.tb, nValid: R.valid, compared: R.compared,
    ref: Object.keys(ref).map(k => { const r = ref[k]; return { k, plan: r.plan, text: text(r.plan), valid: r.valid, total: r.total, program: r.program, expected: r.expected, spend: r.spend, score: CP.score(r, R.t0, R.tb) }; }) });
})();

// ---- Breach response clock (DGN-3): engine math/breach.js, checked against math/breach.py above. Every claim the debrief
// makes is asserted here from the engine.
const BR = require('./math/breach.js'), BRD = require('./data/breach.json'), BRC = require('./content/breach.js');
claim(BRC.id, 'game'); GAMES.push(BRC.id);
const breach = (() => {
  const w = 'breach', R = mc.breach, B = R.best, bp = B.plan;
  const sc = r => BR.score(r, R.tw, R.tb).toFixed(1);
  const bestBy = f => { let b = null; for (const p of BR.all()) { if (!f(p)) continue; const r = BR.play(BRD, p); if (r.valid && (!b || r.total < b.total)) b = r; } return b; };
  const watch = bestBy(p => p[0] === 2), image = bestBy(p => p[0] === 1), internal = bestBy(p => p[1] === 0), outside = bestBy(p => p[1] === 1),
    phased = bestBy(p => p[2] === 0), hold = bestBy(p => p[2] === 2), early = bestBy(p => p[3] === 0), noMon = bestBy(p => p[3] === 2), report = bestBy(p => p[3] === 3);
  const invalid = BR.all().filter(p => !BR.play(BRD, p).valid);
  if (R.ties !== 1) errors.push(w + ': the best plan should be unique');
  // Lesson 1: isolate now, rush forensics, notify when confirmed, confirmed group with monitoring.
  if (bp.join('') !== '0211') errors.push(w + ' lesson 1: the best plan should be 0211 (got ' + bp.join('') + ')');
  // Lesson 2: watching and imaging score lower; imaging confirms sooner than the best plan.
  if (!(watch.total > R.tb && image.total > R.tb && image.confirm < B.confirm && image.records > B.records && watch.records > image.records)) errors.push(w + ' lesson 2: watching and imaging should cost more; imaging confirms sooner and leaks more');
  // Lesson 3: internal confirms after 72, only valid with phased notice, notifies a wider group; outside at normal pace scores below the best.
  const intOk = BR.all().filter(p => p[1] === 0 && BR.play(BRD, p).valid).every(p => p[2] !== 1) && invalid.every(p => p[1] === 0 && p[2] === 1);
  if (!(internal.confirm > BRD.deadline && intOk && BRD.steps[1].options[0].reach > BRD.steps[1].options[2].reach && outside.total > R.tb && internal.total > outside.total)) errors.push(w + ' lesson 3: internal team claims');
  // Lesson 4: phased costs only its extra work when confirmed in time; hold scores lower.
  if (!(BRD.steps[0].options[1].delay === 0 && BRD.steps[0].options[1].isolate === 6 && BRD.steps[0].options[2].isolate === 24 && BRD.steps[0].options[0].isolate === 0 && BRD.harm.monitorF === 0.5)) errors.push(w + ' briefing: containment hours and the monitoring factor are stated in the text');
  if (!(Math.abs(phased.total - R.tb - BRD.steps[2].options[0].cost) < 1e-6 && hold.total > phased.total && B.confirm <= BRD.deadline)) errors.push(w + ' lesson 4: phased and hold claims');
  // Lesson 5: early, no monitoring and waiting for the report all score lower; the report misses the state deadline; early over-notifies.
  if (!(early.total > R.tb && noMon.total > R.tb && report.total > noMon.total && report.indivHour > BRD.stateDeadline && early.notify > B.notify)) errors.push(w + ' lesson 5: notice claims');
  const usd = d => '$' + Math.round(d).toLocaleString('en-US'), pct = x => Math.round(x * 100) + '%';
  const inv = BRD.steps[1].options;
  const V = { company: BRD.company, nInvalid: invalid.length, nPlans: R.n,
    investText: listText(inv.map(o => o.label.charAt(0).toLowerCase() + o.label.slice(1) + ' (' + (o.cost ? usd(o.cost) : 'no extra cost') + ', facts confirmed around hour ' + o.confirm + ' before containment)'), 'or'),
    scopeText: listText(BRD.scope.map(s => s.records.toLocaleString('en-US') + ' (' + pct(s.p) + ' chance)'), 'or'), sensP: pct(BRD.sensitive.p), sensShare: pct(BRD.sensitive.share),
    watchFactor: BRD.steps[0].options[2].factor, imageFactor: BRD.steps[0].options[1].factor,
    holdCost: usd(BRD.steps[2].options[2].cost), phasedCost: usd(BRD.steps[2].options[0].cost), noticeCost: usd(BRD.noticeCost), overCost: usd(BRD.overCost), monitorCost: usd(BRD.monitorCost),
    stateDays: BRD.stateDeadline / 24, stateFine: usd(BRD.stateFine),
    isolateDelay: BRD.steps[0].options[0].delay, watchSave: -BRD.steps[0].options[2].delay, largest: Math.max.apply(null, BRD.scope.map(x => x.records)).toLocaleString('en-US'),
    harmBase: usd(BRD.harm.base), harmSens: usd(BRD.harm.sensitive), harmHours: BRD.harm.hours, harmCap: BRD.harm.cap,
    bestConfirm: B.confirm, bestSpend: usd(B.spend), bestTotal: usd(B.total), worstTotal: usd(R.tw),
    watchScore: sc(watch), imageConfirm: image.confirm, imageScore: sc(image), internalScore: sc(internal), outsideScore: sc(outside),
    phasedScore: sc(phased), holdScore: sc(hold), earlyScore: sc(early), noMonScore: sc(noMon), reportScore: sc(report) };
  const { out } = simText(BRC, V, w);
  for (const st of BRD.steps) for (const o of st.options) if (bareAcronym(o.label)) errors.push(w + ': bare colliding acronym in an option');
  const text = p => BRD.steps.map((st, i) => st.title + ': ' + st.options[p[i]].label).join('; ');
  const ref = { best: B, watch, internal, hold, early, report };
  return Object.assign(out, { data: BRD, tw: R.tw, tb: R.tb, nValid: R.valid, compared: R.compared,
    ref: Object.keys(ref).map(k => { const r = ref[k]; return { k, plan: r.plan, text: text(r.plan), valid: r.valid, total: r.total, spend: r.spend, expected: r.expected, confirm: r.confirm, authHour: r.authHour, score: BR.score(r, R.tw, R.tb) }; }) });
})();

// Engines (Phase 4c, decision 5 approved Nov 30): Craft packets DG-n (content/craft/dg-n.js + craft-src/*.md, numbers filled
// from math/ into build/craft/) and role-plays DGL-n (content/roleplay/dgl-n.js), validated by study-kit's tools, as in
// North Star. Each item carries lane, section and levels; each stage carries the level it practises. Each item sits in its
// own chair's lane.
const listJs = d => fs.existsSync(path.join(here, d)) ? fs.readdirSync(path.join(here, d)).filter(x => /\.js$/.test(x)).sort((a, b) => a.localeCompare(b, 'en', { numeric: true })) : [];
const craftDefs = listJs('content/craft').map(f => require('./content/craft/' + f));
const craftDir = path.join(here, 'build', 'craft'); fs.mkdirSync(craftDir, { recursive: true });
for (const d of craftDefs) {
  try { fs.writeFileSync(path.join(craftDir, d.file), fill(fs.readFileSync(path.join(here, 'craft-src', d.file), 'utf8'), 'packet ' + d.id)); } catch (e) { errors.push('packet ' + d.id + ': ' + e.message); }
  for (const st of d.stages) st.checklist = st.checklist.map(x => fill(x, 'stage ' + st.id));
}
const craft = loadCraft(craftDefs, { dir: craftDir, idPrefix: PREFIX.craft, lessonIds: lessonIdSet, takenIds: new Set() });
errors.push(...craft.errors);
const rpDefs = listJs('content/roleplay').map(f => require('./content/roleplay/' + f)(fill));
const sims = validateSims({ runs: [], roleplays: rpDefs, runPrefix: PREFIX.run, rpPrefix: PREFIX.rp, lessonIds: lessonIdSet, takenIds: new Set(craft.ids.concat(GAMES)) });
errors.push(...sims.errors);
for (const x of [].concat(craftDefs, rpDefs)) {
  if (sectionIds.indexOf(x.lane + '-' + x.section) === -1) errors.push(x.id + ': unknown section ' + x.lane + '-' + x.section);
  if (badLevels(x.levels)) errors.push(x.id + ': levels must be a non-empty list of director, vp, c-level');
  if (x.status !== 'Draft') errors.push(x.id + ': Draft until Kristen reviews');
}
for (const d of craftDefs) for (const st of d.stages) if (['director', 'vp', 'c-level'].indexOf(st.level) === -1) errors.push(st.id + ': stage level must be director, vp or c-level');
for (const p of craft.packets) { const d = craftDefs.find(x => x.id === p.id); p.lane = d.lane; p.levels = d.levels; p.section = d.section; p.status = d.status; p.outside = (d.outside || []).map(outLink).filter(Boolean); p.stages.forEach((st, i) => { st.level = d.stages[i].level; }); }
const ptexts = [].concat(...craft.packets.map(p => [JSON.stringify(p.outside), p.title, p.role, p.blurb, JSON.stringify(p.lead), JSON.stringify(p.sections), JSON.stringify(p.key), JSON.stringify(p.grading), p.taskLead, p.planted].concat(p.taskList, p.stages.map(st => JSON.stringify(st)))), sims.roleplays.map(r => JSON.stringify(r)));
for (const t of ptexts) {
  if (/\{\{|NaN|Infinity|undefined/.test(t)) errors.push('unfilled or bad number in a packet or role-play: ' + String(t).slice(0, 80));
  if (bareAcronym(t)) errors.push('bare colliding acronym in a packet or role-play: ' + String(t).slice(0, 80));
}
for (const id of [].concat(craft.ids, sims.ids, GAMES)) if (TAKEN.some(p => new RegExp('^' + p + '-\\d').test(id))) errors.push(id + ': starts with a prefix another app uses');

// ---- Timed mock and held-out pool (Phase 4b; Phase 4 decision 4A, approved Nov 29). CIPM, Body of Knowledge v4.2.0
// (Read Nov 29): 90 questions in 2.5 hours (IAPP FAQs); 100–500 scale, 300 to pass; a break offered halfway, each half
// with half the time (Candidate Handbook v5.3.2). The pool's counts by domain and competency are the blueprint's range
// midpoints scaled to 90 by largest remainder (BP below holds the blueprint ranges). Pool files content/pool/<deck>.js,
// one per domain deck, mock only: never in lessons, practice or cards. Ids DGM-<DECK>-NN (unused elsewhere, Measured
// Nov 30). Item: [lesson, competency, level, stem, right, [wrong...], why, [why not for each wrong option]]. A single-answer
// item has one right answer and three wrong; a multi-select item has two right answers (an array) and three wrong, and the
// learner picks exactly two (all or nothing, as IAPP scores them). Right answers are placed from fixed cycles started at a
// different point in each deck. POOLCHECK=pfw1,... checks drafts and writes nothing.
const BP = { pfw1: { 'I.A': [4, 6], 'I.B': [4, 6], 'I.C': [5, 7] }, pgv1: { 'II.A': [6, 8], 'II.B': [1, 3], 'II.C': [2, 4], 'II.D': [1, 3] },
  pad1: { 'III.A': [3, 5], 'III.B': [1, 3], 'III.C': [0, 2], 'III.D': [3, 5], 'III.E': [2, 4] }, ppd1: { 'IV.A': [4, 6], 'IV.B': [1, 3], 'IV.C': [3, 5] },
  psp1: { 'V.A': [1, 3], 'V.B': [1, 3], 'V.C': [3, 5] }, prr1: { 'VI.A': [5, 7], 'VI.B': [3, 5], 'VI.C': [1, 3] } };
const BP_DOMAIN = { pfw1: [14, 18], pgv1: [12, 16], pad1: [12, 16], ppd1: [9, 13], psp1: [7, 9], prr1: [10, 14] };
const MULTI = { pfw1: 2, pgv1: 2, pad1: 2, ppd1: 1, psp1: 1, prr1: 1 };   // multi-select items per deck (9 of 90)
const lrScale = (T, mids) => { const ks = Object.keys(mids), S = ks.reduce((a, k) => a + mids[k], 0), raw = {}, out = {}; let left = T;
  ks.forEach(k => { raw[k] = T * mids[k] / S; out[k] = Math.floor(raw[k]); left -= out[k]; });
  ks.slice().sort((a, b) => (raw[b] - out[b]) - (raw[a] - out[a]) || mids[b] - mids[a]).forEach(k => { if (left > 0) { out[k]++; left--; } }); return out; };
const POOLCHECK = (process.env.POOLCHECK || '').split(',').filter(Boolean);
const MOCK = (() => {
  const order = Object.keys(BP), mid = r => (r[0] + r[1]) / 2;
  const draw = lrScale(90, Object.fromEntries(order.map(id => [id, mid(BP_DOMAIN[id])])));
  const comp = {}; order.forEach(id => { comp[id] = lrScale(draw[id], Object.fromEntries(Object.keys(BP[id]).map(c => [c, mid(BP[id][c])]))); });
  // Assertions on the plan approved in the outline: I 19, II 17, III 17, IV 13, V 10, VI 14.
  if (order.map(id => draw[id]).join() !== '19,17,17,13,10,14') errors.push('mock: domain counts should be 19,17,17,13,10,14 (got ' + order.map(id => draw[id]).join() + ')');
  const CYCLE = [2, 0, 3, 1, 1, 3, 0, 2, 3, 1, 2, 0, 0, 2, 1, 3], PAIRS = [[0, 3], [1, 4], [2, 3], [0, 2], [1, 3], [0, 4], [2, 4], [1, 2], [3, 4], [0, 1]];
  const pool = {}, sec = (L.sections['chief-privacy-officer'] || []);
  const files = order.filter(id => fs.existsSync(path.join(here, 'content', 'pool', id + '.js')));
  const placed = sec.some(x => x.kind === 'Mock exam');
  if (placed && files.length !== order.length) errors.push('mock pool: files for ' + (files.join(', ') || 'none') + ' only; all six are needed');
  for (const id of files) {
    const dk = DECKS.find(k => k.id === id), w = 'mock pool ' + id, pos = [0, 0, 0, 0], byComp = {}; let list, multi = 0, singles = 0, longest = 0;
    try { list = require('./content/pool/' + id + '.js'); } catch (e) { errors.push(w + ': cannot load: ' + e.message); continue; }
    if (!Array.isArray(list) || list.length !== draw[id]) errors.push(w + ': ' + draw[id] + ' questions needed, has ' + ((list || []).length || 0));
    const di = order.indexOf(id);
    pool[id] = (list || []).map((it, i) => {
      const [lesson, cp, level, stem, right, wrong, why, whyNot] = it, qid = 'DGM-' + id.toUpperCase() + '-' + String(i + 1).padStart(2, '0'), qw = 'mock question ' + qid;
      claim(qid, qw);
      const les = dk && dk.lessons.find(l => l.id === lesson);
      if (!les) errors.push(qw + ': unknown lesson ' + lesson);
      if (!BP[id][cp]) errors.push(qw + ': competency ' + cp + ' is not in this domain'); else byComp[cp] = (byComp[cp] || 0) + 1;
      if (BLOOM.indexOf(level) === -1) errors.push(qw + ': level must be one of ' + BLOOM.join(', '));
      const isMulti = Array.isArray(right);
      if ((isMulti && right.length !== 2) || !Array.isArray(wrong) || wrong.length !== 3 || !Array.isArray(whyNot) || whyNot.length !== 3 || !right || !why || words(stem) < 6) { errors.push(qw + ': stem, a right answer (or two), three wrong options, a why and three why-nots'); return null; }
      let options, answer;
      if (isMulti) { multi++; const pr = PAIRS[(multi - 1 + 3 * di) % PAIRS.length]; options = []; let r = 0, x = 0; for (let j = 0; j < 5; j++) options.push(pr.indexOf(j) !== -1 ? right[r++] : wrong[x++]); answer = pr.slice();
        if (!/ Select 2\.$/.test(stem)) errors.push(qw + ': a multi-select stem ends with " Select 2."'); }
      else { const at = CYCLE[(singles + 5 * di) % CYCLE.length]; singles++; options = wrong.slice(); options.splice(at, 0, right); answer = at; pos[at]++; }
      const wn = {}; let k = 0; for (let j = 0; j < options.length; j++) if (isMulti ? answer.indexOf(j) === -1 : j !== answer) wn[j] = fill(whyNot[k++], qw);
      const o = { id: qid, deck: id, held: true, lesson, comp: cp, level, levels: les ? les.levels : [], status: 'Draft', multi: isMulti ? 2 : 0, stem: fill(stem, qw), options: options.map(x => fill(x, qw)), answer, why: fill(why, qw), whyNot: wn };
      if (new Set(o.options).size !== o.options.length) errors.push(qw + ': two options print the same text');
      const dup = dk && dk.questions.find(q => q.stem === o.stem); if (dup) errors.push(qw + ': same stem as deck question ' + dup.id);
      const Ls = o.options.map(x => x.length), keys = isMulti ? answer : [answer], other = Math.max(...Ls.filter((x, j) => keys.indexOf(j) === -1));
      for (const kk of keys) if (Ls[kk] > 1.3 * other) errors.push(qw + ': a keyed option is ' + (Ls[kk] / other).toFixed(2) + ' times the longest distractor (limit 1.3)');
      if (!isMulti && Ls.every((x, j) => j === answer || x < Ls[answer])) longest++;
      for (const t of [o.stem, o.why].concat(o.options, Object.values(o.whyNot))) { if (/\{\{|NaN|undefined|Infinity/.test(t)) errors.push(qw + ': unfilled or bad number'); if (bareAcronym(t)) errors.push(qw + ': bare colliding acronym'); }
      return o;
    }).filter(Boolean);
    if (multi !== MULTI[id]) errors.push(w + ': ' + MULTI[id] + ' multi-select questions planned, has ' + multi);
    for (const c of Object.keys(BP[id])) if ((byComp[c] || 0) !== comp[id][c]) errors.push(w + ': competency ' + c + ' needs ' + comp[id][c] + ' questions, has ' + (byComp[c] || 0));
    const lo = Math.floor(0.2 * singles), hi = Math.ceil(0.3 * singles);
    if (pos.some(x => x < lo || x > hi)) errors.push(w + ': single-answer keys should spread over A–D, each ' + lo + '–' + hi + ' (got ' + pos.join('/') + ')');
    if (longest > Math.floor(0.3 * singles)) errors.push(w + ': keyed option is the longest in ' + longest + ' of ' + singles + ' (limit ' + Math.floor(0.3 * singles) + ')');
  }
  const total = order.reduce((a, id) => a + draw[id], 0);
  return { id: 'cipm-mock', title: 'CIPM-shaped timed mock', status: 'Draft', minutes: 150, halves: 2, breakMin: 15, total, draw, comp, order, placed,
    lane: 'chief-privacy-officer', laneShort: 'Chief Privacy Officer', exam: 'IAPP CIPM, Body of Knowledge v4.2.0', dur: '2.5 h', route: '#mock-privacy',
    intro: '90 original questions in two and a half hours, as on the exam, split across the six CIPM domains by the blueprint\'s question ranges (their midpoints, scaled to 90). Every question appears only here, never in lessons, practice or cards. Each run uses all 90, in a new order.',
    halvesNote: 'The mock runs in two halves of 45 questions and 75 minutes each. When the first half ends you may take a break of up to 15 minutes; your first-half answers then lock. IAPP\'s handbook offers a 15-minute break halfway and gives each half half the time.',
    multiNote: 'Some questions ask you to select two answers. They are labeled, and you get credit only for exactly the right two, as IAPP scores them.',
    scoring: 'IAPP scores its core exams from 100 to 500 and passing is 300 or above; every scored question right gives 500. IAPP does not publish how a raw score converts, and some exam questions are unscored. This mock shows the percent right overall and by domain and does not convert it.',
    sources: [['IAPP, CIPM Body of Knowledge and Exam Blueprint, v4.2.0 (effective Sept 1, 2025)', 'https://assets.contentstack.io/v3/assets/bltd4dd5b2d705252bc/blt39d7942c0a9a9f0f/CIPM_BoK_EBP.pdf', 'Read'],
      ['IAPP, Certification FAQs (exam questions and time)', 'https://iapp.org/certify/faqs', 'Read'],
      ['IAPP, Certification Candidate Handbook, v5.3.2 (effective June 1, 2026)', 'https://assets.contentstack.io/v3/assets/bltd4dd5b2d705252bc/blteb8b5d531fd78971/IAPP-Certification_Handbook.pdf', 'Read']],
    pool };
})();
if (MOCK.placed) { claim(MOCK.id, 'mock'); if (MOCK.total !== 90) errors.push('mock: 90 questions'); }
if (POOLCHECK.length) { const e = errors.filter(x => POOLCHECK.some(id => x.indexOf('pool ' + id) !== -1 || x.indexOf('DGM-' + id.toUpperCase() + '-') !== -1) || /bare colliding|unfilled/.test(x)); console.log(e.length ? e.join('\n') : 'pool check clean: ' + POOLCHECK.map(id => id + ' ' + ((MOCK.pool[id] || []).length) + ' (' + JSON.stringify(MOCK.comp[id]) + ')').join(', ')); process.exit(e.length ? 1 : 0); }

// Published link ids: the build refuses to drop any.
const PUB = path.join(here, 'published-ids.json');
const pub = JSON.parse(fs.readFileSync(PUB, 'utf8'));
const now = { lanes: laneIds, sections: sectionIds, craft: craft.ids, sims: sims.ids,
  lessons: [].concat(...DECKS.map(d => d.lessons.map(l => l.id))), questions: [].concat(...DECKS.map(d => d.questions.map(q => q.id))),
  cards: [].concat(...DECKS.map(d => d.cards.map(c => c.id))), decks: DECKS.map(d => d.id), games: GAMES, mocks: MOCK.placed ? [MOCK.id] : [], mockQuestions: MOCK.placed ? [].concat(...Object.values(MOCK.pool).map(l => l.map(q => q.id))) : [] };
for (const k of Object.keys(pub)) if (k !== 'note' && !(k in now)) errors.push('published-ids.json has an unknown kind ' + k);
for (const k of Object.keys(now)) for (const id of (pub[k] || [])) if (now[k].indexOf(id) === -1) errors.push('published ' + k + ' id ' + id + ' is missing; links depend on it');
if (DECKCHECK.length) { const e = errors.filter(x => DECKCHECK.some(id => x.toLowerCase().indexOf(id) !== -1) || /bare colliding|unfilled|unknown (source|outside)|math cross-check/.test(x)); console.log(e.length ? e.join('\n') : 'deck check clean: ' + DECKCHECK.join(', ') + ' (' + DECKS.filter(d => DECKCHECK.indexOf(d.id) !== -1).map(d => d.id + ' ' + d.lessons.length + '/' + d.questions.length + '/' + d.cards.length + ' keys ' + d.keyPositions + ' longest ' + d.keyLongest).join(', ') + ')'); process.exit(e.length ? 1 : 0); }
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
if (process.argv.includes('--record')) {
  const rec = { note: pub.note };
  for (const k of Object.keys(now)) rec[k] = Array.from(new Set((pub[k] || []).concat(now[k])));
  fs.writeFileSync(PUB, JSON.stringify(rec, null, 1) + '\n');
  console.log('recorded', Object.keys(now).map(k => rec[k].length + ' ' + k).join(', '));
}

const read = f => fs.readFileSync(path.join(here, f), 'utf8');
const kitVersion = read('vendor/study-kit/VERSION').split('\n')[0].trim();
const bank = { levels: L.levels, lanes: L.lanes, sections: L.sections, planned: L.planned, exam: L.exam, craft: craft.packets, runs: sims.runs, roleplays: sims.roleplays, kitVersion, prefix: PREFIX, decks: DECKS, risk, compliance, breach, mock: MOCK };
const LS = String.fromCharCode(0x2028), PS = String.fromCharCode(0x2029);
const json = JSON.stringify(bank).replace(/<\//g, '<\\/').split(LS).join('\\u2028').split(PS).join('\\u2029');
const tpl = read('index.src.html');
for (const t of ['__BANK__', '__STUDY_KIT__', '__SHELL_CSS__', '__KIT_CSS__', '__RK_ENGINE__', '__CP_ENGINE__', '__BR_ENGINE__']) if (tpl.split(t).length !== 2) { console.error('template must contain one ' + t); process.exit(1); }
const kit = read('vendor/study-kit/study-kit.js').replace(/<\//g, '<\\/');
const cpEngine = read('math/compliance.js').replace(/<\//g, '<\\/');
const brEngine = read('math/breach.js').replace(/<\//g, '<\\/');
const rkEngine = read('math/risk.js').replace(/<\//g, '<\\/');
const out = tpl.replace('__SHELL_CSS__', () => read('vendor/study-kit/shell.css')).replace('__KIT_CSS__', () => read('vendor/study-kit/study-kit.css'))
  .replace('__STUDY_KIT__', () => kit).replace('__RK_ENGINE__', () => rkEngine).replace('__CP_ENGINE__', () => cpEngine).replace('__BR_ENGINE__', () => brEngine).replace('__BANK__', () => json);
fs.mkdirSync(path.join(here, 'build'), { recursive: true });
fs.writeFileSync(path.join(here, 'build', 'index.html'), out);
console.log('study-kit', kitVersion, '· lanes', laneIds.length, '(open: ' + L.lanes.filter(l => l.active).map(l => l.id).join(', ') + ') · sections', sectionIds.length,
  '· decks', DECKS.map(d => d.id + ' ' + d.lessons.length + '/' + d.questions.length + '/' + d.cards.length + ' keys ' + d.keyPositions + ' longest ' + d.keyLongest).join(', ') || 'none', '· craft', craft.packets.length, '· runs', sims.runs.length, '· role-plays', sims.roleplays.length, '· risk', risk ? risk.ref.map(r => r.k + ' ' + r.plan.join('') + ' ' + (r.valid ? r.score.toFixed(1) : 'over appetite')).join(' ') : 'none', '· compliance', compliance.ref.map(r => r.k + ' ' + r.plan.join('') + ' ' + r.score.toFixed(1)).join(' '), '· values checked', mc.n, '· bytes', Buffer.byteLength(out));
