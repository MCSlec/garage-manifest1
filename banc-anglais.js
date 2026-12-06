#!/usr/bin/env node
/* ==========================================================================
   Banc NAVIGATEUR — « en anglais, TOUT est en anglais » (06/12)
   --------------------------------------------------------------------------
   Demande du propriétaire : « si on coche anglais, tout tout tout doit être en
   anglais ». banc-langue.js vérifie les écrans et quelques fiches ; celui-ci ouvre
   TOUTES les fiches du catalogue (≈ 1 080), dans un vrai Chromium, l'app en
   anglais et chaque voiture au garage (sans quoi la fiche technique reste
   verrouillée et rien ne se greffe), et vérifie :
     · aucune prose balisée lang="fr" : notes « Good to know », signature sonore,
       notes des générations viennent de gm-contenu-en.js ; plus aucun « in French » ;
     · aucune ligne visible qui porte du français (mots-outils, libellés « Série »,
       « Berline », « 2e gén. »…), hors noms propres NOMMÉS ci-dessous ;
     · les noms anglais officiels des modèles (« 3 Series », « C-Class ») ;
     · une case de déclinaison cochée s'affiche traduite mais reste ENREGISTRÉE
       sous son libellé français (la clé ne change pas avec la langue) ;
   puis, en contrôle :
     · en français, gm-contenu-en.js n'est JAMAIS téléchargé et la prose est la source ;
     · en anglais, si gm-contenu-en.js ne charge pas (premier lancement hors ligne),
       la prose reste en français BALISÉE lang="fr" et annoncée « in French », sans
       erreur — jamais un texte vide.
   Usage : NODE_PATH=<node_modules avec playwright-core> node banc-anglais.js
   Durée : ≈ 2 minutes (toutes les fiches). Préfixé `banc-` : hors cache (sw.js).
   ========================================================================== */
'use strict';
const { chromium } = require('playwright-core');
const http = require('http'), fs = require('fs'), path = require('path');
const RACINE = __dirname, PORT = 8152, BASE = `http://localhost:${PORT}`;
const TYPES = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const demandes = [];
const serveur = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  demandes.push(p);
  const f = path.join(RACINE, p);
  if (!f.startsWith(RACINE) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'text/plain' }); res.end(fs.readFileSync(f));
});
const res = []; const v = (t, ok, d) => res.push({ t, ok: !!ok, d });
/* Français visible : mots-outils, élisions, libellés de catalogue. */
/* Sensible à la casse : les sigles (« SR20DE », « LC / LA », « 1LE », « ET5 ») ne sont pas du
   français ; un mot-outil l'est, en minuscule ou en tête de phrase. */
