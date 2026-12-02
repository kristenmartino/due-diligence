// Click-tests build/index.html in headless Chrome: every screen at 360, 390 and 414 px in light and dark with no
// horizontal overflow (study-kit's width helper), the lane picker, routes, the level filter, the theme switch, the decks in
// the bank (shapes, every keyed answer marked Right, why-nots, cards, the level filter), the risk sim DGN-1 (reference
// plans played through the page equal the engine, the appetite block, a draft surviving a reload, start over), the in-page
// confirm dialog, persistence after a reload, and study-kit's idle-write check against a database stand-in that sorts keys.
// The deck checks follow BANK.decks, so they run with lanes.js DECKS_ON false (no decks) or true (rap1 and ecp1).
// The stand-in lives in the test process (exposeBinding), so it survives the reload that plays the second device.
// Native dialogs are stubbed to fail loudly: the claude.ai frame refuses window.confirm.
// Run: node build.js && node test.js
'use strict';
const fs = require('fs');
const path = require('path');
const { chromium } = (() => { try { return require('playwright'); } catch (e) { return require('/opt/npm-tools/node_modules/playwright'); } })();
const { overflow, shell, WIDTHS, SCHEMES } = require('./vendor/study-kit/widths.js');
const RE = require('./math/risk.js'), CE = require('./math/compliance.js'), BE = require('./math/breach.js');

const SCRATCH = process.env.SCRATCH || require('os').tmpdir();
// claude.ai serves the artifact body inside its own document; shell() reproduces that wrapper.
const html = fs.readFileSync(path.join(__dirname, 'build', 'index.html'), 'utf8');
const body = html.replace(/^[\s\S]*?<head>/, '').replace(/<\/head>\s*<body>/, '').replace(/<\/body>\s*<\/html>\s*$/, '').replace(/<meta[^>]*>/g, '').replace(/<title>.*?<\/title>/, '');
const file = path.join(SCRATCH, 'due-diligence-test.html');
fs.writeFileSync(file, shell(body));
const URL = 'file://' + file;
const BANK = JSON.parse(/const BANK = (.*?);<\/script>/s.exec(html)[1]);
const CPB = BANK.compliance, CPD = CPB.data, CP_REFS = CE.refs(CPD), CREF = k => CPB.ref.find(x => x.k === k);
const BRB = BANK.breach, BRD = BRB.data, BR_REFS = BE.refs(BRD), BREF = k => BRB.ref.find(x => x.k === k);
const RKB = BANK.risk, RKD = RKB.data, RK_REFS = RE.refs(RKD), REF = k => RKB.ref.find(x => x.k === k);
const OUTLINE = { pfw1: [5, 14, 10], pgv1: [5, 12, 10], pad1: [5, 12, 10], ppd1: [4, 10, 8], psp1: [4, 8, 8], prr1: [5, 12, 10], pch1: [4, 10, 8], pai1: [4, 10, 8], pol1: [4, 10, 8], inv1: [5, 12, 10], tpd1: [5, 12, 10], abc1: [5, 12, 10], reg1: [4, 10, 8], gcc1: [4, 10, 8], rap1: [6, 15, 12], ecp1: [5, 12, 10], rti1: [5, 12, 10], sst1: [5, 12, 10], orr1: [5, 12, 10], emr1: [4, 10, 8], rcu1: [4, 10, 8], crc1: [4, 10, 8] };
const BARE = t => /\b(CDO|CRO|CPO|CCO)\b/.test(String(t).replace(/\((CDO|CRO|CPO|CCO)\)/g, ''));
const NO_NATIVE = () => { for (const k of ['alert', 'confirm', 'prompt']) window[k] = () => { throw new Error('native ' + k + ' called'); }; };

let pass = 0; const fails = [];
function ok(c, m) { if (c) pass++; else { fails.push(m); console.log('FAIL', m); } }

