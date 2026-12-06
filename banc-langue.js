#!/usr/bin/env node
/* ==========================================================================
   Banc NAVIGATEUR — langue de l'app : français / anglais (04/12)
   --------------------------------------------------------------------------
   Une seule base de code, deux langues. Ce banc rejoue ce que fait un joueur,
   dans un vrai Chromium, et vérifie :
     · la langue suit le NAVIGATEUR (en-US → anglais, fr-FR → français, une
       langue non gérée → anglais, une liste « de, fr » → français) ;
     · /en/ FORCE l'anglais pour la visite, même sur un navigateur français,
       SANS écraser le choix enregistré (on revient sans « ?lang » : français) ;
     · Réglages › Langue : le choix est enregistré, la page se recharge dans la
       langue choisie, sur l'onglet Réglages ; « ?lang=fr » reprend le dessus ;
     · un FILTRE posé dans une langue marche dans l'autre : la catégorie est
       retenue par une clé neutre (« classique »), seul le libellé change, et le
       nombre de voitures affichées est le même avant et après ;
     · pluriels par langue (Intl.PluralRules) : 0 voiture / 0 cars ;
     · « Le saviez-vous » dans la langue de l'écran (INFO_EN), français en repli ;
     · le vocabulaire technique des fiches (glossaire de gm-specs.js) et leur prose
       (gm-contenu-en.js ; tout le catalogue : banc-anglais.js) ;
     · une traduction absente retombe sur le français, jamais sur une clé brute ;
     · aucun texte français sur les écrans principaux en anglais.
   Usage : NODE_PATH=<node_modules avec playwright-core> node banc-langue.js
   Préfixé `banc-` : hors cache (sw.js, HORS_CACHE).
   ========================================================================== */
'use strict';
const { chromium } = require('playwright-core');
const http = require('http'), fs = require('fs'), path = require('path');
const RACINE = __dirname, PORT = 8143;
const TYPES = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const serveur = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(RACINE, p);
  if (!f.startsWith(RACINE) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'text/plain' }); res.end(fs.readFileSync(f));
});
const res = []; const v = (t, ok, d) => res.push({ t, ok: !!ok, d });
const BASE = `http://localhost:${PORT}`;
const PIX = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mN8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
/* Mots qui trahissent un texte resté en français sur un écran anglais. */
const MOTS_FR = /(?<![\p{L}])(voitures?|prises?|marques|Réglages|Défis|Fermer|Toutes|Rechercher|Sauvegarde|Désactiver|saviez|Puissance|Moteur|Générations|Fiche technique|Couple|Masse|Cylindrée|exemplaires?|bouclées?|essais?|Partager|Annuler|Valider|mécaniques|découvrir|au garage|Progression)(?![\p{L}])/iu;