const FR = /(?<![\p{L}\d'’-])([Ll]e|[Ll]a|[Ll]es|[Dd]es|[Dd]u|[Dd]e|[Uu]ne?|[Ee]t|est|avec|pour|sur|dans|par|qui|que|cette|été|était|sont|moteur|voiture|puissance|[Ss]éries?|années?|boîte|vitesses?|arrière|même|très|aussi|mais|où|depuis|jusqu|exemplaires|produite?s?|[Pp]remière?|[Dd]ernière?|[Bb]erline|soupapes|Essence|[Rr]estylée?|atmo|gén\.)(?![\p{L}'’-])|(?<![\p{L}])[dlj]['’](?=[aeiouhéè])/u;
/* Noms propres et expressions anglaises d'origine française (« par excellence », « tour de
   force »), NOMMÉS : jamais un seuil relâché. */
const NOMS_PROPRES = [
  'par excellence', 'on a par', 'tour de force', 'de Gaulle', 'Petit-Clamart', 'concours d\'élégance', 'Pomigliano d\'Arco', 'De Dion',
  'LA BÊTE', 'Il Mostro', 'Le Solitaire', 'Walter de Silva',
  'De Tomaso', 'DE TOMASO', 'Le Mans', 'LE MANS', 'Première Édition', 'Traction Avant', 'Grand Sport Vitesse', 'Préparation 142',
  'La Bête', 'AZAM / Spécial', 'Légère and Normale', 'Osso di seppia', 'Coda tronca', 'Pont de la Concorde', 'Tour de France',
  'Jo Schlesser', 'Paris-Dakar', 'Monte Carlo', 'Mille Miglia', 'Targa Florio', 'Carrera Panamericana', 'DS (Déesse)', 'Déesse',
  'Rallye des Pharaons', 'Coupe des Alpes', 'Tour de Corse', 'Le Lauréat', 'Bol d\'Or', 'Spa-Francorchamps', 'Vie',
];
const sansNomsPropres = (l) => NOMS_PROPRES.reduce((s, n) => s.split(n).join(' '), l);

(async () => {
  await new Promise(r => serveur.listen(PORT, r));
  const nav = await chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const erreurs = [];
  async function ouvrir(locale, chemin, bloquer) {
    const ctx = await nav.newContext({ locale, viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
    await ctx.route(u => !u.href.startsWith(BASE) || (bloquer && bloquer.test(u.href)), r => r.abort());
    const page = await ctx.newPage();
    page.on('pageerror', e => erreurs.push(String(e)));
    await page.goto(BASE + chemin);
    await page.waitForFunction(() => window.GMGarage && window.GMGarage.pret && window.GMGarage.pret() && window.GMSpecs, { timeout: 20000 });
    return { ctx, page };
  }
  const toutAuGarage = (page, variants) => page.evaluate(([v]) => {
    const ids = CARS.map(c => c.id).filter(id => !id.startsWith('custom:'));
    return window.GMGarage.importer({ app: 'garage-manifest', version: 1, meta: {}, custom: { list: [] },
      spots: ids.map((id, i) => ({ carId: id, at: new Date(Date.UTC(2026, 0, 1) + i * 60000).toISOString(), coords: null, loc: '', note: '',
        photos: [], cover: 0, variants: v[id] || [], favorite: false })) }, { fusion: true }).then(() => ids);
  }, [variants || {}]);
  /* Ouvre une fiche, laisse gm-specs.js greffer, relève ce qui nous intéresse, referme. */
  const lire = (page, id) => page.evaluate(async (id) => {
    const b = document.createElement('button'); b.setAttribute('data-car', id); document.body.appendChild(b); b.click(); b.remove();
    await new Promise(r => setTimeout(r, 40)); await new Promise(r => requestAnimationFrame(() => setTimeout(r, 20)));
    const o = document.querySelector('#overlay'); if (!o) return null;
    /* Surnom : nom propre balisé dans SA langue (« La Bête » est française) : hors contrôle. */
    const enFr = [...o.querySelectorAll('[lang="fr"]')].filter(e => !e.matches('.gsp-h em')).map(e => e.textContent.trim().slice(0, 60));
    const c = o.cloneNode(true); c.querySelectorAll('script, style').forEach(e => e.remove());
    c.style.cssText = 'position:absolute;left:-99999px;top:0;width:390px'; document.body.appendChild(c);
    const texte = c.innerText; c.remove();
    const r = { enFr, lignes: texte.split('\n').map(x => x.trim()).filter(Boolean), modele: o.querySelector('.fx-modele')?.textContent.trim() || '',
      gsp: !!o.querySelector('.gsp'), note: o.querySelector('.gsp .fact p')?.textContent.trim() || '' };
    document.querySelector('#overlay [data-close]')?.click();
    return r;
  }, id);

  /* 1. Toutes les fiches, en anglais ------------------------------------------------ */
  {
    const { ctx, page } = await ouvrir('en-US', '/index.html', null);
    const ids = await toutAuGarage(page, { 'jaguar-etype': ['Série 1 3.8 / 4.2'] });
    await page.waitForFunction(() => window.GMContenuEN, { timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(600);
    const charge = await page.evaluate(() => ({ n: window.GMContenuEN ? Object.keys(window.GMContenuEN.textes).length : 0,
      scripts: document.querySelectorAll('script[data-gm-contenu]').length }));
    v('anglais : gm-contenu-en.js chargé une fois, à côté de gm-specs.js', charge.n > 3000 && charge.scripts === 1, JSON.stringify(charge));
    const balisees = [], francais = new Map(), sansGreffe = [];
    let greffees = 0, avecNote = 0;
    for (const id of ids) {
      const r = await lire(page, id);
      if (!r) { sansGreffe.push(id); continue; }
      if (r.gsp) greffees++;
      if (r.note) avecNote++;
      for (const t of r.enFr) balisees.push(`${id} : ${t}`);
      for (const l of r.lignes) {
        if (/· in French$/.test(l)) francais.set(l, id);
        else if (FR.test(sansNomsPropres(l))) francais.set(l, id);
      }
    }
    v(`${ids.length} fiches ouvertes, fiche technique greffée sur ${greffees}, « Good to know » lu sur ${avecNote}`,
      ids.length > 1000 && greffees > 800 && avecNote > 600 && !sansGreffe.length, `sans overlay : ${sansGreffe.slice(0, 5).join(', ')}`);
    v('aucune prose balisée lang="fr" sur l\'écran anglais (tout vient de gm-contenu-en.js)', !balisees.length,
      `${balisees.length} : ${balisees.slice(0, 6).join(' | ')}`);
    v('aucune ligne visible en français, aucun « in French », sur aucune fiche', !francais.size,
      `${francais.size} : ${[...francais].slice(0, 60).map(([l, id]) => `${id} [${(sansNomsPropres(l).match(FR) || ['in French'])[0]}] « ${l.slice(0, 60)} »`).join(' | ')}`);
    /* Noms anglais officiels, déclinaison traduite mais enregistrée en français */
    const noms = {};
    for (const id of ['bmw-serie3', 'mercedes-classe-c', 'ford-mustang-classic', 'alfa-giulia']) noms[id] = (await lire(page, id))?.modele;
    v('noms anglais officiels : 3 Series · C-Class · Mustang (1st gen.) ; Giulia inchangée',
      noms['bmw-serie3'] === '3 Series' && noms['mercedes-classe-c'] === 'C-Class' && noms['ford-mustang-classic'] === 'Mustang (1st gen.)' && noms['alfa-giulia'] === 'Giulia', JSON.stringify(noms));
    const decl = await page.evaluate(async () => {
      const b = document.createElement('button'); b.setAttribute('data-car', 'jaguar-etype'); document.body.appendChild(b); b.click(); b.remove();
      await new Promise(r => setTimeout(r, 200));
      const chips = [...document.querySelectorAll('#overlay .vchip')].map(c => ({ t: c.textContent.trim(), have: c.classList.contains('have') }));
      document.querySelector('#overlay [data-close]')?.click();
      const rec = (await window.GMGarage.exporter()).spots.find(s => s.carId === 'jaguar-etype');
      return { chips, enregistre: rec && rec.variants };
    });
    v('déclinaison cochée : affichée « Series 1 3.8 / 4.2 », enregistrée « Série 1 3.8 / 4.2 » (la clé ne suit pas la langue)',
      decl.chips.some(c => c.t === 'Series 1 3.8 / 4.2' && c.have) && !decl.chips.some(c => /Série/.test(c.t))
      && JSON.stringify(decl.enregistre) === JSON.stringify(['Série 1 3.8 / 4.2']), JSON.stringify(decl));
    await ctx.close();
  }

  /* 2. En français : rien de plus téléchargé, prose source ---------------------------- */
  {
    demandes.length = 0;
    const { ctx, page } = await ouvrir('fr-FR', '/index.html', null);
    await toutAuGarage(page);
    await page.waitForTimeout(500);
    const r = await lire(page, 'alfa-giulia');
    const source = await page.evaluate(() => { const k = window.GMSpecs.MAP['alfa-giulia']; return window.GMSpecs.SPECS[k].note; });
    v('français : gm-contenu-en.js jamais demandé, aucune balise lang="fr", note = la source',
      !demandes.some(d => /gm-contenu-en/.test(d)) && !(await page.evaluate(() => !!window.GMContenuEN)) && r && !r.enFr.length && r.note === source,
      JSON.stringify({ demandes: demandes.filter(d => /gm-/.test(d)), enFr: r && r.enFr, note: r && r.note.slice(0, 50) }));
    await ctx.close();
  }

  /* 3. En anglais sans gm-contenu-en.js (premier lancement hors ligne) ------------------ */
  {
    const avant = erreurs.length;
    const { ctx, page } = await ouvrir('en-US', '/index.html', /gm-contenu-en\.js/);
    await toutAuGarage(page);
    await page.waitForTimeout(800);
    const r = await page.evaluate(async () => {
      const b = document.createElement('button'); b.setAttribute('data-car', 'alfa-giulia'); document.body.appendChild(b); b.click(); b.remove();
      await new Promise(r => setTimeout(r, 300));
      const k = [...document.querySelectorAll('#overlay .gsp .fact-k')].find(x => /Good to know/.test(x.textContent));
      return { k: k && k.textContent.trim(), lang: k && k.nextElementSibling.getAttribute('lang'), texte: k && k.nextElementSibling.textContent.trim().slice(0, 40),
        libelle: window.GMSpecs.libelle('Série 1'), modele: window.GMSpecs.modele({ id: 'bmw-serie3', model: 'Série 3' }) };
    });
    v('sans gm-contenu-en.js : la note reste en français, BALISÉE lang="fr", annoncée « in French », sans erreur JS',
      r.k === 'Good to know · in French' && r.lang === 'fr' && r.texte.length > 10 && erreurs.length === avant, JSON.stringify(r));
    v('… les libellés et les noms de modèles, eux, ne dépendent pas du module : « Series 1 », « 3 Series »', r.libelle === 'Series 1' && r.modele === '3 Series', JSON.stringify(r));
    await ctx.close();
  }

  /* 4. Voiture « Non classé » sur l'écran anglais : gm-specs.js la reconnaît par data-car-id,
        plus par le texte « Non classé » (traduit) — sinon « Change model » au lieu d'« Associate ». */
  {
    const { ctx, page } = await ouvrir('en-US', '/index.html', null);
    await page.evaluate(() => window.GMGarage.importer({ app: 'garage-manifest', version: 1, meta: {},
      custom: { list: [{ id: 'custom:zastava-yugo-banc', brand: 'Zastava', model: 'Yugo 45', yr: '' }] },
      spots: [{ carId: 'custom:zastava-yugo-banc', at: '2026-12-01T12:00:00.000Z', coords: null, loc: '', note: '', photos: [], cover: 0, variants: [], favorite: false },
              { carId: 'alfa-giulia', at: '2026-12-02T12:00:00.000Z', coords: null, loc: '', note: '', photos: [], cover: 0, variants: [], favorite: false }] }, { fusion: true }));
    await page.waitForTimeout(400);
    const bouton = async (id) => page.evaluate(async (id) => {
      const b = document.createElement('button'); b.setAttribute('data-car', id); document.body.appendChild(b); b.click(); b.remove();
      await new Promise(r => setTimeout(r, 400));
      const t = document.querySelector('#overlay .gcl-btn')?.textContent.trim() || null;
      document.querySelector('#overlay [data-close]')?.click(); await new Promise(r => setTimeout(r, 200));
      return t;
    }, id);
    const nc = await bouton('custom:zastava-yugo-banc'), cat = await bouton('alfa-giulia');
    v('anglais : voiture non classée → « Match to a catalogue model » ; voiture du catalogue → « Change model »',
      nc === 'Match to a catalogue model' && cat === 'Change model', JSON.stringify({ nc, cat }));
    await ctx.close();
  }

  v('aucune erreur JS', erreurs.length === 0, erreurs.slice(0, 3).join(' | '));
  await nav.close(); serveur.close();
  let ok = 0, ko = 0;
  for (const r of res) { if (r.ok) ok++; else ko++; console.log(`  ${r.ok ? '\x1b[32m✓\x1b[0m' : '\x1b[31m✗\x1b[0m'} ${r.t}${!r.ok && r.d !== undefined ? '  → ' + (typeof r.d === 'string' ? r.d : JSON.stringify(r.d)) : ''}`); }
  console.log(`\n  ${ok} passé(s) · ${ko} échec(s)`);
  process.exit(ko ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