(async () => {
  const browser = await chromium.launch();
  const errs = [];
  const newPage = async (opts, init) => {
    const binds = (opts || {}).__bindings; if (opts) delete opts.__bindings;
    const ctx = await browser.newContext(Object.assign({ viewport: { width: 390, height: 800 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }, opts));
    for (const k in (binds || {})) await ctx.exposeBinding(k, binds[k]);
    await ctx.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await ctx.addInitScript(NO_NATIVE);
    if (init) await ctx.addInitScript(init);
    const page = await ctx.newPage(); page.setDefaultTimeout(6000);
    page.on('pageerror', e => errs.push(e.message));
    page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    page.on('dialog', d => { errs.push('native dialog: ' + d.type()); d.dismiss(); });
    return { ctx, page };
  };
  const fit = async (page, label) => { const r = await overflow(page); ok(r.ok, 'overflow ' + label + ' ' + JSON.stringify(r)); };
  const act = (page, a, id) => page.locator('[data-act="' + a + '"]' + (id ? '[data-id="' + id + '"]' : '')).first().click();
  const go = async (page, hash, sel) => { if (hash && page.url() === URL + hash) await page.goto(URL); await page.goto(URL + hash); await page.waitForSelector(sel || '.playtop, .mast'); };
  // Sets a plan (six levels, one program) through the page and submits it; returns the debrief score text.
  const playPlan = async (page, plan, opts) => {
    await go(page, '', '.lanebtn'); await go(page, '#run-dgn-1', '.risk');
    for (let i = 0; i < 6; i++) await page.locator('[data-act="rk-level"][data-id="' + RKD.risks[i].id + '"][data-v="' + plan[i] + '"]').click();
    await page.locator('[data-act="rk-ret"][data-v="' + Math.floor(plan[6] / 3) + '"]').click(); await page.locator('[data-act="rk-lim"][data-v="' + (plan[6] % 3) + '"]').click();
    if (opts && opts.reload) { await page.reload(); await page.waitForSelector('.risk');
      ok((await page.locator('[data-act="rk-level"][aria-pressed="true"]').evaluateAll(b => b.map(x => x.dataset.v))).join('') === plan.slice(0, 6).join(''), 'risk: a reload keeps the mitigation choices');
      ok((await page.locator('[data-act="rk-ret"][aria-pressed="true"]').getAttribute('data-v')) === String(Math.floor(plan[6] / 3)) && (await page.locator('[data-act="rk-lim"][aria-pressed="true"]').getAttribute('data-v')) === String(plan[6] % 3), 'risk: a reload keeps the insurance choice'); }
    await act(page, 'rk-submit');
    await page.waitForSelector('#rk-score');
    return (await page.locator('#rk-score .v').first().textContent()).trim();
  };

  // Sets a compliance program (eight levels) through the page and submits it; returns the debrief score text.
  const playCp = async (page, plan, opts) => {
    await go(page, '', '.lanebtn'); await go(page, '#run-dgn-2', '.risk');
    for (let y = 0; y < 2; y++) for (let i = 0; i < 4; i++) await page.locator('[data-act="cp-level"][data-y="' + y + '"][data-id="' + CE.AREAS[i] + '"][data-v="' + plan[y * 4 + i] + '"]').click();
    if (opts && opts.reload) { await page.reload(); await page.waitForSelector('.risk');
      ok((await page.locator('[data-act="cp-level"][aria-pressed="true"]').evaluateAll(b => b.map(x => x.dataset.v))).join('') === plan.join(''), 'compliance: a reload keeps the program'); }
    await act(page, 'cp-submit'); await page.waitForSelector('#cp-score');
    return (await page.locator('#cp-score .v').first().textContent()).trim();
  };

  // Sets a breach response (four choices) through the page and submits it; returns the debrief score text.
  const playBr = async (page, plan, opts) => {
    await go(page, '', '.lanebtn'); await go(page, '#run-dgn-3', '.risk');
    for (let i = 0; i < 4; i++) await page.locator('[data-act="br-pick"][data-i="' + i + '"][data-v="' + plan[i] + '"]').click();
    if (opts && opts.reload) { await page.reload(); await page.waitForSelector('.risk');
      ok((await page.locator('[data-act="br-pick"][aria-pressed="true"]').evaluateAll(b => b.map(x => x.dataset.v))).join('') === plan.join(''), 'breach: a reload keeps the plan'); }
    await act(page, 'br-submit'); await page.waitForSelector('#br-score');
    return (await page.locator('#br-score .v').first().textContent()).trim();
  };

  // ---- 1. every screen, every width, both themes (system scheme and the forced opposite theme)
  const lessonIds = [].concat(...BANK.decks.map(d => d.lessons.map(l => l.id)));
  for (const w of WIDTHS) for (const scheme of SCHEMES) {
    const { ctx, page } = await newPage({ viewport: { width: w, height: 800 }, colorScheme: scheme });
    const tag = w + ' ' + scheme;
    await go(page, '', '.lanebtn'); await fit(page, tag + ' home');
    await go(page, '#lane-chief-risk-officer', '.secrow'); await fit(page, tag + ' Chief Risk Officer lane');
    await go(page, '#lane-chief-compliance-officer', '.secrow'); await fit(page, tag + ' Chief Compliance Officer lane');
    await go(page, '#lane-chief-privacy-officer', '.secrow'); await fit(page, tag + ' Chief Privacy Officer lane');
    await page.evaluate(() => window.__dd.host.confirm('Abandon this run?', 'Your choices so far are discarded.', 'Abandon', () => {}));
    await page.waitForSelector('.cfm'); await fit(page, tag + ' confirm dialog');
    await page.keyboard.press('Escape');
    await page.goto(URL + '#craft'); await page.waitForTimeout(150); await fit(page, tag + ' craft list');
    await page.goto(URL + '#sims'); await page.waitForTimeout(150); await fit(page, tag + ' sims list');
    for (const p of BANK.craft) { await page.goto(URL + '#packet-' + p.id.toLowerCase()); await page.waitForTimeout(150); await fit(page, tag + ' packet ' + p.id); }
    for (const r of BANK.roleplays) { await page.goto(URL + '#rp-' + r.id.toLowerCase()); await page.waitForTimeout(150); await fit(page, tag + ' role-play ' + r.id); }
    for (const d of BANK.decks) {
      await go(page, '#deck-' + d.id, '.itemrow'); await fit(page, tag + ' deck ' + d.id);
      await go(page, '#cards-' + d.id, '.flash'); await act(page, 'card-flip'); await fit(page, tag + ' cards ' + d.id);
      await go(page, '#practice-' + d.id, '.opt'); await page.locator('.opt').first().click(); await fit(page, tag + ' practice ' + d.id);
    }
    for (const id of lessonIds) { await go(page, '#lesson-' + id, '.prose'); if (await page.locator('.opt').count()) await page.locator('.opt').first().click(); await fit(page, tag + ' lesson ' + id); }
    await go(page, '#run-dgn-1', '.risk'); await fit(page, tag + ' risk plan, over the appetite');
    await playCp(page, CREF('best').plan); await fit(page, tag + ' compliance debrief');
    await go(page, '#run-dgn-2', '.risk'); await fit(page, tag + ' compliance plan');
    await playBr(page, BREF('best').plan); await fit(page, tag + ' breach debrief');
    await go(page, '#run-dgn-3', '.risk'); await fit(page, tag + ' breach plan');
    await go(page, '#mock-privacy', '#mock-draw'); await fit(page, tag + ' mock intro');
    await act(page, 'mock-start'); await page.waitForSelector('#mq'); await fit(page, tag + ' mock question');
    await act(page, 'mock-review'); await page.waitForSelector('.mgrid'); await fit(page, tag + ' mock review');
    await page.evaluate(() => { const m = window.__dd.mock, r = m.get('run'); m.put('run', Object.assign({}, r, { onBreak: true, breakAt: Date.now() })); });
    await go(page, '#mock-privacy', '#mock-break'); await fit(page, tag + ' mock break');
    await page.evaluate(() => window.__dd.mock.put('run', { ts: Date.now(), done: true }));
    await playPlan(page, REF('best').plan); await fit(page, tag + ' risk debrief');
    await go(page, '', '.lanebtn');
    await act(page, 'theme', scheme === 'dark' ? 'light' : 'dark');
    ok(await page.evaluate(() => document.documentElement.getAttribute('data-theme')) === (scheme === 'dark' ? 'light' : 'dark'), tag + ' theme switch sets data-theme');
    await fit(page, tag + ' home, forced other theme');
    for (const h of ['#lane-chief-risk-officer', '#lane-chief-compliance-officer', '#lane-chief-privacy-officer', '#run-dgn-1', '#run-dgn-2', '#run-dgn-3', '#mock-privacy'].concat(BANK.decks.map(d => '#deck-' + d.id), lessonIds.slice(0, 2).map(id => '#lesson-' + id))) { await go(page, h); await fit(page, tag + ' forced other theme ' + h); }
    await go(page, '#run-dgn-1', '[data-act="rk-debrief"]'); await act(page, 'rk-debrief'); await page.waitForSelector('#rk-score'); await fit(page, tag + ' risk debrief, forced other theme');
    await ctx.close();
  }

  // ---- 2. lane picker, routes, level filter, confirm dialog, reload
  {
    const { ctx, page } = await newPage();
    await page.goto(URL); await page.waitForSelector('.lanebtn');
    ok(/Due Diligence/.test(await page.locator('.brand').textContent()), 'brand reads Due Diligence');
    const lanes = await page.locator('.lanebtn').evaluateAll(b => b.map(x => ({ id: x.dataset.id, off: x.disabled, t: x.textContent })));
    ok(lanes.map(l => l.id).join() === 'chief-risk-officer,chief-compliance-officer,chief-privacy-officer', 'lane order ' + lanes.map(l => l.id).join());
    ok(lanes.every(l => !l.off), 'Phase 4: all three lanes are open');
    const names = ['Chief Risk Officer', 'General Counsel and Chief Compliance Officer', 'Chief Privacy Officer'];
    ok(names.every((n, i) => lanes[i].t.indexOf(n) === 0), 'lane names use full titles');
    const text = await page.locator('main').textContent();
    ok(!/\b(CDO|CRO|CPO|CCO)\b/.test(text.replace(/\((CDO|CRO|CPO|CCO)\)/g, '')), 'no bare colliding acronyms on the home screen');
    await page.goto(URL + '#lane-chief-privacy-officer'); await page.waitForSelector('.secrow');
    ok(await page.locator('.planrow').count() === 0, 'the privacy lane has nothing left in Planned');
    await page.goto(URL); await page.waitForSelector('.lanebtn');
    await act(page, 'lane', 'chief-risk-officer'); await page.waitForSelector('.secrow');
    ok(/#lane-chief-risk-officer$/.test(page.url()), 'opening the Chief Risk Officer lane sets #lane-chief-risk-officer');
    ok(await page.locator('.planrow').count() === BANK.planned['chief-risk-officer'].length, 'planned topics listed (' + BANK.planned['chief-risk-officer'].length + ')');
    const secIds = l => (BANK.sections[l] || []).map(x => l + '-' + x.id).join();
    ok((await page.locator('.secrow[id]').evaluateAll(r => r.map(x => x.id))).join() === secIds('chief-risk-officer') && /chief-risk-officer-mitigation-sim,/.test(secIds('chief-risk-officer')), 'Chief Risk Officer sections and ids: ' + secIds('chief-risk-officer'));
    ok(BANK.decks.length === 0 || secIds('chief-risk-officer') === 'chief-risk-officer-appetite,chief-risk-officer-mitigation-sim,chief-risk-officer-transfer,chief-risk-officer-scenarios,chief-risk-officer-resilience,chief-risk-officer-emerging,chief-risk-officer-culture,chief-risk-officer-c-suite,chief-risk-officer-cases,chief-risk-officer-role-plays', 'Phase 2: the risk lane holds the appetite deck, the sim and the six Phase 2 decks in order');
    ok(await page.locator('a.itemrow[href="#run-dgn-1"]').count() === 1, 'the lane lists the risk sim');
    ok(await page.locator('.planrow .soon').evaluateAll(r => r.every(x => !/Phase 1$/.test(x.textContent))), 'no Phase 1 row left in Planned');
    for (const d of BANK.decks) ok(await page.locator('a.itemrow[href="#deck-' + d.id + '"]').count() === (d.lane === 'chief-risk-officer' ? 1 : 0), 'the lane lists the decks of its own lane (' + d.id + ')');
    const laneText = await page.locator('main').textContent();
    ok(!/\b(CDO|CRO|CPO|CCO)\b/.test(laneText.replace(/\((CDO|CRO|CPO|CCO)\)/g, '')), 'no bare colliding acronyms on the lane screen');
    // level filter: all three on by default; turn one off; the last one cannot be turned off; survives a reload
    const pressed = async () => page.locator('.tog[data-act="level"]').evaluateAll(b => b.map(x => x.dataset.id + ':' + x.getAttribute('aria-pressed')).join());
    ok(await pressed() === 'director:true,vp:true,c-level:true', 'level filter: all levels on by default');
    await act(page, 'level', 'director'); await act(page, 'level', 'vp');
    ok(await pressed() === 'director:false,vp:false,c-level:true', 'level filter: C-level only');
    await act(page, 'level', 'c-level');
    ok(await pressed() === 'director:false,vp:false,c-level:true', 'level filter: the last level stays on');
    ok(/Keep at least one level on/.test(await page.locator('.toast').last().textContent()), 'level filter: says why');
    await page.reload(); await page.waitForSelector('.secrow');
    ok(await pressed() === 'director:false,vp:false,c-level:true', 'level filter survives a reload');
    await act(page, 'level', 'director'); await act(page, 'level', 'vp');
    ok(await page.locator('.planrow').count() === BANK.planned['chief-risk-officer'].length, 'lane route survives a reload');
    // in-page confirm: focus on Cancel; Cancel, Escape and an outside click cancel; OK runs the action
    const res = [];
    await page.exposeFunction('__cfmDone', v => res.push(v));
    const ask = () => page.evaluate(() => window.__dd.host.confirm('Abandon this run?', 'Your choices so far are discarded.', 'Abandon', () => window.__cfmDone('ok')));
    await ask(); await page.waitForSelector('.cfm');
    ok(await page.evaluate(() => document.activeElement && document.activeElement.dataset.cfm) === 'cancel', 'confirm: focus starts on Cancel');
    ok(await page.locator('.cfm[role="alertdialog"]').count() === 1, 'confirm: alertdialog role');
    await page.locator('[data-cfm="cancel"]').click(); ok(await page.locator('.cfm').count() === 0 && !res.length, 'confirm: Cancel closes without acting');
    await ask(); await page.keyboard.press('Escape'); ok(await page.locator('.cfm').count() === 0 && !res.length, 'confirm: Escape cancels');
    await ask(); await page.mouse.click(5, 5); ok(await page.locator('.cfm').count() === 0 && !res.length, 'confirm: outside click cancels');
    await ask(); await page.keyboard.press('Tab'); await page.keyboard.press('Tab');
    ok(await page.evaluate(() => document.activeElement && document.activeElement.dataset.cfm) === 'cancel', 'confirm: Tab stays inside the dialog');
    await page.locator('[data-cfm="ok"]').click(); await page.waitForTimeout(50);
    ok(res.join() === 'ok' && await page.locator('.cfm').count() === 0, 'confirm: OK runs the action');
    await act(page, 'home'); await page.waitForSelector('.lanebtn');
    ok(/last visited/.test(await page.locator('.lanebtn[data-id="chief-risk-officer"]').textContent()), 'home marks the last lane');
    ok(/Saved on this device/.test(await page.locator('#prefs-saved').textContent()), 'save line without Claude');
    ok(BANK.craft.map(p => p.id).join() === 'DG-1,DG-2,DG-3,DG-4,DG-5' && BANK.roleplays.map(r => r.id).join() === 'DGL-1,DGL-2,DGL-3,DGL-4' && BANK.runs.length === 0, 'Phase 4c: packets DG-1..5 and role-plays DGL-1..4');
    const where = { 'chief-risk-officer': [['DG-1', 'DG-2'], ['DGL-2']], 'chief-compliance-officer': [['DG-3'], ['DGL-1', 'DGL-4']], 'chief-privacy-officer': [['DG-4', 'DG-5'], ['DGL-3']] };
    for (const ln in where) {
      await go(page, '#lane-' + ln, '.secrow');
      const rows = async sec => (await page.locator('#' + ln + '-' + sec + ' a.itemrow').evaluateAll(a => a.map(x => x.getAttribute('href')))).join();
      ok(await rows('cases') === where[ln][0].map(id => '#packet-' + id.toLowerCase()).join(), ln + ' lists its Craft packets ' + await rows('cases'));
      ok(await rows('role-plays') === where[ln][1].map(id => '#rp-' + id.toLowerCase()).join(), ln + ' lists its role-plays ' + await rows('role-plays'));
    }
    for (const p of BANK.craft) { await page.goto(URL + '#packet-' + p.id.toLowerCase()); await page.waitForTimeout(250); ok((await page.locator('main').textContent()).indexOf(p.title) !== -1 && !BARE(await page.locator('main').textContent()), 'packet route opens ' + p.id + ', no bare acronym'); }
    // Cross-app links (Dec 1): DG-1 links Corner Office's shared first 90 days module; the other packets carry no outside links.
    await page.goto(URL + '#packet-dg-1'); await page.waitForTimeout(250);
    const dgOut = await page.locator('main .pkcard a[target=_blank]').evaluateAll(a => a.map(x => x.getAttribute('href')));
    ok(dgOut.join() === 'https://claude.ai/artifact/N2VEiETpzMSibw2kviFcvN#packet-cx-1,https://claude.ai/artifact/N2VEiETpzMSibw2kviFcvN#lesson-fnd1-1', 'DG-1 links Corner Office CX-1 and fnd1-1: ' + dgOut.join());
    ok(BANK.craft.filter(p => p.id !== 'DG-1').every(p => !p.outside.length), 'only DG-1 carries outside links');
    for (const r of BANK.roleplays) { await page.goto(URL + '#rp-' + r.id.toLowerCase()); await page.waitForTimeout(250); ok((await page.locator('main').textContent()).indexOf(r.title) !== -1 && !BARE(await page.locator('main').textContent()), 'role-play route opens ' + r.id + ', no bare acronym'); }
    await go(page, '#lane-chief-compliance-officer', '.secrow');
    ok((await page.locator('.secrow[id]').evaluateAll(r => r.map(x => x.id))).join() === secIds('chief-compliance-officer'), 'Chief Compliance Officer sections and ids: ' + (secIds('chief-compliance-officer') || 'none until the decks are switched on'));
    ok(BANK.decks.length === 0 || secIds('chief-compliance-officer') === ['program', 'program-sim', 'policies', 'investigations', 'third-parties', 'anti-bribery', 'regulators', 'c-suite', 'cases', 'role-plays'].map(x => 'chief-compliance-officer-' + x).join(), 'Phase 3: the compliance lane holds the program deck, the sim and the six Phase 3 decks in order');
    ok(!BARE(await page.locator('main').textContent()), 'no bare colliding acronyms on the compliance lane');
    await go(page, '#lane-chief-privacy-officer', '.secrow');
    ok((await page.locator('.secrow[id]').evaluateAll(r => r.map(x => x.id))).join() === secIds('chief-privacy-officer') && secIds('chief-privacy-officer') === ['framework', 'governance', 'assessing', 'protecting', 'sustaining', 'responding', 'breach-sim', 'chair', 'ai', 'mock', 'cases', 'role-plays'].map(x => 'chief-privacy-officer-' + x).join(), 'Phase 4b: the privacy lane sections and ids');
    ok(!BARE(await page.locator('main').textContent()), 'no bare colliding acronyms on the privacy lane');
    ok(BANK.kitVersion === 'v0.2.3', 'study-kit pinned to v0.2.3');
    ok(BANK.prefix.craft === 'DG' && BANK.prefix.run === 'DGN' && BANK.prefix.rp === 'DGL', 'id prefixes DG, DGN, DGL');
    await page.goto(URL + '#sims'); await page.waitForTimeout(150);
    ok(/Simulations/.test(await page.locator('.playtop .ttl').textContent()), '#sims opens the Simulations list');
    await page.goto(URL + '#craft'); await page.waitForTimeout(150);
    ok(await page.locator('.playtop .ttl').count() === 1, '#craft opens the Craft list');
    await ctx.close();
  }

  // ---- 2b. decks: shapes, keyed answers, why-nots, cards, level filter (whatever decks the bank holds)
  {
    const { ctx, page } = await newPage();
    ok(BANK.decks.every(d => OUTLINE[d.id]), 'every deck in the bank has an approved outline');
    for (const d of BANK.decks) { const n = OUTLINE[d.id]; ok(d.lessons.length === n[0] && d.questions.length === n[1] && d.cards.length === n[2], 'deck ' + d.id + ' has the approved shape ' + n.join('/')); }
    let right = 0, total = 0;
    for (const d of BANK.decks) for (const l of d.lessons) {
      await go(page, '#lesson-' + l.id, '.prose');
      const txt = await page.locator('main').textContent();
      ok(!BARE(txt), 'no bare colliding acronym on lesson ' + l.id);
      ok(await page.locator('.src li').count() >= l.sources.length + l.links.length, 'lesson ' + l.id + ' lists its sources and links');
      for (const q of d.questions.filter(q => q.lesson === l.id)) {
        total++;
        await page.locator('[data-act="pick"][data-id="' + q.id + '"][data-j="' + q.answer + '"]').click();
        if (/Right/.test(await page.locator('#q-' + q.id.toLowerCase() + ' .verdict').textContent())) right++;
      }
    }
    const nq = BANK.decks.reduce((a, d) => a + d.questions.length, 0);
    ok(total === nq && right === nq, 'every keyed answer is marked Right (' + right + ' of ' + total + ')');
    for (const d of BANK.decks) {
      const q1 = d.questions[0], wrong = (q1.answer + 1) % 4;
      await go(page, '#lesson-' + q1.lesson, '.opt'); await page.reload(); await page.waitForSelector('.opt');
      await page.locator('[data-act="pick"][data-id="' + q1.id + '"][data-j="' + wrong + '"]').click();
      ok((await page.locator('#q-' + q1.id.toLowerCase()).textContent()).indexOf(q1.whyNot[wrong]) !== -1, d.id + ': a wrong pick shows its why-not');
      await go(page, '#deck-' + d.id, '.itemrow');
      ok(/right \(last try\)/.test(await page.locator('.stat').textContent()), d.id + ': the deck screen shows progress');
      await act(page, 'level', 'director'); await act(page, 'level', 'vp');
      const shown = await page.locator('a.itemrow').evaluateAll(a => a.map(x => x.getAttribute('href')));
      ok(JSON.stringify(shown) === JSON.stringify(d.lessons.filter(l => l.levels.indexOf('c-level') !== -1).map(l => '#lesson-' + l.id)), d.id + ': C-level only shows only C-level lessons');
      await act(page, 'level', 'director'); await act(page, 'level', 'vp');
      await go(page, '#cards-' + d.id, '.flash'); await act(page, 'card-flip');
      ok((await page.locator('.flash .back').textContent()) === d.cards[0].back, d.id + ': the first card flips to its back');
      await act(page, 'card-mark', 'got');
      ok(await page.evaluate(id => (window.__dd.decks.get(id) || {}).mark, d.cards[0].id) === 'got', d.id + ': Got it is saved');
      await go(page, '#practice-' + d.id, '.opt');
      for (let i = 0; i < Math.min(10, d.questions.length); i++) { await page.locator('.opt').first().click(); await act(page, 'pnext'); }
      ok(/of \d+ right/.test(await page.locator('main h2').first().textContent()), d.id + ': practice ends with a result');
    }
    await ctx.close();
  }

  // ---- 2c. the risk sim (DGN-1): reference plans through the page equal the engine; the appetite block; reload; start over
  {
    const { ctx, page } = await newPage();
    ok(RKB.compared === RK_REFS.n && RKB.nValid === RK_REFS.valid && RK_REFS.valid < RK_REFS.n && RK_REFS.n === 36864, 'risk: the build compared every plan (' + RK_REFS.n + ', ' + RK_REFS.valid + ' inside the appetite)');
    ok(REF('best').plan.join('') === RK_REFS.best.plan.join('') && RK_REFS.ties === 1, 'risk: the bank\'s best plan is the engine\'s unique best');
    await go(page, '#run-dgn-1', '.risk');
    const brief = await page.locator('main').textContent();
    ok(RKB.briefing.every(p => brief.indexOf(p) !== -1) && !BARE(brief), 'risk: briefing shown, no bare acronym');
    // the starting plan (nothing mitigated, the first program) breaks the appetite: submit is blocked
    const r0 = RE.play(RKD, [0, 0, 0, 0, 0, 0, 0]);
    ok(!r0.valid && await page.locator('[data-act="rk-submit"]').isDisabled(), 'risk: a plan over the appetite leaves submit disabled');
    ok((await page.locator('#rk-appetite').textContent()).indexOf('Over the appetite by $' + (r0.tail - RKD.appetite.cap).toLocaleString('en-US')) === 0, 'risk: the page says by how much the plan is over (engine ' + r0.tail + ')');
    ok(await page.locator('.meter.over').count() === 1, 'risk: the meter turns to the over state');
    ok((await page.locator('#rk-live .v').nth(2).textContent()) === '$' + r0.tail.toLocaleString('en-US') && (await page.locator('#rk-live .v').nth(1).textContent()) === '$' + Math.round(r0.premium).toLocaleString('en-US'), 'risk: the live figures equal the engine');
    // the cheapest plan of all breaks the appetite too
    const ch = REF('cheap').plan;
    for (let i = 0; i < 6; i++) await page.locator('[data-act="rk-level"][data-id="' + RKD.risks[i].id + '"][data-v="' + ch[i] + '"]').click();
    await page.locator('[data-act="rk-ret"][data-v="' + Math.floor(ch[6] / 3) + '"]').click(); await page.locator('[data-act="rk-lim"][data-v="' + (ch[6] % 3) + '"]').click();
    ok(!REF('cheap').valid && await page.locator('[data-act="rk-submit"]').isDisabled(), 'risk: the cheapest plan is blocked by the appetite');
    // start over
    await act(page, 'rk-reset'); await page.waitForSelector('.cfm'); await page.locator('[data-cfm="ok"]').click(); await page.waitForSelector('.risk');
    ok((await page.evaluate(() => (window.__dd.rk.get('draft') || {}).plan || [])).join('') === '0000000', 'risk: start over resets the plan');
    // the reference plans, played through the page
    for (const k of ['lowRet', 'maxMit', 'best']) {
      const s = await playPlan(page, REF(k).plan, k === 'lowRet' ? { reload: true } : null), r = RE.play(RKD, REF(k).plan), want = RE.score(r, RK_REFS.t0, RK_REFS.tb).toFixed(1);
      ok(s === want && want === REF(k).score.toFixed(1), 'risk: the ' + k + ' plan scores ' + s + ' through the page (engine ' + want + ')');
    }
    ok((await page.locator('#rk-score .v').first().textContent()).trim() === '100.0' && /You found the best plan/.test(await page.locator('#rk-verdict').textContent()), 'risk: the best plan scores 100.0');
    const B = RE.play(RKD, REF('best').plan);
    ok((await page.locator('#rk-score .v').nth(1).textContent()) === '$' + Math.round(B.total).toLocaleString('en-US'), 'risk: the total cost equals the engine');
    const rows = await page.locator('#rk-risks tbody tr').evaluateAll(r => r.map(x => x.children[1].textContent + '/' + x.children[2].textContent));
    ok(rows.length === 7 && rows.slice(0, 6).every(x => x.split('/')[0] === x.split('/')[1]), 'risk: the risk table shows your levels against the best');
    ok((await page.locator('#rk-compare tbody tr').count()) === RKB.ref.length + 1 && /Over appetite/.test(await page.locator('#rk-compare').textContent()), 'risk: the comparison lists every reference plan and yours, with the cheapest marked over the appetite');
    const dTxt = await page.locator('main').textContent();
    ok(RKB.lesson.every(p => dTxt.indexOf(p) !== -1) && !BARE(dTxt), 'risk: the debrief shows every lesson paragraph, no bare acronym');
    await act(page, 'rk-again'); await playPlan(page, REF('lowRet').plan);
    ok((await page.locator('#rk-score .v').nth(3).textContent()).trim() === '100.0', 'risk: best so far keeps the higher score');
    await ctx.close();
  }

  // ---- 2d. the compliance sim (DGN-2): reference plans through the page equal the engine; the budget block; reload; start over
  {
    const { ctx, page } = await newPage();
    ok(CPB.compared === CP_REFS.valid && CPB.nValid === CP_REFS.valid && CP_REFS.n === 65536 && CP_REFS.valid < CP_REFS.n, 'compliance: the build compared every in-budget plan (' + CP_REFS.valid + ' of 65,536)');
    ok(CREF('best').plan.join('') === CP_REFS.best.plan.join('') && CP_REFS.ties === 1, 'compliance: the bank\'s best plan is the engine\'s unique best');
    await go(page, '#run-dgn-2', '.risk');
    const brief = await page.locator('main').textContent();
    ok(CPB.briefing.every(p => brief.indexOf(p) !== -1) && !BARE(brief), 'compliance: briefing shown, no bare acronym');
    // strong everywhere in year 1 is over budget
    for (const a of CE.AREAS) await page.locator('[data-act="cp-level"][data-y="0"][data-id="' + a + '"][data-v="3"]').click();
    const y1 = CE.spendYear(CPD, [3, 3, 3, 3, 0, 0, 0, 0], 0);
    ok(await page.locator('[data-act="cp-submit"]').isDisabled() && (await page.locator('#cp-budget').textContent()).indexOf('Year 1 is over budget by $' + (y1 - CPD.budget).toLocaleString('en-US')) === 0, 'compliance: an over-budget year blocks submit and says by how much');
    ok((await page.locator('#cp-live .v').first().textContent()) === '$' + y1.toLocaleString('en-US') && await page.locator('.meter.over').count() === 1, 'compliance: the live spend equals the engine and one meter is over');
    await act(page, 'cp-reset'); await page.waitForSelector('.cfm'); await page.locator('[data-cfm="ok"]').click(); await page.waitForSelector('.risk');
    ok((await page.evaluate(() => (window.__dd.cp.get('draft') || {}).plan || [])).join('') === '00000000', 'compliance: start over resets the program');
    for (const k of ['same', 'front', 'allDd', 'maxSpend', 'best']) {
      const s = await playCp(page, CREF(k).plan, k === 'same' ? { reload: true } : null), want = CE.score(CE.play(CPD, CREF(k).plan), CP_REFS.t0, CP_REFS.tb).toFixed(1);
      ok(s === want && want === CREF(k).score.toFixed(1), 'compliance: the ' + k + ' plan scores ' + s + ' through the page (engine ' + want + ')');
    }
    ok(/You found the best plan/.test(await page.locator('#cp-verdict').textContent()), 'compliance: the best plan is recognised');
    const B = CE.play(CPD, CREF('best').plan);
    const open = await page.locator('#cp-schemes tbody tr').evaluateAll(r => r.map(x => x.children[2].textContent));
    ok(open.join() === B.schemes.map(x => Math.round(x.open * 100) + '%').join(), 'compliance: the scheme table equals the engine');
    ok((await page.locator('#cp-compare tbody tr').count()) === CPB.ref.length + 1, 'compliance: the comparison lists every reference plan and yours');
    const dTxt = await page.locator('main').textContent();
    ok(CPB.lesson.every(p => dTxt.indexOf(p) !== -1) && !BARE(dTxt), 'compliance: the debrief shows every lesson paragraph, no bare acronym');
    await act(page, 'cp-again'); await playCp(page, CREF('allDd').plan);
    ok((await page.locator('#cp-score .v').nth(3).textContent()).trim() === '100.0', 'compliance: best so far keeps the higher score');
    await ctx.close();
  }

  // ---- 2e. the breach clock (DGN-3): reference plans through the page equal the engine; a late notice scores 0; reload; start over
  {
    const { ctx, page } = await newPage();
    ok(BRB.compared === BR_REFS.valid && BRB.nValid === BR_REFS.valid && BR_REFS.n === 108 && BR_REFS.valid < BR_REFS.n, 'breach: the build compared every allowed plan (' + BR_REFS.valid + ' of 108)');
    ok(BREF('best').plan.join('') === BR_REFS.best.plan.join('') && BR_REFS.ties === 1, 'breach: the bank\'s best plan is the engine\'s unique best');
    await go(page, '#run-dgn-3', '.risk');
    const brief = await page.locator('main').textContent();
    ok(BRB.briefing.every(p => brief.indexOf(p) !== -1) && !BARE(brief), 'breach: briefing shown, no bare acronym');
    // internal team and notice when confirmed misses the deadline
    await page.locator('[data-act="br-pick"][data-i="1"][data-v="0"]').click(); await page.locator('[data-act="br-pick"][data-i="2"][data-v="1"]').click();
    const late = BE.play(BRD, [0, 0, 1, 0]);
    ok(!late.valid && (await page.locator('#br-deadline').textContent()).indexOf('hour ' + late.authHour + ', after the 72-hour deadline') !== -1 && await page.locator('.meter.over').count() === 1, 'breach: a late notice is flagged with the engine\'s hour');
    await act(page, 'br-submit'); await page.waitForSelector('#br-score');
    ok((await page.locator('#br-score .v').first().textContent()).trim() === '0.0' && /after the 72-hour deadline/.test(await page.locator('#br-verdict').textContent()), 'breach: a late notice scores 0');
    await act(page, 'br-again'); await page.waitForSelector('.risk');
    await act(page, 'br-reset'); await page.waitForSelector('.cfm'); await page.locator('[data-cfm="ok"]').click(); await page.waitForSelector('.risk');
    ok((await page.evaluate(() => (window.__dd.br.get('draft') || {}).plan || [])).join('') === '0000', 'breach: start over resets the plan');
    for (const k of ['watch', 'internal', 'hold', 'early', 'report', 'best']) {
      const s = await playBr(page, BREF(k).plan, k === 'hold' ? { reload: true } : null), want = BE.score(BE.play(BRD, BREF(k).plan), BR_REFS.tw, BR_REFS.tb).toFixed(1);
      ok(s === want && want === BREF(k).score.toFixed(1), 'breach: the ' + k + ' plan scores ' + s + ' through the page (engine ' + want + ')');
    }
    ok(/You found the best plan/.test(await page.locator('#br-verdict').textContent()), 'breach: the best plan is recognised');
    const B = BE.play(BRD, BREF('best').plan);
    const clock = await page.locator('#br-clock tbody tr').evaluateAll(r => r.map(x => x.children[1].textContent));
    ok(clock[0] === 'hour ' + B.confirm && clock[1] === 'hour ' + B.authHour && clock[4] === '$' + B.spend.toLocaleString('en-US'), 'breach: the clock table equals the engine');
    ok((await page.locator('#br-compare tbody tr').count()) === BRB.ref.length + 1, 'breach: the comparison lists every reference plan and yours');
    const dTxt = await page.locator('main').textContent();
    ok(BRB.lesson.every(p => dTxt.indexOf(p) !== -1) && !BARE(dTxt), 'breach: the debrief shows every lesson paragraph, no bare acronym');
    await act(page, 'br-again'); await playBr(page, BREF('report').plan);
    ok((await page.locator('#br-score .v').nth(3).textContent()).trim() === '100.0', 'breach: best so far keeps the higher score');
    await ctx.close();
  }

  // ---- 2f. the timed mock (#mock-privacy): the draw, multi-select picking, the halves, the break, the lock, results
  {
    const { ctx, page } = await newPage();
    const M = BANK.mock, all = [].concat(...M.order.map(id => M.pool[id]));
    ok(M.total === 90 && all.length === 90 && M.minutes === 150 && M.order.map(id => M.draw[id]).join() === '19,17,17,13,10,14', 'mock: 90 held-out questions in 150 minutes, by domain 19/17/17/13/10/14');
    ok(all.filter(q => q.multi).length === 9 && all.filter(q => q.multi).every(q => q.options.length === 5 && q.answer.length === 2 && / Select 2\.$/.test(q.stem)), 'mock: nine multi-select questions, five options, two keys, labeled');
    const deckStems = new Set([].concat(...BANK.decks.map(d => d.questions.map(q => q.stem))));
    ok(all.every(q => !deckStems.has(q.stem)) && !BARE(JSON.stringify(all)), 'mock: no pool stem repeats a deck stem; no bare acronym');
    await go(page, '#mock-privacy', '#mock-draw');
    ok((await page.locator('#mock-draw tbody tr').count()) === 6 && /two halves of 45 questions and 75 minutes/.test(await page.locator('#mock-halves').textContent()), 'mock: intro shows six domains and the halves');
    await act(page, 'mock-start'); await page.waitForSelector('#mq');
    const run0 = await page.evaluate(() => window.__dd.mock.get('run'));
    ok(run0.ids.length === 90 && new Set(run0.ids).size === 90 && run0.ids.every(id => all.some(q => q.id === id)) && run0.half === 1, 'mock: a run draws all 90 pool questions once');
    // answer every first-half question right except the first; find a multi-select one in the first half
    const QM = Object.fromEntries(all.map(q => [q.id, q]));
    const skip = run0.ids.findIndex(id => !QM[id].multi), picks = {}; run0.ids.slice(0, 45).forEach((id, k) => { if (k !== skip) picks[id] = QM[id].answer; });
    await page.evaluate(p => { const m = window.__dd.mock, r = m.get('run'); m.put('run', Object.assign({}, r, { picks: p })); }, picks);
    const mk = run0.ids.slice(0, 45).findIndex(id => QM[id].multi), mid = mk === -1 ? null : run0.ids[mk];
    if (mid) {
      await page.evaluate(k => { const m = window.__dd.mock, r = m.get('run'); const p = Object.assign({}, r.picks); delete p[r.ids[k]]; m.put('run', Object.assign({}, r, { i: k, picks: p })); }, mk);
      await go(page, '#mock-privacy', '#mq-multi');
      const q = QM[mid], wrong = [0, 1, 2, 3, 4].filter(j => q.answer.indexOf(j) === -1);
      await page.locator('[data-act="mock-pick"][data-j="' + q.answer[0] + '"]').click(); await page.locator('[data-act="mock-pick"][data-j="' + wrong[0] + '"]').click();
      await page.locator('[data-act="mock-pick"][data-j="' + q.answer[1] + '"]').click();
      ok((await page.evaluate(id => window.__dd.mock.get('run').picks[id], mid)).length === 2 && /2 of 2 selected/.test(await page.locator('#mq-count').textContent()), 'mock: a multi-select question takes at most two picks');
      await page.locator('[data-act="mock-pick"][data-j="' + wrong[0] + '"]').click(); await page.locator('[data-act="mock-pick"][data-j="' + q.answer[1] + '"]').click();
      ok((await page.evaluate(id => window.__dd.mock.get('run').picks[id], mid)).slice().sort().join() === q.answer.slice().sort().join(), 'mock: tapping a pick clears it; the right two are kept');
    }
    // the first half times out: the break starts and the first half locks
    await page.evaluate(() => { const m = window.__dd.mock, r = m.get('run'); m.put('run', Object.assign({}, r, { start: Date.now() - 75 * 60000 - 1000 })); });
    await go(page, '#mock-privacy', '#mock-break');
    ok(/First half done/.test(await page.locator('#mock-break').textContent()), 'mock: when the first half\'s clock runs out, the break starts');
    await act(page, 'mock-half2'); await page.waitForSelector('#mq');
    const r2 = await page.evaluate(() => window.__dd.mock.get('run'));
    ok(r2.half === 2 && r2.i === 45 && !r2.onBreak, 'mock: the second half starts at question 46');
    await page.evaluate(() => { const b = document.querySelector('[data-act="mock-go"]'); b.dataset.id = '3'; b.disabled = false; b.click(); });
    ok((await page.evaluate(() => window.__dd.mock.get('run').i)) >= 45, 'mock: the first half is locked during the second half');
    // answer the second half right and submit
    const picks2 = Object.assign({}, r2.picks); r2.ids.slice(45).forEach(id => { picks2[id] = QM[id].answer; });
    await page.evaluate(p => { const m = window.__dd.mock, r = m.get('run'); m.put('run', Object.assign({}, r, { picks: p })); }, picks2);
    await act(page, 'mock-review'); await page.waitForSelector('.mgrid'); await act(page, 'mock-endhalf'); await page.waitForSelector('#mock-score');
    const want = 90 - 1;
    ok((await page.locator('#mock-score .v').first().textContent()).trim() === want + '/90', 'mock: the score counts multi-select all or nothing and the one unanswered question (' + want + '/90)');
    ok((await page.locator('#mock-misses details').count()) === 1 && (await page.locator('#mock-by tbody tr').count()) === 6, 'mock: one miss listed; six domain rows');
    ok(/does not convert/.test(await page.locator('#mock-scoring').textContent()), 'mock: the result says it does not convert to IAPP\'s scale');
    await ctx.close();
  }

  // ---- 3. idle-write check (study-kit's method): a database that returns keys sorted; no writes once idle
  {
    const STORE = {};
    const { ctx, page } = await newPage({ __bindings: { __dbGet: () => JSON.stringify(STORE), __dbPut: (src, p, d) => { STORE[p] = d; } } }, () => {
      const sortKeys = v => Array.isArray(v) ? v.map(sortKeys) : v && typeof v === 'object' ? Object.keys(v).sort().reduce((o, k) => { o[k] = sortKeys(v[k]); return o; }, {}) : v;
      const docs = {}, ready = window.__dbGet().then(j => Object.assign(docs, JSON.parse(j))), sets = {}; window.__docs = docs; window.__sets = sets;
      const mkRef = p => { const ls = []; const snap = () => ({ exists: !!docs[p], data: () => docs[p] ? JSON.parse(JSON.stringify(docs[p])) : undefined });
        return { set: async d => { sets[p] = (sets[p] || 0) + 1; docs[p] = sortKeys(JSON.parse(JSON.stringify(d))); window.__dbPut(p, docs[p]); setTimeout(() => ls.forEach(f => f(snap())), 5); }, onSnapshot: next => { ls.push(next); ready.then(() => setTimeout(() => next(snap()), 30)); return () => {}; } }; };
      const refs = {}, db = { doc: p => refs[p] || (refs[p] = mkRef(p)) };
      window.claude = { use: async n => n === 'db' ? db : n === 'user' ? { id: async () => 'u_loop' } : null };
    });
    await page.goto(URL); await page.waitForSelector('.lanebtn');
    await page.waitForTimeout(800);
    ok(/Saved to your account/.test(await page.locator('#prefs-saved').textContent()), 'save line shows the account once db attaches');
    await act(page, 'lane', 'chief-risk-officer'); await page.waitForSelector('.secrow');
    await act(page, 'level', 'director');
    const D0 = BANK.decks[0];
    if (D0) { await go(page, '#lesson-' + D0.lessons[0].id, '.opt'); const q = D0.questions[0]; await page.locator('[data-act="pick"][data-id="' + q.id + '"][data-j="' + q.answer + '"]').click(); }
    await go(page, '#run-dgn-1', '.risk');
    await page.locator('[data-act="rk-level"][data-id="ransom"][data-v="1"]').click(); await page.locator('[data-act="rk-ret"][data-v="2"]').click();
    await page.waitForTimeout(5000);
    const n = await page.evaluate(() => Object.assign({}, window.__sets));
    await page.waitForTimeout(3000);
    const n2 = await page.evaluate(() => Object.assign({}, window.__sets));
    for (const doc of ['prefs', 'rk'].concat(D0 ? ['decks'] : [])) ok((n['data/users/u_loop/' + doc] || 0) >= 1, 'idle-write: ' + doc + ' document written (' + JSON.stringify(n) + ')');
    ok(D0 || !n['data/users/u_loop/decks'], 'idle-write: no decks document while there are no decks');
    ok(JSON.stringify(n2) === JSON.stringify(n), 'idle-write: no further writes once idle (' + JSON.stringify(n) + ' then ' + JSON.stringify(n2) + ')');
    ok(!n['data/users/u_loop/craft'] && !n['data/users/u_loop/sims'], 'idle-write: empty Craft and Simulations documents are never written');
    const d = await page.evaluate(() => window.__docs['data/users/u_loop/prefs']);
    ok(d && d.prefs && d.prefs.lane && d.prefs.lane.v === 'chief-risk-officer', 'idle-write: prefs hold the lane ' + JSON.stringify(d && d.prefs));
    ok(d && d.prefs && d.prefs.levels && d.prefs.levels.v.join() === 'vp,c-level', 'idle-write: prefs hold the level filter');
    const rkDoc = await page.evaluate(() => window.__docs['data/users/u_loop/rk']);
    ok(rkDoc && rkDoc.rk.draft.plan.join('') === '0100006', 'idle-write: the plan in progress is saved ' + JSON.stringify(rkDoc && rkDoc.rk.draft));
    if (D0) { const dd = await page.evaluate(() => window.__docs['data/users/u_loop/decks']); ok(dd && dd.decks[D0.questions[0].id].last === 1, 'idle-write: deck progress saved'); }
    // a second device: the stored copy loads, and loading it writes nothing
    await page.evaluate(() => localStorage.clear()); await page.goto(URL); await page.reload(); await page.waitForSelector('.lanebtn'); await page.waitForTimeout(3000);
    ok(/last visited/.test(await page.locator('.lanebtn[data-id="chief-risk-officer"]').textContent()), 'second device: last lane comes from the account');
    const n3 = await page.evaluate(() => Object.assign({}, window.__sets));
    ok(JSON.stringify(n3) === '{}', 'second device: loading writes nothing (' + JSON.stringify(n3) + ')');
    await page.goto(URL + '#lane-chief-risk-officer'); await page.waitForSelector('.secrow'); await page.waitForTimeout(1500);
    ok(await page.locator('.tog[data-act="level"][data-id="director"]').getAttribute('aria-pressed') === 'false', 'second device: level filter comes from the account');
    const n4 = await page.evaluate(() => Object.assign({}, window.__sets));
    ok(JSON.stringify(n4) === '{}', 'second device: opening a lane by its route writes nothing (' + JSON.stringify(n4) + ')');
    await go(page, '#run-dgn-1', '.risk'); await page.waitForTimeout(1500);
    ok((await page.locator('[data-act="rk-level"][data-id="ransom"][aria-pressed="true"]').getAttribute('data-v')) === '1' && (await page.locator('[data-act="rk-ret"][aria-pressed="true"]').getAttribute('data-v')) === '2', 'second device: the plan in progress comes from the account');
    ok(JSON.stringify(await page.evaluate(() => Object.assign({}, window.__sets))) === '{}', 'second device: opening the sim writes nothing');
    await ctx.close();
  }

  await browser.close();
  ok(!errs.length, 'page errors: ' + errs.join(' | '));
  console.log(pass + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
