#!/usr/bin/env node
/* ==========================================================================
   Banc NAVIGATEUR — Réglages › Unités (07/12)
   --------------------------------------------------------------------------
   Trois systèmes : métrique (ch/PS, Nm, kg, km/h : la SOURCE, par défaut), métrique kW,
   impérial (hp, lb-ft, lb, mph, mi). Conversion À L'AFFICHAGE seulement (GMUnites, <head>
   d'index.html). Ce banc vérifie, dans un vrai Chromium :
     · le convertisseur de textes, cas par cas, en français ET en anglais (milliers « 1 100 » /
       « 1,100 », décimales « 2,5 » / « 2.5 », fourchettes, « ≈ », ratios, valeurs déjà citées
       dans une autre unité laissées telles quelles, sigles « SR20DE » intacts) ;
     · en MÉTRIQUE, l'identité AU CARACTÈRE PRÈS sur tout le corpus (notes, générations,
       anecdotes, prose anglaise) : le réglage par défaut ne change rien ;
     · Réglages › Unités : trois choix, métrique actif par défaut, le choix est enregistré,
       la page se recharge sur Réglages ; une valeur enregistrée inconnue → métrique ;
     · TOUTES les fiches (≈ 1 080) en impérial (écran anglais) puis en kW (écran français) :
       plus aucune grandeur dans l'unité source visible (valeurs, ratios, libellés) ;
     · les données ne bougent pas : fichePourInterface() rend toujours les unités source.
   Usage : NODE_PATH=<node_modules avec playwright-core> node banc-unites.js   (≈ 4 min)
   Préfixé `banc-` : hors cache (sw.js, HORS_CACHE).
   ========================================================================== */
'use strict';
const { chromium } = require('playwright-core');
const http = require('http'), fs = require('fs'), path = require('path');
const RACINE = __dirname, PORT = 8153, BASE = `http://localhost:${PORT}`;
const TYPES = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const serveur = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(RACINE, p);
  if (!f.startsWith(RACINE) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'text/plain' }); res.end(fs.readFileSync(f));
});
const res = []; const v = (t, ok, d) => res.push({ t, ok: !!ok, d });
const esp = (s) => String(s).replace(/[  ]/g, ' ');