(async () => {
  await new Promise(r => serveur.listen(PORT, r));
  const nav = await chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const erreurs = [];
  async function ouvrir(locale, chemin = '/index.html', ctxExistant = null) {
    const ctx = ctxExistant || await nav.newContext({ locale, viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
    if (!ctxExistant) await ctx.route(u => !u.href.startsWith(BASE), r => r.abort());   // aucun service tiers
    const page = await ctx.newPage();
    page.on('pageerror', e => erreurs.push(String(e)));
    await page.goto(BASE + chemin);
    await page.waitForFunction(() => window.GMGarage && window.GMGarage.pret && window.GMGarage.pret() && window.GMSpecs, { timeout: 15000 });
    return { ctx, page };
  }
  const langue = (page) => page.evaluate(() => ({ langue: GMI18n.langue, source: GMI18n.source, html: document.documentElement.lang,
    url: location.pathname + location.search, onglets: [...document.querySelectorAll('#tabs [data-tab] span, #tabs [data-tab]')].map(e => e.textContent.trim()).filter(Boolean).join('|'),
    garde: (() => { try { return localStorage.getItem('gm-langue'); } catch { return 'x'; } })() }));
  const clic = (page, attr, val) => page.evaluate(([a, x]) => { const b = document.createElement('button'); b.setAttribute(a, x); document.body.appendChild(b); b.click(); b.remove(); }, [attr, val]);

  /* 1. Langue du navigateur ------------------------------------------------- */
  for (const [loc, attendu, source] of [['en-US', 'en', 'navigateur'], ['fr-FR', 'fr', 'navigateur'], ['de-DE', 'en', 'defaut']]) {
    const { ctx, page } = await ouvrir(loc);
    const l = await langue(page);
    v(`navigateur ${loc} → ${attendu} (${source}), <html lang> à jour`, l.langue === attendu && l.source === source && l.html === attendu, JSON.stringify(l));
    await ctx.close();
  }
  {
    const ctx = await nav.newContext({ locale: 'de-DE', viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
    await ctx.addInitScript(() => Object.defineProperty(navigator, 'languages', { get: () => ['de-DE', 'fr-FR', 'en-US'] }));
    await ctx.route(u => !u.href.startsWith(BASE), r => r.abort());
    const { page } = await ouvrir(null, '/index.html', ctx);
    const l = await langue(page);
    v('navigateur « de, fr, en » → la PREMIÈRE langue gérée (fr), pas l\'anglais par défaut', l.langue === 'fr', JSON.stringify(l));
    await ctx.close();
  }

  /* 1 bis. Arrivé par /en/, toucher « English » dans Réglages la GARDE (05/12) ----------
     Avant : la langue imposée par l'adresse s'affichait déjà choisie, et la toucher ne faisait
     rien — rien d'enregistré, l'app installée (start_url ./) repartait en français. */
  {
    const { ctx, page: p } = await ouvrir('fr-FR', '/en/');
    await clic(p, 'data-tab', 'settings'); await p.waitForTimeout(300);
    const indice = await p.evaluate(() => document.querySelector('#languePick')?.closest('.srow')?.querySelector('.l span')?.textContent || '');
    v('Réglages › Language arrivé par /en/ : le sous-titre dit que la langue vient du lien', /link you opened/.test(indice), indice);
    const recharge = await Promise.all([p.waitForNavigation({ timeout: 8000 }).then(() => true, () => false),
      p.evaluate(() => document.querySelector('[data-langue-set="en"]').click())]).then(([x]) => x);
    await p.waitForFunction(() => window.GMGarage && window.GMGarage.pret && window.GMGarage.pret());
    v('… toucher « English » recharge la page (le choix est pris en compte)', recharge);
    const g = await langue(p);
    v('… toucher « English » l\'enregistre (réglage « en », plus de ?lang), et reste sur Réglages', g.langue === 'en' && g.source === 'reglage' && g.garde === 'en' && !/lang=/.test(g.url)
      && await p.evaluate(() => !!document.querySelector('#languePick')), JSON.stringify(g));
    await ctx.close();
  }

  /* 2. /en/ force l'anglais sans rien enregistrer --------------------------- */
  const { ctx: ctxFr, page } = await ouvrir('fr-FR', '/en/');
  let l = await langue(page);
  v('/en/ sur un navigateur français → anglais, par l\'adresse (?lang=en), rien d\'enregistré', l.langue === 'en' && l.source === 'adresse' && /\?lang=en/.test(l.url) && l.garde === null, JSON.stringify(l));
  v('… onglets en anglais', /Challenges/.test(l.onglets) && /Favourites/.test(l.onglets) && !/Défis/.test(l.onglets), l.onglets);
  await page.goto(BASE + '/index.html'); await page.waitForFunction(() => window.GMGarage && window.GMGarage.pret && window.GMGarage.pret());
  l = await langue(page);
  v('… revenir sans « ?lang » : français (le lien /en/ n\'a pas changé le réglage)', l.langue === 'fr' && l.source === 'navigateur', JSON.stringify(l));

  /* Une collection, pour les écrans suivants (même contexte : même IndexedDB) */
  await page.evaluate((pix) => window.GMGarage.importer({ app: 'garage-manifest', version: 1, meta: {}, custom: { list: [] }, spots: [
    { carId: 'alfa-giulia', at: '2026-12-01T12:00:00.000Z', coords: null, loc: 'Lyon', note: '', photos: [pix], cover: 0, variants: [], favorite: false },
    { carId: 'renault-5-turbo', at: '2026-11-20T12:00:00.000Z', coords: null, loc: '', note: '', photos: [pix], cover: 0, variants: [], favorite: true },
    { carId: 'citroen-ds-classic', at: '2026-11-02T12:00:00.000Z', coords: null, loc: '', note: '', photos: [pix], cover: 0, variants: [], favorite: false },
  ] }, { fusion: true }), PIX);
  await page.waitForTimeout(500);

  /* 3. Un filtre posé en français survit au passage en anglais -------------- */
  await clic(page, 'data-sx', 'cat'); await page.waitForTimeout(300);
  await page.evaluate(() => document.querySelector('#overlay [data-sx-val="classique"]')?.click()); await page.waitForTimeout(400);
  const avant = await page.evaluate(() => ({ valeur: document.querySelector('#catSel')?.dataset.valeur, libelle: document.querySelector('#catSel b')?.textContent,
    n: document.querySelectorAll('#collectionResults .grid > *').length, ligne: document.querySelector('.count-line')?.textContent }));
  v('filtre Type « Classique » posé en français : la valeur retenue est la clé neutre « classique »', avant.valeur === 'classique' && avant.libelle === 'Classique' && avant.n > 0, JSON.stringify(avant));

  /* 4. Réglages › Langue → English ------------------------------------------ */
  await clic(page, 'data-tab', 'settings'); await page.waitForTimeout(300);
  const boutons = await page.evaluate(() => [...document.querySelectorAll('[data-langue-set]')].map(b => ({ l: b.dataset.langueSet, txt: b.textContent, on: b.classList.contains('on'), lang: b.lang })));
  v('Réglages › Langue : « Français » (actif) et « English », chacun écrit dans sa langue', boutons.length === 2 && boutons.find(b => b.l === 'fr')?.on && boutons.find(b => b.l === 'en')?.txt === 'English' && boutons.every(b => b.lang === b.l), JSON.stringify(boutons));
  await Promise.all([page.waitForNavigation(), page.evaluate(() => document.querySelector('[data-langue-set="en"]').click())]);
  await page.waitForFunction(() => window.GMGarage && window.GMGarage.pret && window.GMGarage.pret() && window.GMSpecs, { timeout: 15000 });
  await page.waitForTimeout(400);
  l = await langue(page);
  const ecran = await page.evaluate(() => ({ titre: document.querySelector('.sub-back, .subback, h2')?.textContent || '', reglages: !!document.querySelector('#languePick'),
    actif: document.querySelector('[data-langue-set].on')?.dataset.langueSet }));
  v('… rechargée en anglais, choix ENREGISTRÉ (gm-langue = en), adresse sans « ?lang »', l.langue === 'en' && l.source === 'reglage' && l.garde === 'en' && !/lang=/.test(l.url), JSON.stringify(l));
  v('… on revient sur l\'onglet Réglages, « English » actif', ecran.reglages && ecran.actif === 'en', JSON.stringify(ecran));
  await clic(page, 'data-tab', 'collection'); await page.waitForTimeout(400);
  const apres = await page.evaluate(() => ({ valeur: document.querySelector('#catSel')?.dataset.valeur, libelle: document.querySelector('#catSel b')?.textContent,
    n: document.querySelectorAll('#collectionResults .grid > *').length, ligne: document.querySelector('.count-line')?.textContent }));
  v('… le filtre est TOUJOURS actif en anglais : même clé, libellé traduit (« Classic »), même nombre de voitures', apres.valeur === 'classique' && apres.libelle === 'Classic' && apres.n === avant.n, `${JSON.stringify(avant)} → ${JSON.stringify(apres)}`);
  v('… la ligne de compte est en anglais', /shown/.test(apres.ligne || '') && /in total/.test(apres.ligne || ''), apres.ligne);

  /* 5. Pluriels, nombres, repli ---------------------------------------------- */
  const pluriels = await page.evaluate(() => ({ en0: GMI18n.t('sx.nVoitures', { n: 0 }), en1: GMI18n.t('sx.nVoitures', { n: 1 }), en2: GMI18n.t('sx.nVoitures', { n: 2 }),
    inconnue: GMI18n.t('cle.qui.nexiste.pas'), nombre: GMI18n.nombre(1234.5) }));
  v('pluriels anglais : 0 cars · 1 car · 2 cars', pluriels.en0 === '0 cars' && pluriels.en1 === '1 car' && pluriels.en2 === '2 cars', JSON.stringify(pluriels));
  v('nombres au format de la langue (1,234.5)', pluriels.nombre === '1,234.5', pluriels.nombre);
  const repli = await page.evaluate(() => { GMI18n.ajouter({ 'banc.sansAnglais': ['Seulement en français', null] }); return GMI18n.t('banc.sansAnglais'); });
  v('traduction absente → le français, jamais la clé brute', repli === 'Seulement en français', repli);

  /* 6. Écrans principaux : aucun texte français ------------------------------ */
  const visible = async (nom) => { await page.waitForTimeout(500);
    const lignes = (await page.evaluate(() => document.body.innerText)).split('\n').map(x => x.trim()).filter(Boolean);
    return { nom, fr: lignes.filter(x => MOTS_FR.test(x) && !/[“”]|lang/.test(x)).slice(0, 5) }; };
  await page.evaluate(() => { try { sessionStorage.removeItem('gm-filtres'); } catch {} });
  const ecrans = [];
  ecrans.push(await visible('Garage'));
  await clic(page, 'data-tab', 'defis'); ecrans.push(await visible('Défis'));
  await clic(page, 'data-tab', 'settings'); ecrans.push(await visible('Réglages'));
  const liensLegaux = await page.evaluate(() => [...document.querySelectorAll('[data-lien-legal]')].map(a => a.getAttribute('href')));
  const existent = await Promise.all(liensLegaux.map(h => page.evaluate(u => fetch(u).then(r => r.ok && r.headers.get('content-type').includes('html'), () => false), h)));
  v('Réglages en anglais : Privacy et Help ouvrent les pages ANGLAISES (pages/en/), qui existent',
    JSON.stringify(liensLegaux) === JSON.stringify(['pages/en/privacy.html', 'pages/en/support.html']) && existent.every(Boolean), JSON.stringify({ liensLegaux, existent }));
  await clic(page, 'data-tab', 'stats'); ecrans.push(await visible('Statistiques'));
  await clic(page, 'data-tab', 'trophies'); ecrans.push(await visible('Trophées'));
  await page.waitForFunction(() => window.GMContenuEN, { timeout: 8000 }).catch(() => {});   // prose anglaise (gm-contenu-en.js)
  await clic(page, 'data-tab', 'collection'); await clic(page, 'data-car', 'alfa-giulia');
  await page.waitForFunction(() => document.querySelector('#overlay .gsp'), { timeout: 5000 }).catch(() => {});   // greffe de gm-specs.js
  await page.waitForTimeout(300);
  /* Texte de la fiche HORS balises lang="fr" (il n'en reste plus : banc-anglais.js le prouve sur tout le catalogue) */
  const texteFiche = await page.evaluate(() => { const o = document.querySelector('#overlay'); if (!o) return '';
    const w = document.createTreeWalker(o, NodeFilter.SHOW_TEXT); const out = []; let n;
    while ((n = w.nextNode())) if (!n.parentElement.closest('[lang="fr"]') && n.textContent.trim()) out.push(n.textContent.trim());
    return out.join('\n'); });
  ecrans.push({ nom: 'Fiche (avec fiche technique et générations)', fr: texteFiche.split('\n').filter(x => MOTS_FR.test(x)).slice(0, 5) });
  const giulia = await page.evaluate(() => ({ gsp: !!document.querySelector('#overlay .gsp'), titre: [...document.querySelectorAll('#overlay .gsp-h span')].map(x => x.textContent).join('|'),
    notes: [...document.querySelectorAll('#overlay .fact-k')].filter(k => /Good to know/.test(k.textContent)).map(k => ({ k: k.textContent.trim(), lang: k.nextElementSibling?.getAttribute('lang') })) }));
  v('fiche technique greffée en anglais (Specifications, Generations & engines)', giulia.gsp && /Specifications/.test(giulia.titre) && /Generations/.test(giulia.titre), giulia.titre);
  v('prose de la fiche en anglais (gm-contenu-en.js) : « Good to know » sans « in French » ni balise lang="fr"', giulia.notes.length > 0 && giulia.notes.every(x => x.k === 'Good to know' && x.lang === null), JSON.stringify(giulia.notes));
  await page.evaluate(() => document.querySelector('#overlay [data-close]')?.click()); await page.waitForTimeout(300);
  await clic(page, 'data-car', 'renault-5-turbo'); await page.waitForTimeout(400);
  const fiche = await page.evaluate(() => ({ k: document.querySelector('#overlay .fact-k')?.textContent.trim(), fait: document.querySelector('#overlay .fact p')?.textContent.trim(),
    onglets: [...document.querySelectorAll('#overlay #dots [data-dot]')].map(b => b.textContent.trim()).join('|') }));
  for (const e of ecrans) v(`écran ${e.nom} en anglais : aucun texte d'interface français`, !e.fr.length, e.fr.join(' | '));
  v('« Did you know? » : l\'anecdote en anglais (INFO_EN), pas le français', fiche.k === 'Did you know?' && /Group B/.test(fiche.fait || '') && !/transformée/.test(fiche.fait || ''), JSON.stringify(fiche));
  v('onglets de la fiche : Specs · Photos · My catch', fiche.onglets === 'Specs|Photos|My catch', fiche.onglets);

  /* 7. Glossaire technique de gm-specs.js ------------------------------------ */
  const glos = await page.evaluate(() => ['manuelle 6', 'propulsion', 'V8 4.0 biturbo, 4 roues motrices', '6 en ligne 3.0 atmo', '≈ 160 ch (officiel)', 'Essence'].map(x => window.GMSpecs.tech(x)));
  v('glossaire technique : manual 6 · RWD · V8 4.0 twin-turbo, all-wheel drive · inline-6 3.0 NA · ≈ 160 PS (official) · Petrol',
    JSON.stringify(glos) === JSON.stringify(['manual 6', 'RWD', 'V8 4.0 twin-turbo, all-wheel drive', 'inline-6 3.0 NA', '≈ 160 PS (official)', 'Petrol']), JSON.stringify(glos));
  /* Tout le corpus affiché, pas un échantillon (05/12) : colonnes des générations et champs des
     motorisations passés au glossaire. Le mot à mot laissait 94 valeurs à moitié françaises
     (« VTEC with partir of 1991 », « 865 PS with 18 300 rpm ») que l'échantillon ne voyait pas.
     Les NOMS de version ne passent pas au glossaire (« Grand Sport Vitesse » est un nom). */
  const corpus = await page.evaluate(() => {
    const G = window.GMSpecs, vals = new Set(), add = (x) => { if (x != null && x !== '') vals.add(String(x)); };
    for (const id of Object.keys(G.GENS || {})) for (const g of G.GENS[id] || []) {
      if (Array.isArray(g)) { add(g[2]); add(g[3]); } else if (g && g.m) for (const m of g.m) { add(m[1]); add(m[2]); add(m[3]); }
    }
    for (const id of Object.keys(G.MOTOR_SPECS || {})) for (const t of G.MOTOR_SPECS[id].types || []) {
      add(t.label); for (const x of t.variants || []) for (const k of ['arch', 'adm', 'pos', 'tx', 'bv']) add(x[k]);
    }
    const RESIDU = /(?<![\p{L}])(?:[dlj]|qu)['’]|(?<![\p{L}\d-])(?:au|aux|du|des|la|le|les|de|par|sur|avec|pour|puis|celui|celle|grosses?|freins?|disques?|rampe|commune|bloc|allumage|roulement|billes|reconstruit|identique|prolongateur|autonomie|volant|inertie|origine|blocages?|commande|tableau|bord|eau|partir|selon|étages?|soupapes?|moteurs?|boîte|vitesses?|rechargeables?|catalysée?|ou|et|en|une?|sans|dès|vers|chez|plus|moins|nouvelle?|nouveau|avant|arrière|bridée?|course|série|essence|électriques?|hybrides?|compresseurs?|refroidie?|cylindres?|bicylindre|traction|propulsion|intégrale|manuelle|automatique|séquentielle)(?![\p{L}])/iu;
    const AT = /(?:\d|PS|cyl\.|\)|turbo) with (?:[VW]?\d)/;          // « à » de fourchette ou de régime rendu par « with »
    const mal = [...vals].map(x => [x, G.tech(x)]).filter(([, e]) => RESIDU.test(e) || AT.test(e));
    return { n: vals.size, mal: mal.slice(0, 8), total: mal.length };
  });
  v(`glossaire sur tout le corpus affiché (${corpus.n} valeurs) : aucun reste de français, aucun « à » rendu par « with » entre deux chiffres`,
    corpus.n > 3000 && corpus.total === 0, `${corpus.total} : ${JSON.stringify(corpus.mal)}`);
  await page.evaluate(() => document.querySelector('#overlay [data-close]')?.click());

  /* 7 bis. Erreur de synchronisation mémorisée dans l'AUTRE langue (05/12) ----------------
     Le message est gardé dans localStorage : écrit en français puis relu sur un écran anglais,
     il s'affichait tel quel au milieu de « Not up to date yet (…) ». */
  const sync = await page.evaluate(() => {
    const avant = localStorage.getItem('gm-compte'), lit = (e) => { localStorage.setItem('gm-compte', JSON.stringify(e)); return window.GMCompte.etat().erreurSynchro; };
    const r = { ancien: lit({ erreurSynchro: 'Pas de connexion au serveur' }), fr: lit({ erreurSynchro: 'Pas de connexion au serveur', erreurSynchroLangue: 'fr' }),
      en: lit({ erreurSynchro: 'No connection to the server', erreurSynchroLangue: 'en' }) };
    if (avant == null) localStorage.removeItem('gm-compte'); else localStorage.setItem('gm-compte', avant);
    return r;
  });
  v('erreur de synchro mémorisée en français, relue en anglais : texte générique « Error », jamais la phrase française ; même langue : message gardé',
    sync.ancien === 'Error' && sync.fr === 'Error' && sync.en === 'No connection to the server', JSON.stringify(sync));

  /* 8. ?lang=fr reprend le dessus sur le réglage « en » ---------------------- */
  await page.goto(BASE + '/index.html?lang=fr'); await page.waitForFunction(() => window.GMGarage && window.GMGarage.pret && window.GMGarage.pret());
  l = await langue(page);
  const fr = await page.evaluate(() => ({ glos: window.GMSpecs.tech('manuelle 6'), fait: (() => { const b = document.createElement('button'); b.setAttribute('data-car', 'renault-5-turbo'); document.body.appendChild(b); b.click(); b.remove(); return true; })() }));
  await page.waitForTimeout(500);
  const ficheFr = await page.evaluate(() => ({ k: document.querySelector('#overlay .fact-k')?.textContent.trim(), fait: document.querySelector('#overlay .fact p')?.textContent.trim() }));
  v('?lang=fr sur un réglage « en » → français pour la visite, réglage intact', l.langue === 'fr' && l.source === 'adresse' && l.garde === 'en', JSON.stringify(l));
  v('… en français : glossaire inactif (source inchangée), anecdote française', fr.glos === 'manuelle 6' && ficheFr.k === 'Le saviez-vous' && /transformée/.test(ficheFr.fait || ''), JSON.stringify({ fr, ficheFr }));
  const plFr = await page.evaluate(() => [GMI18n.t('sx.nVoitures', { n: 0 }), GMI18n.t('sx.nVoitures', { n: 1 }), GMI18n.t('sx.nVoitures', { n: 2 })]);
  v('pluriels français : 0 voiture · 1 voiture · 2 voitures (règle française : 0 est singulier)', JSON.stringify(plFr) === JSON.stringify(['0 voiture', '1 voiture', '2 voitures']), JSON.stringify(plFr));
  await ctxFr.close();

  v('aucune erreur JS', erreurs.length === 0, erreurs.join(' | '));
  await nav.close(); serveur.close();
  let ok = 0, ko = 0;
  for (const r of res) { if (r.ok) ok++; else ko++; console.log(`  ${r.ok ? '\x1b[32m✓\x1b[0m' : '\x1b[31m✗\x1b[0m'} ${r.t}${!r.ok && r.d !== undefined ? '  → ' + (typeof r.d === 'string' ? r.d : JSON.stringify(r.d)) : ''}`); }
  console.log(`\n  ${ok} passé(s) · ${ko} échec(s)`);
  process.exit(ko ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