(async () => {
  await new Promise(r => serveur.listen(PORT, r));
  const nav = await chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const erreurs = [];
  async function ouvrir(locale, unites) {
    const ctx = await nav.newContext({ locale, viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
    if (unites !== undefined) await ctx.addInitScript(u => { try { if (!sessionStorage.getItem('banc-pose')) { localStorage.setItem('gm-unites', u); sessionStorage.setItem('banc-pose', '1'); } } catch (e) {} }, unites);
    await ctx.route(u => !u.href.startsWith(BASE), r => r.abort());
    const page = await ctx.newPage();
    page.on('pageerror', e => erreurs.push(String(e)));
    await page.goto(BASE + '/index.html');
    await page.waitForFunction(() => window.GMGarage && window.GMGarage.pret && window.GMGarage.pret() && window.GMSpecs, { timeout: 20000 });
    return { ctx, page };
  }
  const toutAuGarage = (page) => page.evaluate(() => {
    const ids = CARS.map(c => c.id).filter(id => !id.startsWith('custom:'));
    return window.GMGarage.importer({ app: 'garage-manifest', version: 1, meta: {}, custom: { list: [] },
      spots: ids.map((id, i) => ({ carId: id, at: new Date(Date.UTC(2026, 0, 1) + i * 60000).toISOString(), coords: null, loc: '', note: '', photos: [], cover: 0, variants: [], favorite: false })) }, { fusion: true }).then(() => ids);
  });
  const lire = (page, id) => page.evaluate(async (id) => {
    const b = document.createElement('button'); b.setAttribute('data-car', id); document.body.appendChild(b); b.click(); b.remove();
    await new Promise(r => setTimeout(r, 40)); await new Promise(r => requestAnimationFrame(() => setTimeout(r, 20)));
    const o = document.querySelector('#overlay'); if (!o) return null;
    const c = o.cloneNode(true); c.querySelectorAll('script, style').forEach(e => e.remove());
    c.style.cssText = 'position:absolute;left:-99999px;top:0;width:390px'; document.body.appendChild(c);
    const texte = c.innerText; c.remove();
    const r = { lignes: texte.split('\n').map(x => x.trim()).filter(Boolean), ratios: [...o.querySelectorAll('.gsp-v small')].map(s => s.textContent.trim()) };
    document.querySelector('#overlay [data-close]')?.click();
    return r;
  }, id);
  /* Balayage d'un système : toute fiche, toute ligne visible, tout libellé de ratio. */
  async function balayer(locale, unites, interdit, nom) {
    const { ctx, page } = await ouvrir(locale, unites);
    const ids = await toutAuGarage(page);
    if (locale.startsWith('en')) await page.waitForFunction(() => window.GMContenuEN, { timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(600);
    const trouve = new Map(); let ouvertes = 0;
    for (const id of ids) {
      const r = await lire(page, id);
      if (!r) continue; ouvertes++;
      for (const l of r.lignes.concat(r.ratios)) { const m = l.match(interdit); if (m && !trouve.has(l)) trouve.set(l, `${id} [${m[0]}]`); }
    }
    v(`${nom} : ${ids.length} fiches ouvertes, plus aucune grandeur dans l'unité source (valeurs, ratios, libellés, prose)`,
      ouvertes === ids.length && ids.length > 1000 && !trouve.size, `${trouve.size} : ${[...trouve].slice(0, 8).map(([l, w]) => `${w} « ${l.slice(0, 70)} »`).join(' | ')}`);
    const source = await page.evaluate(() => window.GMSpecs.fichePourInterface('alfa-giulia').technique);
    v(`${nom} : fichePourInterface() rend toujours les unités source (Giulia : 200 ch, 330 Nm, 1 429 kg)`, source.ch === 200 && source.nm === 330 && source.kg === 1429, JSON.stringify(source));
    await ctx.close();
  }

  /* 1. Convertisseur, cas par cas ------------------------------------------------------ */
  const CAS = {
    imperial: [
      ['fr', '510 ch', '503 hp'], ['fr', '≈ 252–300 ch', '≈ 249–296 hp'], ['fr', '1 100 kg', '2 425 lb'], ['fr', '(~1100 kg)', '(~2 425 lb)'], ['fr', 'à 1 ch/kg', 'à 0,45 hp/lb'], ['fr', '2 kg de moins', '4,4 lb de moins'],
      ['fr', '305 km/h', '190 mph'], ['fr', '0 à 100 km/h', '0 à 62 mph'], ['fr', '850 Nm dès 1 000 tr/min', '627 lb-ft dès 1 000 tr/min'],
      ['fr', '170 ch/L', '168 hp/L'], ['fr', '2,5 kg/ch', '5,6 lb/hp'], ['fr', '100 000 km', '62 137 mi'], ['fr', 'Top Fuel : 11 000 ch', 'Top Fuel : 10 850 hp'],
      ['fr', '288 hp et 255 lb-ft', '288 hp et 255 lb-ft'], ['fr', 'Golf 2.0 TDI 150', 'Golf 2.0 TDI 150'], ['fr', 'SR20DE 2.0', 'SR20DE 2.0'], ['fr', 'Z06 de 650 ch', 'Z06 de 641 hp'],
      ['en', '1,100 kg', '2,425 lb'], ['en', '510 PS', '503 hp'], ['en', '2.5 kg/PS', '5.6 lb/hp'], ['en', '0 to 100 km/h in 3.7 s', '0 to 62 mph in 3.7 s'],
      ['en', '47 kg lighter, 120 PS/L', '104 lb lighter, 118 hp/L'], ['en', 'a 1.4 litre with 180 PS', 'a 1.4 litre with 178 hp'],
    ],
    kw: [
      ['fr', '510 ch', '375 kW'], ['fr', '850 Nm', '850 Nm'], ['fr', '1 100 kg', '1 100 kg'], ['fr', '170 ch/L', '125 kW/L'], ['fr', '7,1 kg/ch', '9,7 kg/kW'],
      ['fr', '305 km/h', '305 km/h'], ['en', '1,000 PS', '735 kW'], ['fr', '1 ch/kg', '0,74 kW/kg'], ['en', '500 PS/t', '368 kW/t'],
    ],
  };
  for (const sys of ['imperial', 'kw']) {
    const { ctx, page } = await ouvrir('fr-FR', sys);
    const r = await page.evaluate(cas => cas.map(([l, a]) => window.GMUnites.texte(a, l)), CAS[sys]);
    const faux = CAS[sys].map((c, i) => [c, esp(r[i])]).filter(([c, x]) => x !== c[2]);
    v(`${sys} : convertisseur de textes, ${CAS[sys].length} cas (milliers, décimales, fourchettes, ratios, citations, sigles)`, !faux.length,
      faux.map(([c, x]) => `${c[0]} « ${c[1]} » → « ${x} » (attendu « ${c[2]} »)`).join(' | '));
    const val = await page.evaluate(() => [window.GMUnites.valeur('puissance', 510), window.GMUnites.systeme]);
    v(`${sys} : valeur numérique arrondie dans l'unité choisie`, esp(val[0]) === (sys === 'kw' ? '375 kW' : '503 hp') && val[1] === sys, JSON.stringify(val));
    await ctx.close();
  }

  /* 2. Métrique : identité au caractère près sur tout le corpus ------------------------- */
  {
    const { ctx, page } = await ouvrir('en-US', undefined);
    await page.waitForFunction(() => window.GMContenuEN, { timeout: 15000 }).catch(() => {});
    const r = await page.evaluate(() => {
      const G = window.GMSpecs, U = window.GMUnites, textes = [];
      for (const f of Object.values(G.SPECS)) for (const k of ['note', 'son']) if (f[k]) textes.push([f[k], 'fr']);
      for (const gens of Object.values(G.GENS)) for (const g of gens || []) {
        if (Array.isArray(g)) g.forEach(x => x && textes.push([String(x), 'fr'])); else if (g) for (const m of g.m || []) m.forEach(x => x && textes.push([String(x), 'fr']));
      }
      for (const t of Object.values((window.GMContenuEN || {}).textes || {})) textes.push([t, 'en']);
      for (const o of Object.values(INFO)) for (const x of Object.values(o)) textes.push([String(x), 'fr']);
      for (const o of Object.values(INFO_EN)) for (const x of Object.values(o)) textes.push([String(x), 'en']);
      const change = textes.filter(([t, l]) => U.texte(t, l) !== t);
      return { systeme: U.systeme, n: textes.length, change: change.length, ex: change.slice(0, 3).map(x => x[0].slice(0, 60)) };
    });
    v(`métrique (par défaut) : ${r.n} textes du corpus ressortent AU CARACTÈRE PRÈS`, r.systeme === 'metrique' && r.n > 8000 && r.change === 0, JSON.stringify(r));
    await ctx.close();
  }

  /* 3. Réglages › Unités ------------------------------------------------------------- */
  {
    const { ctx, page } = await ouvrir('fr-FR', undefined);
    await page.evaluate(() => { const b = document.createElement('button'); b.setAttribute('data-tab', 'settings'); document.body.appendChild(b); b.click(); b.remove(); });
    await page.waitForTimeout(300);
    const avant = await page.evaluate(() => ({ boutons: [...document.querySelectorAll('[data-unites-set]')].map(b => `${b.dataset.unitesSet}:${b.textContent}:${b.classList.contains('on')}`),
      sous: document.querySelector('#unitesPick')?.closest('.srow')?.querySelector('.l span')?.textContent }));
    v('Réglages › Unités : Métrique (actif par défaut) · kW · Impérial, et ce que chacun affiche', JSON.stringify(avant.boutons) === JSON.stringify(['metrique:Métrique:true', 'kw:kW:false', 'imperial:Impérial:false'])
      && /ch, Nm, kg, km\/h/.test(avant.sous || ''), JSON.stringify(avant));
    const recharge = await Promise.all([page.waitForNavigation({ timeout: 8000 }).then(() => true, () => false),
      page.evaluate(() => document.querySelector('[data-unites-set="imperial"]').click())]).then(([x]) => x);
    await page.waitForFunction(() => window.GMGarage && window.GMGarage.pret && window.GMGarage.pret());
    await page.waitForTimeout(300);
    const apres = await page.evaluate(() => ({ systeme: GMUnites.systeme, garde: localStorage.getItem('gm-unites'), reglages: !!document.querySelector('#unitesPick'),
      actif: document.querySelector('[data-unites-set].on')?.dataset.unitesSet, sous: document.querySelector('#unitesPick')?.closest('.srow')?.querySelector('.l span')?.textContent }));
    v('… toucher « Impérial » enregistre le choix, recharge, et revient sur Réglages, Impérial actif', recharge && apres.systeme === 'imperial' && apres.garde === 'imperial'
      && apres.reglages && apres.actif === 'imperial' && /hp, lb-ft, lb, mph/.test(apres.sous || ''), JSON.stringify(apres));
    await page.evaluate(() => localStorage.setItem('gm-unites', 'nimporte')); await page.reload();
    await page.waitForFunction(() => window.GMUnites);
    v('valeur enregistrée inconnue → métrique', (await page.evaluate(() => GMUnites.systeme)) === 'metrique');
    await ctx.close();
  }

  /* 4. Toutes les fiches ------------------------------------------------------------- */
  await balayer('en-US', 'imperial', /(?<![\p{L}\d])\d[\d,.   ]*\s?(?:PS|ch|Nm|kg|km\/h|km)(?![\p{L}\d])|(?:kg|PS|ch|Nm)\/(?:PS|ch|t|L|Nm|kg)(?![\p{L}])/u, 'impérial, écran anglais');
  await balayer('fr-FR', 'kw', /(?<![\p{L}\d])\d[\d,.   ]*\s?(?:PS|ch)(?![\p{L}\d])|(?:kg|PS|ch)\/(?:PS|ch|t|L|kg)(?![\p{L}])/u, 'kW, écran français');

  v('aucune erreur JS', erreurs.length === 0, erreurs.slice(0, 3).join(' | '));
  await nav.close(); serveur.close();
  let ok = 0, ko = 0;
  for (const r of res) { if (r.ok) ok++; else ko++; console.log(`  ${r.ok ? '\x1b[32m✓\x1b[0m' : '\x1b[31m✗\x1b[0m'} ${r.t}${!r.ok && r.d !== undefined ? '  → ' + (typeof r.d === 'string' ? r.d : JSON.stringify(r.d)) : ''}`); }
  console.log(`\n  ${ok} passé(s) · ${ko} échec(s)`);
  process.exit(ko ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
